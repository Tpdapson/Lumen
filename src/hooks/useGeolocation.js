import { useCallback } from 'react';
import { useCity } from '../context/CityContext';

const CITY_COORDS = {
  Berlin:     [52.52,  13.40],
  Copenhagen: [55.68,  12.57],
  Lisbon:     [38.72,  -9.14],
  Paris:      [48.86,   2.35],
  London:     [51.51,  -0.13],
  Amsterdam:  [52.37,   4.90],
};

function haversine([lat1, lon1], [lat2, lon2]) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function useGeolocation(onCityResolved) {
  const { geolocationStatus, setGeolocationStatus } = useCity();

  const trigger = useCallback(() => {
    if (!navigator.geolocation) {
      setGeolocationStatus('denied');
      return;
    }
    setGeolocationStatus('loading');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const userCoords = [coords.latitude, coords.longitude];
        let nearest = null;
        let minDist = Infinity;
        for (const [city, coords] of Object.entries(CITY_COORDS)) {
          const dist = haversine(userCoords, coords);
          if (dist < minDist) { minDist = dist; nearest = city; }
        }
        setGeolocationStatus('resolved');
        onCityResolved(nearest);
      },
      () => setGeolocationStatus('denied')
    );
  }, [onCityResolved, setGeolocationStatus]);

  return { status: geolocationStatus, trigger };
}

import { createContext, useContext, useState } from 'react';

const CityContext = createContext(null);

export function CityProvider({ children }) {
  const [selectedCity, setSelectedCity] = useState('Lagos');
  const [geolocationStatus, setGeolocationStatus] = useState('idle');

  return (
    <CityContext.Provider value={{ selectedCity, setSelectedCity, geolocationStatus, setGeolocationStatus }}>
      {children}
    </CityContext.Provider>
  );
}

export const useCity = () => useContext(CityContext);

import { createContext, useContext, useState, useCallback } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [checkoutData, setCheckoutData] = useState({ name: '', email: '', card: '', exp: '', cvc: '', addons: [] });

  const startBooking = useCallback((evt) => {
    setEvent(evt);
    setSelectedSeats([]);
    setCheckoutData({ name: '', email: '', card: '', exp: '', cvc: '', addons: [] });
  }, []);

  const resetBooking = useCallback(() => {
    setEvent(null);
    setSelectedSeats([]);
    setCheckoutData({ name: '', email: '', card: '', exp: '', cvc: '', addons: [] });
  }, []);

  return (
    <BookingContext.Provider value={{ event, setEvent, selectedSeats, setSelectedSeats, checkoutData, setCheckoutData, startBooking, resetBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => useContext(BookingContext);

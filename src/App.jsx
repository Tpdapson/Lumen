import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import { CityProvider } from './context/CityContext';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import EventDetail from './pages/EventDetail';
import SeatSelect from './pages/SeatSelect';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import GetTickets from './pages/GetTickets';
import ThisWeek from './pages/ThisWeek';
import ForYou from './pages/ForYou';
import Host from './pages/Host';
import HostCreateEvent from './pages/HostCreateEvent';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Wishlist from './pages/Wishlist';
import FlowIndicator from './components/FlowIndicator';

const AUTH_PATHS = ['/sign-in', '/sign-up'];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppContent() {
  const { pathname } = useLocation();
  const isAuthPage = AUTH_PATHS.includes(pathname);
  return (
    <>
      <ScrollToTop />
      {!isAuthPage && <NavBar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events/:eventId" element={<EventDetail />} />
        <Route path="/events/:eventId/seats" element={<SeatSelect />} />
        <Route path="/events/:eventId/checkout" element={<Checkout />} />
        <Route path="/events/:eventId/confirm" element={<Confirmation />} />
        <Route path="/tickets" element={<GetTickets />} />
        <Route path="/this-week" element={<ThisWeek />} />
        <Route path="/for-you" element={<ForYou />} />
        <Route path="/host" element={<Host />} />
        <Route path="/host/create" element={<HostCreateEvent />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
      {!isAuthPage && <FlowIndicator />}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <CityProvider>
          <BookingProvider>
            <AppContent />
          </BookingProvider>
        </CityProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}

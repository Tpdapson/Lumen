import { relativeEventDate, getThisWeekDays } from '../utils/date';

export const EVENTS = [
  { id: 'midnight-bloom', title: 'Midnight Bloom', subtitle: 'A sensory concert', artist: 'Olafur Arnalds', category: 'Live music', date: relativeEventDate(28), time: '21:00', city: 'Berlin', venue: 'Funkhaus Saal 1', price: 68, img: 'https://images.unsplash.com/photo-1514533212735-5df27d970db0?w=1600&q=80&auto=format&fit=crop', tag: 'Selling fast', color: '#FF5B1F' },
  { id: 'analog-futures', title: 'Analog Futures', subtitle: 'Design + AI summit', artist: 'With Rams, Pentagram & more', category: 'Conference', date: relativeEventDate(47), time: '09:30', city: 'Copenhagen', venue: 'Industriens Hus', price: 240, img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80&auto=format&fit=crop', tag: 'Editor’s pick', color: '#1F2937' },
  { id: 'kitchen-language', title: 'Kitchen Language', subtitle: '12-course tasting', artist: 'Chef Inès Okafor', category: 'Dining', date: relativeEventDate(41), time: '19:00', city: 'Lisbon', venue: 'Atelier Rua', price: 185, img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80&auto=format&fit=crop', tag: 'Last 8 seats', color: '#7C2D12' },
  { id: 'basketball-league', title: 'Night League — Finals', subtitle: '3x3 streetball championship', artist: 'City vs. South', category: 'Sports', date: relativeEventDate(29), time: '20:00', city: 'Paris', venue: 'La Halle Pajol', price: 35, img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1600&q=80&auto=format&fit=crop', tag: 'New', color: '#0F172A' },
  { id: 'paper-moon', title: 'Paper Moon', subtitle: 'Immersive theatre', artist: 'Dir. Yuki Tanaka', category: 'Theatre', date: relativeEventDate(53), time: '20:30', city: 'London', venue: 'The Yard', price: 52, img: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=1600&q=80&auto=format&fit=crop', tag: 'Premiere', color: '#581C87' },
  { id: 'open-studio', title: 'Open Studio: Ceramics', subtitle: 'Half-day workshop', artist: 'Hosted by Clay Club', category: 'Workshop', date: relativeEventDate(35), time: '10:00', city: 'Amsterdam', venue: 'Noord Atelier', price: 45, img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1600&q=80&auto=format&fit=crop', tag: 'Small group', color: '#92400E' },
  { id: 'velvet', title: 'Velvet Frequencies', subtitle: 'Ambient electronic trio', artist: '', category: 'Live music', date: relativeEventDate(42), time: '22:00', city: 'Berlin', venue: 'Berghain Kantine', price: 55, img: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1600&q=80&auto=format&fit=crop', tag: 'New', color: '#1A1814' },
  { id: 'wine-canvas', title: 'Wine & Canvas', subtitle: 'Painting + natural wine', artist: '', category: 'Workshop', date: relativeEventDate(47), time: '18:30', city: 'Berlin', venue: 'Studio Kotti', price: 65, img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1600&q=80&auto=format&fit=crop', tag: 'Few left', color: '#92400E' },
  { id: 'dawn-hike', title: 'Dawn Ridge Walk', subtitle: 'Sunrise hike + breakfast', artist: '', category: 'Sports', date: relativeEventDate(50), time: '05:30', city: 'Amsterdam', venue: 'Vondelpark gate', price: 25, img: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?w=1600&q=80&auto=format&fit=crop', tag: 'Selling fast', color: '#0F172A' },
  { id: 'afrobeat-sunset', title: 'Afrobeat Sunset Sessions', subtitle: 'Live Afrobeats on the rooftop', artist: 'Tems & The Lagos Live Band', category: 'Live music', date: relativeEventDate(76), time: '20:00', city: 'Lagos', venue: 'Quilox Rooftop, Victoria Island, Lagos', price: 25000, img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=1600&q=80&auto=format&fit=crop', tag: 'Selling fast', color: '#FF5B1F' },
  { id: 'lagos-fashion-gala', title: 'Lagos Fashion Week Gala', subtitle: 'Runway showcase + after-party', artist: 'Lagos Fashion Collective', category: 'Theatre', date: relativeEventDate(84), time: '19:00', city: 'Lagos', venue: 'Federal Palace Hotel, Victoria Island, Lagos', price: 75000, img: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=1600&q=80&auto=format&fit=crop', tag: "Editor's pick", color: '#581C87' },
  { id: 'lekki-jollof-fest', title: 'Lekki Beach Jollof & Grill Festival', subtitle: 'Beachside cookout + live DJ', artist: 'Chef Ayo Adeyemi', category: 'Dining', date: relativeEventDate(92), time: '13:00', city: 'Lagos', venue: 'Landmark Beach, Lekki, Lagos', price: 15000, img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1600&q=80&auto=format&fit=crop', tag: 'New', color: '#7C2D12' },
  { id: 'naija-tech-summit', title: 'Naija Tech Summit', subtitle: 'Startups, AI & the future of fintech', artist: 'With Flutterwave, Paystack & more', category: 'Conference', date: relativeEventDate(96), time: '09:00', city: 'Lagos', venue: 'Eko Hotel Convention Centre, Victoria Island, Lagos', price: 120000, img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80&auto=format&fit=crop', tag: 'Popular', color: '#1F2937' },
  { id: 'lagos-city-marathon', title: 'Lagos City Marathon', subtitle: '10K & 21K street run', artist: 'Lagos Road Runners Club', category: 'Sports', date: relativeEventDate(105), time: '06:00', city: 'Lagos', venue: 'Muri Okunola Park, Victoria Island, Lagos', price: 10000, img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1600&q=80&auto=format&fit=crop', tag: 'New', color: '#0F172A' },
  { id: 'ankara-textile-workshop', title: 'Ankara & Adire Textile Workshop', subtitle: 'Hand-dyeing half-day masterclass', artist: 'Hosted by Adire Lab', category: 'Workshop', date: relativeEventDate(113), time: '11:00', city: 'Lagos', venue: 'Nike Art Gallery, Lekki, Lagos', price: 20000, img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1600&q=80&auto=format&fit=crop', tag: 'Small group', color: '#92400E' },
  { id: 'nordic-noir-nights', title: 'Nordic Noir Nights', subtitle: 'Live electronic + ambient set', artist: 'Lina Holm', category: 'Live music', date: relativeEventDate(63), time: '21:00', city: 'Copenhagen', venue: 'Vega Main Hall', price: 50, img: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=1600&q=80&auto=format&fit=crop', tag: 'New', color: '#1A1814' },
  { id: 'new-nordic-tasting', title: 'New Nordic Tasting Table', subtitle: '8-course chef\'s counter', artist: 'Chef Mette Krogh', category: 'Dining', date: relativeEventDate(69), time: '19:30', city: 'Copenhagen', venue: 'Noma Test Kitchen', price: 220, img: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1600&q=80&auto=format&fit=crop', tag: 'Few left', color: '#7C2D12' },
  { id: 'fado-vinho-evening', title: 'Fado & Vinho Evening', subtitle: 'Traditional fado + wine pairing', artist: 'Mariza Tribute Band', category: 'Live music', date: relativeEventDate(70), time: '20:30', city: 'Lisbon', venue: 'Lux Frágil', price: 38, img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1600&q=80&auto=format&fit=crop', tag: 'Selling fast', color: '#FF5B1F' },
  { id: 'azulejo-workshop', title: 'Azulejo Tile Painting', subtitle: 'Half-day ceramics masterclass', artist: 'Hosted by Cerâmica Lisboa', category: 'Workshop', date: relativeEventDate(71), time: '11:00', city: 'Lisbon', venue: 'Atelier Baixa', price: 40, img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format&fit=crop', tag: 'Small group', color: '#92400E' },
  { id: 'future-fashion-tech', title: 'Future of Fashion Tech', subtitle: 'Wearables + AI design summit', artist: 'With Balenciaga Labs', category: 'Conference', date: relativeEventDate(75), time: '09:00', city: 'Paris', venue: 'Station F', price: 180, img: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=1600&q=80&auto=format&fit=crop', tag: "Editor's pick", color: '#1F2937' },
  { id: 'cabaret-rouge', title: 'Cabaret Rouge', subtitle: 'Immersive cabaret theatre', artist: 'Compagnie Lumière', category: 'Theatre', date: relativeEventDate(83), time: '20:00', city: 'Paris', venue: 'Théâtre du Châtelet', price: 65, img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=80&auto=format&fit=crop', tag: 'Premiere', color: '#581C87' },
  { id: 'camden-underground', title: 'Camden Underground Sessions', subtitle: 'Indie + post-punk showcase', artist: 'Echo & The Static', category: 'Live music', date: relativeEventDate(56), time: '21:30', city: 'London', venue: 'The Electric Ballroom', price: 32, img: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1600&q=80&auto=format&fit=crop', tag: 'New', color: '#0F172A' },
  { id: 'fintech-horizons-london', title: 'FinTech Horizons London', subtitle: 'Banking, crypto & the next decade', artist: 'With Revolut, Monzo & more', category: 'Conference', date: relativeEventDate(81), time: '09:30', city: 'London', venue: 'Old Billingsgate', price: 210, img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1600&q=80&auto=format&fit=crop', tag: 'Popular', color: '#1F2937' },
  { id: 'canalside-rijsttafel', title: 'Canal-side Rijsttafel Night', subtitle: 'Indonesian-Dutch sharing feast', artist: 'Chef Wouter de Vries', category: 'Dining', date: relativeEventDate(62), time: '19:00', city: 'Amsterdam', venue: 'De Plantage', price: 75, img: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=1600&q=80&auto=format&fit=crop', tag: 'New', color: '#7C2D12' },
];

export const CATEGORIES = ['All', 'Live music', 'Conference', 'Dining', 'Sports', 'Theatre', 'Workshop'];
export const CITIES = ['All Cities', 'Berlin', 'Copenhagen', 'Lisbon', 'Paris', 'London', 'Amsterdam', 'Lagos'];
export const PRICE_RANGES = ['Any price', 'Under $50', '$50 — $100', '$100 — $200', 'Over $200'];
export const SORT_OPTIONS = ['Recommended', 'Price: Low → High', 'Price: High → Low', 'Date: Soonest', 'Popularity'];

export const INTERESTS = ['Live music', 'Dining', 'Theatre', 'Workshops', 'Conferences', 'Sports', 'Nightlife', 'Art'];

export const DAYS = getThisWeekDays();

export const SCHEDULE = [
  { day: 0, time: '19:00', eventId: 'paper-moon', highlight: false },
  { day: 1, time: '20:00', eventId: 'basketball-league', highlight: false },
  { day: 2, time: '21:00', eventId: 'midnight-bloom', highlight: true },
  { day: 3, time: '09:30', eventId: 'analog-futures', highlight: false },
  { day: 3, time: '19:00', eventId: 'kitchen-language', highlight: true },
  { day: 4, time: '21:00', eventId: 'midnight-bloom', highlight: false },
  { day: 4, time: '23:00', eventId: 'kiln-sessions', highlight: true },
  { day: 5, time: '10:00', eventId: 'open-studio', highlight: false },
  { day: 5, time: '19:30', eventId: 'kitchen-language', highlight: false },
  { day: 6, time: '20:00', eventId: 'paper-moon', highlight: false },
];

export const KILN_SESSION = { id: 'kiln-sessions', title: 'Kiln Sessions 05', subtitle: 'All-night warehouse party', artist: '', category: 'Music', date: relativeEventDate(0), time: '23:00', city: 'Berlin', venue: 'Tresor', price: 42, img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=1600&q=80&auto=format&fit=crop', tag: 'New', color: '#0F172A' };

export const UPCOMING = [
  { eventId: 'midnight-bloom', date: EVENTS.find((e) => e.id === 'midnight-bloom').date, seats: 'B4, B5', status: 'confirmed' },
  { eventId: 'kitchen-language', date: EVENTS.find((e) => e.id === 'kitchen-language').date, seats: 'Table 3', status: 'confirmed' },
];

export const COLLECTIONS = [
  {
    title: 'Because you loved Midnight Bloom',
    eventIds: ['midnight-bloom', 'paper-moon', 'velvet'],
  },
  {
    title: 'Your kind of night out',
    eventIds: ['kitchen-language', 'wine-canvas', 'analog-futures'],
  },
];

export const SAVED_EVENT_IDS = ['midnight-bloom', 'kitchen-language', 'paper-moon'];

export const TRENDING_IDS = ['midnight-bloom', 'kitchen-language', 'paper-moon'];

import { createSlice } from '@reduxjs/toolkit';

interface Destination {
  id: string;
  name: string;
  nameEn: string;
  country: string;
  countryEn: string;
  code: string;
  image: string;
  price: number;
  flightTime: string;
  population: string;
  currency: string;
  bestTime: string;
  bestTimeEn: string;
  description: string;
  descriptionEn: string;
  famousPlaces: string[];
  famousPlacesEn: string[];
  rating: number;
  featured: boolean;
}

interface DestinationState {
  destinations: Destination[];
  selectedDestination: Destination | null;
  loading: boolean;
  error: string | null;
}

const mockDestinations: Destination[] = [
  {
    id: '1',
    name: 'Moskva',
    nameEn: 'Moscow',
    country: 'Rossiya',
    countryEn: 'Russia',
    code: 'SVO',
    image: 'https://images.pexels.com/photos/753339/pexels-photo-753339.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 450,
    flightTime: '4h 15m',
    population: '12.5 mln',
    currency: 'RUB',
    bestTime: 'May-Sentabr',
    bestTimeEn: 'May-September',
    description: 'Rossiyaning poytaxti va eng katta shahri',
    descriptionEn: 'Capital and largest city of Russia',
    famousPlaces: ['Qizil maydon', 'Kreml', 'Bolshoy teatr', 'Moskva daryosi'],
    famousPlacesEn: ['Red Square', 'Kremlin', 'Bolshoi Theatre', 'Moscow River'],
    rating: 4.8,
    featured: true
  },
  {
    id: '2',
    name: 'Istanbul',
    nameEn: 'Istanbul',
    country: 'Turkiya',
    countryEn: 'Turkey',
    code: 'IST',
    image: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 380,
    flightTime: '5h 10m',
    population: '15.8 mln',
    currency: 'TRY',
    bestTime: 'Aprel-Oktyabr',
    bestTimeEn: 'April-October',
    description: 'Yevropa va Osiyoning chegara shahari',
    descriptionEn: 'The bridge between Europe and Asia',
    famousPlaces: ['Ayasofya', 'Sultanahmet masjidi', 'Bosfor bo\'g\'izi', 'Katta bazar'],
    famousPlacesEn: ['Hagia Sophia', 'Blue Mosque', 'Bosphorus', 'Grand Bazaar'],
    rating: 4.9,
    featured: true
  },
  {
    id: '3',
    name: 'Frankfurt',
    nameEn: 'Frankfurt',
    country: 'Germaniya',
    countryEn: 'Germany',
    code: 'FRA',
    image: 'https://images.pexels.com/photos/161901/paris-sunset-france-monument-161901.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 520,
    flightTime: '6h 35m',
    population: '750k',
    currency: 'EUR',
    bestTime: 'May-Sentyabr',
    bestTimeEn: 'May-September',
    description: 'Germaniyaning moliyaviy markazi',
    descriptionEn: 'Financial center of Germany',
    famousPlaces: ['Romerberg', 'Main daryosi', 'Palmengarten', 'Alte Oper'],
    famousPlacesEn: ['Romerberg', 'River Main', 'Palmengarten', 'Alte Oper'],
    rating: 4.6,
    featured: true
  },
  {
    id: '4',
    name: 'New York',
    nameEn: 'New York',
    country: 'AQSh',
    countryEn: 'USA',
    code: 'JFK',
    image: 'https://images.pexels.com/photos/290386/pexels-photo-290386.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 850,
    flightTime: '13h 20m',
    population: '8.3 mln',
    currency: 'USD',
    bestTime: 'Aprel-Oktyabr',
    bestTimeEn: 'April-October',
    description: 'Dunyoning moliyaviy va madaniy markazi',
    descriptionEn: 'Financial and cultural center of the world',
    famousPlaces: ['Times Square', 'Ozodlik haykali', 'Central Park', 'Empire State'],
    famousPlacesEn: ['Times Square', 'Statue of Liberty', 'Central Park', 'Empire State'],
    rating: 4.7,
    featured: true
  },
  {
    id: '5',
    name: 'London',
    nameEn: 'London',
    country: 'Angliya',
    countryEn: 'England',
    code: 'LHR',
    image: 'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 580,
    flightTime: '7h 25m',
    population: '9.0 mln',
    currency: 'GBP',
    bestTime: 'May-Sentyabr',
    bestTimeEn: 'May-September',
    description: 'Buyuk Britaniyaning poytaxti',
    descriptionEn: 'Capital of Great Britain',
    famousPlaces: ['Big Ben', 'Bukingem saroyi', 'London ko\'zi', 'Thames daryosi'],
    famousPlacesEn: ['Big Ben', 'Buckingham Palace', 'London Eye', 'Thames River'],
    rating: 4.8,
    featured: true
  },
  {
    id: '6',
    name: 'Dubay',
    nameEn: 'Dubai',
    country: 'BAA',
    countryEn: 'UAE',
    code: 'DXB',
    image: 'https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 420,
    flightTime: '4h 45m',
    population: '3.5 mln',
    currency: 'AED',
    bestTime: 'Noyabr-Mart',
    bestTimeEn: 'November-March',
    description: 'Zamonaviy arxitektura va hashamatning markazi',
    descriptionEn: 'Center of modern architecture and luxury',
    famousPlaces: ['Burj Khalifa', 'Burj Al Arab', 'Palm Jumeirah', 'Dubai Mall'],
    famousPlacesEn: ['Burj Khalifa', 'Burj Al Arab', 'Palm Jumeirah', 'Dubai Mall'],
    rating: 4.9,
    featured: true
  }
];

const initialState: DestinationState = {
  destinations: mockDestinations,
  selectedDestination: null,
  loading: false,
  error: null,
};

const destinationSlice = createSlice({
  name: 'destination',
  initialState,
  reducers: {
    setSelectedDestination: (state, action) => {
      state.selectedDestination = action.payload;
    },
    clearSelectedDestination: (state) => {
      state.selectedDestination = null;
    },
  },
});

export const { setSelectedDestination, clearSelectedDestination } = destinationSlice.actions;
export default destinationSlice.reducer;
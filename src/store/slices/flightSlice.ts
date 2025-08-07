import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  from: string;
  to: string;
  fromCode: string;
  toCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  currency: string;
  aircraft: string;
  stops: number;
  availableSeats: number;
  class: 'economy' | 'business' | 'first';
}

export interface FlightSearchParams {
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  class: string;
  tripType: 'oneWay' | 'roundTrip';
}

interface FlightState {
  flights: Flight[];
  searchParams: FlightSearchParams | null;
  selectedFlight: Flight | null;
  loading: boolean;
  error: string | null;
  bookingHistory: Flight[];
}

const initialState: FlightState = {
  flights: [],
  searchParams: null,
  selectedFlight: null,
  loading: false,
  error: null,
  bookingHistory: [],
};

// Mock flight data
const mockFlights: Flight[] = [
  {
    id: '1',
    airline: 'Uzbekistan Airways',
    flightNumber: 'HY-101',
    from: 'Toshkent',
    to: 'Moskva',
    fromCode: 'TAS',
    toCode: 'SVO',
    departureTime: '08:30',
    arrivalTime: '11:45',
    duration: '4h 15m',
    price: 450,
    currency: 'USD',
    aircraft: 'Boeing 767-300',
    stops: 0,
    availableSeats: 120,
    class: 'economy'
  },
  {
    id: '2',
    airline: 'Uzbekistan Airways',
    flightNumber: 'HY-205',
    from: 'Toshkent',
    to: 'Istanbul',
    fromCode: 'TAS',
    toCode: 'IST',
    departureTime: '14:20',
    arrivalTime: '17:30',
    duration: '5h 10m',
    price: 380,
    currency: 'USD',
    aircraft: 'Airbus A320neo',
    stops: 0,
    availableSeats: 85,
    class: 'economy'
  },
  {
    id: '3',
    airline: 'Uzbekistan Airways',
    flightNumber: 'HY-301',
    from: 'Toshkent',
    to: 'Frankfurt',
    fromCode: 'TAS',
    toCode: 'FRA',
    departureTime: '16:45',
    arrivalTime: '19:20',
    duration: '6h 35m',
    price: 520,
    currency: 'USD',
    aircraft: 'Boeing 787-8',
    stops: 0,
    availableSeats: 95,
    class: 'economy'
  },
  {
    id: '4',
    airline: 'Uzbekistan Airways',
    flightNumber: 'HY-401',
    from: 'Toshkent',
    to: 'New York',
    fromCode: 'TAS',
    toCode: 'JFK',
    departureTime: '22:10',
    arrivalTime: '06:30+1',
    duration: '13h 20m',
    price: 850,
    currency: 'USD',
    aircraft: 'Boeing 787-9',
    stops: 0,
    availableSeats: 45,
    class: 'economy'
  },
];

export const searchFlights = createAsyncThunk(
  'flight/searchFlights',
  async (searchParams: FlightSearchParams) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Filter flights based on search params
    let filteredFlights = mockFlights;
    
    if (searchParams.from && searchParams.to) {
      filteredFlights = mockFlights.filter(flight => 
        flight.from.toLowerCase().includes(searchParams.from.toLowerCase()) ||
        flight.fromCode.toLowerCase().includes(searchParams.from.toLowerCase()) ||
        flight.to.toLowerCase().includes(searchParams.to.toLowerCase()) ||
        flight.toCode.toLowerCase().includes(searchParams.to.toLowerCase())
      );
    }
    
    return { flights: filteredFlights, searchParams };
  }
);

export const bookFlight = createAsyncThunk(
  'flight/bookFlight',
  async (flight: Flight) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return flight;
  }
);

const flightSlice = createSlice({
  name: 'flight',
  initialState,
  reducers: {
    setSelectedFlight: (state, action: PayloadAction<Flight>) => {
      state.selectedFlight = action.payload;
    },
    clearSelectedFlight: (state) => {
      state.selectedFlight = null;
    },
    clearFlights: (state) => {
      state.flights = [];
      state.searchParams = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchFlights.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchFlights.fulfilled, (state, action) => {
        state.loading = false;
        state.flights = action.payload.flights;
        state.searchParams = action.payload.searchParams;
      })
      .addCase(searchFlights.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Flight search failed';
      })
      .addCase(bookFlight.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(bookFlight.fulfilled, (state, action) => {
        state.loading = false;
        state.bookingHistory.push(action.payload);
      })
      .addCase(bookFlight.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Flight booking failed';
      });
  },
});

export const {
  setSelectedFlight,
  clearSelectedFlight,
  clearFlights,
  clearError,
} = flightSlice.actions;

export default flightSlice.reducer;
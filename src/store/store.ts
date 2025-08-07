import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import languageReducer from './slices/languageSlice';
import flightReducer from './slices/flightSlice';
import newsReducer from './slices/newsSlice';
import authReducer from './slices/authSlice';
import destinationReducer from './slices/destinationSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    language: languageReducer,
    flight: flightReducer,
    news: newsReducer,
    auth: authReducer,
    destination: destinationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
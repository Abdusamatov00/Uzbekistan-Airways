import { createSlice } from '@reduxjs/toolkit';

interface LanguageState {
  language: 'uz' | 'en';
}

const initialState: LanguageState = {
  language: (localStorage.getItem('language') as 'uz' | 'en') || 'uz',
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    toggleLanguage: (state) => {
      state.language = state.language === 'uz' ? 'en' : 'uz';
      localStorage.setItem('language', state.language);
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
      localStorage.setItem('language', state.language);
    },
  },
});

export const { toggleLanguage, setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
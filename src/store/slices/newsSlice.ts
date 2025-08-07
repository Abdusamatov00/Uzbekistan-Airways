import { createSlice } from '@reduxjs/toolkit';

interface NewsItem {
  id: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  content: string;
  contentEn: string;
  image: string;
  author: string;
  date: string;
  category: string;
  categoryEn: string;
  readTime: string;
}

interface NewsState {
  news: NewsItem[];
  selectedNews: NewsItem | null;
  loading: boolean;
  error: string | null;
}

const mockNews: NewsItem[] = [
  {
    id: '1',
    title: "Yangi yo'nalishlar: Toshkent-Dubay reyslar soni ko'paytirildi",
    titleEn: "New routes: Tashkent-Dubai flights increased",
    excerpt: "O'zbekiston Havo yo'llari Toshkent-Dubay yo'nalishi bo'yicha haftalik reys sonini 7 tagacha ko'paytirdi...",
    excerptEn: "Uzbekistan Airways has increased weekly flights on the Tashkent-Dubai route to 7...",
    content: "O'zbekiston Havo yo'llari Toshkent-Dubay yo'nalishi bo'yicha haftalik reys sonini 7 tagacha ko'paytirdi. Bu qaror yo'lovchilar orasidagi yuqori talabga javob berish maqsadida qabul qilindi. Yangi jadval asosan biznes sayohatchilar va turist reja uyg'unlikda ishlab chiqilgan.",
    contentEn: "Uzbekistan Airways has increased weekly flights on the Tashkent-Dubai route to 7. This decision was made to respond to high demand among passengers. The new schedule was developed primarily with business travelers and tourists in mind.",
    image: "https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Aziz Karimov",
    date: "2025-01-15",
    category: "Yo'nalishlar",
    categoryEn: "Routes",
    readTime: "3 min"
  },
  {
    id: '2',
    title: "Yangi Boeing 787 samolyotlari flotga qo'shildi",
    titleEn: "New Boeing 787 aircraft added to fleet",
    excerpt: "Kompaniya 3 ta yangi Boeing 787-9 samolyotini xarid qildi, ular uzoq masofali parvozlarda ishlatiladi...",
    excerptEn: "The company has purchased 3 new Boeing 787-9 aircraft for use on long-haul flights...",
    content: "O'zbekiston Havo yo'llari 3 ta yangi Boeing 787-9 samolyotini xarid qildi. Bu zamonaviy samolyotlar yo'lovchilarga yuqori qulaylik va xavfsizlikni ta'minlaydi. Yangi samolyotlar asosan Yevropa va AQSH yo'nalishlarida ishlatiladi.",
    contentEn: "Uzbekistan Airways has purchased 3 new Boeing 787-9 aircraft. These modern aircraft provide high comfort and safety for passengers. The new aircraft will be used primarily on European and US routes.",
    image: "https://images.pexels.com/photos/1309644/pexels-photo-1309644.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Malika Tursunova",
    date: "2025-01-12",
    category: "Flot",
    categoryEn: "Fleet",
    readTime: "4 min"
  },
  {
    id: '3',
    title: "Yozgi fasl uchun maxsus chegirmalar e'lon qilindi",
    titleEn: "Special discounts announced for summer season",
    excerpt: "30 martdan 30 sentyabrgacha bo'lgan davr uchun barcha yo'nalishlar bo'yicha 25% gacha chegirma...",
    excerptEn: "Up to 25% discount on all destinations from March 30 to September 30...",
    content: "O'zbekiston Havo yo'llari yozgi sayohat faslini nishonlash uchun barcha yo'nalishlar bo'yicha katta chegirmalar e'lon qildi. Chegirmalar 30 martdan boshlab amal qila boshlaydi va sentyabr oxirigacha davom etadi.",
    contentEn: "Uzbekistan Airways has announced major discounts on all destinations to mark the summer travel season. Discounts will start on March 30 and continue until the end of September.",
    image: "https://images.pexels.com/photos/1430818/pexels-photo-1430818.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Jamshid Rakhmatov",
    date: "2025-01-10",
    category: "Aksiya",
    categoryEn: "Promotion",
    readTime: "2 min"
  }
];

const initialState: NewsState = {
  news: mockNews,
  selectedNews: null,
  loading: false,
  error: null,
};

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    setSelectedNews: (state, action) => {
      state.selectedNews = action.payload;
    },
    clearSelectedNews: (state) => {
      state.selectedNews = null;
    },
  },
});

export const { setSelectedNews, clearSelectedNews } = newsSlice.actions;
export default newsSlice.reducer;
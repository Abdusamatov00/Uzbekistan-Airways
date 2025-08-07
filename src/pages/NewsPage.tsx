import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { setSelectedNews, clearSelectedNews } from '../store/slices/newsSlice';
import { useTranslation } from '../hooks/useTranslation';
import { 
  Calendar, 
  Clock, 
  User, 
  Search, 
  Filter,
  ArrowRight,
  X,
  Share2,
  BookOpen,
  Tag
} from 'lucide-react';

const NewsPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { news, selectedNews } = useSelector((state: RootState) => state.news);
  const { language } = useSelector((state: RootState) => state.language);
  const { t } = useTranslation();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Get unique categories
  const categories = Array.from(new Set(news.map(item => 
    language === 'uz' ? item.category : item.categoryEn
  )));

  // Filter news
  const filteredNews = news.filter(item => {
    const matchesSearch = (language === 'uz' ? item.title : item.titleEn)
      .toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
      (language === 'uz' ? item.category : item.categoryEn) === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleNewsClick = (newsItem: any) => {
    dispatch(setSelectedNews(newsItem));
  };

  const closeModal = () => {
    dispatch(clearSelectedNews());
  };

  const handleShare = (newsItem: any) => {
    if (navigator.share) {
      navigator.share({
        title: language === 'uz' ? newsItem.title : newsItem.titleEn,
        text: language === 'uz' ? newsItem.excerpt : newsItem.excerptEn,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <BookOpen className="w-10 h-10" />
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            {t('news.title')}
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            {t('news.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Search */}
            <div className="relative col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Yangilik qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">Barcha kategoriyalar</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Info */}
          <div className="mt-4 text-center">
            <span className="text-gray-600 dark:text-gray-400">
              {filteredNews.length} yangilik topildi
            </span>
          </div>
        </div>

        {/* Featured News */}
        {filteredNews.length > 0 && (
          <div className="mb-12">
            <div
              onClick={() => handleNewsClick(filteredNews[0])}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Image */}
                <div className="relative h-64 lg:h-80">
                  <img
                    src={filteredNews[0].image}
                    alt={language === 'uz' ? filteredNews[0].title : filteredNews[0].titleEn}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      FEATURED
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12">
                  {/* Meta */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(filteredNews[0].date).toLocaleDateString('uz-UZ')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Tag className="w-4 h-4" />
                      <span>{language === 'uz' ? filteredNews[0].category : filteredNews[0].categoryEn}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {language === 'uz' ? filteredNews[0].title : filteredNews[0].titleEn}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
                    {language === 'uz' ? filteredNews[0].excerpt : filteredNews[0].excerptEn}
                  </p>

                  {/* Author & Read Time */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{filteredNews[0].author}</span>
                    </div>
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold">
                      <Clock className="w-4 h-4" />
                      <span>{filteredNews[0].readTime}</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.slice(1).map((newsItem) => (
            <article
              key={newsItem.id}
              onClick={() => handleNewsClick(newsItem)}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={newsItem.image}
                  alt={language === 'uz' ? newsItem.title : newsItem.titleEn}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Category */}
                <div className="absolute top-4 left-4">
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {language === 'uz' ? newsItem.category : newsItem.categoryEn}
                  </span>
                </div>

                {/* Read Time */}
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {newsItem.readTime}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(newsItem.date).toLocaleDateString('uz-UZ')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{newsItem.author}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {language === 'uz' ? newsItem.title : newsItem.titleEn}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
                  {language === 'uz' ? newsItem.excerpt : newsItem.excerptEn}
                </p>

                {/* Read More */}
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                    {t('news.readMore')}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare(newsItem);
                    }}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <Share2 className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* News Detail Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="relative h-64 lg:h-80">
              <img
                src={selectedNews.image}
                alt={language === 'uz' ? selectedNews.title : selectedNews.titleEn}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-900" />
              </button>

              {/* Category */}
              <div className="absolute top-4 left-4">
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded-full font-medium">
                  {language === 'uz' ? selectedNews.category : selectedNews.categoryEn}
                </span>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-2xl lg:text-4xl font-bold text-white mb-2">
                  {language === 'uz' ? selectedNews.title : selectedNews.titleEn}
                </h1>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Calendar className="w-5 h-5" />
                  <span>{new Date(selectedNews.date).toLocaleDateString('uz-UZ')}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <User className="w-5 h-5" />
                  <span>{selectedNews.author}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Clock className="w-5 h-5" />
                  <span>{selectedNews.readTime} o'qish</span>
                </div>
                <button
                  onClick={() => handleShare(selectedNews)}
                  className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 px-3 py-1 rounded-lg transition-colors ml-auto"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Ulashish</span>
                </button>
              </div>

              {/* Content */}
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                  {language === 'uz' ? selectedNews.excerpt : selectedNews.excerptEn}
                </p>
                
                <div className="text-gray-800 dark:text-gray-200 leading-relaxed">
                  {(language === 'uz' ? selectedNews.content : selectedNews.contentEn)
                    .split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => handleShare(selectedNews)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Ulashish
                </button>
                <button
                  onClick={closeModal}
                  className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Yopish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsPage;
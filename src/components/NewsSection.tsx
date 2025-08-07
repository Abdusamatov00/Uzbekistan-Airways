import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState, AppDispatch } from '../store/store';
import { setSelectedNews } from '../store/slices/newsSlice';
import { useTranslation } from '../hooks/useTranslation';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';

const NewsSection: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { news } = useSelector((state: RootState) => state.news);
  const { language } = useSelector((state: RootState) => state.language);
  const { t } = useTranslation();

  const latestNews = news.slice(0, 3);

  const handleNewsClick = (newsItem: any) => {
    dispatch(setSelectedNews(newsItem));
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('news.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            {t('news.subtitle')}
          </p>
          <Link
            to="/news"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all"
          >
            Barcha yangiliklar
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestNews.map((newsItem) => (
            <article
              key={newsItem.id}
              onClick={() => handleNewsClick(newsItem)}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer overflow-hidden group"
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
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
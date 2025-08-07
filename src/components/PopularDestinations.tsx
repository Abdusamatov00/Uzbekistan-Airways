import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState, AppDispatch } from '../store/store';
import { setSelectedDestination } from '../store/slices/destinationSlice';
import { useTranslation } from '../hooks/useTranslation';
import { MapPin, Clock, Users, Star, ArrowRight } from 'lucide-react';

const PopularDestinations: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { destinations } = useSelector((state: RootState) => state.destination);
  const { language } = useSelector((state: RootState) => state.language);
  const { t } = useTranslation();

  const featuredDestinations = destinations.filter(dest => dest.featured).slice(0, 6);

  const handleDestinationClick = (destination: any) => {
    dispatch(setSelectedDestination(destination));
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('destinations.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            {t('destinations.subtitle')}
          </p>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all"
          >
            {t('destinations.viewAll')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.map((destination) => (
            <div
              key={destination.id}
              onClick={() => handleDestinationClick(destination)}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.image}
                  alt={language === 'uz' ? destination.name : destination.nameEn}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-semibold text-gray-900">
                    {destination.rating}
                  </span>
                </div>

                {/* Price */}
                <div className="absolute bottom-4 left-4">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded-full">
                    <span className="text-sm">{t('destinations.from')}</span>
                    <span className="text-lg font-bold ml-1">${destination.price}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {language === 'uz' ? destination.name : destination.nameEn}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {language === 'uz' ? destination.country : destination.countryEn}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {destination.code}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{destination.flightTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Users className="w-4 h-4" />
                    <span>{destination.population}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{destination.currency}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Star className="w-4 h-4" />
                    <span>{language === 'uz' ? destination.bestTime : destination.bestTimeEn}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {language === 'uz' ? destination.description : destination.descriptionEn}
                </p>

                {/* Famous Places */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    {t('destinations.famousPlaces')}:
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {(language === 'uz' ? destination.famousPlaces : destination.famousPlacesEn)
                      .slice(0, 2).map((place, index) => (
                      <span
                        key={index}
                        className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs px-2 py-1 rounded-full"
                      >
                        {place}
                      </span>
                    ))}
                    {destination.famousPlaces.length > 2 && (
                      <span className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1">
                        +{destination.famousPlaces.length - 2} ko'proq
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {t('destinations.learnMore')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
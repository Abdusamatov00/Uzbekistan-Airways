import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { setSelectedDestination } from '../store/slices/destinationSlice';
import { useTranslation } from '../hooks/useTranslation';
import { 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  Plane,
  Search,
  Filter,
  X,
  Calendar,
  DollarSign
} from 'lucide-react';

const DestinationsPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { destinations, selectedDestination } = useSelector((state: RootState) => state.destination);
  const { language } = useSelector((state: RootState) => state.language);
  const { t } = useTranslation();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('name');

  // Filter and sort destinations
  const filteredDestinations = destinations
    .filter(dest => {
      const matchesSearch = (language === 'uz' ? dest.name : dest.nameEn)
        .toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = dest.price >= priceRange[0] && dest.price <= priceRange[1];
      return matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          const nameA = language === 'uz' ? a.name : a.nameEn;
          const nameB = language === 'uz' ? b.name : b.nameEn;
          return nameA.localeCompare(nameB);
      }
    });

  const handleDestinationClick = (destination: any) => {
    dispatch(setSelectedDestination(destination));
  };

  const closeModal = () => {
    dispatch(setSelectedDestination(null));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <MapPin className="w-10 h-10" />
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            {t('destinations.title')}
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            {t('destinations.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('common.search') + "..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Narx oralig'i ($)
              </label>
              <select
                value={`${priceRange[0]}-${priceRange[1]}`}
                onChange={(e) => {
                  const [min, max] = e.target.value.split('-').map(Number);
                  setPriceRange([min, max]);
                }}
                className="w-full py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="0-1000">Barchasi</option>
                <option value="0-400">$0 - $400</option>
                <option value="400-600">$400 - $600</option>
                <option value="600-800">$600 - $800</option>
                <option value="800-1000">$800+</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Saralash
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="name">Nomi bo'yicha</option>
                <option value="price">Narx bo'yicha</option>
                <option value="rating">Reyting bo'yicha</option>
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {filteredDestinations.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  yo'nalish topildi
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination) => (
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
                  <span className="text-sm font-semibold text-gray-900">{destination.rating}</span>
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

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{destination.flightTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Users className="w-4 h-4" />
                    <span>{destination.population}</span>
                  </div>
                </div>

                {/* Famous Places Preview */}
                <div className="mb-4">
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

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="relative h-64 lg:h-80">
              <img
                src={selectedDestination.image}
                alt={language === 'uz' ? selectedDestination.name : selectedDestination.nameEn}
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

              {/* Title Overlay */}
              <div className="absolute bottom-6 left-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  {language === 'uz' ? selectedDestination.name : selectedDestination.nameEn}
                </h2>
                <p className="text-xl text-blue-100">
                  {language === 'uz' ? selectedDestination.country : selectedDestination.countryEn}
                </p>
              </div>

              {/* Price */}
              <div className="absolute bottom-6 right-6">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-full">
                  <span className="text-sm">{t('destinations.from')}</span>
                  <span className="text-2xl font-bold ml-2">${selectedDestination.price}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900 dark:text-white">{selectedDestination.flightTime}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('destinations.flightTime')}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900 dark:text-white">{selectedDestination.population}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('destinations.population')}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <DollarSign className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900 dark:text-white">{selectedDestination.currency}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('destinations.currency')}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {language === 'uz' ? selectedDestination.bestTime : selectedDestination.bestTimeEn}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('destinations.bestTime')}</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Tavsif</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {language === 'uz' ? selectedDestination.description : selectedDestination.descriptionEn}
                </p>
              </div>

              {/* Famous Places */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {t('destinations.famousPlaces')}
                </h3>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {(language === 'uz' ? selectedDestination.famousPlaces : selectedDestination.famousPlacesEn)
                    .map((place, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-lg text-center font-medium"
                    >
                      {place}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="flex gap-4">
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2">
                  <Plane className="w-5 h-5" />
                  {t('destinations.bookFlight')}
                </button>
                <button
                  onClick={closeModal}
                  className="px-6 py-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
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

export default DestinationsPage;
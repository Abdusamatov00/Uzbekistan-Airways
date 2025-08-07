import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store';
import { searchFlights, FlightSearchParams } from '../store/slices/flightSlice';
import { useTranslation } from '../hooks/useTranslation';
import { Search, MapPin, Calendar, Users, Plane } from 'lucide-react';
import toast from 'react-hot-toast';

const FlightSearchForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  
  const [searchParams, setSearchParams] = useState<FlightSearchParams>({
    from: '',
    to: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
    class: 'economy',
    tripType: 'oneWay'
  });

  const [isLoading, setIsLoading] = useState(false);

  const cities = [
    { code: 'TAS', name: 'Toshkent', nameEn: 'Tashkent' },
    { code: 'SVO', name: 'Moskva', nameEn: 'Moscow' },
    { code: 'IST', name: 'Istanbul', nameEn: 'Istanbul' },
    { code: 'FRA', name: 'Frankfurt', nameEn: 'Frankfurt' },
    { code: 'JFK', name: 'New York', nameEn: 'New York' },
    { code: 'LHR', name: 'London', nameEn: 'London' },
    { code: 'CDG', name: 'Parij', nameEn: 'Paris' },
    { code: 'DXB', name: 'Dubay', nameEn: 'Dubai' },
  ];

  const handleInputChange = (field: keyof FlightSearchParams, value: string | number) => {
    setSearchParams(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchParams.from || !searchParams.to || !searchParams.departureDate) {
      toast.error(t('flightSearch.fillRequired'));
      return;
    }

    setIsLoading(true);
    try {
      await dispatch(searchFlights(searchParams)).unwrap();
      toast.success(t('flightSearch.searchSuccess'));
    } catch (error) {
      toast.error(t('flightSearch.searchError'));
    } finally {
      setIsLoading(false);
    }
  };

  const swapCities = () => {
    setSearchParams(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 lg:p-8 mx-4 lg:mx-0">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-xl">
          <Search className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t('flightSearch.title')}
        </h2>
      </div>

      {/* Trip Type Selection */}
      <div className="flex gap-4 mb-6">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="oneWay"
            checked={searchParams.tripType === 'oneWay'}
            onChange={(e) => handleInputChange('tripType', e.target.value)}
            className="sr-only"
          />
          <div className={`px-4 py-2 rounded-lg border-2 transition-all ${
            searchParams.tripType === 'oneWay'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
          }`}>
            {t('flightSearch.oneWay')}
          </div>
        </label>
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="roundTrip"
            checked={searchParams.tripType === 'roundTrip'}
            onChange={(e) => handleInputChange('tripType', e.target.value)}
            className="sr-only"
          />
          <div className={`px-4 py-2 rounded-lg border-2 transition-all ${
            searchParams.tripType === 'roundTrip'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
          }`}>
            {t('flightSearch.roundTrip')}
          </div>
        </label>
      </div>

      <form onSubmit={handleSearch} className="space-y-6">
        {/* From/To Cities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('flightSearch.from')}
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={searchParams.from}
                onChange={(e) => handleInputChange('from', e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              >
                <option value="">{t('flightSearch.selectCity')}</option>
                {cities.map((city) => (
                  <option key={city.code} value={city.name}>
                    {city.name} ({city.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('flightSearch.to')}
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={searchParams.to}
                onChange={(e) => handleInputChange('to', e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              >
                <option value="">{t('flightSearch.selectCity')}</option>
                {cities.map((city) => (
                  <option key={city.code} value={city.name}>
                    {city.name} ({city.code})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={swapCities}
                className="absolute -left-6 top-1/2 transform -translate-y-1/2 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow-lg transition-all hidden lg:block"
              >
                <Plane className="w-4 h-4 rotate-90" />
              </button>
            </div>
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('flightSearch.departureDate')}
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="date"
                value={searchParams.departureDate}
                onChange={(e) => handleInputChange('departureDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>
          </div>

          {searchParams.tripType === 'roundTrip' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('flightSearch.returnDate')}
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="date"
                  value={searchParams.returnDate || ''}
                  onChange={(e) => handleInputChange('returnDate', e.target.value)}
                  min={searchParams.departureDate || new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          )}
        </div>

        {/* Passengers and Class */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('flightSearch.passengers')}
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={searchParams.passengers}
                onChange={(e) => handleInputChange('passengers', parseInt(e.target.value))}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} {t('flightSearch.passenger')}{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('flightSearch.class')}
            </label>
            <select
              value={searchParams.class}
              onChange={(e) => handleInputChange('class', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="economy">{t('flightSearch.economy')}</option>
              <option value="business">{t('flightSearch.business')}</option>
              <option value="first">{t('flightSearch.first')}</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              {t('flightSearch.searching')}
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              {t('flightSearch.searchFlights')}
            </div>
          )}
        </button>
      </form>
    </div>
  );
};

export default FlightSearchForm;
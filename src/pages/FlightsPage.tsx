import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import FlightSearchForm from '../components/FlightSearchForm';
import FlightResults from '../components/FlightResults';
import { Plane, MapPin, Clock, Star } from 'lucide-react';

const FlightsPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full animate-pulse"></div>
          <div className="absolute top-32 right-20 w-12 h-12 border border-white/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/3 w-16 h-16 border border-white/20 rounded-full animate-ping"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <Plane className="w-10 h-10" />
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            {t('flightSearch.title')}
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="flex items-center justify-center gap-3 text-blue-100">
              <MapPin className="w-6 h-6" />
              <span>{t('hero.destinations')}</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-blue-100">
              <Clock className="w-6 h-6" />
              <span>{t('hero.experience')}</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-blue-100">
              <Star className="w-6 h-6" />
              <span>{t('hero.satisfaction')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="relative -mt-16 z-10 max-w-6xl mx-auto px-4">
        <FlightSearchForm />
      </div>

      {/* Results Section */}
      <FlightResults />

      {/* Features Section */}
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Uzbekistan Airways?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Experience the best in flight services with our premium offerings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
                <Plane className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Modern Fleet
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our modern aircraft ensure safety, comfort, and efficiency on every journey.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Premium Service
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Exceptional service and hospitality that makes your journey memorable.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                On-Time Performance
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Reliable schedules and punctual departures to get you there on time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightsPage;
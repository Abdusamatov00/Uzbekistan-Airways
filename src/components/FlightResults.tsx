import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { bookFlight, setSelectedFlight } from '../store/slices/flightSlice';
import { useTranslation } from '../hooks/useTranslation';
import { Plane, Clock, MapPin, Users, CreditCard, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const FlightResults: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { flights, loading, searchParams } = useSelector((state: RootState) => state.flight);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { t } = useTranslation();

  const handleBookFlight = async (flight: any) => {
    if (!isAuthenticated) {
      toast.error(t('flight.loginRequired'));
      return;
    }

    try {
      await dispatch(bookFlight(flight)).unwrap();
      toast.success(t('flight.bookingSuccess'));
    } catch (error) {
      toast.error(t('flight.bookingError'));
    }
  };

  const handleFlightSelect = (flight: any) => {
    dispatch(setSelectedFlight(flight));
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-4 text-lg text-gray-600 dark:text-gray-300">
              {t('flight.searching')}...
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (!flights.length && searchParams) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plane className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {t('flight.noResults')}
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            {t('flight.tryDifferentSearch')}
          </p>
        </div>
      </div>
    );
  }

  if (!searchParams) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t('flight.results')} - {searchParams.from} → {searchParams.to}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          {flights.length} {t('flight.flightsFound')} • {searchParams.passengers} {t('flight.passengers')}
        </p>
      </div>

      <div className="space-y-6">
        {flights.map((flight) => (
          <div
            key={flight.id}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
          >
            <div className="p-6">
              {/* Flight Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
                    <Plane className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                      {flight.airline}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {flight.flightNumber} • {flight.aircraft}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    ${flight.price}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {t('flight.perPerson')}
                  </div>
                </div>
              </div>

              {/* Flight Route */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {flight.departureTime}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {flight.from} ({flight.fromCode})
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="flex items-center gap-2 text-gray-400">
                    <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                    <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
                    <Plane className="w-4 h-4" />
                    <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                  </div>
                  <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {flight.duration}
                  </div>
                  <div className="text-xs text-gray-500">
                    {flight.stops === 0 ? t('flight.direct') : `${flight.stops} ${t('flight.stops')}`}
                  </div>
                </div>

                <div className="flex items-center gap-4 justify-end">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {flight.arrivalTime}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {flight.to} ({flight.toCode})
                    </div>
                  </div>
                </div>
              </div>

              {/* Flight Details */}
              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {flight.availableSeats} {t('flight.seatsLeft')}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  {flight.class === 'economy' ? t('flightSearch.economy') : 
                   flight.class === 'business' ? t('flightSearch.business') : 
                   t('flightSearch.first')}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {t('flight.onTime')}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleFlightSelect(flight)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200"
                >
                  {t('flight.viewDetails')}
                </button>
                <button
                  onClick={() => handleBookFlight(flight)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  {t('flight.bookNow')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightResults;
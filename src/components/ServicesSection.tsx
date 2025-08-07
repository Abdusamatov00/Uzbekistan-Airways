import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { 
  Headphones, 
  Luggage, 
  UtensilsCrossed, 
  Crown, 
  Shield, 
  Car,
  Plane,
  Clock
} from 'lucide-react';

const ServicesSection: React.FC = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Headphones,
      title: t('services.bookingAssistance.title'),
      description: t('services.bookingAssistance.description'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Luggage,
      title: t('services.luggageService.title'),
      description: t('services.luggageService.description'),
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: UtensilsCrossed,
      title: t('services.mealService.title'),
      description: t('services.mealService.description'),
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Crown,
      title: t('services.loungeAccess.title'),
      description: t('services.loungeAccess.description'),
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: t('services.insurance.title'),
      description: t('services.insurance.description'),
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Car,
      title: t('services.transfer.title'),
      description: t('services.transfer.description'),
      color: 'from-teal-500 to-green-500'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100 dark:border-gray-700"
              >
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Effect */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 rounded-3xl p-8 lg:p-12 text-white text-center">
          <div className="flex items-center justify-center mb-6">
            <Plane className="w-12 h-12 text-white mr-4" />
            <Clock className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            24/7 Mijozlarni qo'llab-quvvatlash
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Har qanday vaqtda yordam va maslahat olish uchun bizga murojaat qiling
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+998781505050"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-colors"
            >
              +998 78 150 50 50
            </a>
            <a
              href="mailto:info@uzairways.com"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition-colors"
            >
              info@uzairways.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
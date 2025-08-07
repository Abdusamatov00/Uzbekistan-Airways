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
  Clock,
  Check,
  Star,
  Users,
  Phone,
  Mail
} from 'lucide-react';

const ServicesPage: React.FC = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Headphones,
      title: t('services.bookingAssistance.title'),
      description: t('services.bookingAssistance.description'),
      color: 'from-blue-500 to-cyan-500',
      features: [
        '24/7 qo\'llab-quvvatlash',
        'Telefon va email orqali yordam',
        'Ko\'p tilda xizmat',
        'Tezkor javob berish'
      ],
      price: 'Bepul'
    },
    {
      icon: Luggage,
      title: t('services.luggageService.title'),
      description: t('services.luggageService.description'),
      color: 'from-green-500 to-emerald-500',
      features: [
        'Xavfsiz bagaj tashish',
        'Qo\'shimcha bagaj imkoniyati',
        'Bagaj kuzatuvi',
        'Sug\'urtalangan himoya'
      ],
      price: '$25'
    },
    {
      icon: UtensilsCrossed,
      title: t('services.mealService.title'),
      description: t('services.mealService.description'),
      color: 'from-orange-500 to-red-500',
      features: [
        'Halol va vegetarian taomlar',
        'Fresh ingredientlar',
        'Maxsus dieta uchun',
        'Premium ichimliklar'
      ],
      price: '$15'
    },
    {
      icon: Crown,
      title: t('services.loungeAccess.title'),
      description: t('services.loungeAccess.description'),
      color: 'from-purple-500 to-pink-500',
      features: [
        'VIP kutish xonasi',
        'Bepul Wi-Fi va refreshments',
        'Biznes markazi',
        'Shower va dam olish joylari'
      ],
      price: '$45'
    },
    {
      icon: Shield,
      title: t('services.insurance.title'),
      description: t('services.insurance.description'),
      color: 'from-indigo-500 to-blue-500',
      features: [
        'To\'liq sayohat sug\'urtasi',
        'Tibbiy yordam qamrovi',
        'Bagaj yo\'qolishi qamrovi',
        'Parvoz bekor qilish himoyasi'
      ],
      price: '$35'
    },
    {
      icon: Car,
      title: t('services.transfer.title'),
      description: t('services.transfer.description'),
      color: 'from-teal-500 to-green-500',
      features: [
        'Aeroport-mehmonxona transfer',
        'Premium avtomobillar',
        'Professional haydovchilar',
        '24/7 xizmat'
      ],
      price: '$30'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
            <Star className="w-10 h-10" />
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            {t('services.title')}
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-12 h-12" />
                    <div className="text-right">
                      <div className="text-2xl font-bold">{service.price}</div>
                      <div className="text-sm opacity-80">dan boshlab</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-sm opacity-90">{service.description}</p>
                </div>

                {/* Features */}
                <div className="p-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Xususiyatlari:</h4>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 dark:text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <button className={`w-full bg-gradient-to-r ${service.color} hover:opacity-90 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200`}>
                    Xizmatni tanlash
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image */}
              <div className="h-64 lg:h-auto">
                <img
                  src="https://images.pexels.com/photos/1309644/pexels-photo-1309644.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Premium Service"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Premium xizmatlarimiz
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  Biz sizga eng yuqori sifatli xizmatlar va qulayliklarni taqdim etishga intilamiz. 
                  Har bir parvozingiz unutilmas bo'lishi uchun maxsus e'tibor qaratamiz.
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">99%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Mijoz qoniqishi</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">24/7</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Qo'llab-quvvatlash</div>
                  </div>
                </div>

                <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-4 px-8 rounded-xl transition-all">
                  Barchasi haqida
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 rounded-3xl p-8 lg:p-12 text-white text-center">
          <div className="flex items-center justify-center mb-6">
            <Phone className="w-12 h-12 text-white mr-4" />
            <Mail className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Savollaringiz bormi?
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Bizning professional jamoamiz sizga 24/7 yordam berishga tayyor
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+998781505050"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              +998 78 150 50 50
            </a>
            <a
              href="mailto:info@uzairways.com"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              info@uzairways.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
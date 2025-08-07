import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { useTranslation } from '../hooks/useTranslation';
import FlightSearchForm from '../components/FlightSearchForm';
import PopularDestinations from '../components/PopularDestinations';
import NewsSection from '../components/NewsSection';
import ServicesSection from '../components/ServicesSection';
import { 
  Plane, 
  Shield, 
  Clock, 
  Star,
  MapPin,
  Users,
  Award,
  Globe,
  ArrowRight
} from 'lucide-react';

const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const { destinations } = useSelector((state: RootState) => state.destination);

  const stats = [
    {
      icon: MapPin,
      number: '100+',
      label: t('hero.destinations'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Clock,
      number: '25+',
      label: t('hero.experience'),
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Star,
      number: '99%',
      label: t('hero.satisfaction'),
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Users,
      number: '5M+',
      label: 'Yo\'lovchilar',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Xavfsizlik kafolati',
      titleEn: 'Safety guarantee',
      description: 'Yuqori xavfsizlik standartlari va zamonaviy texnologiyalar',
      descriptionEn: 'High safety standards and modern technologies'
    },
    {
      icon: Award,
      title: 'Mukammal xizmat',
      titleEn: 'Premium service',
      description: 'Professional jamoa va sifatli xizmat ko\'rsatish',
      descriptionEn: 'Professional team and quality service'
    },
    {
      icon: Globe,
      title: 'Global yo\'nalishlar',
      titleEn: 'Global destinations',
      description: 'Dunyoning eng mashhur shaharlariga parvozlar',
      descriptionEn: 'Flights to the world\'s most popular cities'
    },
    {
      icon: Clock,
      title: 'Vaqtida parvoz',
      titleEn: 'On-time performance',
      description: '99% vaqtida uchish va ishonchli jadval',
      descriptionEn: '99% on-time departure and reliable schedule'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-800 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-32 w-16 h-16 border border-white/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-32 left-1/3 w-24 h-24 border border-white/20 rounded-full animate-ping"></div>
          <div className="absolute bottom-20 right-20 w-20 h-20 border border-white/20 rounded-full animate-pulse"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                  {t('hero.title')}
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 mb-8 max-w-2xl">
                {t('hero.subtitle')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/flights"
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Plane className="w-5 h-5" />
                  {t('hero.cta')}
                </Link>
                <Link
                  to="/destinations"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MapPin className="w-5 h-5" />
                  {t('common.destinations')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-white">{stat.number}</div>
                      <div className="text-blue-100 text-sm">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-1 border border-white/20">
                <img
                  src="https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Uzbekistan Airways Aircraft"
                  className="w-full h-80 lg:h-96 object-cover rounded-2xl"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center animate-bounce">
                <Plane className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flight Search Section */}
      <section className="relative -mt-16 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FlightSearchForm />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Nima uchun bizni tanlaysiz?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Eng yuqori sifatli xizmat va qulaylik bilan sayohat qiling
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <PopularDestinations />

      {/* Services */}
      <ServicesSection />

      {/* News */}
      <NewsSection />

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Sayohatingizni bugun boshlang
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Dunyoning istalgan joyiga qulay narxlarda parvozlar
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/flights"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Plane className="w-5 h-5" />
              Parvozni bron qiling
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
            >
              Bog'lanish
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
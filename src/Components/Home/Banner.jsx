import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiShoppingBag, 
  FiChevronRight, 
  FiChevronLeft,
  FiPercent,
  FiTruck,
  FiShield,
  FiClock,
  FiStar,
  FiGift,
  FiZap
} from 'react-icons/fi';

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const slides = [
    {
      id: 1,
      title: "Winter Mega Sale",
      subtitle: "Biggest Discount of the Year",
      description: "Get up to 70% off on thousands of products",
      discount: "70% OFF",
      buttonText: "Shop Now",
      buttonLink: "/marketplace",
      image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1200",
      bgGradient: "from-red-600 via-red-500 to-orange-500",
      icon: <FiZap />,
      featured: true
    },
    {
      id: 2,
      title: "Electronics Fest",
      subtitle: "Latest Tech Arrivals",
      description: "Exclusive deals on premium electronics",
      discount: "Up to 50% OFF",
      buttonText: "Explore Deals",
      buttonLink: "/marketplace?category=electronics",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200",
      bgGradient: "from-blue-600 via-blue-500 to-cyan-500",
      icon: <FiZap />,
      featured: true
    },
    {
      id: 3,
      title: "Flash Sale",
      subtitle: "Limited Time Offer",
      description: "24 hours only! Grab your favorites before they're gone",
      discount: "Buy 1 Get 1 Free",
      buttonText: "Claim Offer",
      buttonLink: "/marketplace",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200",
      bgGradient: "from-purple-600 via-purple-500 to-pink-500",
      icon: <FiClock />,
      featured: true
    }
  ];

  const features = [
    {
      icon: <FiTruck className="text-2xl" />,
      title: "Free Shipping",
      description: "On orders over $50",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <FiShield className="text-2xl" />,
      title: "Secure Payment",
      description: "100% protected",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <FiClock className="text-2xl" />,
      title: "24/7 Support",
      description: "Always here to help",
      color: "bg-orange-100 text-orange-600"
    },
    {
      icon: <FiStar className="text-2xl" />,
      title: "Quality Guarantee",
      description: "Best products",
      color: "bg-purple-100 text-purple-600"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Countdown timer for flash sale (example: 3 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3);
    targetDate.setHours(23, 59, 59, 999);

    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (86400000)) / (3600000));
        const minutes = Math.floor((difference % 3600000) / 60000);
        const seconds = Math.floor((difference % 60000) / 1000);
        
        setCountdown({ days, hours, minutes, seconds });
      } else {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative">
      {/* Main Banner Slider */}
      <div className="relative h-[450px] md:h-[600px] lg:h-[450px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            {/* Background Image with Gradient Overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].bgGradient} opacity-90`} />
            
            {/* Content */}
            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
              <div className="max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {/* <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                    <slides[currentSlide].icon className="text-yellow-400" />
                    <span className="text-white text-sm font-semibold">
                      🔥 {slides[currentSlide].discount}
                    </span>
                  </div> */}
                  
                  <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
                    {slides[currentSlide].title}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/90 mb-2">
                    {slides[currentSlide].subtitle}
                  </p>
                  <p className="text-lg text-white/80 mb-8">
                    {slides[currentSlide].description}
                  </p>
                  
                  <Link to={slides[currentSlide].buttonLink}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all"
                    >
                      {slides[currentSlide].buttonText}
                      <FiChevronRight />
                    </motion.button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-all z-10"
        >
          <FiChevronLeft className="text-white text-2xl" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-all z-10"
        >
          <FiChevronRight className="text-white text-2xl" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Countdown Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FiClock className="text-2xl animate-pulse" />
              <div>
                <p className="font-semibold">⚡ Flash Sale Ends In:</p>
                <p className="text-sm opacity-90">Hurry up! Limited time offer</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                  <span className="text-2xl font-bold">{String(countdown.days).padStart(2, '0')}</span>
                </div>
                <p className="text-xs mt-1">Days</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                  <span className="text-2xl font-bold">{String(countdown.hours).padStart(2, '0')}</span>
                </div>
                <p className="text-xs mt-1">Hours</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                  <span className="text-2xl font-bold">{String(countdown.minutes).padStart(2, '0')}</span>
                </div>
                <p className="text-xs mt-1">Mins</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                  <span className="text-2xl font-bold">{String(countdown.seconds).padStart(2, '0')}</span>
                </div>
                <p className="text-xs mt-1">Secs</p>
              </div>
            </div>
            <Link to="/marketplace">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-white text-red-600 px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all"
              >
                Shop Flash Sale
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Features Bar */}
      <div className="bg-white shadow-md py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex items-center gap-4 p-4 rounded-xl hover:shadow-lg transition-all cursor-pointer"
              >
                <div className={`${feature.color} p-3 rounded-full`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Promotional Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 - New Arrivals */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-500 to-teal-500 p-8 text-white cursor-pointer group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mt-16 -mr-16"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -mb-24 -ml-24"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 mb-4">
                <FiGift />
                <span className="text-sm">New Collection</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">New Arrivals</h3>
              <p className="mb-4 opacity-90">Discover the latest trends and newest products</p>
              <Link to="/marketplace">
                <motion.button
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 bg-white text-green-600 px-4 py-2 rounded-full font-semibold"
                >
                  Shop Now <FiChevronRight />
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Card 2 - Member Discount */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 p-8 text-white cursor-pointer group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mt-16 -mr-16"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -mb-24 -ml-24"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 mb-4">
                <FiPercent />
                <span className="text-sm">Member Exclusive</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Extra 10% Off</h3>
              <p className="mb-4 opacity-90">For members on all purchases above $100</p>
              <Link to="/marketplace">
                <motion.button
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 bg-white text-purple-600 px-4 py-2 rounded-full font-semibold"
                >
                  Join Now <FiChevronRight />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Discount Badge */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, delay: 1 }}
        className="fixed bottom-8 right-8 z-50 hidden lg:block"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 3 }}
          className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-full p-4 shadow-2xl cursor-pointer group"
        >
          <div className="relative">
            <FiPercent className="text-3xl" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
          </div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white text-gray-900 px-3 py-1 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-sm">
            Extra 20% Off!
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
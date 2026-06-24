import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectCoverflow } from 'swiper/modules';
import { FiChevronLeft, FiChevronRight, FiStar, FiHeart, FiEye } from 'react-icons/fi';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

export default function ProductSwiper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  // Sample products data
  const products = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: "$299.99",
      originalPrice: "$399.99",
      rating: 4.8,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      badge: "Hot Deal",
      discount: "25% OFF"
    },
    {
      id: 2,
      name: "Smart Watch Ultra",
      price: "$449.99",
      originalPrice: "$599.99",
      rating: 4.9,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      badge: "New Arrival",
      discount: "25% OFF"
    },
    {
      id: 3,
      name: "Professional Camera Kit",
      price: "$1,299.99",
      originalPrice: "$1,599.99",
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500",
      badge: "Limited Stock",
      discount: "18% OFF"
    },
    {
      id: 4,
      name: "Gaming Keyboard Pro",
      price: "$159.99",
      originalPrice: "$199.99",
      rating: 4.6,
      reviews: 423,
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
      badge: "Best Seller",
      discount: "20% OFF"
    },
    {
      id: 5,
      name: "Ultra HD Monitor 4K",
      price: "$499.99",
      originalPrice: "$649.99",
      rating: 4.8,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500",
      badge: "Trending",
      discount: "23% OFF"
    },
    {
      id: 6,
      name: "Noise Cancelling Earbuds",
      price: "$199.99",
      originalPrice: "$249.99",
      rating: 4.5,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
      badge: "Popular",
      discount: "20% OFF"
    }
  ];

  return (
    <div className="relative py-12 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            🔥 Hot <span className="text-blue-600">Deals</span> of the Week
          </h2>
          <p className="text-gray-600 text-lg">
            Grab your favorite products before they're gone!
          </p>
        </motion.div>

        {/* Custom Navigation Buttons */}
        <div className="relative">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300 ml-[-20px] md:ml-[-30px]"
          >
            <FiChevronLeft className="text-2xl" />
          </button>
          
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300 mr-[-20px] md:mr-[-30px]"
          >
            <FiChevronRight className="text-2xl" />
          </button>

          {/* Swiper Component */}
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            modules={[Autoplay, Navigation, Pagination, EffectCoverflow]}
            effect="coverflow"
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2.5,
              slideShadows: false,
            }}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="product-swiper"
          >
            {products.map((product, index) => (
              <SwiperSlide key={product.id}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                >
                  {/* Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {product.badge}
                    </span>
                  </div>
                  
                  {/* Discount Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {product.discount}
                    </span>
                  </div>

                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-64 object-contain transform group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Overlay Buttons */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white p-3 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        <FiHeart />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white p-3 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        <FiEye />
                      </motion.button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-black mb-2 line-clamp-1">
                      {product.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FiStar 
                            key={i}
                            className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        ({product.reviews} reviews)
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-blue-600">
                        {product.price}
                      </span>
                      <span className="text-sm text-gray-400 line-through">
                        {product.originalPrice}
                      </span>
                    </div>

                    {/* Add to Cart Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => swiperRef.current?.slideTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index 
                  ? 'w-8 bg-blue-600' 
                  : 'w-2 bg-gray-300 hover:bg-blue-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
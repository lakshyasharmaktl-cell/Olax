import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiSearch, 
  FiFilter, 
  FiGrid, 
  FiList, 
  FiHeart, 
  FiShoppingCart,
  FiStar,
  FiChevronDown,
  FiX,
  FiSliders,
  FiTag,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiEye,
  FiTrendingUp,
  FiZap,
  FiAward,
  FiClock,
  FiMapPin,
  FiUser
} from 'react-icons/fi';

export default function Marketplace() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Enhanced product data with diverse images
  const allProducts = [
    {
      id: 1,
      name: "Sony WH-1000XM5 Wireless Headphones",
      price: 399.99,
      originalPrice: 499.99,
      rating: 4.9,
      reviews: 3421,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500",
      hoverImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      seller: "AudioTech Pro",
      sellerAvatar: "https://randomuser.me/api/portraits/men/1.jpg",
      location: "New York, USA",
      sold: 1234,
      badge: "Best Seller",
      inStock: true,
      featured: true,
      delivery: "Free Shipping",
      warranty: "2 Years"
    },
    {
      id: 2,
      name: "Apple Watch Ultra 2",
      price: 799.99,
      originalPrice: 899.99,
      rating: 4.8,
      reviews: 2156,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
      hoverImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      seller: "Apple Premium Reseller",
      sellerAvatar: "https://randomuser.me/api/portraits/women/2.jpg",
      location: "California, USA",
      sold: 892,
      badge: "Trending",
      inStock: true,
      featured: true,
      delivery: "Express Shipping",
      warranty: "1 Year"
    },
    {
      id: 3,
      name: "Canon EOS R5 Camera Kit",
      price: 3899.99,
      originalPrice: 4299.99,
      rating: 4.9,
      reviews: 876,
      category: "Photography",
      image: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=500",
      hoverImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
      seller: "ProGear Photography",
      sellerAvatar: "https://randomuser.me/api/portraits/men/3.jpg",
      location: "Texas, USA",
      sold: 456,
      badge: "Limited Edition",
      inStock: true,
      featured: true,
      delivery: "Free Shipping",
      warranty: "3 Years"
    },
    {
      id: 4,
      name: "Razer BlackWidow V4 Pro",
      price: 189.99,
      originalPrice: 229.99,
      rating: 4.7,
      reviews: 5432,
      category: "Gaming",
      image: "https://images.unsplash.com/photo-1618384887929-16ec33b9d0d2?w=500",
      hoverImage: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
      seller: "GameMaster Store",
      sellerAvatar: "https://randomuser.me/api/portraits/women/4.jpg",
      location: "Florida, USA",
      sold: 2341,
      badge: "Hot Deal",
      inStock: true,
      featured: false,
      delivery: "Free Shipping",
      warranty: "2 Years"
    },
    {
      id: 5,
      name: "Samsung Odyssey G9 Monitor",
      price: 1299.99,
      originalPrice: 1599.99,
      rating: 4.8,
      reviews: 1345,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500",
      hoverImage: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=500",
      seller: "DisplayTech Solutions",
      sellerAvatar: "https://randomuser.me/api/portraits/men/5.jpg",
      location: "Washington, USA",
      sold: 567,
      badge: "New Arrival",
      inStock: true,
      featured: true,
      delivery: "Express Shipping",
      warranty: "3 Years"
    },
    {
      id: 6,
      name: "AirPods Pro 2nd Gen",
      price: 249.99,
      originalPrice: 299.99,
      rating: 4.6,
      reviews: 8765,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500",
      hoverImage: "https://images.unsplash.com/photo-1600294037681-80e7a74c3db3?w=500",
      seller: "AudioTech Pro",
      sellerAvatar: "https://randomuser.me/api/portraits/women/6.jpg",
      location: "New York, USA",
      sold: 3456,
      badge: "Popular",
      inStock: true,
      featured: false,
      delivery: "Free Shipping",
      warranty: "1 Year"
    },
    {
      id: 7,
      name: "Dyson V15 Detect Vacuum",
      price: 699.99,
      originalPrice: 799.99,
      rating: 4.8,
      reviews: 2341,
      category: "Home & Living",
      image: "https://images.unsplash.com/photo-1558317374-067fb0f30001?w=500",
      hoverImage: "https://images.unsplash.com/photo-1558317374-067fb0f30001?w=500",
      seller: "HomeTech Solutions",
      sellerAvatar: "https://randomuser.me/api/portraits/men/7.jpg",
      location: "Chicago, USA",
      sold: 1789,
      badge: "Eco-Friendly",
      inStock: true,
      featured: false,
      delivery: "Free Shipping",
      warranty: "5 Years"
    },
    {
      id: 8,
      name: "Logitech MX Master 3S",
      price: 99.99,
      originalPrice: 129.99,
      rating: 4.7,
      reviews: 4567,
      category: "Gaming",
      image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500",
      hoverImage: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500",
      seller: "GameMaster Store",
      sellerAvatar: "https://randomuser.me/api/portraits/women/8.jpg",
      location: "Florida, USA",
      sold: 4567,
      badge: "Best Value",
      inStock: true,
      featured: false,
      delivery: "Free Shipping",
      warranty: "2 Years"
    },
    {
      id: 9,
      name: "GoPro HERO12 Black",
      price: 399.99,
      originalPrice: 449.99,
      rating: 4.9,
      reviews: 987,
      category: "Photography",
      image: "https://images.unsplash.com/photo-1525658061569-b6f2a625a4ba?w=500",
      hoverImage: "https://images.unsplash.com/photo-1525658061569-b6f2a625a4ba?w=500",
      seller: "Adventure Gear",
      sellerAvatar: "https://randomuser.me/api/portraits/men/9.jpg",
      location: "Colorado, USA",
      sold: 1234,
      badge: "Action Ready",
      inStock: true,
      featured: true,
      delivery: "Express Shipping",
      warranty: "2 Years"
    },
    {
      id: 10,
      name: "Nespresso Vertuo Coffee Maker",
      price: 179.99,
      originalPrice: 229.99,
      rating: 4.6,
      reviews: 2345,
      category: "Home & Living",
      image: "https://images.unsplash.com/photo-1517668808827-9bba02b6bb8a?w=500",
      hoverImage: "https://images.unsplash.com/photo-1517668808827-9bba02b6bb8a?w=500",
      seller: "HomeTech Solutions",
      sellerAvatar: "https://randomuser.me/api/portraits/women/10.jpg",
      location: "Chicago, USA",
      sold: 987,
      badge: "Morning Favorite",
      inStock: true,
      featured: false,
      delivery: "Free Shipping",
      warranty: "2 Years"
    },
    {
      id: 11,
      name: "DJI Mini 4 Pro Drone",
      price: 759.99,
      originalPrice: 899.99,
      rating: 4.9,
      reviews: 654,
      category: "Photography",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500",
      hoverImage: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500",
      seller: "Aerial Vision",
      sellerAvatar: "https://randomuser.me/api/portraits/men/11.jpg",
      location: "Nevada, USA",
      sold: 432,
      badge: "4K Camera",
      inStock: true,
      featured: true,
      delivery: "Express Shipping",
      warranty: "1 Year"
    },
    {
      id: 12,
      name: "Secretlab Titan Evo Chair",
      price: 549.99,
      originalPrice: 649.99,
      rating: 4.8,
      reviews: 1345,
      category: "Gaming",
      image: "https://images.unsplash.com/photo-1589380063742-8c3c878d3c0f?w=500",
      hoverImage: "https://images.unsplash.com/photo-1589380063742-8c3c878d3c0f?w=500",
      seller: "GameMaster Store",
      sellerAvatar: "https://randomuser.me/api/portraits/women/12.jpg",
      location: "Florida, USA",
      sold: 876,
      badge: "Ergonomic",
      inStock: true,
      featured: false,
      delivery: "Free Shipping",
      warranty: "5 Years"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', icon: <FiTag />, color: 'bg-blue-500' },
    { id: 'Electronics', name: 'Electronics', icon: <FiZap />, color: 'bg-purple-500' },
    { id: 'Gaming', name: 'Gaming', icon: <FiTrendingUp />, color: 'bg-green-500' },
    { id: 'Photography', name: 'Photography', icon: <FiAward />, color: 'bg-orange-500' },
    { id: 'Home & Living', name: 'Home & Living', icon: <FiAward />, color: 'bg-pink-500' }
  ];

  useEffect(() => {
    setTimeout(() => {
      setProducts(allProducts);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      switch(sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        case 'popular': return b.sold - a.sold;
        default: return b.featured - a.featured;
      }
    });

  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
    alert(`✨ Added ${product.name} to cart!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <FiShoppingCart className="text-blue-600 text-2xl animate-pulse" />
            </div>
          </div>
          <p className="text-gray-600 mt-4 font-semibold">Loading amazing deals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section with Stats */}
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white rounded-full opacity-10"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white rounded-full opacity-10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 ">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4"
            >
              <FiTrendingUp className="text-yellow-400" />
              <span className="text-sm font-semibold">🔥 Flash Sale Live</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Discover Amazing <span className="text-yellow-300">Deals</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Shop from 10,000+ products with exclusive discounts and free shipping
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-sm text-blue-100">Happy Customers</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm text-blue-100">Brands</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm text-blue-100">Support</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <div className="text-2xl font-bold">30 Days</div>
                <div className="text-sm text-blue-100">Returns</div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative group">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl group-focus-within:text-blue-600 transition-colors" />
                <input
                  type="text"
                  placeholder="Search for products, brands, and more..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-lg"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <FiX />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 sticky top-20 z-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-md"
              >
                <FiFilter />
                <span>Filters</span>
                <FiChevronDown className={`transform transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </motion.button>
              
              <div className="hidden lg:flex gap-2">
                {categories.map(cat => (
                  <motion.button
                    key={cat.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat.icon}
                    <span>{cat.name}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex gap-2 bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-md text-blue-600' : 'text-gray-600'}`}
                >
                  <FiGrid />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-md text-blue-600' : 'text-gray-600'}`}
                >
                  <FiList />
                </button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 cursor-pointer"
              >
                <option value="featured">✨ Featured</option>
                <option value="price-low">💰 Price: Low to High</option>
                <option value="price-high">💰 Price: High to Low</option>
                <option value="rating">⭐ Top Rated</option>
                <option value="popular">🔥 Most Popular</option>
              </select>
            </div>
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-4 pt-4 border-t border-gray-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price Range: ${priceRange[0]} - ${priceRange[1]}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
                    >
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Count */}
        <div className="mb-4 flex justify-between items-center">
          <p className="text-gray-600">
            Found <span className="font-bold text-blue-600">{filteredProducts.length}</span> products
          </p>
          <button 
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setPriceRange([0, 1000]);
              setSortBy('featured');
            }}
            className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
          >
            <FiRefreshCw /> Reset Filters
          </button>
        </div>

        {/* Products Grid/List */}
        <div className={`grid ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        } gap-6`}>
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                onHoverStart={() => setHoveredProduct(product.id)}
                onHoverEnd={() => setHoveredProduct(null)}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              >
                {viewMode === 'grid' ? (
                  // Grid View
                  <>
                    <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                      <motion.img 
                        src={hoveredProduct === product.id && product.hoverImage ? product.hoverImage : product.image} 
                        alt={product.name}
                        className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      {product.badge && (
                        <motion.div
                          initial={{ x: -100 }}
                          animate={{ x: 0 }}
                          className="absolute top-3 left-3"
                        >
                          <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                            🔥 {product.badge}
                          </span>
                        </motion.div>
                      )}
                      {product.delivery && (
                        <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs flex items-center gap-1">
                          <FiTruck size={12} />
                          {product.delivery}
                        </div>
                      )}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-lg hover:bg-red-50 transition-colors"
                      >
                        <FiHeart className={`${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                      </motion.button>
                      
                      {/* Quick View Overlay */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          className="bg-white p-3 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                        >
                          <FiEye />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          onClick={() => addToCart(product)}
                          className="bg-white p-3 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                        >
                          <FiShoppingCart />
                        </motion.button>
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <img src={product.sellerAvatar} alt={product.seller} className="w-6 h-6 rounded-full" />
                        <span className="text-xs text-gray-600">{product.seller}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <FiMapPin size={12} />
                          {product.location.split(',')[0]}
                        </div>
                      </div>
                      
                      <h3 className="font-semibold text-lg mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                      
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center">
                          <FiStar className="text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-semibold ml-1">{product.rating}</span>
                        </div>
                        <span className="text-xs text-gray-500">({product.reviews.toLocaleString()} reviews)</span>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-2xl font-bold text-blue-600">${product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">${product.originalPrice.toLocaleString()}</span>
                        )}
                        <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                          Save ${(product.originalPrice - product.price).toFixed(0)}
                        </span>
                      </div>
                      
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => addToCart(product)}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md"
                        >
                          Add to Cart
                        </motion.button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View
                  <div className="flex flex-col sm:flex-row gap-6 p-6">
                    <div className="relative w-full sm:w-48 h-48 flex-shrink-0">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                      {product.badge && (
                        <span className="absolute top-2 left-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <img src={product.sellerAvatar} alt={product.seller} className="w-6 h-6 rounded-full" />
                        <span className="text-sm font-medium text-gray-700">{product.seller}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <FiMapPin size={12} />
                          {product.location}
                        </div>
                      </div>
                      
                      <h3 className="font-semibold text-xl mb-2 hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                      
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center">
                          <FiStar className="text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-semibold ml-1">{product.rating}</span>
                          <span className="text-xs text-gray-500 ml-1">({product.reviews.toLocaleString()} reviews)</span>
                        </div>
                        <span className="text-sm text-gray-500">Sold: {product.sold.toLocaleString()}</span>
                      </div>
                      
                      <p className="text-gray-600 mb-3 line-clamp-2">
                        Premium quality product with warranty and free delivery.
                      </p>
                      
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <FiShield className="text-green-600" />
                          {product.warranty} Warranty
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <FiTruck className="text-blue-600" />
                          {product.delivery}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-3xl font-bold text-blue-600">${product.price.toLocaleString()}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-400 line-through ml-2">${product.originalPrice.toLocaleString()}</span>
                          )}
                        </div>
                        <div className="flex gap-3">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleWishlist(product.id)}
                            className="p-3 bg-gray-100 rounded-xl hover:bg-red-50 transition-colors"
                          >
                            <FiHeart className={`text-xl ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => addToCart(product)}
                            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md"
                          >
                            Add to Cart
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="bg-white rounded-2xl p-12 max-w-md mx-auto shadow-xl">
              <FiSearch className="text-6xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setPriceRange([0, 1000]);
                  setSortBy('featured');
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </motion.div>
        )}

        {/* Trust Badges */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-6 text-center shadow-lg"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiShield className="text-3xl text-blue-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Secure Payments</h3>
            <p className="text-gray-600 text-sm">100% secure payment processing with encryption</p>
          </motion.div>
          
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-6 text-center shadow-lg"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiTruck className="text-3xl text-green-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
            <p className="text-gray-600 text-sm">On all orders over $50, fast delivery</p>
          </motion.div>
          
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-6 text-center shadow-lg"
          >
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiRefreshCw className="text-3xl text-purple-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">30-Day Returns</h3>
            <p className="text-gray-600 text-sm">Hassle-free returns within 30 days</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-6 text-center shadow-lg"
          >
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiAward className="text-3xl text-orange-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Quality Guarantee</h3>
            <p className="text-gray-600 text-sm">Premium products from verified sellers</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
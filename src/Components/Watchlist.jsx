import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiHeart, 
  FiShoppingCart, 
  FiTrash2, 
  FiShare2, 
  FiStar, 
  FiClock,
  FiTag,
  FiAlertCircle,
  FiChevronRight,
  FiMove,
  FiEye,
  FiBell,
  FiCheck,
  FiX,
  FiArrowLeft,
  FiShoppingBag
} from 'react-icons/fi';

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');
  const [showMoveModal, setShowMoveModal] = useState(false);
  const [notification, setNotification] = useState(null);

  // Sample wishlist data
  const sampleWishlist = [
    {
      id: 1,
      name: "Sony WH-1000XM5 Wireless Headphones",
      price: 399.99,
      originalPrice: 499.99,
      rating: 4.9,
      reviews: 3421,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
      seller: "AudioTech Pro",
      addedDate: "2024-12-01",
      inStock: true,
      priceDrop: true,
      priceHistory: [499.99, 449.99, 399.99]
    },
    {
      id: 2,
      name: "Apple Watch Ultra 2",
      price: 799.99,
      originalPrice: 899.99,
      rating: 4.8,
      reviews: 2156,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
      seller: "Apple Premium Reseller",
      addedDate: "2024-11-28",
      inStock: true,
      priceDrop: false,
      priceHistory: [899.99, 899.99, 799.99]
    },
    {
      id: 3,
      name: "Canon EOS R5 Camera Kit",
      price: 3899.99,
      originalPrice: 4299.99,
      rating: 4.9,
      reviews: 876,
      category: "Photography",
      image: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=400",
      seller: "ProGear Photography",
      addedDate: "2024-11-25",
      inStock: false,
      priceDrop: false,
      priceHistory: [4299.99, 4299.99, 3899.99]
    },
    {
      id: 4,
      name: "Razer BlackWidow V4 Pro",
      price: 189.99,
      originalPrice: 229.99,
      rating: 4.7,
      reviews: 5432,
      category: "Gaming",
      image: "https://images.unsplash.com/photo-1618384887929-16ec33b9d0d2?w=400",
      seller: "GameMaster Store",
      addedDate: "2024-12-02",
      inStock: true,
      priceDrop: true,
      priceHistory: [229.99, 199.99, 189.99]
    },
    {
      id: 5,
      name: "Samsung Odyssey G9 Monitor",
      price: 1299.99,
      originalPrice: 1599.99,
      rating: 4.8,
      reviews: 1345,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
      seller: "DisplayTech Solutions",
      addedDate: "2024-11-20",
      inStock: true,
      priceDrop: false,
      priceHistory: [1599.99, 1499.99, 1299.99]
    },
    {
      id: 6,
      name: "AirPods Pro 2nd Gen",
      price: 249.99,
      originalPrice: 299.99,
      rating: 4.6,
      reviews: 8765,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400",
      seller: "AudioTech Pro",
      addedDate: "2024-12-03",
      inStock: true,
      priceDrop: true,
      priceHistory: [299.99, 269.99, 249.99]
    }
  ];

  useEffect(() => {
    // Load wishlist from localStorage or use sample data
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      setWishlistItems(JSON.parse(savedWishlist));
    } else {
      setTimeout(() => {
        setWishlistItems(sampleWishlist);
        setLoading(false);
      }, 1000);
    }
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
    setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    showNotification('Item removed from wishlist', 'success');
    
    // Update localStorage
    const updatedWishlist = wishlistItems.filter(item => item.id !== id);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
  };

  const addToCart = (item) => {
    showNotification(`Added ${item.name} to cart!`, 'success');
  };

  const toggleSelectItem = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const selectAll = () => {
    if (selectedItems.length === wishlistItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(wishlistItems.map(item => item.id));
    }
  };

  const removeSelected = () => {
    setWishlistItems(wishlistItems.filter(item => !selectedItems.includes(item.id)));
    setSelectedItems([]);
    showNotification(`${selectedItems.length} items removed`, 'success');
  };

  const shareWishlist = () => {
    navigator.clipboard.writeText(window.location.href);
    showNotification('Wishlist link copied to clipboard!', 'success');
  };

  const sortItems = (items) => {
    switch(sortBy) {
      case 'price-low':
        return [...items].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...items].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...items].sort((a, b) => b.rating - a.rating);
      case 'recent':
        return [...items].sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
      default:
        return items;
    }
  };

  const sortedItems = sortItems(wishlistItems);
  const totalValue = wishlistItems.reduce((sum, item) => sum + item.price, 0);
  const totalSavings = wishlistItems.reduce((sum, item) => sum + (item.originalPrice - item.price), 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-red-500 mx-auto mb-4"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <FiHeart className="text-red-500 text-2xl animate-pulse" />
            </div>
          </div>
          <p className="text-gray-600 mt-4 font-semibold">Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Notification */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className={`fixed top-20 right-4 z-50 ${
                notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
              } text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2`}
            >
              {notification.type === 'success' ? <FiCheck /> : <FiAlertCircle />}
              {notification.message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-red-100 p-2 rounded-lg">
                  <FiHeart className="text-red-500 text-2xl" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-black">
                  My <span className="text-red-500">Wishlist</span>
                </h1>
              </div>
              <p className="text-gray-600">
                {wishlistItems.length} items saved • Total value: ${totalValue.toLocaleString()}
              </p>
            </div>
            
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={shareWishlist}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all"
              >
                <FiShare2 />
                Share
              </motion.button>
              {wishlistItems.length > 0 && (
                <Link to="/marketplace">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                  >
                    <FiShoppingBag />
                    Continue Shopping
                  </motion.button>
                </Link>
              )}
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        {wishlistItems.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Items</p>
                  <p className="text-2xl font-bold text-black">{wishlistItems.length}</p>
                </div>
                <div className="bg-red-100 p-3 rounded-full">
                  <FiHeart className="text-red-500 text-xl" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Value</p>
                  <p className="text-2xl font-bold text-green-600">${totalValue.toLocaleString()}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <FiTag className="text-green-500 text-xl" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl p-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Savings</p>
                  <p className="text-2xl font-bold text-orange-600">${totalSavings.toLocaleString()}</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <FiTag className="text-orange-500 text-xl" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl p-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Price Drops</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {wishlistItems.filter(i => i.priceDrop).length}
                  </p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <FiBell className="text-blue-500 text-xl" />
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Empty State */}
        {wishlistItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl p-12 text-center"
          >
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiHeart className="text-red-500 text-4xl" />
            </div>
            <h2 className="text-2xl font-bold text-black mb-2">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-6">Save your favorite items here and never miss out on great deals!</p>
            <Link to="/marketplace">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all"
              >
                Start Shopping
              </motion.button>
            </Link>
          </motion.div>
        )}

        {/* Wishlist Controls */}
        {wishlistItems.length > 0 && (
          <div className="bg-white rounded-xl shadow-md p-4 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedItems.length === wishlistItems.length}
                    onChange={selectAll}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm text-gray-700">Select All</span>
                </label>
                {selectedItems.length > 0 && (
                  <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={removeSelected}
                    className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200 transition-colors"
                  >
                    <FiTrash2 size={14} />
                    Remove ({selectedItems.length})
                  </motion.button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-md text-blue-600' : 'text-gray-600'}`}
                  >
                    <FiMove />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-md text-blue-600' : 'text-gray-600'}`}
                  >
                    <FiEye />
                  </button>
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
                >
                  <option value="recent">Recently Added</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Wishlist Items Grid/List */}
        <div className={`grid ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        } gap-6`}>
          <AnimatePresence>
            {sortedItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group relative"
              >
                {viewMode === 'grid' ? (
                  // Grid View
                  <>
                    {/* Selection Checkbox */}
                    <div className="absolute top-3 left-3 z-10">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.id)}
                        onChange={() => toggleSelectItem(item.id)}
                        className="w-4 h-4 text-blue-600 rounded bg-white"
                      />
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 z-10 flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeFromWishlist(item.id)}
                        className="bg-white p-1.5 rounded-full shadow-md hover:bg-red-50 transition-colors"
                      >
                        <FiTrash2 className="text-red-500 text-sm" />
                      </motion.button>
                    </div>

                    {/* Image */}
                    <Link to={`/product/${item.id}`}>
                      <div className="relative overflow-hidden bg-gray-100">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                        {item.priceDrop && (
                          <div className="absolute bottom-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold animate-pulse">
                            🔥 Price Dropped!
                          </div>
                        )}
                        {!item.inStock && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-semibold">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>

                    {/* Content */}
                    <div className="p-4">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-semibold text-lg mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center">
                          <FiStar className="text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-semibold ml-1">{item.rating}</span>
                        </div>
                        <span className="text-xs text-gray-500">({item.reviews.toLocaleString()} reviews)</span>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl font-bold text-blue-600">${item.price.toLocaleString()}</span>
                        <span className="text-sm text-gray-400 line-through">${item.originalPrice.toLocaleString()}</span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <FiClock size={12} />
                          Added {new Date(item.addedDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <FiTag size={12} />
                          {item.category}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => addToCart(item)}
                          disabled={!item.inStock}
                          className={`flex-1 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                            item.inStock
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          <FiShoppingCart />
                          Add to Cart
                        </motion.button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View
                  <div className="flex flex-col sm:flex-row gap-4 p-4">
                    <div className="relative w-full sm:w-32 h-32 flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <div className="absolute top-1 left-1">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => toggleSelectItem(item.id)}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <Link to={`/product/${item.id}`}>
                            <h3 className="font-semibold text-xl mb-1 hover:text-blue-600 transition-colors">
                              {item.name}
                            </h3>
                          </Link>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center">
                              <FiStar className="text-yellow-400 fill-yellow-400" />
                              <span className="text-sm font-semibold ml-1">{item.rating}</span>
                            </div>
                            <span className="text-xs text-gray-500">({item.reviews.toLocaleString()} reviews)</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">{item.category}</span>
                          </div>
                          <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                            Premium quality product with excellent features and warranty.
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <FiClock size={12} />
                              Added: {new Date(item.addedDate).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <FiTag size={12} />
                              Seller: {item.seller}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">${item.price.toLocaleString()}</div>
                          <div className="text-sm text-gray-400 line-through">${item.originalPrice.toLocaleString()}</div>
                          {item.priceDrop && (
                            <div className="text-xs text-green-600 mt-1 animate-pulse">⬇️ Price dropped!</div>
                          )}
                          <div className="flex gap-2 mt-3">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => addToCart(item)}
                              disabled={!item.inStock}
                              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1 ${
                                item.inStock
                                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                              }`}
                            >
                              <FiShoppingCart size={14} />
                              Add to Cart
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => removeFromWishlist(item.id)}
                              className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                            >
                              <FiTrash2 size={14} />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Recommended Products */}
        {wishlistItems.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-black">You Might Also Like</h2>
              <Link to="/marketplace" className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                View All <FiChevronRight />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {sampleWishlist.slice(0, 4).map((item) => (
                <motion.div
                  key={`rec-${item.id}`}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <img src={item.image} alt={item.name} className="w-full h-32 object-cover" />
                  <div className="p-3">
                    <h3 className="font-semibold text-sm mb-1 line-clamp-1">{item.name}</h3>
                    <div className="font-bold text-blue-600">${item.price}</div>
                    <button className="w-full mt-2 px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                      View Product
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiTag, 
  FiCopy, 
  FiCheck, 
  FiClock, 
  FiGift, 
  FiPercent,
  FiDollarSign,
  FiTruck,
  FiUsers,
  FiChevronRight
} from 'react-icons/fi';

export default function Coupons() {
  const [copiedCode, setCopiedCode] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const coupons = {
    all: [
      {
        id: 1,
        code: "WELCOME20",
        discount: "20% OFF",
        description: "Get 20% off on your first purchase",
        minSpend: "$50",
        validUntil: "Dec 31, 2025",
        category: "New User",
        icon: <FiGift />,
        bgColor: "from-purple-500 to-pink-500",
        usageLimit: "1 per user",
        saved: 0
      },
      {
        id: 2,
        code: "FLASH50",
        discount: "$50 OFF",
        description: "Flash sale: $50 off on orders above $200",
        minSpend: "$200",
        validUntil: "Dec 15, 2025",
        category: "Flash Sale",
        icon: <FiPercent />,
        bgColor: "from-red-500 to-orange-500",
        usageLimit: "Limited stock",
        saved: 1243
      },
      {
        id: 3,
        code: "FREESHIP",
        discount: "Free Shipping",
        description: "Free shipping on all orders",
        minSpend: "$30",
        validUntil: "Dec 31, 2025",
        category: "Shipping",
        icon: <FiTruck />,
        bgColor: "from-green-500 to-teal-500",
        usageLimit: "Unlimited",
        saved: 3456
      },
      {
        id: 4,
        code: "SAVE100",
        discount: "$100 OFF",
        description: "Save $100 on orders above $500",
        minSpend: "$500",
        validUntil: "Dec 20, 2025",
        category: "Premium",
        icon: <FiDollarSign />,
        bgColor: "from-blue-500 to-indigo-500",
        usageLimit: "50 uses left",
        saved: 567
      },
      {
        id: 5,
        code: "SUMMER25",
        discount: "25% OFF",
        description: "Summer special discount",
        minSpend: "$80",
        validUntil: "Dec 10, 2025",
        category: "Seasonal",
        icon: <FiTag />,
        bgColor: "from-yellow-500 to-orange-500",
        usageLimit: "100 uses left",
        saved: 2345
      },
      {
        id: 6,
        code: "REFER50",
        discount: "$50 OFF",
        description: "Refer a friend and get $50 off",
        minSpend: "$100",
        validUntil: "Jan 31, 2026",
        category: "Referral",
        icon: <FiUsers />,
        bgColor: "from-cyan-500 to-blue-500",
        usageLimit: "10 per user",
        saved: 890
      }
    ],
    flash: [
      {
        id: 2,
        code: "FLASH50",
        discount: "$50 OFF",
        description: "Flash sale: $50 off on orders above $200",
        minSpend: "$200",
        validUntil: "Dec 15, 2025",
        category: "Flash Sale",
        icon: <FiPercent />,
        bgColor: "from-red-500 to-orange-500",
        usageLimit: "Limited stock",
        saved: 1243
      }
    ],
    seasonal: [
      {
        id: 5,
        code: "SUMMER25",
        discount: "25% OFF",
        description: "Summer special discount",
        minSpend: "$80",
        validUntil: "Dec 10, 2025",
        category: "Seasonal",
        icon: <FiTag />,
        bgColor: "from-yellow-500 to-orange-500",
        usageLimit: "100 uses left",
        saved: 2345
      }
    ]
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const tabs = [
    { id: 'all', label: 'All Coupons', icon: <FiTag /> },
    { id: 'flash', label: 'Flash Sale', icon: <FiPercent /> },
    { id: 'seasonal', label: 'Seasonal', icon: <FiGift /> }
  ];

  return (
    <div className="py-12 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-4">
            <FiGift />
            <span className="text-sm font-semibold">Exclusive Deals</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            🎁 Coupons & <span className="text-blue-600">Special Offers</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Unlock amazing discounts and save big on your favorite products
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white rounded-full p-1 shadow-md">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Coupons Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {coupons[activeTab]?.map((coupon, index) => (
              <motion.div
                key={coupon.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Gradient Header */}
                <div className={`bg-gradient-to-r ${coupon.bgColor} p-4 relative overflow-hidden`}>
                  <div className="absolute right-0 top-0 opacity-10">
                    <FiTag size={80} />
                  </div>
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                        {coupon.icon}
                      </div>
                      <div>
                        <p className="text-white/80 text-xs">Special Offer</p>
                        <h3 className="text-white font-bold text-xl">{coupon.discount}</h3>
                      </div>
                    </div>
                    <div className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                      <span className="text-white text-xs font-semibold">{coupon.category}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h4 className="font-semibold text-black mb-2">{coupon.description}</h4>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Min. Spend</span>
                      <span className="font-semibold text-gray-700">{coupon.minSpend}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500 flex items-center gap-1">
                        <FiClock size={12} />
                        Valid Until
                      </span>
                      <span className="font-semibold text-gray-700">{coupon.validUntil}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Availability</span>
                      <span className="font-semibold text-gray-700">{coupon.usageLimit}</span>
                    </div>
                  </div>

                  {/* Coupon Code */}
                  <div className="mb-4">
                    <div className="bg-gray-50 rounded-lg p-3 border-2 border-dashed border-gray-200">
                      <div className="flex items-center justify-between">
                        <code className="font-mono font-bold text-lg text-black tracking-wider">
                          {coupon.code}
                        </code>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCopyCode(coupon.code)}
                          className="flex items-center gap-2 bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                          {copiedCode === coupon.code ? (
                            <>
                              <FiCheck size={14} />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <FiCopy size={14} />
                              <span>Copy</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* Stats & CTA */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <FiUsers size={14} />
                      <span>{coupon.saved.toLocaleString()} saved</span>
                    </div>
                    <motion.button
                      whileHover={{ x: 5 }}
                      className="text-blue-600 font-semibold text-sm flex items-center gap-1 hover:text-blue-700 transition-colors"
                    >
                      Shop Now <FiChevronRight size={14} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-center relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 opacity-10">
            <FiGift size={150} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-2">
              Get Exclusive Coupons First!
            </h3>
            <p className="text-blue-100 mb-6">
              Subscribe to our newsletter and get 10% off your next purchase
            </p>
            <div className="flex max-w-md mx-auto gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Stats Banner */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Coupons", value: "50+", icon: <FiTag /> },
            { label: "Total Saved", value: "$2.5M+", icon: <FiDollarSign /> },
            { label: "Happy Users", value: "10K+", icon: <FiUsers /> },
            { label: "Daily Deals", value: "24/7", icon: <FiClock /> }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-white rounded-xl p-4 text-center shadow-md"
            >
              <div className="text-blue-600 text-2xl mb-2 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-black">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
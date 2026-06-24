import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiShoppingBag, 
  FiHome, 
  FiTrendingUp, 
  FiUser, 
  FiLogIn, 
  FiLogOut, 
  FiMenu, 
  FiX,
  FiShoppingCart,
  FiHeart
} from 'react-icons/fi';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Simulate auth state - replace with actual auth logic
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: FiHome },
    { to: '/marketplace', label: 'Marketplace', icon: FiShoppingBag },
    { to: '/sell', label: 'Sell', icon: FiTrendingUp },
    { to: '/wishlist', label: 'Wishlist', icon: FiHeart },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="bg-white shadow-lg sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo / Brand */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <FiShoppingBag className="text-blue-600 text-2xl" />
              <Link to="/" className="text-2xl font-bold text-black hover:text-blue-600 transition-colors">
                Trade<span className="text-blue-600">Hub</span>
              </Link>
            </motion.div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-lg text-black hover:text-blue-600 transition-all duration-200 ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600 font-semibold' 
                        : 'hover:bg-blue-50'
                    }`
                  }
                >
                  <link.icon className="text-lg" />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>

            {/* Desktop Auth & Cart */}
            <div className="hidden md:flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 text-black hover:text-blue-600 transition-colors"
              >
                <FiShoppingCart className="text-xl" />
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </motion.button>
              
              {isLoggedIn ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsLoggedIn(false)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsLoggedIn(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all"
                >
                  <FiLogIn />
                  <span>Login</span>
                </motion.button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg text-black hover:text-blue-600 focus:outline-none"
              >
                {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel with Animation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-lg fixed w-full z-40"
            style={{ top: '64px' }}
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg text-black hover:text-blue-600 transition-all ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600 font-semibold' 
                        : 'hover:bg-blue-50'
                    }`
                  }
                >
                  <link.icon className="text-xl" />
                  <span className="text-base">{link.label}</span>
                </NavLink>
              ))}
              
              <div className="pt-3 border-t border-gray-100 space-y-2">
                <Link
                  to="/cart"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-black hover:text-blue-600 hover:bg-blue-50 transition-all"
                >
                  <FiShoppingCart className="text-xl" />
                  <span>Cart (3)</span>
                </Link>
                
                {isLoggedIn ? (
                  <button
                    onClick={() => {
                      setIsLoggedIn(false);
                      closeMobileMenu();
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-black hover:text-blue-600 hover:bg-blue-50 transition-all w-full"
                  >
                    <FiLogOut className="text-xl" />
                    <span>Logout</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsLoggedIn(true);
                      closeMobileMenu();
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all w-full"
                  >
                    <FiLogIn className="text-xl" />
                    <span>Login / Sign Up</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay for mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={closeMobileMenu}
            className="fixed inset-0 bg-black md:hidden z-30"
            style={{ top: '64px' }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
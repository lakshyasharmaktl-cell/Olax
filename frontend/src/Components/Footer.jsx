import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiShoppingBag, 
  FiMapPin, 
  FiPhone, 
  FiMail, 
  FiClock,
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiLinkedin, 
  FiYoutube,
  FiSend,
  FiChevronRight,
  FiHeart,
  FiShield,
  FiTruck,
  FiRefreshCw,
  FiAward,
  FiCreditCard,
  FiSmartphone,
  FiGlobe
} from 'react-icons/fi';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Shipping Info', path: '/shipping' }
  ];

  const categories = [
    { name: 'Electronics', path: '/marketplace?category=electronics' },
    { name: 'Gaming', path: '/marketplace?category=gaming' },
    { name: 'Photography', path: '/marketplace?category=photography' },
    { name: 'Home & Living', path: '/marketplace?category=home' },
    { name: 'Fashion', path: '/marketplace?category=fashion' },
    { name: 'Sports', path: '/marketplace?category=sports' }
  ];

  const socialIcons = [
    { icon: FiFacebook, color: 'bg-blue-600', hover: 'hover:bg-blue-700', link: 'https://facebook.com' },
    { icon: FiTwitter, color: 'bg-sky-500', hover: 'hover:bg-sky-600', link: 'https://twitter.com' },
    { icon: FiInstagram, color: 'bg-pink-600', hover: 'hover:bg-pink-700', link: 'https://instagram.com' },
    { icon: FiLinkedin, color: 'bg-blue-700', hover: 'hover:bg-blue-800', link: 'https://linkedin.com' },
    { icon: FiYoutube, color: 'bg-red-600', hover: 'hover:bg-red-700', link: 'https://youtube.com' }
  ];

  const paymentMethods = [
    { name: 'Visa', icon: <FiCreditCard /> },
    { name: 'Mastercard', icon: <FiCreditCard /> },
    { name: 'PayPal', icon: <FiSend /> },
    { name: 'Apple Pay', icon: <FiSmartphone /> },
    { name: 'Google Pay', icon: <FiSmartphone /> },
    { name: 'Bitcoin', icon: <FiGlobe /> }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Top Section with Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12 border-b border-gray-800">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <FiShoppingBag className="text-2xl" />
              </div>
              <h2 className="text-2xl font-bold">
                Trade<span className="text-blue-500">Hub</span>
              </h2>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your one-stop destination for buying and selling amazing products. 
              Join thousands of happy customers who trust TradeHub for their shopping needs.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <FiShield className="text-green-500" />
                <span>Secure Shopping</span>
              </div>
              <div className="flex items-center gap-2">
                <FiAward className="text-yellow-500" />
                <span>Quality Guaranteed</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gray-800/50 rounded-2xl p-6 backdrop-blur-sm"
          >
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <FiSend className="text-blue-500" />
              Subscribe to Newsletter
            </h3>
            <p className="text-gray-400 mb-4 text-sm">
              Get exclusive offers, early access to sales, and weekly updates straight to your inbox!
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
              >
                Subscribe
              </motion.button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-green-400 text-sm flex items-center gap-2"
              >
                <FiHeart className="animate-pulse" />
                Thanks for subscribing! Check your inbox 📧
              </motion.p>
            )}
          </motion.div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-gray-800">
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FiChevronRight className="text-blue-500" />
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link to={link.path} className="text-gray-400 hover:text-blue-500 transition-colors flex items-center gap-2 text-sm">
                    <FiChevronRight size={12} />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FiChevronRight className="text-blue-500" />
              Shop by Category
            </h3>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link to={category.path} className="text-gray-400 hover:text-blue-500 transition-colors flex items-center gap-2 text-sm">
                    <FiChevronRight size={12} />
                    {category.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FiChevronRight className="text-blue-500" />
              Contact Info
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <FiMapPin className="text-blue-500 mt-0.5 flex-shrink-0" />
                <span>123 Market Street, New York, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <FiPhone className="text-blue-500" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <FiMail className="text-blue-500" />
                <span>support@tradehub.com</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <FiClock className="text-blue-500" />
                <span>Mon-Fri: 9AM - 6PM EST</span>
              </li>
            </ul>
          </motion.div>

          {/* Social & Download */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FiChevronRight className="text-blue-500" />
              Follow Us
            </h3>
            <div className="flex gap-3 mb-6">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${social.color} p-2 rounded-lg hover:${social.hover} transition-all shadow-lg`}
                >
                  <social.icon className="text-white text-xl" />
                </motion.a>
              ))}
            </div>
            
            <h3 className="text-lg font-semibold mb-3">We Accept</h3>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((method, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="bg-gray-800 p-2 rounded-lg flex items-center gap-2 text-sm text-gray-400"
                >
                  {method.icon}
                  <span className="hidden sm:inline">{method.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Trust Badges Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-b border-gray-800"
        >
          <div className="flex items-center gap-3">
            <div className="bg-blue-600/20 p-2 rounded-full">
              <FiTruck className="text-blue-500 text-xl" />
            </div>
            <div>
              <p className="font-semibold text-sm">Free Shipping</p>
              <p className="text-xs text-gray-400">On orders $50+</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-green-600/20 p-2 rounded-full">
              <FiRefreshCw className="text-green-500 text-xl" />
            </div>
            <div>
              <p className="font-semibold text-sm">30-Day Returns</p>
              <p className="text-xs text-gray-400">Easy returns policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-purple-600/20 p-2 rounded-full">
              <FiShield className="text-purple-500 text-xl" />
            </div>
            <div>
              <p className="font-semibold text-sm">Secure Checkout</p>
              <p className="text-xs text-gray-400">Encrypted payments</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-orange-600/20 p-2 rounded-full">
              <FiAward className="text-orange-500 text-xl" />
            </div>
            <div>
              <p className="font-semibold text-sm">Quality Guarantee</p>
              <p className="text-xs text-gray-400">100% authentic</p>
            </div>
          </div>
        </motion.div>

        {/* Copyright Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="pt-8 text-center"
        >
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} TradeHub. All rights reserved. 
            Made with <FiHeart className="inline text-red-500 animate-pulse" /> for buyers and sellers worldwide.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            By using our site, you agree to our Terms of Service and Privacy Policy.
          </p>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50"
      >
        <FiChevronRight className="text-xl transform -rotate-90" />
      </motion.button>
    </footer>
  );
}
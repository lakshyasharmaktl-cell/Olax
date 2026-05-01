import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUpload, 
  FiCamera, 
  FiX, 
  FiPlus, 
  FiTrash2,
  FiDollarSign,
  FiTag,
  FiPackage,
  FiMapPin,
  FiPhone,
  FiMail,
  FiInfo,
  FiCheckCircle,
  FiAlertCircle,
  FiShoppingBag,
  FiTrendingUp,
  FiUsers,
  FiStar,
  FiImage,
  FiSave,
  FiSend
} from 'react-icons/fi';

export default function Sell() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    originalPrice: '',
    condition: '',
    description: '',
    quantity: '1',
    brand: '',
    color: '',
    size: '',
    location: '',
    phone: '',
    email: '',
    shipping: 'free',
    warranty: 'none',
    tags: []
  });
  const [images, setImages] = useState([]);
  const [currentTag, setCurrentTag] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const categories = [
    { id: 'electronics', name: 'Electronics', icon: '📱', color: 'bg-blue-100 text-blue-600' },
    { id: 'gaming', name: 'Gaming', icon: '🎮', color: 'bg-purple-100 text-purple-600' },
    { id: 'photography', name: 'Photography', icon: '📷', color: 'bg-orange-100 text-orange-600' },
    { id: 'home-living', name: 'Home & Living', icon: '🏠', color: 'bg-green-100 text-green-600' },
    { id: 'fashion', name: 'Fashion', icon: '👕', color: 'bg-pink-100 text-pink-600' },
    { id: 'sports', name: 'Sports', icon: '⚽', color: 'bg-red-100 text-red-600' },
    { id: 'books', name: 'Books', icon: '📚', color: 'bg-yellow-100 text-yellow-600' },
    { id: 'toys', name: 'Toys & Hobbies', icon: '🎲', color: 'bg-indigo-100 text-indigo-600' }
  ];

  const conditions = [
    { value: 'new', label: 'Brand New', description: 'Never used, in original packaging', color: 'bg-green-100 text-green-700' },
    { value: 'like-new', label: 'Like New', description: 'Used briefly, looks new', color: 'bg-blue-100 text-blue-700' },
    { value: 'excellent', label: 'Excellent', description: 'Light use, minimal wear', color: 'bg-teal-100 text-teal-700' },
    { value: 'good', label: 'Good', description: 'Normal wear, fully functional', color: 'bg-yellow-100 text-yellow-700' },
    { value: 'fair', label: 'Fair', description: 'Visible wear, works fine', color: 'bg-orange-100 text-orange-700' }
  ];

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    setImages([...images, ...newImages].slice(0, 8)); // Max 8 images
  };

  const removeImage = (index) => {
    URL.revokeObjectURL(images[index].preview);
    setImages(images.filter((_, i) => i !== index));
  };

  const addTag = () => {
    if (currentTag && !formData.tags.includes(currentTag)) {
      setFormData({ ...formData, tags: [...formData.tags, currentTag] });
      setCurrentTag('');
    }
  };

  const removeTag = (tag) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        // Reset form
        setStep(1);
        setFormData({
          title: '',
          category: '',
          price: '',
          originalPrice: '',
          condition: '',
          description: '',
          quantity: '1',
          brand: '',
          color: '',
          size: '',
          location: '',
          phone: '',
          email: '',
          shipping: 'free',
          warranty: 'none',
          tags: []
        });
        setImages([]);
      }, 2000);
    }, 2000);
  };

  const nextStep = () => {
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-4">
            <FiTrendingUp />
            <span className="text-sm font-semibold">Start Selling Today</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            List Your <span className="text-blue-600">Product</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Reach millions of buyers and turn your items into cash. It's free and easy!
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between items-center max-w-3xl mx-auto">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex-1 relative">
                <div className={`h-2 ${s <= step ? 'bg-blue-600' : 'bg-gray-300'} rounded-full transition-all duration-500`} />
                <div className={`absolute top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center ${
                  s <= step ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                } ${s === 1 ? 'left-0' : s === 4 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                  {s < step ? <FiCheckCircle className="text-white" /> : s}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-3xl mx-auto mt-2 text-sm text-gray-600">
            <span>Basic Info</span>
            <span className="ml-12">Photos</span>
            <span className="ml-12">Details</span>
            <span className="ml-8">Review</span>
          </div>
        </div>

        {/* Success Message */}
        <AnimatePresence>
          {submitSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3"
            >
              <FiCheckCircle className="text-green-600 text-2xl" />
              <div>
                <h3 className="font-semibold text-green-800">Successfully Listed!</h3>
                <p className="text-green-600 text-sm">Your product has been published and is now live on the marketplace.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Basic Information</h2>
              
              <div className="space-y-6">
                {/* Product Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Sony WH-1000XM5 Wireless Headphones"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {categories.map((cat) => (
                      <motion.button
                        key={cat.id}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFormData({ ...formData, category: cat.id })}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          formData.category === cat.id
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="text-2xl mb-1">{cat.icon}</div>
                        <div className="text-sm font-medium">{cat.name}</div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Selling Price ($) *
                    </label>
                    <div className="relative">
                      <FiDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="49.99"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Original Price (Optional)
                    </label>
                    <div className="relative">
                      <FiDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        name="originalPrice"
                        value={formData.originalPrice}
                        onChange={handleChange}
                        placeholder="99.99"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Condition */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Condition *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {conditions.map((cond) => (
                      <motion.button
                        key={cond.value}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setFormData({ ...formData, condition: cond.value })}
                        className={`p-3 rounded-xl border-2 text-left transition-all ${
                          formData.condition === cond.value
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className={`inline-block px-2 py-1 rounded-lg text-xs font-semibold mb-2 ${cond.color}`}>
                          {cond.label}
                        </div>
                        <p className="text-xs text-gray-600">{cond.description}</p>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                    max="999"
                    className="w-32 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={nextStep}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all"
                >
                  Next: Add Photos →
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Photos */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Product Photos</h2>
              <p className="text-gray-600 mb-6">Upload up to 8 high-quality photos of your product</p>

              {/* Image Upload Area */}
              <div className="mb-6">
                <label className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all hover:border-blue-500 ${
                  images.length >= 8 ? 'border-gray-300 bg-gray-50' : 'border-gray-300 hover:bg-blue-50'
                }`}>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={images.length >= 8}
                  />
                  <p className="text-gray-600">Click or drag photos to upload</p>
                  <p className="text-sm text-gray-400 mt-1">JPG, PNG, GIF up to 10MB each</p>
                  <p className="text-sm text-blue-600 mt-2">{images.length}/8 photos uploaded</p>
                </label>
              </div>

              {/* Image Preview Grid */}
              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative group"
                    >
                      <img
                        src={image.preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <FiTrash2 size={14} />
                      </button>
                      {index === 0 && (
                        <span className="absolute bottom-1 left-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded">
                          Main
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="flex justify-between mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={prevStep}
                  className="px-8 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                >
                  ← Back
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={nextStep}
                  disabled={images.length === 0}
                  className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                    images.length > 0
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Next: Product Details →
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Product Details */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Product Details</h2>

              <div className="space-y-6">
                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Describe your product in detail... Include features, specifications, condition, and any other relevant information."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Brand
                    </label>
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      placeholder="e.g., Sony, Apple, Samsung"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Color
                    </label>
                    <input
                      type="text"
                      name="color"
                      value={formData.color}
                      onChange={handleChange}
                      placeholder="e.g., Black, White, Blue"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Shipping & Warranty */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Shipping Method *
                    </label>
                    <select
                      name="shipping"
                      value={formData.shipping}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="free">Free Shipping</option>
                      <option value="standard">Standard ($5.99)</option>
                      <option value="express">Express ($12.99)</option>
                      <option value="pickup">Local Pickup</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Warranty
                    </label>
                    <select
                      name="warranty"
                      value={formData.warranty}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="none">No Warranty</option>
                      <option value="30">30 Days</option>
                      <option value="90">90 Days</option>
                      <option value="365">1 Year</option>
                      <option value="730">2 Years</option>
                    </select>
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags (Helps buyers find your product)
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={currentTag}
                      onChange={(e) => setCurrentTag(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag()}
                      placeholder="e.g., wireless, noise-cancelling, premium"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={addTag}
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                    >
                      Add
                    </motion.button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                      >
                        #{tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="hover:text-red-600"
                        >
                          <FiX size={14} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={prevStep}
                  className="px-8 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                >
                  ← Back
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={nextStep}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all"
                >
                  Review Listing →
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Review & Submit */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Review Your Listing</h2>
              
              <div className="space-y-6">
                {/* Product Preview */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {images[0] && (
                      <img
                        src={images[0].preview}
                        alt="Product preview"
                        className="w-full md:w-48 h-48 object-cover rounded-xl"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{formData.title}</h3>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl font-bold text-blue-600">${formData.price}</span>
                        {formData.originalPrice && (
                          <span className="text-gray-400 line-through">${formData.originalPrice}</span>
                        )}
                        <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded">
                          Save ${(parseFloat(formData.originalPrice) - parseFloat(formData.price)).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {categories.find(c => c.id === formData.category) && (
                          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">
                            {categories.find(c => c.id === formData.category).icon} {categories.find(c => c.id === formData.category).name}
                          </span>
                        )}
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                          {conditions.find(c => c.value === formData.condition)?.label}
                        </span>
                        <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-sm">
                          Qty: {formData.quantity}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">{formData.description.substring(0, 150)}...</p>
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map((tag, i) => (
                          <span key={i} className="text-xs text-gray-500">#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Seller Information */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-3">Seller Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <FiMapPin />
                      <span>Location: {formData.location || 'Not specified'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <FiPackage />
                      <span>Shipping: {formData.shipping === 'free' ? 'Free Shipping' : formData.shipping === 'standard' ? 'Standard ($5.99)' : formData.shipping === 'express' ? 'Express ($12.99)' : 'Local Pickup'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <FiTag />
                      <span>Warranty: {formData.warranty === 'none' ? 'No warranty' : `${formData.warranty} days`}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <FiInfo />
                      <span>Brand: {formData.brand || 'Not specified'}</span>
                    </div>
                  </div>
                </div>

                {/* Listing Tips */}
                <div className="bg-blue-50 rounded-xl p-4 flex items-start gap-3">
                  <FiInfo className="text-blue-600 text-xl mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-800 font-semibold mb-1">Tips for a successful listing:</p>
                    <ul className="text-xs text-blue-700 space-y-1">
                      <li>• High-quality photos attract more buyers</li>
                      <li>• Detailed descriptions help sell faster</li>
                      <li>• Competitive pricing increases chances of sale</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={prevStep}
                  className="px-8 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                >
                  ← Back
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Publishing...
                    </>
                  ) : (
                    <>
                      <FiSend />
                      Publish Listing
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          )}
        </form>

        {/* Selling Tips Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-full">
                <FiTrendingUp className="text-2xl" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Pro Selling Tips</h3>
                <p className="text-blue-100 text-sm">Join 10,000+ successful sellers on TradeHub</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">2.5K+</div>
                <div className="text-xs text-blue-100">Daily Sales</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">4.9★</div>
                <div className="text-xs text-blue-100">Seller Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-xs text-blue-100">Support</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
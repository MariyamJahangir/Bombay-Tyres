import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Bike, Search, Star, Phone, MessageCircle } from 'lucide-react';

const Alloys = () => {
  const [activeTab, setActiveTab] = useState<'car' | 'bike'>('car');
  const [selectedAlloy, setSelectedAlloy] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [brand, setBrand] = useState('all');

  const carAlloys = [
    {
      id: 1,
      name: 'BBS CH-R II',
      brand: 'BBS',
      size: '18x8.5',
      price: 'Ultra Premium',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/17594991/pexels-photo-17594991/free-photo-of-close-up-of-a-car-wheel.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Motorsport Design', 'Lightweight', 'High Rigidity'],
      description: 'Iconic German engineering with a bold design. Perfect for performance and style lovers.',
      phone: '9633752092'
    },
    {
      id: 2,
      name: 'OZ Racing Ultraleggera',
      brand: 'OZ Racing',
      size: '17x7.5',
      price: 'Premium Range',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Ultra Lightweight', 'Track Ready', 'Italian Craftsmanship'],
      description: 'A popular pick among car enthusiasts, offering sharp looks and precise performance.',
      phone: '9633752092'
    },
    {
      id: 3,
      name: 'HRE FF10 FlowForm',
      brand: 'HRE Wheels',
      size: '19x9.5',
      price: 'Ultra Premium',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/457418/pexels-photo-457418.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Custom Forged Look', 'Strong & Light', 'Luxury Fitment'],
      description: 'Striking design meets advanced FlowForm technology for top-tier performance.',
      phone: '9633752092'
    },
    {
      id: 4,
      name: 'Vossen HF-5',
      brand: 'Vossen',
      size: '20x10',
      price: 'Ultra Premium',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Bold Design', 'Hybrid Forged', 'Perfect Fit'],
      description: 'Modern and aggressive, ideal for luxury SUVs and sport sedans looking to stand out.',
      phone: '9633752092'
    }
  ];

  const bikeAlloys = [
    {
      id: 5,
      name: 'Enkei Compe Classic',
      brand: 'Enkei',
      size: '17x2.5',
      price: 'Premium Range',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/4397914/pexels-photo-4397914.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Lightweight Build', 'Japanese Engineering', 'Racing Pedigree'],
      description: 'A perfect blend of vintage style and modern performance, trusted by riders worldwide.',
      phone: '9633752092'
    },
    {
      id: 6,
      name: 'RAYS TE37 Bike Edition',
      brand: 'RAYS / Volk Racing',
      size: '17x3.0',
      price: 'Ultra Premium',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/104842/bmw-vehicle-ride-bike-104842.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Forged Alloy', 'Track Tested', 'Ultra Strong'],
      description: 'Forged to perfection, TE37 wheels offer unmatched durability and weight balance for sport riders.',
      phone: '9633752092'
    },
    {
      id: 7,
      name: 'OZ Racing Piega R',
      brand: 'OZ Racing',
      size: '17x3.5',
      price: 'Premium Range',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1413412/pexels-photo-1413412.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Italian Craftsmanship', 'Superbike Grade', 'Lightweight Precision'],
      description: 'Designed for track and road, these wheels bring high-end performance to everyday biking.',
      phone: '9633752092'
    },
    {
      id: 8,
      name: 'Rotiform Moto Series',
      brand: 'Rotiform',
      size: '17x2.75',
      price: 'Mid-Premium',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Custom Design', 'Urban Look', 'Durable Finish'],
      description: 'Trendy and tough, Rotiform alloys bring bold design to your daily ride.',
      phone: '9633752092'
    }
  ];

  const currentAlloys = activeTab === 'car' ? carAlloys : bikeAlloys;

  const filteredAlloys = currentAlloys.filter(alloy => {
    const matchesSearch = alloy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alloy.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = brand === 'all' || alloy.brand.toLowerCase() === brand.toLowerCase();
    const matchesPrice = priceRange === 'all' ||
      (priceRange === 'mid' && alloy.price.includes('Mid')) ||
      (priceRange === 'premium' && alloy.price.includes('Premium')) ||
      (priceRange === 'ultra' && alloy.price.includes('Ultra'));

    return matchesSearch && matchesBrand && matchesPrice;
  });

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone: string, alloyName: string) => {
    const message = `Hi! I'm interested in the ${alloyName}. Could you provide more details and pricing?`;
    const whatsappUrl = `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-premium-900 text-neutral-100 pt-16 font-sans"
    >
      {/* Hero Section */}
      <section
        className="py-24 border-b border-neutral-300"
        style={{
          background: `
      linear-gradient(to bottom, rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0.58) 60%),
      url('https://i.pinimg.com/1200x/04/66/db/0466dbf48364711a8c5feddfb7c8150c.jpg') center center / cover no-repeat
    `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter"
          >
            <span className="bg-gradient-to-r from-premium-900 to-primary-500 bg-clip-text text-transparent">
              Upgrade Your Ride with Confidence
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-neutral-600 max-w-3xl mx-auto"
          >
            Discover our handpicked range of stylish and sturdy alloy wheels from trusted brands. Designed to turn heads and built to last, each alloy adds a perfect touch of personality, performance, and strength to your drive.
          </motion.p>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-4 bg-premium-900/80 backdrop-blur-lg sticky top-16 z-40 border-b border-premium-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-2 sm:space-x-4">
            {[
              { id: 'car', label: 'Automotive Alloys', icon: Car },
              { id: 'bike', label: 'Motorcycle Alloys', icon: Bike }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'car' | 'bike')}
                className={`relative flex items-center space-x-2 px-4 py-3 rounded-lg font-semibold transition-colors duration-300 ${activeTab === tab.id ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                    layoutId="underline"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-6 bg-premium-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-neutral-500 h-5 w-5" />
              <input
                type="text"
                placeholder="Search premium alloys..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-premium-700 border border-premium-600 rounded-lg text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
              />
            </div>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="px-4 py-3 bg-premium-700 border border-premium-600 rounded-lg text-neutral-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
            >
              <option value="all">All Premium Brands</option>
              <option value="BBS">BBS</option>
              <option value="OZ Racing">OZ Racing</option>
              <option value="HRE Wheels">HRE Performance Wheels</option>
              <option value="Vossen">Vossen</option>
              <option value="RAYS / Volk Racing">RAYS / Volk Racing</option>
              <option value="Enkei">Enkei</option>
              <option value="Rotiform">Rotiform</option>
            </select>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-4 py-3 bg-premium-700 border border-premium-600 rounded-lg text-neutral-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
            >
              <option value="all">All Price Ranges</option>
              <option value="mid">Mid-Premium</option>
              <option value="premium">Premium Range</option>
              <option value="ultra">Ultra Premium</option>
            </select>
          </div>
        </div>
      </section>

      {/* Alloy Grid Section */}
      <section className="py-12 bg-premium-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {filteredAlloys.map((alloy) => (
                <motion.div
                  key={alloy.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  onClick={() => setSelectedAlloy(alloy.id)}
                  className="bg-premium-800 rounded-2xl overflow-hidden border border-premium-700 transition-all duration-300 cursor-pointer group hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/10"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={alloy.image} alt={alloy.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-4 left-4">
                      <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {alloy.price}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-primary-300 font-medium">{alloy.brand}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400" />
                        <span className="text-sm text-neutral-300">{alloy.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 truncate">{alloy.name}</h3>
                    <p className="text-neutral-400 text-sm mb-4 h-10">{alloy.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {alloy.features.slice(0, 2).map((feature, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-neutral-700/50 text-xs text-neutral-300 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleCall(alloy.phone); }}
                        className="flex-1 flex items-center justify-center px-4 py-2.5 bg-neutral-600 text-white rounded-lg hover:bg-neutral-500 transition-all text-sm font-medium"
                      >
                        <Phone className="h-4 w-4 mr-2" /> Call
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleWhatsApp(alloy.phone, alloy.name); }}
                        className="flex-1 flex items-center justify-center px-4 py-2.5 bg-green-500 text-white rounded-lg hover:bg-primary-600 transition-all text-sm font-medium"
                      >
                        <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

    </motion.div>
  );
};

export default Alloys;
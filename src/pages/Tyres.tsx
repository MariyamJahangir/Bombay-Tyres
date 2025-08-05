import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Bike, Search, Star, Phone, MessageCircle, X } from 'lucide-react';

const Tyres = () => {
  const [activeTab, setActiveTab] = useState<'car' | 'bike'>('car');
  const [selectedTyre, setSelectedTyre] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [brand, setBrand] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const carTyres = [
    {
      id: 1,
      name: 'Michelin Pilot Sport 4S',
      brand: 'Michelin',
      size: '225/45R17',
      price: 'Premium Range',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/244553/pexels-photo-244553.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Ultra High Performance', 'Track-Ready', 'All-Weather Grip'],
      description: 'Ultimate performance tyre for sports cars and high-performance vehicles.',
      phone: '9633752092'
    },
    {
      id: 2,
      name: 'Continental PremiumContact 6',
      brand: 'Continental',
      size: '205/55R16',
      price: 'Mid-Premium',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Comfort Plus', 'Fuel Efficient', 'Silent Drive'],
      description: 'Perfect balance of comfort, efficiency, and performance for luxury sedans.',
      phone: '9633752092'
    },
    {
      id: 3,
      name: 'Bridgestone Turanza T005',
      brand: 'Bridgestone',
      size: '245/40R18',
      price: 'Premium Range',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Wet Weather Master', 'Long Lasting', 'Precision Handling'],
      description: 'Advanced wet weather performance with exceptional durability.',
      phone: '9633752092'
    },
    {
      id: 4,
      name: 'Pirelli P Zero',
      brand: 'Pirelli',
      size: '195/65R15',
      price: 'Ultra Premium',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Racing Heritage', 'Maximum Grip', 'Precision Control'],
      description: 'Formula 1 technology adapted for road use, delivering unmatched performance.',
      phone: '9633752092'
    }
  ];

  const bikeTyres = [
    {
      id: 5,
      name: 'Pirelli Diablo Rosso IV',
      brand: 'Pirelli',
      size: '120/70-17',
      price: 'Premium Range',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/2393821/pexels-photo-2393821.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Track Performance', 'Street Legal', 'Maximum Lean Angle'],
      description: 'Professional racing technology for street and track enthusiasts.',
      phone: '9633752092'
    },
    {
      id: 6,
      name: 'Michelin Road 5 Trail',
      brand: 'Michelin',
      size: '180/55-17',
      price: 'Mid-Premium',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1707215/pexels-photo-1707215.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Adventure Ready', 'All-Terrain', 'Long Distance'],
      description: 'Engineered for adventure touring and long-distance riding comfort.',
      phone: '9633752092'
    },
    {
      id: 7,
      name: 'Bridgestone Battlax Hypersport S22',
      brand: 'Bridgestone',
      size: '120/70-17',
      price: 'Premium Range',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1035108/pexels-photo-1035108.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Hypersport Technology', 'Corner Stability', 'Quick Warm-up'],
      description: 'Advanced compound technology for superior grip and handling precision.',
      phone: '9633752092'
    },
    {
      id: 8,
      name: 'Continental ContiRoadAttack 3',
      brand: 'Continental',
      size: '160/60-17',
      price: 'Mid-Premium',
      rating: 4.6,
      image: 'https://images.pexels.com/photos/892522/pexels-photo-892522.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Sport Touring', 'All-Weather', 'Mileage Plus'],
      description: 'Versatile performance for sport touring and everyday riding excellence.',
      phone: '9633752092'
    }
  ];

  const allTyres = [...carTyres, ...bikeTyres];
  const currentTyres = activeTab === 'car' ? carTyres : bikeTyres;

  const filteredTyres = currentTyres.filter(tyre => {
    const matchesSearch = tyre.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tyre.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = brand === 'all' || tyre.brand.toLowerCase() === brand.toLowerCase();
    const matchesPrice = priceRange === 'all' ||
      (priceRange === 'mid' && tyre.price.includes('Mid')) ||
      (priceRange === 'premium' && tyre.price.includes('Premium')) ||
      (priceRange === 'ultra' && tyre.price.includes('Ultra'));

    return matchesSearch && matchesBrand && matchesPrice;
  });

  const getSelectedTyreDetails = () => allTyres.find(t => t.id === selectedTyre);

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone: string, tyreName: string) => {
    const message = `Hi! I'm interested in the ${tyreName}. Could you provide more details and pricing?`;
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
      url('https://i.pinimg.com/1200x/9d/57/91/9d57914bdb184819adfd52e77ec6aae5.jpg') center center / cover no-repeat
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
              Discover Performance Excellence
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-neutral-600 max-w-3xl mx-auto"
          >
            Explore our curated selection of world-class tyres from leading manufacturers. Each tyre represents the pinnacle of engineering excellence and performance innovation.
          </motion.p>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-4 bg-premium-900/80 backdrop-blur-lg sticky top-16 z-40 border-b border-premium-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-2 sm:space-x-4">
            {[
              { id: 'car', label: 'Automotive', icon: Car },
              { id: 'bike', label: 'Motorcycle', icon: Bike }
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
                placeholder="Search tyres by name or brand..."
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
              <option value="michelin">Michelin</option>
              <option value="bridgestone">Bridgestone</option>
              <option value="continental">Continental</option>
              <option value="pirelli">Pirelli</option>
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

      {/* Tyre Grid Section */}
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
              {filteredTyres.map((tyre) => (
                <motion.div
                  key={tyre.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  onClick={() => setSelectedTyre(tyre.id)}
                  className="bg-premium-800 rounded-2xl overflow-hidden border border-premium-700 transition-all duration-300 cursor-pointer group hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/10"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={tyre.image} alt={tyre.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-4 left-4">
                      <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {tyre.price}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-primary-300 font-medium">{tyre.brand}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400" />
                        <span className="text-sm text-neutral-300">{tyre.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 truncate">{tyre.name}</h3>
                    <p className="text-neutral-400 text-sm mb-4 h-10">{tyre.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {tyre.features.slice(0, 2).map((feature, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-neutral-700/50 text-xs text-neutral-300 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleCall(tyre.phone); }}
                        className="flex-1 flex items-center justify-center px-4 py-2.5 bg-neutral-600 text-white rounded-lg hover:bg-neutral-500 transition-all text-sm font-medium"
                      >
                        <Phone className="h-4 w-4 mr-2" /> Call
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleWhatsApp(tyre.phone, tyre.name); }}
                        className="flex-1 flex items-center justify-center px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-primary-600 transition-all text-sm font-medium"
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

export default Tyres;
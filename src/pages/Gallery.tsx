import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  // --- Framer Motion scroll hooks for hero section ---
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '300%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '150%']);
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '225%']);
  const y4 = useTransform(scrollYProgress, [0, 1], ['0%', '-100%']);

  // --- Image and category data ---
  const images = [
    { id: 1, src: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'premium-tyres', title: 'Ultra-High Performance Collection', description: 'Premium tyres engineered for exceptional performance and safety' },
    { id: 2, src: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'service-excellence', title: 'Master Technician at Work', description: 'Precision installation using advanced equipment and expertise' },
    { id: 3, src: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'facility', title: 'State-of-the-Art Service Center', description: 'Modern facility equipped with cutting-edge diagnostic technology' },
    { id: 4, src: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'premium-tyres', title: 'Luxury Vehicle Specialists', description: 'Premium tyres designed for luxury and high-performance vehicles' },
    { id: 5, src: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'service-excellence', title: 'Precision Wheel Balancing', description: 'Advanced balancing technology for optimal performance' },
    { id: 6, src: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'facility', title: 'Premium Customer Lounge', description: 'Comfortable environment while your vehicle receives expert care' },
    { id: 7, src: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'premium-tyres', title: 'All-Season Performance Range', description: 'Versatile tyres engineered for year-round excellence' },
    { id: 8, src: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'service-excellence', title: 'Advanced Alignment Systems', description: 'Laser-guided precision for optimal vehicle performance' },
    { id: 9, src: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', category: 'facility', title: 'Expert Consultation Area', description: 'Personalized service planning with automotive specialists' }
  ];

  const categories = [
    { id: 'all', label: 'Complete Gallery' },
    { id: 'premium-tyres', label: 'Premium Collection' },
    { id: 'service-excellence', label: 'Service Excellence' },
    { id: 'facility', label: 'Our Facility' }
  ];

  // --- Component logic and functions ---
  const filteredImages = activeCategory === 'all'
    ? images
    : images.filter(img => img.category === activeCategory);

  const openLightbox = (id: number) => {
    document.body.style.overflow = 'hidden';
    setSelectedImage(id);
  };

  const closeLightbox = () => {
    document.body.style.overflow = 'auto';
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    const newIndex = direction === 'prev'
      ? (currentIndex - 1 + filteredImages.length) % filteredImages.length
      : (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[newIndex].id);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return; // check if lightbox is open
      if (e.key === 'ArrowRight') navigateImage('next');
      if (e.key === 'ArrowLeft') navigateImage('prev');
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, filteredImages]); // dependencies for the effect

  const selectedImageData = selectedImage !== null
    ? images.find(img => img.id === selectedImage)
    : null;

  // --- Animation variants ---
  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const gridItemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-premium-900 text-neutral-100 font-sans pt-0"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-premium-900 bg-[radial-gradient(theme(colors.premium.800)_1px,transparent_1px)] [background-size:24px_24px]"></div>

      {/* Hero Section */}
      <section className="relative isolate py-20 sm:py-24 text-center overflow-hidden">
        {/* --- Interactive Background Elements --- */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-[5%] left-[10%] w-48 h-48 bg-primary-500/20 rounded-full blur-3xl filter"
            style={{ y: y1 }}
          />
          <motion.div
            className="absolute bottom-[15%] right-[5%] w-64 h-64 bg-premium-700/30 rounded-2xl blur-3xl filter"
            style={{ y: y2 }}
          />
          <motion.div
            className="absolute top-[20%] right-[20%] w-32 h-32 bg-primary-400/10 rounded-full blur-2xl filter"
            style={{ y: y3 }}
          />
          <motion.div
            className="absolute bottom-[25%] left-[25%] w-40 h-40 bg-white/5 rounded-full blur-2xl filter"
            style={{ y: y4 }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto mt-8 px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 py-3 bg-gradient-to-br from-premium-100 to-primary-500 bg-clip-text text-transparent"
          >
            Experience Excellence Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-neutral-400 max-w-2xl mx-auto"
          >
            Discover our world-class facility, premium tyre collection, and the precision craftsmanship that defines our service excellence.
          </motion.p>
        </div>
      </section>

      {/* Sticky Category Filters */}
      <section className="sticky top-16 z-30 bg-premium-900/70 backdrop-blur-lg border-b border-premium-700/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-center items-center space-x-2 sm:space-x-4 p-1 bg-premium-800/60 rounded-full">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-3 sm:px-5 py-2.5 text-sm sm:text-base font-medium rounded-full transition-colors w-full ${activeCategory === category.id ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
              >
                {activeCategory === category.id && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-primary-500 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{category.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <main className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={gridContainerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {filteredImages.map((image) => (
                <motion.div
                  key={image.id}
                  variants={gridItemVariants}
                  layout
                  className="group relative cursor-pointer overflow-hidden rounded-xl aspect-w-4 aspect-h-3 shadow-lg shadow-black/20 transition-transform duration-300 ease-in-out hover:!z-20 hover:shadow-2xl hover:shadow-primary-500/20 group-hover:-translate-y-2"
                  onClick={() => openLightbox(image.id)}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300" />
                  <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                      <h3 className="text-lg font-semibold mb-1 transform transition-transform duration-300 group-hover:-translate-y-1">
                          {image.title}
                      </h3>
                      <p className="text-sm text-neutral-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          Click to view
                      </p>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                      <ZoomIn className="h-5 w-5 text-white" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && selectedImageData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            {/* Gradient Border and container for the modern look */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 250, damping: 25, mass: 0.8 }}
              className="relative w-full max-w-5xl p-1 bg-gradient-to-br from-primary-500/50 to-premium-700/50 rounded-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="bg-neutral-900/50 backdrop-blur-lg rounded-xl overflow-hidden">
                <div className="p-4">
                  <img
                    src={selectedImageData.src}
                    alt={selectedImageData.title}
                    className="w-full h-auto max-h-[75vh] object-contain rounded-lg shadow-2xl shadow-black/40"
                  />
                </div>
                <div className="p-6 bg-black/20">
                    <h3 className="text-xl font-bold text-white mb-2">
                        {selectedImageData.title}
                    </h3>
                    <p className="text-neutral-300">
                        {selectedImageData.description}
                    </p>
                </div>
              </div>
            </motion.div>

            {/* Lightbox UI Controls */}
            <motion.button whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }} whileTap={{ scale: 0.9 }} title="Close (Esc)" onClick={closeLightbox} className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 transition-colors"> <X className="h-6 w-6" /> </motion.button>
            <motion.button whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }} whileTap={{ scale: 0.9 }} title="Previous (Left Arrow)" onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }} className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white bg-black/50 rounded-full p-2 transition-colors"> <ChevronLeft className="h-8 w-8" /> </motion.button>
            <motion.button whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }} whileTap={{ scale: 0.9 }} title="Next (Right Arrow)" onClick={(e) => { e.stopPropagation(); navigateImage('next'); }} className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white bg-black/50 rounded-full p-2 transition-colors"> <ChevronRight className="h-8 w-8" /> </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Gallery;
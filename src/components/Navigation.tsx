import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Set initial state
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/tyres', label: 'Tyres' },
    { path: '/alloys', label: 'Alloys' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
  ];

  const navLinkClasses = (path: string) => {
    const isActive = location.pathname === path;
    return `relative px-3 py-2 text-sm font-medium transition-colors rounded-md ${
      isActive
        ? 'text-accent-300 bg-accent-800/40'
        : 'text-premium-200 hover:text-accent-300 hover:bg-premium-700/50'
    }`;
  };
  
  const mobileNavLinkClasses = (path: string) => {
    const isActive = location.pathname === path;
    return `block px-4 py-3 text-base font-medium transition-colors rounded-lg ${
        isActive
          ? 'text-accent-300 bg-accent-800/40'
          : 'text-premium-200 hover:text-accent-300 hover:bg-premium-700/50'
      }`;
  };


  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 50, damping: 15 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-premium-900/80 backdrop-blur-lg shadow-lg border-b border-premium-700' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex flex-col">
              {/* Text color updated to be visible in both scrolled and unscrolled states */}
              <span className={`text-xl font-bold transition-colors ${scrolled ? 'text-premium-100' : 'text-white'}`} style={{textShadow: '0 1px 3px rgba(0,0,0,0.4)'}}>
                Bombay Tyres
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={navLinkClasses(item.path)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-premium-200 hover:text-accent-300 transition-colors rounded-lg hover:bg-premium-800/50"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-premium-900/95 backdrop-blur-lg border-t border-premium-700"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={mobileNavLinkClasses(item.path)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
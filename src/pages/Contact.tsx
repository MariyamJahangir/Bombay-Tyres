import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { Send, CheckCircle, MessageSquare, Building, Users, Zap, Clock } from 'lucide-react';

// Reusable component for revealing elements on scroll (Corrected)
const ScrollReveal = ({ children, delay = 0, once = true, direction = 'y', amount = 40 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const variants = {
    hidden: {
      opacity: 0,
      [direction]: amount // Correctly uses the dynamic direction prop
    },
    visible: {
      opacity: 1,
      [direction]: 0 // Correctly uses the dynamic direction prop
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      transition={{ duration: 0.8, delay, ease: [0.25, 1, 0.5, 1] }}
    >
      {children}
    </motion.div>
  );
};

// Main Contact Page Component
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handles form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 5000);
  };

  // Updates form state on input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Opens WhatsApp chat with a pre-filled message
  const handleWhatsAppContact = () => {
    const message = "Hi! I'm interested in your premium services and would like to learn more.";
    const whatsappUrl = `https://wa.me/15551234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Data for the contact information cards
  const contactInfo = [
    { icon: Building, title: 'Corporate HQ', details: ['1250 Performance Drive', 'Metropolitan District, 90210'] },
    { icon: Users, title: 'Client Relations', details: ['+1 (555) 123-TYRE', 'Mon-Sat: 7AM - 7PM EST'] },
    { icon: Zap, title: 'Digital Concierge', details: ['service@tyreforce.com', '2-Hour Response Guarantee'] },
    { icon: Clock, title: 'Operating Hours', details: ['Mon-Fri: 7AM - 7PM', 'Saturday: 8AM - 6PM'] }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-premium-900 text-neutral-100 font-sans antialiased"
    >
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center h-screen text-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.pinimg.com/736x/6f/2d/b4/6f2db4c12585578892fa6be832460183.jpg"
            alt="Abstract background of a high-performance car"
            className="w-full h-full object-cover opacity-40"
            onError={(e) => e.currentTarget.src = 'https://placehold.co/1920x1080/000000/333333?text=Image+Not+Found'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-premium-900 via-premium-900/30 to-transparent"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <ScrollReveal>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">
              <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-500 bg-clip-text text-transparent">
                Let's Connect.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto">
              Reach out to our dedicated team for expert advice, service appointments, or any inquiries about our elite automotive solutions.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info Cards Section */}
      <section className="py-24 bg-premium-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <ScrollReveal key={index} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.03 }}
                  className="bg-premium-800/40 backdrop-blur-lg p-6 rounded-2xl border border-premium-700/50 text-center transition-all group hover:border-primary-300/50 hover:bg-premium-800/70"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/10 group-hover:shadow-primary-500/30 transition-shadow duration-300">
                    <info.icon className="h-8 w-8 text-primary-300 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-neutral-300 text-sm">{detail}</p>
                    ))}
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form and Map Section */}
      <section className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <div className="bg-premium-800/40 backdrop-blur-xl p-8 rounded-2xl border border-premium-700/50">
                  <h2 className="text-3xl font-bold text-white mb-2">Request a Consultation</h2>
                  <p className="text-neutral-300 mb-8">Fill out the form and our specialists will contact you promptly.</p>

                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 flex flex-col items-center justify-center h-full min-h-[450px]"
                    >
                      <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/30">
                        <CheckCircle className="h-12 w-12 text-white" />
                      </div>
                      <h3 className="text-2xl font-semibold text-white mb-2">Inquiry Sent!</h3>
                      <p className="text-neutral-300 max-w-sm">Thank you for reaching out. Our team will review your message and get back to you within the next 2 business hours.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required className="form-input" placeholder="Full Name *" />
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" placeholder="Email Address *" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" placeholder="Phone Number" />
                          <select name="service" value={formData.service} onChange={handleChange} required className="form-input">
                            <option value="">Service Interest *</option>
                            <option value="tyre-consultation">Tyre Consultation</option>
                            <option value="precision-installation">Precision Installation</option>
                            <option value="performance-tuning">Performance Tuning</option>
                            <option value="general-inquiry">General Inquiry</option>
                          </select>
                      </div>
                      <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} className="form-input resize-none" placeholder="Your Message *"></textarea>

                      <div className="flex flex-col sm:flex-row gap-4 pt-2">
                        <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 btn-primary group">
                          Send Inquiry
                          <Send className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                        </motion.button>
                        <motion.button type="button" onClick={handleWhatsAppContact} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-secondary group">
                          <MessageSquare className="h-5 w-5 mr-2 transition-transform duration-300 group-hover:rotate-[-15deg]" />
                          Chat on WhatsApp
                        </motion.button>
                      </div>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={0.2}>
                <div className="bg-premium-800/40 rounded-2xl border border-premium-700/50 overflow-hidden shadow-2xl shadow-black/50 h-full min-h-[400px] lg:min-h-0">
                  <iframe
                    title="TyreForce Premium Center Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.0979959875117!2d76.81163842872621!3d8.726723724081362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05e9cfac309fdb%3A0xae3c3e9f2723350b!2sGoodyear%20Autocare%20-%20New%20Bombay%20Tyres!5e1!3m2!1sen!2sin!4v1750442726111!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0 min-h-[400px] lg:h-full"
                    style={{ filter: 'grayscale(1) invert(0.9) contrast(0.8)' }}
                  ></iframe>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Global CSS for custom styles */}
      <style>{`
        .form-input {
          width: 100%;
          padding: 0.85rem 1.1rem;
          background-color: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.75rem;
          color: #d1d5db; /* neutral-300 */
          transition: all 0.3s ease;
          font-size: 1rem;
        }
        .form-input::placeholder {
          color: #6b7280; /* neutral-500 */
        }
        .form-input:focus {
          outline: none;
          border-color: #204090; /* primary-500 */
          background-color: rgba(255, 255, 255, 0.08);
          box-shadow: 0 0 0 2px rgba(32, 64, 144, 0.2);
        }
        .form-input:-webkit-autofill,
        .form-input:-webkit-autofill:hover,
        .form-input:-webkit-autofill:focus,
        .form-input:-webkit-autofill:active {
            -webkit-box-shadow: 0 0 0 30px #1a2544 inset !important; /* premium-900 */
            -webkit-text-fill-color: #d1d5db !important; /* neutral-300 */
        }
        select.form-input {
          appearance: none;
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
          background-position: right 0.7rem center;
          background-repeat: no-repeat;
          background-size: 1.5em 1.5em;
          padding-right: 2.5rem;
        }
        .btn-primary {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem 1.5rem;
          background-image: linear-gradient(to right, #204090, #2e4170); /* primary-500 to accent-500 */
          color: white;
          font-weight: 600;
          border-radius: 0.75rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(46, 65, 112, 0.2);
          border: 1px solid transparent;
        }
        .btn-primary:hover {
          box-shadow: 0 6px 25px rgba(46, 65, 112, 0.3);
          transform: translateY(-2px);
        }
        .btn-secondary {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem 1.5rem;
          background-color: rgba(255, 255, 255, 0.05);
          color: white;
          font-weight: 600;
          border-radius: 0.75rem;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .btn-secondary:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.15);
        }
      `}</style>
    </motion.div>
  );
 };

 export default Contact;
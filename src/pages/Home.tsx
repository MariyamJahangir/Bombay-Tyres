import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Phone } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

// Register the GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// --- 1. DATA CONSTANTS ---
// All static data is centralized here for easy management.

const COMPANIES = [
  { name: 'Michelin', logo: '/mich.jpg' },
  { name: 'Bridgestone', logo: '/bridgestone-logo-2011-present-1536x1114.webp' },
  { name: 'Goodyear', logo: '/Goodyear-Logo.png' },
  { name: 'Continental', logo: '/conti.jpg' },
  { name: 'Pirelli', logo: '/pirelli-logo-3400x955.png' },
  { name: 'Dunlop', logo: '/dunlop.jpg' },
  { name: 'Yokohama', logo: '/yoko.jpg' },
  { name: 'Hankook', logo: '/Hankook-logo-5500x1000.png' },
  { name: 'Toyo Tires', logo: '/toyo.jpg' },
];

const SERVICES = [
  {
    title: "Tire Installation",
    description: "Professional mounting and balancing with precision equipment and expert care",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    ),
    gradient: "from-blue-500 via-blue-600 to-cyan-500",
    bgGradient: "from-white/95 to-blue-50/95",
    features: ["Professional Tools", "Quality Guarantee", "Fast Service"]
  },
  {
    title: "Wheel Alignment",
    description: "Precise alignment for optimal performance and maximum tire longevity",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
    ),
    gradient: "from-purple-500 via-purple-600 to-pink-500",
    bgGradient: "from-white/95 to-purple-50/95",
    features: ["Precision Alignment", "Computer Diagnostics", "Performance Boost"]
  },
  {
    title: "Tire Repair",
    description: "Quick and reliable puncture repairs with advanced patch technology",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
    ),
    gradient: "from-green-500 via-green-600 to-emerald-500",
    bgGradient: "from-white/95 to-green-50/95",
    features: ["Emergency Repair", "Patch Technology", "Same Day Service"]
  },
  {
    title: "Mobile Service",
    description: "On-site tire services at your convenient location across UAE",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m-6 3l6-3" /></svg>
    ),
    gradient: "from-orange-500 via-orange-600 to-red-500",
    bgGradient: "from-white/95 to-orange-50/95",
    features: ["Home Service", "Office Visits", "Emergency Calls"]
  }
];

const TESTIMONIALS = [
  {
    name: "Akhil Krishnan",
    role: "",
    review: "One of the best tyre shop near alamcode!! They have all kind of tyres at better quality and cheeper rate ! You can also buy second hand tyres meant that one time used track tyres!! Speedy response and working",
    rating: 5,
    avatar: ""
  },
  {
    name: "Prajith Premraj",
    role: "",
    review: "Good service for tyre changing and they also accept Debit and credit card and online payments... I am Happy with this",
    rating: 5,
    avatar: ""
  },
  {
    name: "Safar",
    role: "",
    review: "All type of Branded tyres are available...good service...fastest service...good staff's",
    rating: 5,
    avatar: ""
  }
];



const contactDetails = [
  { icon: "📍", text: "Sheikh Zayed Road, Dubai, UAE" },
  { icon: "📞", text: "+971 4 123 4567" },
  { icon: "⏰", text: "Open 7 Days: 8AM - 10PM" }
];

// --- 2. SECTION COMPONENTS ---
// Each major <section> is its own component for clarity and scoped logic.

const Section1_Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <video
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover z-0"
    >
      <source src="/Generated File July 25, 2025 - 7_11PM.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    <div className="absolute inset-0 bg-black/40 z-10" />
    <div className="absolute left-1/2 top-1/2 w-[80vw] h-[50vh] -translate-x-1/2 -translate-y-1/2 bg-black/30 rounded-full blur-3xl z-10" />
    <div className="relative z-20 text-center px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
          <motion.span
            className="block"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Not Just Tyres.
          </motion.span>
          <motion.span
            className="block bg-gradient-to-r from-cyan-300 via-blue-500 to-indigo-500 bg-clip-text text-transparent py-2"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            It’s Bombay Tyres.
          </motion.span>
        </h1>
        <p className="text-white/90 text-xl md:text-2xl max-w-3xl mx-auto">
          Discover premium car and bike tyres at Bombay Tyres, where quality, safety, and expert service come together.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/tyres">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-sky-600 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all"
          >
            Explore Premium Tyres
          </motion.button>
          </Link>
          <Link to="/contact">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-8 py-4 bg-white/80 backdrop-blur-md text-sky-700 font-semibold rounded-2xl border border-white/50 hover:bg-white transition-all shadow-md flex items-center"
          >
            <Phone className="mr-2 h-5 w-5" />
            Expert Consultation
          </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

const Section2_ValueProps = () => {
  const boxesRef = useRef(null);
  const inView = useInView(boxesRef, { margin: "-100px", amount: 0.5 });

  return (
    <section className="relative">
      <div
        ref={boxesRef}
        className="absolute -top-12 left-1/2 -translate-x-1/2 z-10 flex flex-col sm:flex-row gap-4"
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="bg-gradient-to-br from-blue-100 to-blue-200 w-[18rem] h-[10rem] rounded-xl shadow-lg p-6 border border-blue-200 hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex items-center gap-3 mb-2">
            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }} className="bg-blue-500 p-2 rounded-full">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </motion.div>
            <h3 className="text-lg font-bold text-gray-800">Quality Service</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">Professional tire installation and maintenance with 25+ years of experience</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0 }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="bg-gradient-to-br from-blue-100 to-blue-200 w-[18rem] h-[10rem] rounded-xl shadow-lg p-6 border border-blue-200 hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex items-center gap-3 mb-2">
            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }} className="bg-blue-500 p-2 rounded-full">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </motion.div>
            <h3 className="text-lg font-bold text-gray-800">Premium Brands</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">Top tire brands including Michelin, Bridgestone, Goodyear, and more</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0 }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="bg-gradient-to-br from-blue-100 to-blue-200 w-[18rem] h-[10rem] rounded-xl shadow-lg p-6 border border-blue-200 hover:shadow-xl transition-shadow duration-300"
        >
          <div className="flex items-center gap-3 mb-2">
            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }} className="bg-blue-500 p-2 rounded-full">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </motion.div>
            <h3 className="text-lg font-bold text-gray-800">Quick Service</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">Same-day installation and repair services. Most jobs completed in under 30 minutes</p>
        </motion.div>
      </div>
      <div className="bg-white w-100 h-[5rem]"></div>
    </section>
  );
};

const Section3_Safety = () => {
  const tyreSectionRef = useRef(null);
  const { scrollYProgress: tyreScrollYProgress } = useScroll({
    target: tyreSectionRef,
    offset: ["start center", "start start"],
  });

  const tyreShiftX = useTransform(tyreScrollYProgress, [0, 1], [450, -80]);
  const tyreRotation = useTransform(tyreScrollYProgress, [0, 1], [0, -360]);
  const smoothTyreX = useSpring(tyreShiftX, { damping: 20, stiffness: 100 });
  const smoothTyreRotation = useSpring(tyreRotation, { damping: 20, stiffness: 100 });

  return (
    <section ref={tyreSectionRef} className="relative bg-gradient-to-b from-white via-slate-50 to-white py-15 lg:py-20 overflow-hidden">
      <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[150px] opacity-30" />
      <motion.div animate={{ y: [0, -30, 0], x: [0, 15, 0], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute -z-10 top-20 left-10 w-24 h-24 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-full blur-xl opacity-20" />
      <motion.div animate={{ y: [0, 20, 0], x: [0, -10, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }} className="absolute -z-10 bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full blur-2xl opacity-20" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0)`, backgroundSize: '50px 50px' }} />
      </div>
      <div className="max-w-7xl mx-auto px-[4.5rem] flex flex-col-reverse lg:flex-row items-center gap-16 relative">
        <motion.div className="absolute inset-0 bg-gradient-to-br from-white/80 via-blue-50/50 to-white/80  border border-white/20 backdrop-blur-sm" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
        <motion.div initial={{ opacity: 0, x: 50, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-center lg:text-left max-w-xl relative z-10 mb-3 px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-indigo-100 px-4 py-2 rounded-full text-sm font-medium text-blue-700 mb-6 border border-blue-200 shadow-sm">
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="w-2 h-2 bg-blue-500 rounded-full" />
            Premium Quality Assured
          </motion.div>
          <motion.h2 className="text-4xl sm:text-5xl font-extrabold text-neutral-900 leading-tight mb-6" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            <motion.span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent block" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
              Engineered for the Road,
            </motion.span>
            <motion.span className="block mt-2" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }}>
              Built for Safety
            </motion.span>
          </motion.h2>
          <motion.p className="text-gray-600 text-lg sm:text-xl mb-4 leading-relaxed" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
            Discover Bombay Tyres' premium range—crafted for performance, safety, and innovation across UAE roads.
          </motion.p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.8, x: -50 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} className="relative w-full lg:w-[700px] h-72 z-10">
          <motion.div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full blur-3xl" animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ background: "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(99, 102, 241, 0.3) 40%, transparent 70%)" }} />
          <motion.div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full blur-2xl" animate={{ rotate: [0, -360], scale: [0.8, 1.1, 0.8] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} style={{ background: "conic-gradient(from 0deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3), rgba(59, 130, 246, 0.3))" }} />
          <motion.div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-2 border-dashed border-blue-200 rounded-full opacity-30" animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} />
          {[...Array(8)].map((_, i) => (
            <motion.div key={i} className="absolute w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full opacity-40" style={{ top: `${20 + (i * 10)}%`, left: `${15 + (i * 8)}%`, }} animate={{ y: [0, -30, 0], x: [0, 15, 0], opacity: [0.2, 0.6, 0.2], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 4 + (i * 0.5), repeat: Infinity, ease: "easeInOut", delay: i * 0.4, }} />
          ))}
          <motion.div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0" animate={{ opacity: [0, 0.6, 0], scaleX: [0.5, 1.2, 0.5] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }} />
          <motion.div className="relative w-full h-full" whileHover={{ scale: 1.05 }} transition={{ duration: 0.4 }}>
            <motion.img style={{ x: smoothTyreX, rotate: smoothTyreRotation }} src="/image-removebg-preview (8).png" alt="Rotating high-performance tyre" className="w-full h-full object-contain relative z-10 drop-shadow-2xl" animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
            
          </motion.div>
          <motion.div className="absolute inset-0 rounded-full border-2 border-blue-300 opacity-0 scale-110" whileHover={{ opacity: 0.3, scale: 1.05 }} transition={{ duration: 0.3 }} />
        </motion.div>
      </div>
    </section>
  );
};

const Section4_Services = () => (
  <section className="py-20 relative overflow-hidden">
    <div className="absolute inset-0">
      {/* <img src="/tire-workshop-bg.jpg" alt="Tire workshop background" className="w-full h-full object-cover" /> */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-blue-900/70 to-gray-800/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20" />
    </div>
    <div className="absolute inset-0 opacity-10">
      <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)`, backgroundSize: '50px 50px' }} />
    </div>
    <motion.div animate={{ y: [0, -50, 0], x: [0, 30, 0], rotate: [0, 180, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-400/30 to-white/20 rounded-full blur-xl" />
    <motion.div animate={{ y: [0, 40, 0], x: [0, -20, 0], rotate: [360, 180, 0] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-r from-indigo-400/30 to-cyan-400/20 rounded-full blur-xl" />
    <div className="max-w-7xl mx-auto px-8 relative z-10">
      <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-center mb-20">
        <motion.h2 className="text-5xl md:text-6xl font-bold text-white mb-6" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          Our <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-300 bg-clip-text text-transparent">Premium Services</span>
        </motion.h2>
        <motion.p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
          Complete tire solutions with expert installation and maintenance services tailored for your vehicle
        </motion.p>
      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES.map((service, index) => (
          <motion.div key={index} initial={{ opacity: 0, y: 80, scale: 0.8 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 + index * 0.1, type: "spring", stiffness: 100 }} whileHover={{ y: -15, scale: 1.05, rotateY: 5, rotateX: 5 }} className="group cursor-pointer">
            <div className={`bg-gradient-to-br ${service.bgGradient} backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/30 relative overflow-hidden h-full`}>
              <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500" style={{ backgroundImage: `radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.4) 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
              {[...Array(5)].map((_, i) => (
                <motion.div key={i} className={`absolute w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full opacity-0 group-hover:opacity-60`} style={{ top: `${20 + (i * 15)}%`, right: `${10 + (i * 8)}%` }} animate={{ y: [0, -20, 0], x: [0, 10, 0], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }} />
              ))}
              <motion.div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${service.gradient} rounded-2xl text-white mb-6 shadow-lg relative`} whileHover={{ scale: 1.2, rotate: 360, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }} transition={{ duration: 0.6, type: "spring" }}>
                {service.icon}
                <motion.div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-50`} animate={{ scale: [1, 1.2, 1], opacity: [0, 0.5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
              </motion.div>
              <motion.h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 group-hover:bg-clip-text transition-all duration-300" whileHover={{ scale: 1.05 }}>
                {service.title}
              </motion.h3>
              <p className="text-gray-700 leading-relaxed mb-6 group-hover:text-gray-800 transition-colors">{service.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <motion.span key={featureIndex} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + (featureIndex * 0.1) }} className={`px-3 py-1 bg-gradient-to-r ${service.gradient} text-white text-xs font-medium rounded-full opacity-80 hover:opacity-100 transition-opacity`}>
                    {feature}
                  </motion.span>
                ))}
              </div>
              <motion.div className="flex items-center text-gray-700 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer" whileHover={{ x: 10 }}>
                Learn More
                <motion.svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" whileHover={{ x: 5 }} transition={{ duration: 0.3 }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </motion.div>
              <motion.div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 group-hover:opacity-100 pointer-events-none" initial={{ scale: 0.8 }} whileHover={{ scale: 1 }} transition={{ duration: 0.4 }} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Section5_ExpertSolutions = () => (
  <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
    <div
      className="absolute inset-0 z-0"
      style={{
        background: `
          url('https://i.pinimg.com/1200x/2b/d9/d1/2bd9d15686b2a739ec34f03f2899b6f4.jpg') center center/60% no-repeat,
          linear-gradient(30deg, rgba(59,130,246,0.07) 0%, transparent 100%)
        `,
        backgroundSize: "cover",
        opacity: 0.47   // Adjust for desired subtlety!
      }}
      aria-hidden="true"
    />
    <div className="absolute inset-0 opacity-8 z-10">
      <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(30deg, rgba(59, 130, 246, 0.12) 2px, transparent 2px), linear-gradient(150deg, rgba(59, 130, 246, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.06) 1px, transparent 1px), radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 2px, transparent 2px), radial-gradient(circle at 75% 75%, rgba(16, 185, 129, 0.08) 2px, transparent 2px)`, backgroundSize: '100px 100px, 80px 80px, 60px 60px, 120px 120px, 140px 140px' }} />
    </div>
    <div className="absolute inset-0 opacity-20">
      <motion.div animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute inset-0" style={{ backgroundImage: `conic-gradient(from 0deg at 20% 30%, rgba(59, 130, 246, 0.15), transparent, rgba(168, 85, 247, 0.1)), conic-gradient(from 180deg at 80% 70%, rgba(16, 185, 129, 0.12), transparent, rgba(59, 130, 246, 0.08))`, backgroundSize: '300px 300px, 400px 400px' }} />
    </div>
    <motion.div animate={{ y: [0, -60, 0], x: [0, 40, 0], rotate: [0, 180, 360], opacity: [0.15, 0.4, 0.15] }} transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }} className="absolute top-10 left-10 w-48 h-48 bg-gradient-to-r from-blue-200/50 via-cyan-200/40 to-purple-200/30 rounded-full blur-3xl" />
    <motion.div animate={{ y: [0, 50, 0], x: [0, -35, 0], rotate: [360, 180, 0], opacity: [0.12, 0.35, 0.12] }} transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-10 right-10 w-56 h-56 bg-gradient-to-r from-emerald-200/40 via-blue-200/50 to-indigo-200/30 rounded-full blur-3xl" />
    <motion.div animate={{ rotate: [0, 360], scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-1/4 right-1/4 w-24 h-24 border-2 border-blue-300/40 rounded-3xl backdrop-blur-sm bg-white/20" />
    <motion.div animate={{ rotate: [360, 0], scale: [0.8, 1.3, 0.8], opacity: [0.25, 0.45, 0.25] }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} className="absolute bottom-1/3 left-1/5 w-20 h-20 border border-purple-300/50 rounded-full backdrop-blur-sm bg-gradient-to-br from-white/30 to-purple-100/20" />
    <motion.div animate={{ y: [0, -25, 0], rotate: [0, 180, 360], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-cyan-200/60 to-blue-200/40 rounded-2xl blur-sm" />
    <div className="absolute inset-0 opacity-10">
      <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-b from-blue-300/30 via-transparent to-purple-300/30 origin-top" style={{ transformOrigin: '50% 0%' }} />
      <motion.div animate={{ rotate: [120, 480] }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }} className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-b from-emerald-300/20 via-transparent to-cyan-300/25 origin-top" style={{ transformOrigin: '50% 0%' }} />
    </div>
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.1, ease: "easeOut" }} className="text-center mb-10">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0 }} className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-50/80 via-white/90 to-purple-50/80 backdrop-blur-sm border-2 border-blue-200/60 rounded-full px-8 py-4 mb-8 shadow-lg hover:shadow-xl transition-all duration-300">
          <motion.div animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-4 h-4 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 rounded-full shadow-lg" />
          <span className="text-blue-700 font-bold text-sm tracking-wider">PREMIUM TIRE SERVICES</span>
          <motion.div animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.3, 0.8] }} transition={{ duration: 1, repeat: Infinity }} className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
        </motion.div>
        <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-8 leading-tight relative" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100/30 via-transparent to-purple-100/30 blur-3xl -z-10" />
          Expert <motion.span className="block bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 bg-clip-text text-transparent" animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} style={{ backgroundSize: "200% 200%" }}>Tire Solutions</motion.span>
        </motion.h1>
        <motion.p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-12 relative" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
          <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-blue-50/30 to-white/40 rounded-2xl blur-xl -z-10" />
          Professional installation, maintenance, and repair services with cutting-edge technology and certified expertise for all your automotive needs
        </motion.p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="text-center">
        <motion.h3 className="text-3xl font-bold text-gray-900 mb-12 relative" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100/40 via-transparent to-purple-100/40 blur-2xl -z-10" />
          Why Choose <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Bombay Tyres</span>?
        </motion.h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { number: "25+", label: "Years Experience", icon: "🏆", desc: "Industry Leadership", gradient: "from-amber-400/20 to-orange-400/20" },
            { number: "15K+", label: "Happy Customers", icon: "😊", desc: "Satisfied Clients", gradient: "from-green-400/20 to-emerald-400/20" },
            { number: "99%", label: "Success Rate", icon: "✅", desc: "Quality Guarantee", gradient: "from-blue-400/20 to-cyan-400/20" },
            { number: "24/7", label: "Support", icon: "🕒", desc: "Always Available", gradient: "from-purple-400/20 to-pink-400/20" }
          ].map((stat, index) => (
            <motion.div key={index} initial={{ opacity: 0, scale: 0.8, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 + (index * 0.1), type: "spring", stiffness: 100 }} whileHover={{ scale: 1.08, y: -8, transition: { duration: 0.3 } }} className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-gray-200/60 hover:border-blue-300/80 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-300/20 via-purple-300/20 to-cyan-300/20 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
              <motion.div className="text-4xl mb-3 relative z-10" animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity, delay: index * 0.3 }}>{stat.icon}</motion.div>
              <div className="text-3xl font-bold text-blue-600 mb-2 relative z-10">{stat.number}</div>
              <div className="text-gray-800 text-lg font-semibold mb-1 relative z-10">{stat.label}</div>
              <div className="text-gray-600 text-sm relative z-10">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const Section6_Partners = () => (
  <section className="py-20 relative overflow-hidden min-h-screen flex items-center">
    <div className="absolute inset-0">
      <img src="/wmremove-transformed.jpeg" alt="Tire workshop interior background" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-blue-900/90 to-gray-900/95" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      <div className="absolute inset-0 opacity-15">
        <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(30deg, rgba(59, 130, 246, 0.4) 2px, transparent 2px), linear-gradient(150deg, rgba(59, 130, 246, 0.4) 2px, transparent 2px), linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px), radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.2) 2px, transparent 2px)`, backgroundSize: '80px 80px, 80px 80px, 40px 40px, 60px 60px' }} />
      </div>
    </div>
    <motion.div animate={{ y: [0, -80, 0], x: [0, 50, 0], rotate: [0, 360], scale: [1, 1.2, 1] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute top-10 left-10 w-52 h-52 bg-gradient-to-r from-blue-400/25 via-cyan-300/20 to-blue-500/25 rounded-full blur-3xl" />
    <motion.div animate={{ y: [0, 60, 0], x: [0, -40, 0], rotate: [360, 0], scale: [1, 1.3, 1] }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }} className="absolute bottom-10 right-10 w-60 h-60 bg-gradient-to-r from-indigo-400/25 via-purple-300/20 to-blue-400/25 rounded-full blur-3xl" />
    <motion.div animate={{ rotate: [0, 360], scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute top-1/3 right-1/3 w-24 h-24 border-2 border-blue-400/40 rounded-xl blur-sm" />
    <motion.div animate={{ rotate: [360, 0], scale: [0.8, 1.2, 0.8], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute bottom-1/3 left-1/3 w-16 h-16 border border-cyan-400/30 rounded-full blur-sm" />
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, ease: "easeOut" }} className="text-center">
        <motion.h2 className="text-4xl md:text-5xl font-bold text-white mb-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          Trusted by <span className="block mt-2 py-2 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-300 bg-clip-text text-transparent">Leading Brands</span>
        </motion.h2>
        <motion.p className="text-xl text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
          We partner with the world's most trusted tire manufacturers to bring you premium quality and reliability
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mb-16">
          <div className="relative h-24 overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-900/95 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-900/95 to-transparent z-10" />
            <motion.div animate={{ x: [0, -2400] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="flex items-center h-full absolute left-0 top-0">
              {[...COMPANIES, ...COMPANIES, ...COMPANIES, ...COMPANIES].map((company, index) => (
                <motion.div key={`${company.name}-${index}`} className="flex-shrink-0 mx-8 h-20 flex items-center justify-center group" style={{ minWidth: '160px' }} whileHover={{ scale: 1.1, y: -3 }}>
                  <img src={company.logo} alt={`${company.name} logo`} className="max-h-16 max-w-28 object-contain opacity-80 group-hover:opacity-100 transition-all duration-300 filter  group-hover:scale-110" />
                  {/* <img src={company.logo} alt={`${company.name} logo`} className="max-h-16 max-w-32 object-contain " /> */}
                </motion.div>
              ))}
            </motion.div>



            <motion.div className="absolute bottom-2 right-4 flex items-center gap-2 text-xs text-blue-300/70" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity }}>
              <span>Premium Partners</span>
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.div>
            </motion.div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: 0.2 }} className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Global Quality Standards", description: "International tire manufacturers with proven track records", icon: "🌍" },
            { title: "Latest Technology", description: "Cutting-edge tire technology and innovations", icon: "⚡" },
            { title: "Comprehensive Range", description: "Complete selection for all vehicle types and needs", icon: "🎯" }
          ].map((benefit, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1 + (index * 0.1) }} whileHover={{ scale: 1.05, y: -5 }} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/30 transition-all duration-300">
              <div className="text-3xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{benefit.title}</h3>
              <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const Section7_Testimonials = () => (
  <section className="py-20 bg-white relative">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Customers Say</span></h2>
        <div className="flex justify-center items-center gap-2 mb-4">
          {[...Array(5)].map((_, i) => (
            <motion.div key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ duration: 0.3, delay: i * 0.1 }}>⭐</motion.div>
          ))}
          <span className="ml-2 text-lg font-semibold text-gray-700">4.9/5 Rating</span>
        </div>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((review, index) => (
          <motion.div key={index} initial={{ opacity: 0, y: 50, rotateX: -10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.2 }} whileHover={{ y: -5, scale: 1.02 }} className="group">
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative overflow-hidden h-full">
              <div className="text-4xl text-blue-200 mb-4 group-hover:text-blue-300 transition-colors">"</div>
              <p className="text-gray-700 leading-relaxed mb-6 italic">{review.review}</p>
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <motion.span key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ duration: 0.3, delay: 0.5 + (i * 0.1) }} className="text-yellow-400 text-lg">⭐</motion.span>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-xl">{review.avatar}</div>
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-gray-600 text-sm">{review.role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Section8_Contact = () => (

  <section className="py-20 bg-gradient-to-br from-gray-900 via-slate-800 to-slate-900 relative overflow-hidden min-h-[70vh]">

<div
    className="absolute inset-0 z-0"
    style={{
      backgroundImage: "url('/afb22e338cbe638d3b4a64a3b7471025.jpg')",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      backgroundSize: "cover",
      opacity: 0.35,
      pointerEvents: "none"
    }}
    aria-hidden="true"
  />
    {/* Subtle dark overlay to further soften the look */}
    <div className="absolute inset-0 z-10 bg-gradient-to-tr from-indigo-900/90 via-slate-800/60 to-gray-900/80 pointer-events-none" />

    {/* Fainter, cooler accent bars */}
    <div className="absolute top-12 left-0 w-4/12 h-20 bg-gradient-to-r from-cyan-700/20 to-indigo-800/5 blur-2xl rounded-r-2xl pointer-events-none" />
    <div className="absolute bottom-12 right-0 w-2/12 h-20 bg-gradient-to-l from-indigo-700/20 to-cyan-700/5 blur-2xl rounded-l-2xl pointer-events-none" />

    <div className="max-w-5xl mx-auto px-6 relative z-10">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Contact Info Box */}
        <div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-7 drop-shadow">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-200 mb-10 max-w-md">
            Visit our Kerala showroom or call us today for expert tire consultation and professional installation services.
          </p>
          <div className="flex flex-col gap-5 mb-10">
            {contactDetails.map((item, i) => (
              <motion.div
                key={item.text}
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: i * 0.15, type: "spring" }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 8px 32px 0 rgba(34,197,243,0.18)", // teal/blue
                  background: "rgba(30,41,59, 0.19)"
                }}
                className="group flex items-center gap-4 px-6 py-4 rounded-xl bg-white/5 transition-all duration-250 backdrop-blur-md cursor-pointer border border-white/10 hover:border-cyan-400"
              >
                <span className="text-2xl transition-transform group-hover:scale-125">{item.icon}</span>
                <span className="text-slate-200 text-base group-hover:text-white transition-all">{item.text}</span>
              </motion.div>
            ))}
          </div>
          <div className="flex gap-5">
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="relative overflow-hidden px-8 py-4 rounded-full font-semibold text-base bg-cyan-400/90 text-slate-900 shadow-lg group transition-all"
              type="button"
            >
              <span className="relative z-10">Call Now</span>
              <span className="absolute left-0 top-0 w-full h-full bg-cyan-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
            <motion.button
              whileHover={{
                backgroundColor: "rgba(34,197,243,0.13)",
                borderColor: "#f0fdfa",
                color: "#e0f2fe",
                y: -3
              }}
              whileTap={{ scale: 0.97 }}
              className="border-2 border-cyan-100/60 text-blue-50 px-8 py-4 rounded-full font-semibold text-base hover:border-cyan-300 shadow-lg transition-all bg-cyan-50/10 hover:bg-cyan-50/20"
              type="button"
            >
              Get Directions
            </motion.button>
          </div>
        </div>
        {/* Showroom/Map Card for Kerala */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="bg-white/90 border backdrop-blur-md border-cyan-50 rounded-3xl p-4 shadow-xl w-full max-w-md relative hover:shadow-2xl transition-shadow duration-300">
            {/* Embedded Map */}
            <div className="w-full h-80 rounded-2xl overflow-hidden mb-7">
              <iframe
                title="Thiruvananthapuram Kerala Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.5300108786646!2d76.8089543!3d8.7360981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05e9525cd83f6f%3A0x96f1cf11926c9287!2sNew%20Bombay%20Tyre!5e0!3m2!1sen!2sae!4v1753960724022!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-cyan-900 mb-1">Visit Thiruvananthapuram</h3>
              <p className="text-cyan-900/75">Kerala capital, easy showroom access</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);


// --- 3. MAIN COMPONENT ---
// The final component assembles all the sections in order.

const Home = () => {
  // A single useEffect for any global, one-time animations
  useEffect(() => {
    gsap.to('.floating-particle', {
      y: -30,
      duration: 4,
      ease: 'power2.inOut',
      stagger: 0.3,
      repeat: -1,
      yoyo: true
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <style>{`.gpu-layer { will-change: transform; }`}</style>

      <Section1_Hero />
      <Section2_ValueProps />
      <Section3_Safety />
      <Section4_Services />
      <Section5_ExpertSolutions />
      <Section6_Partners />
      <Section7_Testimonials />
      <Section8_Contact />


      {/* A placeholder for a footer if you have one */}
      {/* <Footer /> */}
    </motion.div>
  );
};

export default Home;
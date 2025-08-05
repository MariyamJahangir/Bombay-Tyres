import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Scale,
  Wrench,
  Wind,
  RotateCcw,
  Shield,
  ArrowDown,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Tilt from "react-parallax-tilt";

gsap.registerPlugin(ScrollTrigger);

// --- THEME & ASSETS ---
// These are now mapped to your Tailwind theme for consistency.
const PRIMARY_COLOR_HEX = '#204090'; // primary-500
const PREMIUM_DARK_BG = '#1a2544'; // premium-900

const bgHero =
  "https://i.pinimg.com/1200x/7b/e6/d2/7be6d26233ad1fe20940ff7727cccf8d.jpg";
const bgServicesLight =
  "https://images.unsplash.com/photo-1599227284487-a823335718b7?auto=format&fit=crop&w=1500&q=80";
const bgProcess =
  "https://i.pinimg.com/1200x/dd/68/94/dd689485ec713a86e2de02a29cbe7834.jpg";

// --- DATA (Unchanged) ---
const services = [
  {
    icon: Settings,
    title: "Precision Installation",
    description:
      "Master-level tyre mounting using advanced equipment for optimal performance and safety.",
    features: [
      "Computer-guided mounting",
      "Torque specification compliance",
      "Quality assurance testing",
      "Performance validation",
    ],
    duration: "45 minutes",
  },
  {
    icon: Scale,
    title: "Dynamic Balancing",
    description:
      "State-of-the-art wheel balancing to eliminate vibrations and ensure a smooth, comfortable drive.",
    features: [
      "3D digital analysis",
      "Precision weight placement",
      "Road force measurement",
      "Performance optimization",
    ],
    duration: "30 minutes",
  },
  {
    icon: Wrench,
    title: "Advanced Alignment",
    description:
      "Laser-guided systems for maximum tyre life and vehicle performance.",
    features: [
      "Laser precision alignment",
      "Suspension analysis",
      "Steering geometry correction",
      "Performance testing",
    ],
    duration: "60 minutes",
  },
  {
    icon: Wind,
    title: "Premium Nitrogen Service",
    description:
      "Pure nitrogen inflation for superior pressure retention, enhancing fuel efficiency and tyre lifespan.",
    features: [
      "99.9% pure nitrogen",
      "Pressure optimization",
      "Moisture elimination",
      "Performance enhancement",
    ],
    duration: "15 minutes",
  },
  {
    icon: RotateCcw,
    title: "Strategic Rotation",
    description:
      "Professional tyre rotation following manufacturer specifications to ensure even wear.",
    features: [
      "Pattern optimization",
      "Wear analysis",
      "Pressure calibration",
      "Performance assessment",
    ],
    duration: "25 minutes",
  },
  {
    icon: Shield,
    title: "Expert Repair Solutions",
    description:
      "Professional tyre repair using industry-leading techniques and materials for safe restoration.",
    features: [
      "Damage assessment",
      "Professional patching",
      "Structural integrity testing",
      "Safety certification",
    ],
    duration: "40 minutes",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Expert Consultation",
    description:
      "Comprehensive assessment of your vehicle and driving requirements.",
  },
  {
    step: "02",
    title: "Precision Analysis",
    description: "Advanced diagnostic evaluation using state-of-the-art equipment.",
  },
  {
    step: "03",
    title: "Master Craftsmanship",
    description: "Professional service execution with meticulous attention to detail.",
  },
  {
    step: "04",
    title: "Performance Validation",
    description:
      "Comprehensive testing and quality assurance before delivery.",
  },
];

// --- HELPER FUNCTION (Unchanged) ---
function handleServiceInquiry() {
  const message =
    "Hi! I'd like to schedule a service appointment. Could you help me with availability and pricing?";
  const whatsappUrl = `https://wa.me/971501234567?text=${encodeURIComponent(
    message
  )}`;
  window.open(whatsappUrl, "_blank");
}

// --- REUSABLE COMPONENTS ---
function FloatingAurora({ size, top, left, delay = 0, color = `rgba(32, 64, 144, 0.1)` }: { size: number; top: string; left: string; delay?: number; color?: string; }) {
  return (
    <motion.div
      animate={{ y: [0, -25, 0], x: [0, 20, 0], scale: [1, 1.05, 1] }}
      transition={{ repeat: Infinity, duration: 15 + Math.random() * 10, ease: "easeInOut", delay }}
      style={{ position: "absolute", top, left, width: size, height: size, borderRadius: "50%", backgroundColor: color, filter: "blur(80px)", pointerEvents: "none", zIndex: 0 }}
    />
  );
}

function FloatingBubble({ size, top, left, duration, delay = 0 }: { size: number; top: string; left: string; duration: number; delay?: number; }) {
  return (
    <motion.div
      className="absolute pointer-events-none z-0 rounded-full"
      style={{
        top,
        left,
        width: size,
        height: size,
        backgroundColor: "rgba(32, 64, 144, 0.15)", // New primary color
        boxShadow: "0 0 20px rgba(32, 64, 144, 0.2)", // New primary color
      }}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: -100, opacity: [0, 1, 1, 0] }}
      transition={{
        delay,
        duration,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

// --- MAIN COMPONENT ---
function Services() {
  const servicesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parallaxSections = gsap.utils.toArray(".parallax-section");
    parallaxSections.forEach((section: any) => {
      gsap.to(section, {
        backgroundPosition: `50% 100%`,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    const servicesContainer = servicesContainerRef.current;
    if (!servicesContainer) return;

    const cards = gsap.utils.toArray<HTMLDivElement>(".service-card-wrapper");
    if (cards.length === 0) return;

    // Setup for opacity animation remains the same
    const firstOpaqueBg = cards[0].querySelector('.opaque-bg');
    if (firstOpaqueBg) gsap.set(firstOpaqueBg, { opacity: 1 });
    cards.slice(1).forEach(card => {
        const opaqueBg = card.querySelector('.opaque-bg');
        if (opaqueBg) gsap.set(opaqueBg, { opacity: 0 });
    });
    gsap.set(cards, { zIndex: (i) => i });
    gsap.set(cards.slice(1), { yPercent: 101 });

    const timeline = gsap.timeline({
      scrollTrigger: { trigger: servicesContainer, pin: true, scrub: 1, start: "top top", end: () => `+=${(cards.length) * 50}%` },
    });

    cards.slice(0, -1).forEach((card, index) => {
        const currentCard = cards[index];
        const nextCard = cards[index+1];
        const currentOpaqueBg = currentCard.querySelector('.opaque-bg');
        const nextOpaqueBg = nextCard.querySelector('.opaque-bg');

        timeline
            .to(currentCard, { scale: 0.95, yPercent: -5 }, `card-step-${index}`)
            .to(currentOpaqueBg, { opacity: 0 }, `card-step-${index}`)
            .to(nextCard, { yPercent: 0 }, `card-step-${index}`)
            .to(nextOpaqueBg, { opacity: 1 }, `card-step-${index}`);
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      if (timeline) timeline.kill();
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-premium-900 to-neutral-950 text-neutral-200 font-sans">
      {/* Hero Section */}
      <section
        id="hero"
        style={{ background: `linear-gradient(to bottom, rgba(26, 37, 68, 0.5), ${PREMIUM_DARK_BG} 90%), url('${bgHero}') center top / cover no-repeat` }}
        className="parallax-section relative flex h-screen min-h-[700px] flex-col items-center justify-center p-4 overflow-hidden"
      >
        <FloatingAurora size={400} top="5%" left="5%" delay={0} />
        <FloatingAurora size={300} top="60%" left="70%" delay={3} />
        <FloatingAurora size={250} top="40%" left="40%" delay={6} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }} className="relative z-10 text-center max-w-4xl" >
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-100 via-primary-300 to-primary-500 drop-shadow-lg">
            Master-Level Service Solutions
          </h1>
          <p className="mt-6 text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto font-light">
            Experience excellence through precision engineering, advanced technology, and stunning modern design.
          </p>
          <motion.a href="#services" whileHover={{ scale: 1.05, y: -5, boxShadow: `0 0 25px rgba(32, 64, 144, 0.5)` }} whileTap={{ scale: 0.95 }} className="mt-10 inline-block rounded-full bg-primary-500/80 backdrop-blur-sm px-8 py-4 text-base font-semibold text-white shadow-lg ring-1 ring-white/10 transition-all duration-300 hover:bg-primary-500" >
            Explore Our Services
          </motion.a>
        </motion.div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} className="absolute bottom-10 z-10" >
          <ArrowDown className="w-6 h-6 text-neutral-400" />
        </motion.div>
      </section>
      <hr className="border-premium-800" />

      {/* Services Section */}
      <section
        id="services"
        className="relative bg-neutral-50 overflow-hidden py-24 px-4 sm:px-6 lg:px-8"
      >
        <FloatingBubble size={40} top="20%" left="10%" duration={15} delay={0} />
        <FloatingBubble size={60} top="50%" left="80%" duration={20} delay={3} />
        <FloatingBubble size={25} top="80%" left="5%" duration={18} delay={1} />
        <FloatingBubble size={50} top="10%" left="90%" duration={22} delay={5} />
        <FloatingBubble size={35} top="90%" left="30%" duration={16} delay={2} />
        <FloatingBubble size={45} top="5%" left="40%" duration={25} delay={7} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-premium-900 to-primary-700">
              What We Do Best
            </h2>
            <p className="mt-4 text-lg text-primary-700 max-w-2xl mx-auto font-normal">
              A comprehensive suite of services delivered with unparalleled expertise.
            </p>
          </div>
          
          <div ref={servicesContainerRef} className="relative h-screen">
            {services.map((service, i) => (
              <div key={i} className="service-card-wrapper absolute inset-0 flex justify-center items-center">
                <div className="w-full max-w-5xl px-4">
                  <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} glareEnable={true} glareMaxOpacity={0.1} glareColor={PRIMARY_COLOR_HEX} glarePosition="all" scale={1} transitionSpeed={1500} className="h-full rounded-3xl">
                    <article className="relative group h-full p-8 rounded-3xl bg-gradient-to-br from-premium-900/80 via-primary-900/40 to-premium-900/80 backdrop-blur-lg border border-primary-300/20 shadow-2xl shadow-primary-900/30 transition-all duration-300 hover:border-primary-300/60 flex flex-col min-w-[370px]">
                      <div className="opaque-bg absolute inset-0 z-0 rounded-3xl bg-gradient-to-br from-premium-900 via-accent-800 to-premium-900 opacity-0"></div>
                      
                      <div className="relative z-10 flex-grow flex flex-col">
                        <div className="flex-grow">
                            <div className="mb-6 w-14 h-14 rounded-2xl flex items-center justify-center bg-premium-800/70 border border-primary-400/30 text-primary-400 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-primary-500/20">
                                <service.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-neutral-100 transition-colors duration-300 group-hover:text-primary-300">
                                {service.title}
                            </h3>
                            <p className="mb-6 text-neutral-300 text-base leading-relaxed">
                                {service.description}
                            </p>
                            <ul className="mb-8 space-y-2 text-neutral-300">
                                {service.features.map((f, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-primary-400/70"></span>
                                    {f}
                                </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex-shrink-0 flex items-center justify-between pt-4 border-t border-primary-300/20">
                            <span className="text-xs text-neutral-400">
                                Approx.{" "}
                                <span className="font-semibold text-neutral-200">
                                {service.duration}
                                </span>
                            </span>
                            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={handleServiceInquiry} className="px-5 py-2 rounded-full bg-primary-500/90 text-white font-semibold shadow-md text-xs transition-colors hover:bg-primary-600">
                                Book Now
                            </motion.button>
                        </div>
                      </div>
                    </article>
                  </Tilt>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <hr className="border-premium-800" />

      {/* Process Section */}
      <section
        id="process"
        style={{ background: `linear-gradient(to bottom, rgba(26, 37, 68, 0.7), ${PREMIUM_DARK_BG} 90%), url('${bgProcess}') center center / cover no-repeat` }}
        className="parallax-section py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 to-primary-400">
              Our Excellence Process
            </h2>
            <p className="mt-4 text-lg text-neutral-400 max-w-2xl mx-auto">
              A systematic approach to delivering exceptional results with unwavering attention to detail.
            </p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-5 bottom-5 w-0.5 bg-premium-700/50 rounded-full"></div>
            {processSteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`relative mb-12 md:mb-0 flex items-center w-full ${isEven ? "md:justify-start" : "md:justify-end"}`}>
                  <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-premium-600 border-2 border-premium-400/50 shadow-lg"></div>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.5 }}
                    className={`w-full md:w-5/12 p-6 rounded-2xl bg-premium-800/40 backdrop-blur-md border border-premium-400/10 shadow-lg ${isEven ? "md:text-right" : "md:text-left"}`}
                  >
                    <div className={`flex items-center gap-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                      <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-premium-700/50 border border-premium-600 font-mono text-xl font-bold text-primary-400">
                        {step.step}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-1 text-neutral-100">{step.title}</h3>
                        <p className="text-neutral-400">{step.description}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
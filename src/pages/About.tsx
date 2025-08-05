import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Flag, Rocket, ShieldCheck, Handshake, Eye, Gem } from 'lucide-react';

// A placeholder for your background image. Ensure the path is correct.
import visionBg from '/Firefly_make the image liek a cinematic one.with tyre like focused 350433.jpg';

// Reusable Animation Variants
const sectionFadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  },
};

const cardStagger = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardFadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};


const About = () => {
  // A hook for the parallax effect on the final section
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0.7, 1], ['-25%', '0%']);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className=""
    >
      {/* SECTION 1: HERO (Dark Theme) - UPDATED */}
      <section className="relative h-[100vh] bg-premium-900 flex flex-col items-center justify-center text-white overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(https://i.pinimg.com/1200x/a4/1a/d7/a41ad7cdc194ea00af19e44ed84d9e96.jpg)` }}
        />
        {/* Dark Overlay for text contrast */}
        <div className="absolute inset-0 bg-premium-900/70" />

        {/* Content */}
        <div className="relative z-10 text-center px-4">
  <motion.h1
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-gradient-to-r from-premium-100 to-primary-500 bg-clip-text text-transparent"
  >
    The Art of Motion.
  </motion.h1>
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
    className="max-w-2xl mx-auto text-lg md:text-xl bg-gradient-to-r from-premium-200 to-primary-300 bg-clip-text text-transparent"
  >
    We don't just service cars; we elevate them. Discover the dedication, precision, and passion that define our journey.
  </motion.p>
</div>

      </section>

      {/* SECTION 2: OUR STORY (Light Theme) */}
      <section className="bg-neutral-50 text-neutral-800 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionFadeIn}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">A Legacy in the Making</h2>
            <p className="mt-4 text-lg text-neutral-600">Our history is built on milestones of innovation and trust.</p>
          </motion.div>

          {/* Horizontal Timeline */}
          <div className="relative">
            {/* The line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-neutral-200" />

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-x-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardStagger}
            >
              {[
                { icon: <Flag />, year: "2005", title: "Genesis", text: "A humble beginning fueled by an obsession with automotive perfection." },
                { icon: <Rocket />, year: "2014", title: "Expansion", text: "Our reputation for quality led us to a new, state-of-the-art facility." },
                { icon: <Gem />, year: "Today", title: "Excellence", text: "The trusted destination for discerning owners who demand the best." },
              ].map((item) => (
                <motion.div key={item.year} variants={cardFadeInUp} className="text-center relative px-4">
                  <div className="relative inline-block">
                    <div className="absolute -inset-2 bg-gradient-to-br from-primary-400 to-primary-500 rounded-lg blur opacity-20 md:hidden" />
                    <div className="relative z-10 w-16 h-16 mx-auto flex items-center justify-center bg-white shadow-lg rounded-full border border-neutral-200">
                      {React.cloneElement(item.icon, { className: "w-8 h-8 text-primary-500" })}
                    </div>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{item.title} <span className="text-primary-500 font-semibold">({item.year})</span></h3>
                  <p className="mt-2 text-neutral-600">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CORE VALUES (Dark Theme) */}
      <section className="bg-premium-900 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionFadeIn}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Our Guiding Principles</h2>
            <p className="mt-4 text-lg text-neutral-400">The philosophy that steers every decision we make.</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardStagger}
          >
            {[
              { icon: <ShieldCheck />, title: "Absolute Integrity", text: "Transparent service and honest communication. Your trust is our most valued asset." },
              { icon: <Gem />, title: "Unmatched Craftsmanship", text: "Meticulous attention to detail ensures every vehicle meets our exacting standards." },
              { icon: <Handshake />, title: "A Partnership Approach", text: "We work with you, providing expert advice to enhance your driving experience." },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={cardFadeInUp}
                className="group relative p-8 bg-premium-800/50 rounded-xl border border-premium-700 overflow-hidden"
              >
                {/* Glowing Effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="p-3 inline-block bg-premium-700/60 rounded-lg border border-premium-600 mb-4">
                    {React.cloneElement(item.icon, { className: "w-7 h-7 text-primary-400" })}
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-neutral-400">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: OUR VISION (Light Parallax Theme) */}
      <section className="relative bg-white text-neutral-800 h-[70vh] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${visionBg})`, y: parallaxY}}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
          <motion.div
            className=" mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionFadeIn}
          >
            <Eye className="w-12 h-12 text-primary-500 mb-4 mx-auto" />
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              A Vision for the Road Ahead
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              Our goal is to continuously innovate, integrating sustainable practices and pioneering technology to shape the future of automotive care for generations to come.
            </p>
            <button className="mt-8 group inline-flex items-center px-6 py-3 bg-premium-900 text-white font-semibold rounded-lg hover:bg-premium-700 transition-colors duration-300 mx-auto">
              Join Our Journey
              <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

    </motion.div>
  );
};

export default About;
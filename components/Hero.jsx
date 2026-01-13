'use client';

import { motion } from 'framer-motion';
import { siteContent } from '@/data/siteContent';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background gradient animation */}
      <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 via-primary-black to-primary-black animate-pulse" />

      <motion.div
        className="relative z-10 text-center max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-block px-6 py-2 glass-effect rounded-full text-sm font-medium text-neon-blue border border-neon-blue/30">
            {siteContent.hero.badge}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          {siteContent.hero.headline}
          <br />
          <span className="text-gradient neon-glow">
            {siteContent.hero.headlineAccent}
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          {siteContent.hero.subheadline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#contact"
            className="px-8 py-4 bg-neon-gradient text-white text-lg font-semibold rounded-lg shadow-lg hover:shadow-neon-blue/50 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {siteContent.hero.primaryCTA}
          </motion.a>

          <motion.a
            href="#solution"
            className="px-8 py-4 glass-effect text-white text-lg font-semibold rounded-lg border-2 border-white/20 hover:border-neon-blue transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {siteContent.hero.secondaryCTA}
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-neon-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl" />
    </section>
  );
}

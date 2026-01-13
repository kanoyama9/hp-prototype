'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { siteContent } from '@/data/siteContent';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-effect bg-primary-black/80' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <Image
            src={siteContent.brand.logo}
            alt={siteContent.brand.serviceName}
            width={200}
            height={50}
            className="h-10 w-auto"
          />
        </div>

        <motion.a
          href="#contact"
          className="px-6 py-2 bg-neon-gradient text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {siteContent.hero.primaryCTA}
        </motion.a>
      </div>
    </motion.header>
  );
}

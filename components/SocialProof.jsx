'use client';

import { motion } from 'framer-motion';
import { siteContent } from '@/data/siteContent';

export default function SocialProof() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-primary-black/50 to-primary-black">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
            {siteContent.socialProof.text}
          </h3>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {siteContent.socialProof.logos.map((logo, index) => (
            <motion.div
              key={index}
              className="glass-effect px-8 py-4 rounded-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-32 h-12 bg-gray-700/30 rounded flex items-center justify-center">
                <span className="text-gray-500 font-medium">{logo.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

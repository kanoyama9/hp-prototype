'use client';

import { motion } from 'framer-motion';
import { siteContent } from '@/data/siteContent';

export default function Solution() {
  return (
    <section id="solution" className="py-20 px-4 bg-gradient-to-b from-primary-black to-primary-black/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {siteContent.solution.title}
          </h2>
          <p className="text-xl text-gray-300">{siteContent.solution.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteContent.solution.benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="glass-effect p-6 rounded-2xl relative overflow-hidden group hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Gradient border effect on hover */}
              <div className="absolute inset-0 bg-neon-gradient opacity-0 group-hover:opacity-20 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="text-6xl font-bold text-gradient mb-4">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-300">{benefit.description}</p>
              </div>

              {/* Neon glow effect on hover */}
              <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-neon-blue/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

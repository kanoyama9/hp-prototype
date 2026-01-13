'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { siteContent } from '@/data/siteContent';

export default function HowItWorks() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {siteContent.howItWorks.title}
        </motion.h2>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          {siteContent.howItWorks.steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="glass-effect p-8 rounded-2xl flex-1 min-w-[280px] hover:border-neon-blue transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-neon-gradient flex items-center justify-center text-2xl font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                </div>
                <p className="text-gray-300 text-lg">{step.description}</p>
              </div>

              {index < siteContent.howItWorks.steps.length - 1 && (
                <ChevronRight className="hidden lg:block w-8 h-8 text-neon-blue flex-shrink-0" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

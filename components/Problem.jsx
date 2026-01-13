'use client';

import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { siteContent } from '@/data/siteContent';

export default function Problem() {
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
          {siteContent.problem.title}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteContent.problem.issues.map((issue, index) => (
            <motion.div
              key={index}
              className="glass-effect p-8 rounded-2xl hover:border-red-500/50 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-start gap-4">
                <AlertCircle className="w-8 h-8 text-red-500 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-200">{issue}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

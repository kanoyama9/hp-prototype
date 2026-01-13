'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { siteContent } from '@/data/siteContent';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      alert('必須項目を入力してください。');
      return;
    }
    alert('お問い合わせありがとうございます。担当者より折り返しご連絡いたします。');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-primary-black to-primary-black/50">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {siteContent.contactForm.title}
          </h2>
          <p className="text-xl text-gray-300">{siteContent.contactForm.subtitle}</p>
        </motion.div>

        <motion.div
          className="glass-effect p-8 md:p-12 rounded-3xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {siteContent.contactForm.fields.map((field, index) => (
              <div key={index}>
                <label
                  htmlFor={field.name}
                  className="block text-sm font-medium mb-2"
                >
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>

                {field.type === 'textarea' ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    rows={6}
                    className="w-full glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/50 transition-all duration-300"
                  />
                ) : (
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    className="w-full glass-effect px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue/50 transition-all duration-300"
                  />
                )}
              </div>
            ))}

            <motion.button
              type="submit"
              className="w-full bg-neon-gradient text-white text-lg font-semibold py-4 rounded-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send className="w-5 h-5" />
              {siteContent.contactForm.submitButton}
            </motion.button>

            <p className="text-sm text-gray-400 text-center">
              {siteContent.contactForm.privacyNote}
            </p>
          </form>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            {siteContent.finalCTA.title}
          </h3>
          <p className="text-xl text-gray-300 mb-8">{siteContent.finalCTA.subtitle}</p>
          <motion.button
            className="px-12 py-5 bg-neon-gradient text-white text-xl font-bold rounded-lg hover:shadow-2xl hover:shadow-neon-blue/30 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {siteContent.finalCTA.buttonText}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

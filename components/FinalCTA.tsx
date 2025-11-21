'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function FinalCTA() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Email submitted:', email);
    setIsSubmitting(false);
    setEmail('');
  };

  return (
    <section
      className="section relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #000000 0%, #001A1F 100%)',
      }}
    >
      <div className="container-custom mx-auto text-center relative z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-h2 md:text-[64px] mb-12 max-w-4xl mx-auto"
        >
          Ready to own your AI presence?
        </motion.h2>

        {/* Email Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 max-w-2xl mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work Email"
            required
            className="input flex-1 w-full sm:w-auto h-14"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary h-14 whitespace-nowrap w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Processing...' : 'Get Visibility Report →'}
          </button>
        </motion.form>

        {/* Trust Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-4 text-text-secondary text-sm"
        >
          <div className="flex items-center gap-2">
            <span className="text-success">✓</span>
            <span>Free report in 60 seconds</span>
          </div>
          <span className="hidden sm:inline">•</span>
          <div className="flex items-center gap-2">
            <span className="text-success">✓</span>
            <span>No credit card needed</span>
          </div>
          <span className="hidden sm:inline">•</span>
          <div className="flex items-center gap-2">
            <span className="text-success">✓</span>
            <span>2,847 reports generated</span>
          </div>
        </motion.div>
      </div>

      {/* Background Glow Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}

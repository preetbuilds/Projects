'use client';

import { motion } from 'framer-motion';

export default function SocialProof() {
  const companies = [
    'Snitch',
    'Splash Learn',
    'Z21 Ventures',
    'Innovaccer',
    'Razorpay',
    'Meesho',
  ];

  return (
    <section className="py-20 px-6">
      <div className="container-custom mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-tiny uppercase tracking-widest text-text-tertiary mb-8"
        >
          Trusted by teams at
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-12 md:gap-16"
        >
          {companies.map((company, index) => (
            <motion.div
              key={company}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              className="text-border text-xl font-medium hover:text-text-primary transition-colors duration-200 cursor-pointer"
            >
              {company}
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: companies.length * 0.1 }}
            viewport={{ once: true }}
            className="text-text-tertiary text-lg"
          >
            +12 more
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

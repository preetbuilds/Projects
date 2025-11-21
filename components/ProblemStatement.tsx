'use client';

import { motion } from 'framer-motion';

export default function ProblemStatement() {
  return (
    <section className="section">
      <div className="container-custom mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="eyebrow text-center mb-6"
        >
          THE SHIFT
        </motion.p>

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-h2 md:text-[72px] text-center mb-20 max-w-4xl mx-auto"
        >
          Search isn't dead.
          <br />
          It just moved.
        </motion.h2>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* 2023 Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-surface border border-border rounded-2xl p-12 relative overflow-hidden"
            style={{
              background: 'radial-gradient(circle at center, #1A1A1A 0%, #111111 100%)',
            }}
          >
            <div className="text-text-tertiary text-6xl font-semibold mb-8">2023</div>

            {/* Google Search Illustration */}
            <div className="mb-8 p-4 bg-background/50 rounded-lg border border-border">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full bg-primary/30"></div>
                <div className="flex-1 h-8 bg-border/30 rounded-full"></div>
              </div>
            </div>

            {/* Process Steps */}
            <div className="space-y-4 text-text-secondary text-lg">
              <div className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <p>Users searched</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <p>Clicked 10 blue links</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <p>Made a decision</p>
              </div>
            </div>
          </motion.div>

          {/* 2025 Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ borderColor: '#00D9FF' }}
            className="bg-surface border border-border rounded-2xl p-12 relative overflow-hidden transition-all duration-300"
            style={{
              background: 'radial-gradient(circle at center, #1A1A1A 0%, #111111 100%)',
            }}
          >
            <div className="text-text-primary text-6xl font-semibold mb-8">2025</div>

            {/* AI Platforms Illustration */}
            <div className="mb-8 flex gap-3 justify-center">
              {['ChatGPT', 'Perplexity', 'Claude'].map((platform) => (
                <div
                  key={platform}
                  className="px-4 py-2 bg-accent-surface border border-border rounded-lg text-sm text-text-secondary"
                >
                  {platform}
                </div>
              ))}
            </div>

            {/* Process Steps */}
            <div className="space-y-4 text-lg">
              <div className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <p className="text-text-primary">Users ask AI</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <p className="text-text-primary">Get one answer</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <p className="text-primary font-medium">
                  Your brand was either in it, or it wasn't
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xl text-text-secondary mb-2">
            <span className="text-2xl font-semibold text-text-primary">67%</span> of product discovery will happen through AI by 2028
          </p>
          <p className="text-sm text-text-tertiary">Source: Gartner Research</p>
        </motion.div>
      </div>
    </section>
  );
}

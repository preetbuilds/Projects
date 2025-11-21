'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function WhatWeDo() {
  const features = [
    {
      icon: '↻',
      title: 'Track',
      subtitle: 'See every mention across every AI platform',
      description: 'Monitor your brand presence across ChatGPT, Perplexity, Gemini, and Claude in real-time.',
    },
    {
      icon: '◴',
      title: 'Analyze',
      subtitle: 'Know the sentiment, the source, the competition',
      description: 'Understand how AI platforms perceive your brand with detailed sentiment analysis.',
    },
    {
      icon: '↑→',
      title: 'Compete',
      subtitle: 'Benchmark against anyone in your space',
      description: 'Compare your AI visibility with competitors and identify opportunities to improve.',
    },
    {
      icon: '✨',
      title: 'Optimize',
      subtitle: 'Generate content AI platforms love to cite',
      description: 'Create optimized content that increases your chances of being mentioned by AI.',
    },
  ];

  return (
    <section className="section bg-background">
      <div className="container-custom mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="eyebrow text-center mb-6"
        >
          YOUR AI CONTROL PANEL
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-h2 md:text-[72px] text-center mb-20 max-w-4xl mx-auto"
        >
          One dashboard.
          <br />
          Every answer about you.
        </motion.h2>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group cursor-pointer"
            >
              {/* Icon */}
              <div className="text-6xl mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-3xl font-semibold mb-3 text-text-primary">
                {feature.title}
              </h3>

              {/* Subtitle */}
              <p className="text-lg text-text-secondary mb-4">
                {feature.subtitle}
              </p>

              {/* Description */}
              <p className="text-text-tertiary">
                {feature.description}
              </p>

              {/* Visual Element */}
              <div className="mt-8 h-32 relative overflow-hidden rounded-lg bg-accent-surface border border-border">
                {/* Track - Line graph */}
                {feature.title === 'Track' && (
                  <svg className="w-full h-full p-4" viewBox="0 0 200 80">
                    <motion.polyline
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 2, delay: 0.5 }}
                      viewport={{ once: true }}
                      points="0,60 40,45 80,50 120,30 160,35 200,20"
                      fill="none"
                      stroke="#00D9FF"
                      strokeWidth="2"
                    />
                  </svg>
                )}

                {/* Analyze - Sentiment bars */}
                {feature.title === 'Analyze' && (
                  <div className="flex items-end justify-around h-full p-4 gap-2">
                    {[70, 20, 10].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                        viewport={{ once: true }}
                        className="flex-1 bg-primary/30 rounded-t"
                        style={{ height: `${height}%`, transformOrigin: 'bottom' }}
                      />
                    ))}
                  </div>
                )}

                {/* Compete - Leaderboard */}
                {feature.title === 'Compete' && (
                  <div className="p-4 space-y-2">
                    {['#1 Competitor', '#2 You ↑', '#3 Other'].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                        viewport={{ once: true }}
                        className={`text-sm p-2 rounded ${
                          i === 1 ? 'bg-primary/20 text-primary' : 'bg-background text-text-tertiary'
                        }`}
                      >
                        {item}
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Optimize - Document with checkmarks */}
                {feature.title === 'Optimize' && (
                  <div className="p-4 space-y-2">
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.5 + i * 0.15 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2"
                      >
                        <span className="text-success text-sm">✓</span>
                        <div className="h-2 flex-1 bg-primary/20 rounded"></div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/platform" className="btn-ghost inline-block">
            Explore the Platform →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

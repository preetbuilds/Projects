'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Hero() {
  const headline = "Your customers are searching. Just not on Google anymore.";
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= headline.length) {
        setDisplayedText(headline.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24">
      <div className="container-custom mx-auto text-center">
        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-h1 md:text-[96px] text-[48px] font-semibold mb-6 gradient-text leading-tight max-w-6xl mx-auto"
        >
          {displayedText}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block"
          >
            |
          </motion.span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="text-2xl text-text-secondary max-w-2xl mx-auto mb-12"
        >
          Track how AI sees your brand. Across every LLM, every language, every answer.
        </motion.p>

        {/* CTA Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <Link href="/signup" className="btn-primary">
            See Your Visibility Score
          </Link>
          <Link href="/demo" className="btn-secondary">
            Watch Demo →
          </Link>
        </motion.div>

        {/* Hero Visual Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="relative h-96 flex items-center justify-center"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full max-w-4xl h-full relative">
              {/* Globe placeholder - will be replaced with actual 3D globe */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full border border-primary/30 animate-pulse"></div>
                <div className="absolute w-48 h-48 rounded-full border border-primary/20 animate-pulse"></div>
                <div className="absolute w-32 h-32 rounded-full bg-primary/10 blur-xl"></div>
              </div>

              {/* Floating cards */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 100 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: [100, -50],
                  }}
                  transition={{
                    duration: 4,
                    delay: i * 1.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className="absolute bg-surface border border-border rounded-lg p-4 max-w-xs"
                  style={{
                    left: `${20 + i * 25}%`,
                    top: '50%',
                  }}
                >
                  <p className="text-sm text-text-secondary mb-2">
                    "Best fintech for SMEs in India"
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-success">✓ Your Brand Mentioned</span>
                    <span className="text-text-tertiary">ChatGPT</span>
                  </div>
                  <span className="text-text-tertiary text-xs">2.4k searches</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.6 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-text-tertiary"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

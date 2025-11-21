'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function PlatformPreview() {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = ['Overview', 'Prompts', 'Citations', 'Competition', 'Content'];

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
          THE DASHBOARD
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-h2 md:text-[72px] text-center mb-16 max-w-4xl mx-auto"
        >
          Beautiful data.
          <br />
          Actionable insights.
        </motion.h2>

        {/* MacBook Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="relative mb-16 perspective-1000"
        >
          <div className="relative mx-auto max-w-6xl">
            {/* MacBook Frame */}
            <div className="bg-border rounded-t-2xl p-2 shadow-2xl" style={{
              boxShadow: '0 40px 80px rgba(0, 217, 255, 0.15)',
            }}>
              {/* Screen */}
              <div className="bg-background rounded-lg overflow-hidden border border-border">
                {/* Dashboard Content */}
                <div className="p-8 space-y-6">
                  {/* Visibility Score */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-text-secondary mb-2">Visibility Score</p>
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="text-6xl font-bold text-gradient"
                      >
                        87.3%
                      </motion.div>
                    </div>
                    <div className="text-right">
                      <span className="text-success text-2xl">↑ 23%</span>
                      <p className="text-text-tertiary text-sm">vs last month</p>
                    </div>
                  </div>

                  {/* Mention Graph */}
                  <div className="bg-surface border border-border rounded-lg p-6">
                    <p className="text-text-secondary mb-4">Mentions over time</p>
                    <svg className="w-full h-32" viewBox="0 0 400 80">
                      <motion.path
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 0.7 }}
                        viewport={{ once: true }}
                        d="M0,60 L50,55 L100,45 L150,50 L200,35 L250,30 L300,25 L350,20 L400,15"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="3"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#00D9FF" />
                          <stop offset="100%" stopColor="#0084FF" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>

                  {/* Top Queries */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-surface border border-border rounded-lg p-4">
                      <p className="text-text-secondary text-sm mb-2">Top Query</p>
                      <p className="text-text-primary">"Best fintech for SMEs"</p>
                      <p className="text-primary text-sm mt-2">5.2k searches</p>
                    </div>
                    <div className="bg-surface border border-border rounded-lg p-4">
                      <p className="text-text-secondary text-sm mb-2">Top Competitor</p>
                      <p className="text-text-primary">RazorpayX</p>
                      <p className="text-warning text-sm mt-2">84.1% visibility</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* MacBook Bottom */}
            <div className="relative">
              <div className="h-2 bg-border mx-auto w-full"></div>
              <div className="h-1 bg-border/50 mx-auto w-5/6"></div>
            </div>
          </div>
        </motion.div>

        {/* Feature Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center gap-8 flex-wrap"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-lg transition-all duration-300 pb-2 border-b-2 ${
                activeTab === tab
                  ? 'text-text-primary border-primary'
                  : 'text-text-secondary border-transparent hover:text-text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

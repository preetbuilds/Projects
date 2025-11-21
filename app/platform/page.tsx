'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function Platform() {
  const features = [
    {
      eyebrow: 'TRACK',
      title: 'Know what they're asking',
      description: 'See the exact prompts users type across ChatGPT, Perplexity, Gemini, and Claude. Filter by volume, sentiment, language.',
      stats: [
        '50K+ prompts tracked daily',
        '12 Indian languages',
        'Real-time updates',
      ],
      image: 'prompt-dashboard',
    },
    {
      eyebrow: 'MEASURE',
      title: 'See where AI cites you',
      description: 'Discover which sources AI platforms use when they mention you. Earned media, owned content, competitor mentions - all tracked.',
      stats: [
        'Citation type breakdown',
        'Domain authority scores',
        'Trend analysis',
      ],
      image: 'citation-dashboard',
    },
    {
      eyebrow: 'COMPETE',
      title: 'Benchmark against competitors',
      description: 'Compare your visibility score with anyone in your space. See where they win, where you win, and where the opportunities are.',
      stats: [
        'Side-by-side comparison',
        'Share of voice metrics',
        'Gap analysis',
      ],
      image: 'competition-dashboard',
    },
    {
      eyebrow: 'OPTIMIZE',
      title: 'Content that AI loves',
      description: 'Generate and optimize content that increases your citation probability. Our AI analyzes what works and suggests improvements.',
      stats: [
        'AI-powered suggestions',
        'Citation optimization',
        'Performance tracking',
      ],
      image: 'content-dashboard',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="section pt-32">
        <div className="container-custom mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-h1 md:text-[96px] text-center mb-16"
          >
            This is your dashboard.
          </motion.h1>

          {/* Demo Video Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-5xl mx-auto mb-12"
          >
            <div className="relative bg-surface border border-border rounded-2xl overflow-hidden aspect-video">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-10 h-10 text-primary"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    Watch the 90-second platform demo
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <a href="/signup" className="btn-primary inline-block">
              Try it yourself - Start free trial →
            </a>
          </motion.div>
        </div>
      </section>

      {/* Feature Sections */}
      {features.map((feature, index) => (
        <section
          key={feature.title}
          className={`section ${index % 2 === 0 ? 'bg-background' : 'bg-surface'}`}
        >
          <div className="container-custom mx-auto">
            <div className={`grid md:grid-cols-2 gap-16 items-center ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}>
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={index % 2 === 1 ? 'md:order-2' : ''}
              >
                <p className="eyebrow mb-4">{feature.eyebrow}</p>
                <h2 className="text-h3 md:text-[56px] mb-6">
                  {feature.title}
                </h2>
                <p className="text-xl text-text-secondary mb-8">
                  {feature.description}
                </p>
                <ul className="space-y-3">
                  {feature.stats.map((stat, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="text-primary">→</span>
                      <span className="text-text-primary">{stat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Screenshot Placeholder */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className={index % 2 === 1 ? 'md:order-1' : ''}
              >
                <div className="bg-accent-surface border border-border rounded-xl p-8 aspect-video flex items-center justify-center">
                  <p className="text-text-tertiary">
                    {feature.image} screenshot
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      <Footer />
    </main>
  );
}

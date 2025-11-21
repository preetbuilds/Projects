'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function About() {
  const founders = [
    {
      name: 'Amarpreet Singh',
      role: 'Strategy',
      education: 'Economics, IIT KGP',
      bio: 'Former consultant turned entrepreneur. Obsessed with understanding how AI changes consumer behavior.',
      initials: 'AS',
      linkedin: 'https://linkedin.com',
    },
    {
      name: 'Samridh Joshi',
      role: 'Technology',
      education: 'Chemical Engg, IIT KGP',
      bio: 'Built the entire platform from scratch. Previously at a top tech company, now building for the future.',
      initials: 'SJ',
      linkedin: 'https://linkedin.com',
    },
    {
      name: 'Unnat Agrawal',
      role: 'Outreach',
      education: 'MnC, IIT KGP',
      bio: 'The face of Discovrr. Connects with customers, understands their pain, and makes sure we solve it.',
      initials: 'UA',
      linkedin: 'https://linkedin.com',
    },
  ];

  const timeline = [
    {
      period: '2024 Early',
      title: 'The Problem',
      description: 'Noticed brands disappearing from AI answers',
    },
    {
      period: '2024 Mid',
      title: 'First Prototype',
      description: 'Built first prototype tracking ChatGPT',
    },
    {
      period: '2024 Late',
      title: 'First Customer',
      description: 'First customer (Snitch) saw 847% increase',
    },
    {
      period: '2025',
      title: 'Expansion',
      description: 'Tracking across all major LLMs, 12 languages',
    },
    {
      period: 'Today',
      title: 'Growth',
      description: 'Helping 50+ brands dominate AI search',
    },
  ];

  const values = [
    {
      title: 'Transparent',
      description: 'No BS. Clear pricing. Real data.',
      icon: '👁️',
    },
    {
      title: 'Fast',
      description: 'Ship weekly. Move fast. Build fast.',
      icon: '⚡',
    },
    {
      title: 'Impact-driven',
      description: 'Real metrics. Real growth. Real revenue.',
      icon: '📈',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="section pt-32">
        <div className="container-custom mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-h1 md:text-[96px] mb-6 max-w-5xl mx-auto"
          >
            Three students.
            <br />
            One problem.
            <br />
            Infinite brands to help.
          </motion.h1>
        </div>
      </section>

      {/* Founder Cards */}
      <section className="section">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {founders.map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                {/* Photo Placeholder */}
                <div className="relative mb-6 mx-auto w-48 h-48 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-gradient-end/20 backdrop-blur-sm flex items-center justify-center border border-primary/30 group-hover:border-primary transition-colors duration-300">
                    <span className="text-6xl font-bold text-primary">
                      {founder.initials}
                    </span>
                  </div>
                </div>

                {/* Name & Role */}
                <h3 className="text-2xl font-semibold text-text-primary mb-1">
                  {founder.name}
                </h3>
                <p className="text-primary font-medium mb-2">{founder.role}</p>
                <p className="text-text-tertiary text-sm mb-4">{founder.education}</p>

                {/* Bio */}
                <p className="text-text-secondary mb-6 leading-relaxed">
                  {founder.bio}
                </p>

                {/* LinkedIn Link */}
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span>LinkedIn</span>
                  <span>→</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Story */}
      <section className="section bg-surface">
        <div className="container-custom mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-h3 md:text-[56px] mb-6">
              Why we built Discovrr
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              The journey from a late-night observation to helping 50+ brands
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={item.period}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative mb-12 ${
                  index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto md:text-left'
                } md:w-1/2`}
              >
                {/* Dot */}
                <div className={`absolute top-0 ${
                  index % 2 === 0 ? 'md:right-0 md:translate-x-1/2' : 'md:left-0 md:-translate-x-1/2'
                } left-0 -translate-x-1/2 md:translate-y-0 w-4 h-4 bg-primary rounded-full border-4 border-background`}></div>

                {/* Content */}
                <div className="pl-8 md:pl-0 md:pr-8 ml-0">
                  <div className="bg-background border border-border rounded-xl p-6 hover:border-primary transition-colors duration-300">
                    <div className="text-primary font-semibold mb-2">{item.period}</div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-custom mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-h3 md:text-[56px] text-center mb-16"
          >
            Our values
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-6xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-semibold text-text-primary mb-4">
                  {value.title}
                </h3>
                <p className="text-text-secondary text-lg">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-surface">
        <div className="container-custom mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-h3 md:text-[48px] mb-6">
              Want to join us?
            </h2>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              We're always looking for talented people who share our vision
            </p>
            <a href="mailto:careers@discovrr.ai" className="btn-primary inline-block">
              View Open Positions →
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

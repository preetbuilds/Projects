'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Customers() {
  const featuredCase = {
    company: 'Snitch',
    logo: 'SNITCH',
    industry: 'Fashion & Apparel',
    challenge: 'Snitch was invisible in AI-powered searches despite having strong SEO rankings. When users asked ChatGPT or Perplexity for Indian fashion brands, competitors were mentioned but Snitch wasn't.',
    solution: 'Using Discovrr, Snitch identified key prompts where they should appear, optimized their content strategy, and tracked their visibility score daily. They focused on creating citation-worthy content and earned media.',
    results: [
      {
        metric: '↑ 847%',
        description: 'Increase in AI visibility score',
      },
      {
        metric: '₹2.1Cr',
        description: 'Saved in customer acquisition costs',
      },
      {
        metric: '#1',
        description: 'Ranking in AI searches for "Indian streetwear"',
      },
      {
        metric: '60 days',
        description: 'Time to achieve results',
      },
    ],
    testimonial: {
      quote: "We went from zero AI mentions to being cited in 8 out of 10 relevant searches. Discovrr helped us crack the code on AI visibility, and it's now as important as our SEO strategy.",
      person: 'Rajesh Kumar',
      role: 'Head of Growth, Snitch',
    },
    pdfLink: '/case-studies/snitch.pdf',
  };

  const moreCustomers = [
    {
      logo: 'SPLASH LEARN',
      industry: 'EdTech',
      result: '↑ 523% visibility in education-related AI searches',
      link: '/case-studies/splash-learn',
    },
    {
      logo: 'Z21 VENTURES',
      industry: 'Venture Capital',
      result: '15 portfolio companies using Discovrr',
      link: '/case-studies/z21-ventures',
    },
    {
      logo: 'INNOVACCER',
      industry: 'HealthTech',
      result: '#1 for "healthcare data platform" in ChatGPT',
      link: '/case-studies/innovaccer',
    },
    {
      logo: 'RAZORPAY',
      industry: 'FinTech',
      result: '↑ 420% in payment solution queries',
      link: '/case-studies/razorpay',
    },
    {
      logo: 'MEESHO',
      industry: 'E-commerce',
      result: 'Dominant in regional language searches',
      link: '/case-studies/meesho',
    },
    {
      logo: 'CRED',
      industry: 'FinTech',
      result: '↑ 380% visibility in credit card queries',
      link: '/case-studies/cred',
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
            className="text-h1 md:text-[96px] mb-6"
          >
            Brands winning in AI search
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl text-text-secondary max-w-3xl mx-auto"
          >
            See how leading Indian brands use Discovrr to dominate AI-powered search
          </motion.p>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="section">
        <div className="container-custom mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-surface border border-border rounded-3xl p-12 md:p-16"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-12 flex-wrap gap-4">
              <div>
                <div className="text-4xl font-semibold text-border mb-2">
                  {featuredCase.logo}
                </div>
                <div className="inline-block px-3 py-1 bg-accent-surface border border-border rounded-full text-sm text-text-secondary">
                  {featuredCase.industry}
                </div>
              </div>
              <Link
                href={featuredCase.pdfLink}
                className="btn-ghost"
              >
                Download PDF →
              </Link>
            </div>

            {/* Challenge */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-text-primary mb-4">
                The Challenge
              </h3>
              <p className="text-lg text-text-secondary leading-relaxed">
                {featuredCase.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-text-primary mb-4">
                The Solution
              </h3>
              <p className="text-lg text-text-secondary leading-relaxed">
                {featuredCase.solution}
              </p>
            </div>

            {/* Results */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-text-primary mb-8">
                The Results
              </h3>
              <div className="grid md:grid-cols-4 gap-8">
                {featuredCase.results.map((result, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="text-4xl md:text-5xl font-bold text-primary mb-3">
                      {result.metric}
                    </div>
                    <p className="text-text-secondary">{result.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="bg-accent-surface border border-border rounded-2xl p-8">
              <blockquote className="text-xl text-text-primary mb-6 leading-relaxed">
                "{featuredCase.testimonial.quote}"
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-gradient-end flex items-center justify-center text-background font-semibold">
                  {featuredCase.testimonial.person.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-text-primary font-medium">
                    {featuredCase.testimonial.person}
                  </div>
                  <div className="text-text-secondary text-sm">
                    {featuredCase.testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* More Customers Grid */}
      <section className="section bg-surface">
        <div className="container-custom mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-h3 md:text-[56px] text-center mb-16"
          >
            More success stories
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {moreCustomers.map((customer, index) => (
              <motion.div
                key={customer.logo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={customer.link}>
                  <div className="card group h-full">
                    <div className="text-2xl font-semibold text-border group-hover:text-text-primary transition-colors duration-200 mb-3">
                      {customer.logo}
                    </div>
                    <div className="inline-block px-3 py-1 bg-accent-surface border border-border rounded-full text-xs text-text-secondary mb-6">
                      {customer.industry}
                    </div>
                    <p className="text-text-secondary mb-4">{customer.result}</p>
                    <span className="text-primary group-hover:gap-2 inline-flex items-center gap-1 transition-all duration-200">
                      Read more <span>→</span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-custom mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-surface border border-border rounded-3xl p-16"
          >
            <h2 className="text-h3 md:text-[48px] mb-6">
              Ready to write your success story?
            </h2>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              Join 50+ leading brands using Discovrr to dominate AI search
            </p>
            <Link href="/signup" className="btn-primary inline-block">
              Start Free Trial →
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

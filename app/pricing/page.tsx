'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Free',
      price: { monthly: 0, annual: 0 },
      description: 'Perfect for trying out Discovrr',
      features: {
        'Prompt tracking': '1,000',
        'Competitors tracked': '2',
        'Reports': 'Weekly',
        'Languages': '3',
        'Support': 'Email',
        'Citation tracking': false,
        'Content generator': false,
        'API access': false,
        'Custom integrations': false,
        'Dedicated CSM': false,
        'SLA': false,
      },
      cta: 'Start Free',
      ctaLink: '/signup',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: { monthly: 24999, annual: 19999 },
      description: 'For growing brands serious about AI visibility',
      features: {
        'Prompt tracking': '25,000',
        'Competitors tracked': '10',
        'Reports': 'Daily',
        'Languages': '12',
        'Support': 'Priority',
        'Citation tracking': true,
        'Content generator': true,
        'API access': true,
        'Custom integrations': false,
        'Dedicated CSM': false,
        'SLA': false,
      },
      cta: 'Start Trial',
      ctaLink: '/signup?plan=pro',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: { monthly: 'Custom', annual: 'Custom' },
      description: 'For teams that need everything',
      features: {
        'Prompt tracking': 'Unlimited',
        'Competitors tracked': 'Unlimited',
        'Reports': 'Real-time',
        'Languages': 'All',
        'Support': '24/7',
        'Citation tracking': true,
        'Content generator': true,
        'API access': true,
        'Custom integrations': true,
        'Dedicated CSM': true,
        'SLA': true,
      },
      cta: 'Contact Sales',
      ctaLink: '/contact',
      highlighted: false,
    },
  ];

  const comparisonFeatures = [
    { name: 'Prompt tracking', category: 'Core Features' },
    { name: 'Competitors tracked', category: 'Core Features' },
    { name: 'Reports', category: 'Core Features' },
    { name: 'Languages', category: 'Core Features' },
    { name: 'Support', category: 'Support' },
    { name: 'Citation tracking', category: 'Advanced Features' },
    { name: 'Content generator', category: 'Advanced Features' },
    { name: 'API access', category: 'Advanced Features' },
    { name: 'Custom integrations', category: 'Enterprise' },
    { name: 'Dedicated CSM', category: 'Enterprise' },
    { name: 'SLA', category: 'Enterprise' },
  ];

  const faqs = [
    {
      question: 'How does the free trial work?',
      answer: 'Start with a 14-day free trial of any paid plan. No credit card required. Cancel anytime.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, and bank transfers for annual plans.',
    },
    {
      question: 'Can I change plans anytime?',
      answer: 'Yes! Upgrade or downgrade anytime. Changes take effect immediately with prorated billing.',
    },
    {
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee if you\'re not satisfied with Discovrr.',
    },
  ];

  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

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
            Simple pricing.
            <br />
            No surprises.
          </motion.h1>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-4 mb-16"
          >
            <span className={`${!isAnnual ? 'text-text-primary' : 'text-text-secondary'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
                isAnnual ? 'bg-primary' : 'bg-border'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-5 h-5 bg-text-primary rounded-full transition-transform duration-200 ${
                  isAnnual ? 'transform translate-x-7' : ''
                }`}
              />
            </button>
            <span className={`${isAnnual ? 'text-text-primary' : 'text-text-secondary'}`}>
              Annual <span className="text-success text-sm ml-1">Save 20%</span>
            </span>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className={`relative rounded-2xl p-10 transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-surface border-2 border-primary shadow-lg shadow-primary/20 -mt-4 md:-mt-8 md:scale-105'
                    : 'bg-surface border border-border'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-background px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-semibold text-text-primary mb-2">
                  {plan.name}
                </h3>
                <p className="text-text-tertiary text-sm mb-6">{plan.description}</p>

                <div className="mb-8">
                  {typeof plan.price[isAnnual ? 'annual' : 'monthly'] === 'number' ? (
                    <div>
                      <span className="text-5xl font-bold text-text-primary">
                        ₹{plan.price[isAnnual ? 'annual' : 'monthly'].toLocaleString('en-IN')}
                      </span>
                      <span className="text-text-secondary">/month</span>
                    </div>
                  ) : (
                    <div className="text-3xl font-semibold text-primary">
                      {plan.price[isAnnual ? 'annual' : 'monthly']}
                    </div>
                  )}
                </div>

                <Link
                  href={plan.ctaLink}
                  className={`block text-center py-3 rounded-xl font-medium mb-8 transition-all duration-200 ${
                    plan.highlighted
                      ? 'bg-primary text-background hover:shadow-lg hover:shadow-primary/50'
                      : 'border border-border text-text-primary hover:border-primary'
                  }`}
                >
                  {plan.cta} →
                </Link>

                <div className="text-left space-y-3">
                  <p className="text-sm font-medium text-text-primary mb-4">What's included:</p>
                  {Object.entries(plan.features)
                    .slice(0, 5)
                    .map(([key, value]) => (
                      <div key={key} className="flex items-start gap-2 text-sm">
                        <span className="text-primary mt-0.5">✓</span>
                        <span className="text-text-secondary">
                          <strong className="text-text-primary">{value}</strong> {key}
                        </span>
                      </div>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section bg-surface">
        <div className="container-custom mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-h3 md:text-[56px] text-center mb-12"
          >
            Compare plans
          </motion.h2>

          <div className="overflow-x-auto">
            <table className="w-full border border-border rounded-xl overflow-hidden">
              <thead className="bg-accent-surface sticky top-0">
                <tr>
                  <th className="text-left p-4 text-text-primary font-medium">Features</th>
                  {plans.map((plan) => (
                    <th key={plan.name} className="text-center p-4 text-text-primary font-medium">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, index) => (
                  <motion.tr
                    key={feature.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.03 }}
                    viewport={{ once: true }}
                    className="border-t border-border hover:bg-background transition-colors duration-200"
                  >
                    <td className="p-4 text-text-primary">{feature.name}</td>
                    {plans.map((plan) => {
                      const value = plan.features[feature.name as keyof typeof plan.features];
                      return (
                        <td key={plan.name} className="p-4 text-center">
                          {typeof value === 'boolean' ? (
                            value ? (
                              <span className="text-success text-xl">✓</span>
                            ) : (
                              <span className="text-text-tertiary">-</span>
                            )
                          ) : (
                            <span className="text-text-primary">{value}</span>
                          )}
                        </td>
                      );
                    })}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-custom mx-auto max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-h3 md:text-[56px] text-center mb-12"
          >
            Frequently asked questions
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-surface transition-colors duration-200"
                >
                  <span className="text-lg text-text-primary font-medium pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-6 h-6 text-text-secondary flex-shrink-0 transition-transform duration-300 ${
                      openFAQ === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-6">
                    <p className="text-text-secondary leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

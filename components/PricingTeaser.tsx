'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function PricingTeaser() {
  const plans = [
    {
      name: 'Free',
      subtitle: 'Try Discovrr',
      price: '₹0',
      period: '/month',
      features: [
        '1,000 prompt tracking',
        '2 competitors',
        'Weekly reports',
        'Email support',
      ],
      cta: 'Start Free',
      ctaLink: '/signup',
      highlighted: false,
    },
    {
      name: 'Pro',
      subtitle: 'Most Popular',
      price: '₹24,999',
      period: '/month',
      features: [
        '25,000 prompt tracking',
        '10 competitors',
        'Daily reports + alerts',
        'Citation tracking',
        'Content generator',
        'Priority support',
      ],
      cta: 'Start Trial',
      ctaLink: '/signup?plan=pro',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      subtitle: 'Custom',
      price: "Let's talk",
      period: '',
      features: [
        'Unlimited everything',
        'Custom integrations',
        'Dedicated CSM',
        'White-label option',
        'API access',
        'SLA',
      ],
      cta: 'Contact Sales',
      ctaLink: '/contact',
      highlighted: false,
    },
  ];

  return (
    <section className="section">
      <div className="container-custom mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-h3 md:text-[56px] text-center mb-16"
        >
          Start free. Scale when ready.
        </motion.h2>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-2xl p-10 transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-surface border-2 border-primary shadow-lg shadow-primary/20 -mt-4 md:-mt-8 md:scale-105'
                  : 'bg-surface border border-border'
              }`}
            >
              {/* Badge for highlighted plan */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-background px-4 py-1 rounded-full text-sm font-medium">
                    {plan.subtitle}
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-text-primary mb-1">
                  {plan.name}
                </h3>
                {!plan.highlighted && (
                  <p className="text-text-tertiary text-sm">{plan.subtitle}</p>
                )}
              </div>

              {/* Price */}
              <div className="mb-8">
                {typeof plan.price === 'string' && plan.price.startsWith('₹') ? (
                  <div>
                    <span className="text-5xl font-bold text-text-primary">
                      {plan.price}
                    </span>
                    <span className="text-text-secondary">{plan.period}</span>
                  </div>
                ) : (
                  <div className="text-3xl font-semibold text-primary">{plan.price}</div>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                href={plan.ctaLink}
                className={`block text-center py-3 rounded-xl font-medium transition-all duration-200 ${
                  plan.highlighted
                    ? 'bg-primary text-background hover:shadow-lg hover:shadow-primary/50'
                    : 'border border-border text-text-primary hover:border-primary'
                }`}
              >
                {plan.cta} →
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center text-text-tertiary"
        >
          All plans include 14-day free trial • No credit card required
        </motion.p>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function CustomerProof() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      company: 'Snitch',
      logo: 'SNITCH',
      quote: "We went from zero AI mentions to being cited in 8 out of 10 relevant searches. In 60 days.",
      metrics: [
        { value: '↑ 847%', label: 'Visibility' },
        { value: '₹2.1Cr', label: 'saved in CAC' },
        { value: '#1', label: 'in category in AI search' },
      ],
      person: {
        name: 'Rajesh Kumar',
        role: 'Head of Growth, Snitch',
        photo: 'RK',
      },
    },
    {
      company: 'Splash Learn',
      logo: 'SPLASH LEARN',
      quote: "Discovrr helped us understand how AI platforms recommend learning tools. Now we're the default answer.",
      metrics: [
        { value: '↑ 523%', label: 'Visibility' },
        { value: '12M+', label: 'AI-driven sessions' },
        { value: '#2', label: 'in edtech category' },
      ],
      person: {
        name: 'Priya Sharma',
        role: 'VP Marketing, Splash Learn',
        photo: 'PS',
      },
    },
    {
      company: 'Z21 Ventures',
      logo: 'Z21',
      quote: "Our portfolio companies now track their AI visibility as closely as they track their revenue. Game changer.",
      metrics: [
        { value: '15', label: 'Portfolio companies' },
        { value: '↑ 340%', label: 'Avg visibility' },
        { value: '₹5Cr+', label: 'Value created' },
      ],
      person: {
        name: 'Amit Patel',
        role: 'Managing Partner, Z21 Ventures',
        photo: 'AP',
      },
    },
  ];

  return (
    <section className="section bg-surface">
      <div className="container-custom mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="eyebrow text-center mb-6"
        >
          CUSTOMER STORIES
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-h2 md:text-[72px] text-center mb-16 max-w-4xl mx-auto"
        >
          See how brands went from
          <br />
          invisible to inevitable
        </motion.h2>

        {/* Testimonial Cards Container */}
        <div className="relative overflow-hidden mb-8">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.company}
                className="w-full flex-shrink-0 px-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-background border border-border rounded-3xl p-12 max-w-2xl mx-auto"
                >
                  {/* Logo */}
                  <div className="text-border text-2xl font-semibold mb-8 tracking-wide">
                    {testimonial.logo}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-2xl text-text-primary mb-8 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-6 mb-8 py-6 border-y border-border">
                    {testimonial.metrics.map((metric, i) => (
                      <div key={i} className="text-center">
                        <div className="text-2xl font-semibold text-primary mb-1">
                          {metric.value}
                        </div>
                        <div className="text-sm text-text-secondary">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Person */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-gradient-end flex items-center justify-center text-background font-semibold border-2 border-primary">
                      {testimonial.person.photo}
                    </div>
                    <div>
                      <div className="text-text-primary font-medium">
                        {testimonial.person.name}
                      </div>
                      <div className="text-text-secondary text-sm">
                        {testimonial.person.role}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`transition-all duration-300 rounded-full ${
                activeIndex === index
                  ? 'w-8 h-3 bg-primary'
                  : 'w-3 h-3 bg-border hover:bg-text-tertiary'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={() =>
              setActiveIndex((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1))
            }
            className="p-3 border border-border rounded-full hover:border-primary transition-colors duration-200"
            aria-label="Previous testimonial"
          >
            <svg
              className="w-6 h-6 text-text-secondary"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <button
            onClick={() =>
              setActiveIndex((prev) => (prev < testimonials.length - 1 ? prev + 1 : 0))
            }
            className="p-3 border border-border rounded-full hover:border-primary transition-colors duration-200"
            aria-label="Next testimonial"
          >
            <svg
              className="w-6 h-6 text-text-secondary"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

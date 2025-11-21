'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    reason: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="section pt-32">
        <div className="container-custom mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-h1 md:text-[96px] mb-6">Get in touch</h1>
            <p className="text-2xl text-text-secondary max-w-2xl mx-auto">
              Have a question? Want to see a demo? We'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-semibold text-text-primary mb-8">
                Let's talk
              </h2>

              {submitted ? (
                <div className="bg-surface border border-success rounded-xl p-8 text-center">
                  <div className="text-6xl mb-4">✓</div>
                  <h3 className="text-2xl font-semibold text-text-primary mb-2">
                    Message sent!
                  </h3>
                  <p className="text-text-secondary">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-text-primary mb-2 font-medium">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input w-full"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-text-primary mb-2 font-medium">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input w-full"
                      placeholder="you@company.com"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="company" className="block text-text-primary mb-2 font-medium">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input w-full"
                      placeholder="Your company"
                    />
                  </div>

                  {/* Reason */}
                  <div>
                    <label htmlFor="reason" className="block text-text-primary mb-2 font-medium">
                      What brings you here? *
                    </label>
                    <select
                      id="reason"
                      name="reason"
                      value={formData.reason}
                      onChange={handleChange}
                      required
                      className="input w-full"
                    >
                      <option value="">Select an option</option>
                      <option value="demo">Request a demo</option>
                      <option value="sales">Talk to sales</option>
                      <option value="support">Get support</option>
                      <option value="partnership">Partnership inquiry</option>
                      <option value="press">Press inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-text-primary mb-2 font-medium">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="input w-full resize-none"
                      placeholder="Tell us more about what you need..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right: Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-semibold text-text-primary mb-8">
                  Other ways to reach us
                </h2>
              </div>

              {/* Email */}
              <div className="bg-surface border border-border rounded-xl p-6 hover:border-primary transition-colors duration-200">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">Email</h3>
                <a
                  href="mailto:hello@discovrr.ai"
                  className="text-primary hover:underline text-lg"
                >
                  hello@discovrr.ai
                </a>
              </div>

              {/* Book a Demo */}
              <div className="bg-surface border border-border rounded-xl p-6 hover:border-primary transition-colors duration-200">
                <div className="text-4xl mb-4">📅</div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Book a demo
                </h3>
                <p className="text-text-secondary mb-4">
                  See Discovrr in action with a personalized walkthrough
                </p>
                <a
                  href="https://calendly.com/discovrr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost inline-block"
                >
                  Schedule a call →
                </a>
              </div>

              {/* Chat */}
              <div className="bg-surface border border-border rounded-xl p-6 hover:border-primary transition-colors duration-200">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">Chat</h3>
                <p className="text-text-secondary mb-2">
                  We're online 9 AM - 6 PM IST
                </p>
                <button className="btn-ghost">Start chat →</button>
              </div>

              {/* Location */}
              <div className="bg-surface border border-border rounded-xl p-6">
                <div className="text-4xl mb-4">📍</div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Built in Kharagpur
                </h3>
                <p className="text-text-secondary">Serving the world 🌍</p>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-surface border border-border rounded-xl p-4 hover:border-primary transition-colors duration-200 text-center"
                >
                  <svg className="w-6 h-6 mx-auto text-text-secondary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-surface border border-border rounded-xl p-4 hover:border-primary transition-colors duration-200 text-center"
                >
                  <svg className="w-6 h-6 mx-auto text-text-secondary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                  </svg>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

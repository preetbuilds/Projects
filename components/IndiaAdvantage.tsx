'use client';

import { motion } from 'framer-motion';

export default function IndiaAdvantage() {
  const languages = [
    { name: 'हिंदी', display: 'हिंदी' },
    { name: 'Tamil', display: 'தமிழ்' },
    { name: 'Telugu', display: 'తెలుగు' },
    { name: 'Bengali', display: 'বাংলা' },
    { name: 'Gujarati', display: 'ગુજરાતી' },
    { name: 'Kannada', display: 'ಕನ್ನಡ' },
  ];

  const stats = [
    {
      number: '82%',
      description: 'of Google searches in India are in regional languages',
    },
    {
      number: '12',
      description: 'Indian languages tracked across all major LLMs',
    },
    {
      number: '40%',
      description: "of your potential customers you're currently invisible to",
    },
  ];

  const languageSupport = [
    { lang: 'Hindi', chatgpt: true, perplexity: true, gemini: true, claude: true },
    { lang: 'Tamil', chatgpt: true, perplexity: true, gemini: true, claude: false },
    { lang: 'Telugu', chatgpt: true, perplexity: false, gemini: true, claude: false },
    { lang: 'Bengali', chatgpt: true, perplexity: true, gemini: true, claude: false },
    { lang: 'Gujarati', chatgpt: true, perplexity: false, gemini: true, claude: false },
    { lang: 'Kannada', chatgpt: true, perplexity: false, gemini: true, claude: false },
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
          BUILT FOR BHARAT
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-h2 md:text-[64px] text-center mb-16 max-w-4xl mx-auto"
        >
          India doesn't search in English.
          <br />
          Do you show up in Tamil?
        </motion.h2>

        {/* Language Cloud */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 mb-20 min-h-[200px]"
        >
          {languages.map((language, index) => (
            <motion.div
              key={language.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.5 + index * 0.1,
              }}
              whileHover={{ scale: 1.2 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-medium bg-gradient-to-r from-primary to-text-primary bg-clip-text text-transparent cursor-pointer"
              style={{
                animation: `float ${3 + index * 0.5}s ease-in-out infinite`,
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {language.display}
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              viewport={{ once: true }}
              className="bg-background border border-border rounded-xl p-8 text-center"
            >
              <div className="text-6xl md:text-7xl font-semibold text-primary mb-4">
                {stat.number}
              </div>
              <p className="text-text-secondary">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          viewport={{ once: true }}
          className="bg-background border border-border rounded-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-accent-surface">
                <tr>
                  <th className="text-left p-4 text-text-secondary font-medium">Language</th>
                  <th className="text-center p-4 text-text-secondary font-medium">ChatGPT</th>
                  <th className="text-center p-4 text-text-secondary font-medium">Perplexity</th>
                  <th className="text-center p-4 text-text-secondary font-medium">Gemini</th>
                  <th className="text-center p-4 text-text-secondary font-medium">Claude</th>
                </tr>
              </thead>
              <tbody>
                {languageSupport.map((row, index) => (
                  <motion.tr
                    key={row.lang}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1 + index * 0.05 }}
                    viewport={{ once: true }}
                    className="border-t border-border hover:bg-surface transition-colors duration-200"
                  >
                    <td className="p-4 text-text-primary">{row.lang}</td>
                    <td className="p-4 text-center">
                      {row.chatgpt ? (
                        <span className="text-success text-xl">✓</span>
                      ) : (
                        <span className="text-text-tertiary">•</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.perplexity ? (
                        <span className="text-success text-xl">✓</span>
                      ) : (
                        <span className="text-warning text-xl">•</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.gemini ? (
                        <span className="text-success text-xl">✓</span>
                      ) : (
                        <span className="text-text-tertiary">•</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.claude ? (
                        <span className="text-success text-xl">✓</span>
                      ) : (
                        <span className="text-text-tertiary">•</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  );
}

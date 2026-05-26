import { useRef } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const ArrowRightIcon = Icons['ArrowRight'] || Icons['HelpCircle'];
const SparklesIcon = Icons['Sparkles'] || Icons['HelpCircle'];

function CTASection() {
  const handleTryNow = () => {
    const hero = document.querySelector('#hero');
    hero?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      const input = document.querySelector('#hero input');
      input?.focus();
    }, 600);
  };

  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 py-24 px-6 md:px-12"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-blue-400/30 blur-2xl" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex flex-col items-center text-center gap-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm"
          >
            <SparklesIcon className="w-4 h-4 text-white" />
            <span data-imagine-id="cta-badge" className="text-xs font-semibold text-white tracking-widest uppercase">
              Start Building Today
            </span>
          </motion.div>

          <h2
            data-imagine-id="cta-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] max-w-3xl"
          >
            Ship UI faster than ever before.
          </h2>

          <p
            data-imagine-id="cta-subheading"
            className="text-lg md:text-xl text-blue-100 max-w-xl leading-relaxed font-light"
          >
            Describe any React component in plain English. Get production-ready code in seconds. No sign-up, no friction.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <motion.button
              onClick={handleTryNow}
              aria-label="Try ReactGen for free"
              data-imagine-id="cta-primary-btn"
              whileHover={{ scale: 1.05, boxShadow: '0 12px 36px 0 rgba(255,255,255,0.22)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-blue-700 text-base font-bold shadow-xl hover:shadow-2xl transition-shadow duration-200"
            >
              Try It Free
              <ArrowRightIcon className="w-5 h-5" />
            </motion.button>

            <motion.button
              onClick={() => {
                const section = document.querySelector('#preview');
                section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              aria-label="See component examples"
              data-imagine-id="cta-secondary-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/30 text-white text-base font-semibold backdrop-blur-sm hover:bg-white/10 transition-colors duration-200"
            >
              See Examples
            </motion.button>
          </motion.div>

          <motion.p
            data-imagine-id="cta-note"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="text-sm text-blue-200 font-light tracking-wide"
          >
            Free forever &nbsp;•&nbsp; No credit card required &nbsp;•&nbsp; Unlimited demos
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

export default CTASection;

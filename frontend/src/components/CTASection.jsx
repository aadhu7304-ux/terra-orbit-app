import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';

const Sparkles = Icons['Sparkles'] || Icons['HelpCircle'];
const Zap = Icons['Zap'] || Icons['HelpCircle'];
const ArrowRight = Icons['ArrowRight'] || Icons['HelpCircle'];
const Circle = Icons['Circle'] || Icons['HelpCircle'];

const floatingIcons = [
  { name: 'Sparkles', x: '8%', y: '20%', size: 28, opacity: 0.18, delay: 0 },
  { name: 'Zap', x: '88%', y: '15%', size: 22, opacity: 0.15, delay: 0.4 },
  { name: 'Code2', x: '5%', y: '70%', size: 20, opacity: 0.13, delay: 0.8 },
  { name: 'Layers', x: '92%', y: '65%', size: 24, opacity: 0.16, delay: 0.2 },
  { name: 'BrainCircuit', x: '50%', y: '8%', size: 18, opacity: 0.12, delay: 0.6 },
  { name: 'Cpu', x: '75%', y: '80%', size: 20, opacity: 0.14, delay: 1.0 },
];

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const handleCTAClick = () => {
    setClicked(true);
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        const promptInput = heroSection.querySelector('input, textarea');
        if (promptInput) {
          promptInput?.focus();
        }
      }, 600);
    }
    setTimeout(() => setClicked(false), 1200);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
        staggerChildren: 0.15,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: 'easeOut' },
    },
  };

  const floatVariants = {
    animate: (delay) => ({
      y: [0, -10, 0],
      transition: {
        duration: 3.5,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'loop',
        delay,
      },
    }),
  };

  return (
    <section
      ref={ref}
      className="w-full px-4 md:px-8 mt-8 mb-16"
      aria-label="Call to action"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative overflow-hidden rounded-2xl shadow-xl mx-auto max-w-screen-xl"
        style={{}}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400 rounded-2xl" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,_rgba(255,255,255,0.5)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 pointer-events-none select-none">
          {floatingIcons.map((item, idx) => {
            const FloatIcon = Icons[item.name] || Icons['HelpCircle'];
            return (
              <motion.div
                key={idx}
                custom={item.delay}
                variants={floatVariants}
                animate="animate"
                className="absolute"
                style={{ left: item.x, top: item.y }}
              >
                <FloatIcon
                  size={item.size}
                  className="text-white"
                  style={{ opacity: item.opacity }}
                />
              </motion.div>
            );
          })}
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center py-16 px-6 md:py-20 md:px-16 gap-6">
          <motion.div variants={childVariants} className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">
              <Sparkles size={13} className="text-yellow-200" />
              <span data-imagine-id="ctasection-badge-label">No sign-up. No friction.</span>
            </span>
          </motion.div>

          <motion.h2
            variants={childVariants}
            data-imagine-id="ctasection-heading"
            className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight max-w-2xl"
          >
            Try it now—No sign&#8209;up required.
          </motion.h2>

          <motion.p
            variants={childVariants}
            data-imagine-id="ctasection-subtext"
            className="text-base md:text-lg text-blue-100 font-normal max-w-md"
          >
            Free forever. No credit card. Generate your first production-ready component in seconds.
          </motion.p>

          <motion.div variants={childVariants}>
            <motion.button
              onClick={handleCTAClick}
              onHoverStart={() => setHovered(true)}
              onHoverEnd={() => setHovered(false)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              animate={clicked ? { scale: [1, 1.08, 1] } : {}}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              data-imagine-id="ctasection-cta-button"
              aria-label="Try prompt input now"
              className="relative inline-flex items-center gap-3 bg-white text-blue-600 font-bold text-base md:text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden group cursor-pointer"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-blue-50 via-sky-100 to-blue-50 opacity-0 group-hover:opacity-100 rounded-full"
                animate={hovered ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
              <Zap size={18} className="relative z-10 text-blue-500 shrink-0" />
              <span
                data-imagine-id="ctasection-cta-label"
                className="relative z-10"
              >
                Start Building Free
              </span>
              <motion.span
                className="relative z-10"
                animate={hovered ? { x: 4 } : { x: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <ArrowRight size={18} className="text-blue-400" />
              </motion.span>
            </motion.button>
          </motion.div>

          <motion.p
            variants={childVariants}
            data-imagine-id="ctasection-fine-print"
            className="text-xs text-blue-200 tracking-wide mt-1"
          >
            Trusted by 2,000+ marketing teams. Works in your browser. No install needed.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}

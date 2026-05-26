import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const STEPS = [
  {
    id: 1,
    icon: 'MessageSquare',
    heading: 'Describe your component',
    description: 'Type a plain-English prompt describing the UI you need—no code required. Be as specific or as vague as you like.',
  },
  {
    id: 2,
    icon: 'Cpu',
    heading: 'AI builds the code',
    description: 'Our engine analyzes your prompt and generates a production-ready React component with Tailwind styling in seconds.',
  },
  {
    id: 3,
    icon: 'ClipboardCheck',
    heading: 'Copy & use instantly',
    description: 'Preview the output, copy the clean code, and drop it straight into your project. Zero cleanup needed.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const lineVariants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.8,
      delay: 0.4,
      ease: 'easeInOut',
    },
  },
};

export default function HowItWorksSteps() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative w-full py-24 px-6 md:px-12 lg:px-16 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-blue-50"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-blue-50/60 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center mb-16 md:mb-20"
        >
          <span
            data-imagine-id="howitworkssteps-label"
            className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-4"
          >
            How It Works
          </span>
          <h2
            data-imagine-id="howitworkssteps-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight"
          >
            From idea to component{' '}
            <span className="text-blue-600">in three steps</span>
          </h2>
          <p
            data-imagine-id="howitworkssteps-subheading"
            className="mt-4 text-base md:text-lg text-slate-500 max-w-xl mx-auto leading-relaxed"
          >
            No design tools. No boilerplate. Just describe what you need and get production-ready code instantly.
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            variants={lineVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="hidden md:block absolute top-[52px] left-[calc(16.67%+32px)] right-[calc(16.67%+32px)] h-px bg-gradient-to-r from-blue-300 via-blue-500 to-blue-300 origin-left"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
          >
            {STEPS.map((step, idx) => {
              const IconComponent = Icons[step?.icon] || Icons['HelpCircle'];
              return (
                <motion.div
                  key={step?.id}
                  variants={itemVariants}
                  whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                  className="group relative flex flex-col items-center text-center px-6 py-10 rounded-2xl bg-white border border-slate-100 shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-200 group-hover:shadow-blue-300 transition-shadow duration-300">
                      <IconComponent className="w-7 h-7 text-white" strokeWidth={1.75} />
                    </div>
                    <span
                      data-imagine-id={`howitworkssteps-step-badge-${idx}`}
                      className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center border-2 border-white shadow-sm"
                    >
                      {step?.id}
                    </span>
                  </div>

                  <h3
                    data-imagine-id={`howitworkssteps-step-heading-${idx}`}
                    className="text-lg font-semibold text-slate-900 mb-3 tracking-tight"
                  >
                    {step?.heading}
                  </h3>
                  <p
                    data-imagine-id={`howitworkssteps-step-description-${idx}`}
                    className="text-sm text-slate-500 leading-relaxed"
                  >
                    {step?.description}
                  </p>

                  <div className="md:hidden mt-8 last:hidden">
                    {idx < STEPS.length - 1 && (
                      <div className="w-px h-8 bg-gradient-to-b from-blue-300 to-blue-100 mx-auto" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

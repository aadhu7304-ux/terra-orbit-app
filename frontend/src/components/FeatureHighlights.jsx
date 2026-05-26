import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const FEATURES = [
  {
    id: 'ai-powered',
    iconName: 'Zap',
    heading: 'AI-Powered',
    body: 'Describe any UI component in plain English and watch production-ready React code appear instantly—no technical expertise required.',
    accentFrom: '#2563EB',
    accentTo: '#3B82F6',
  },
  {
    id: 'industry-standard',
    iconName: 'ShieldCheck',
    heading: 'Industry Standard',
    body: "Every generated component adheres to modern React best practices, accessibility guidelines, and your team's design system out of the box.",
    accentFrom: '#0EA5E9',
    accentTo: '#2563EB',
  },
  {
    id: 'instant-generation',
    iconName: 'Clock',
    heading: 'Instant Generation',
    body: 'From prompt to deployable component in seconds. Iterate rapidly, ship faster, and spend more time on strategy—not boilerplate.',
    accentFrom: '#3B82F6',
    accentTo: '#6366F1',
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

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

export default function FeatureHighlights() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-20 px-6 md:px-12"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,0 L0,0 Z"
            fill="#f1f5f9"
            fillOpacity="0.7"
          />
        </svg>
      </div>

      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-blue-100 opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-blue-200 opacity-20 blur-2xl" />

      <div className="relative mx-auto max-w-screen-xl">
        <motion.div
          className="mb-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headingVariants}
        >
          <span
            data-imagine-id="featurehighlights-eyebrow"
            className="inline-block mb-3 rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-blue-600 border border-blue-100"
          >
            Why Storm Zenith
          </span>
          <h2
            data-imagine-id="featurehighlights-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl"
          >
            Everything your marketing team needs
          </h2>
          <p
            data-imagine-id="featurehighlights-subheading"
            className="mx-auto mt-4 max-w-xl text-base text-slate-500 leading-relaxed"
          >
            Skip the engineering backlog. Generate polished, accessible UI components directly from the words your team already uses.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {FEATURES.map((feature, idx) => {
            const IconComponent = Icons[feature?.iconName] || Icons['HelpCircle'];
            return (
              <motion.div
                key={feature?.id}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  boxShadow: '0 20px 48px -8px rgba(37,99,235,0.13)',
                  transition: { duration: 0.28, ease: 'easeOut' },
                }}
                className="group relative flex flex-col gap-5 rounded-2xl border border-slate-100 bg-white p-10 shadow-md cursor-default"
              >
                <div
                  className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl"
                  style={{}}
                  aria-hidden="true"
                >
                  <div
                    className="h-full w-full rounded-t-2xl"
                    style={{
                      background: `linear-gradient(90deg, ${feature?.accentFrom}, ${feature?.accentTo})`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-100 transition-colors duration-200">
                  <IconComponent
                    size={22}
                    className="text-blue-600"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <h3
                    data-imagine-id={`featurehighlights-card-${idx}-heading`}
                    className="text-lg font-bold tracking-tight text-slate-900"
                  >
                    {feature?.heading}
                  </h3>
                  <p
                    data-imagine-id={`featurehighlights-card-${idx}-body`}
                    className="text-sm leading-relaxed text-slate-500 max-w-prose"
                  >
                    {feature?.body}
                  </p>
                </div>

                <div className="mt-auto pt-2">
                  <span
                    data-imagine-id={`featurehighlights-card-${idx}-link`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    Learn more
                    <Icons.ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
            fill="white"
            fillOpacity="0.6"
          />
        </svg>
      </div>
    </section>
  );
}
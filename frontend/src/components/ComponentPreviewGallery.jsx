import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const SAMPLE_COMPONENTS = [
  {
    id: 'comp-1',
    name: 'PricingCard',
    description: 'Responsive pricing tier card with feature list, CTA button, and highlighted recommended state.',
    code: `function PricingCard({ plan, price, features, recommended }) {
  return (
    <div className={\`rounded-2xl p-8 border\n      \${recommended ? 'bg-blue-600 text-white' : 'bg-white'}\`}>
      <h3 className="text-xl font-semibold">{plan}</h3>
      <p className="text-4xl font-bold mt-2">{price}</p>
      <ul className="mt-6 space-y-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            <Check size={16} />{f}
          </li>
        ))}
      </ul>
      <button className="mt-8 w-full py-3 rounded-xl font-medium">
        Get Started
      </button>
    </div>
  );
}`,
  },
  {
    id: 'comp-2',
    name: 'StatsBanner',
    description: 'Horizontal stats strip with animated counters, icon accents, and divider separators for SaaS dashboards.',
    code: `function StatsBanner({ stats }) {
  return (
    <div className="flex divide-x rounded-2xl bg-slate-50 border">
      {stats.map((stat, i) => (
        <div key={i} className="flex-1 px-8 py-6 text-center">
          <p className="text-3xl font-bold text-blue-600">
            {stat.value}
          </p>
          <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'comp-3',
    name: 'TestimonialCard',
    description: 'Glassmorphic testimonial card with avatar, star rating, quote text, and author attribution.',
    code: `function TestimonialCard({ quote, author, role, avatar, rating }) {
  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur border p-8 shadow-md">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-slate-700 leading-relaxed">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3 mt-6">
        <img src={avatar} alt={author} className="w-10 h-10 rounded-full" />
        <div>
          <p className="font-semibold text-slate-900">{author}</p>
          <p className="text-sm text-slate-500">{role}</p>
        </div>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'comp-4',
    name: 'FeatureGrid',
    description: 'Responsive 3-column feature grid with icon, title, and description. Hover lift effect on each cell.',
    code: `function FeatureGrid({ features }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {features.map((feat, i) => (
        <div key={i}
          className="group p-8 rounded-2xl border bg-white
            hover:shadow-lg hover:-translate-y-1 transition-all">
          <div className="w-12 h-12 rounded-xl bg-blue-50
            flex items-center justify-center mb-4">
            <feat.Icon className="text-blue-600" size={22} />
          </div>
          <h4 className="font-semibold text-slate-900">{feat.title}</h4>
          <p className="text-slate-500 text-sm mt-2">{feat.desc}</p>
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'comp-5',
    name: 'CommandPalette',
    description: 'Keyboard-driven command palette modal with fuzzy search input, grouped results, and shortcut hints.',
    code: `function CommandPalette({ open, onClose, commands }) {
  const [query, setQuery] = useState('');
  const filtered = commands.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-start
      justify-center pt-24 z-50" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl
        overflow-hidden" onClick={e => e.stopPropagation()}>
        <input value={query} onChange={e => setQuery(e.currentTarget.value)}
          placeholder="Type a command..."
          className="w-full px-6 py-4 text-slate-900 outline-none border-b" />
        <ul className="max-h-72 overflow-y-auto py-2">
          {filtered.map((cmd, i) => (
            <li key={i} className="px-6 py-3 hover:bg-slate-50
              flex justify-between items-center cursor-pointer">
              <span>{cmd.label}</span>
              <kbd className="text-xs bg-slate-100 px-2 py-1 rounded">{cmd.key}</kbd>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'comp-6',
    name: 'NotificationToast',
    description: 'Animated toast notification system with success, error, and info variants. Auto-dismisses after 4 seconds.',
    code: `function NotificationToast({ toasts, dismiss }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map(toast => (
        <div key={toast.id}
          className={\`flex items-center gap-3 px-5 py-4 rounded-xl
            shadow-xl text-white min-w-64
            \${toast.type === 'success' ? 'bg-emerald-500' :
              toast.type === 'error' ? 'bg-red-500' : 'bg-blue-500'}\`}>
          <span className="flex-1 text-sm font-medium">{toast.message}</span>
          <button onClick={() => dismiss(toast.id)}
            className="opacity-70 hover:opacity-100">
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}`,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};

function PreviewCard({ component, index }) {
  const [copied, setCopied] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const CopyIcon = Icons['Copy'] || Icons['HelpCircle'];
  const CheckIcon = Icons['Check'] || Icons['HelpCircle'];
  const RefreshCwIcon = Icons['RefreshCw'] || Icons['HelpCircle'];

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(component?.code ?? '');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [component?.code]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, boxShadow: '0 20px 48px 0 rgba(37,99,235,0.10)' }}
      className="group relative flex flex-col rounded-2xl bg-white border border-slate-200 shadow-md overflow-hidden transition-shadow"
    >
      <div className="relative flex-1 bg-slate-950 rounded-t-2xl px-4 py-4 overflow-hidden">
        <motion.div
          animate={{ opacity: refreshing ? 0.3 : 1 }}
          transition={{ duration: 0.25 }}
          className="overflow-x-auto"
        >
          <pre className="text-xs font-mono text-slate-300 leading-relaxed whitespace-pre-wrap break-words">
            <code data-imagine-id={`component-preview-gallery-code-${index}`}>{component?.code}</code>
          </pre>
        </motion.div>

        {refreshing && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 0.6, ease: 'linear', repeat: Infinity }}
            >
              <RefreshCwIcon size={22} className="text-blue-400" />
            </motion.div>
          </div>
        )}

        <div className="absolute top-3 right-3 flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRefresh}
            aria-label="View another example"
            className="flex items-center gap-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 px-2 py-1.5 text-xs transition-colors"
            data-imagine-id={`component-preview-gallery-refresh-btn-${index}`}
          >
            <RefreshCwIcon size={13} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            aria-label={copied ? 'Copied' : 'Copy code'}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white'
            }`}
            data-imagine-id={`component-preview-gallery-copy-btn-${index}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="check"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-1"
                >
                  <CheckIcon size={13} /> Copied
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-1"
                >
                  <CopyIcon size={13} /> Copy
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <div className="px-5 py-5 border-t border-slate-100">
        <p
          className="text-sm font-semibold text-slate-900 tracking-tight"
          data-imagine-id={`component-preview-gallery-card-name-${index}`}
        >
          {component?.name}
        </p>
        <p
          className="text-xs text-slate-500 mt-1 leading-relaxed"
          data-imagine-id={`component-preview-gallery-card-desc-${index}`}
        >
          {component?.description}
        </p>
      </div>
    </motion.div>
  );
}

function ComponentPreviewGallery() {
  const [status, setStatus] = useState('loading');
  const [components, setComponents] = useState([]);
  const [error, setError] = useState(null);

  const AlertCircleIcon = Icons['AlertCircle'] || Icons['HelpCircle'];
  const LayoutGridIcon = Icons['LayoutGrid'] || Icons['HelpCircle'];
  const SparklesIcon = Icons['Sparkles'] || Icons['HelpCircle'];

  const loadComponents = useCallback(() => {
    setStatus('loading');
    setError(null);
    setTimeout(() => {
      try {
        const shuffled = [...SAMPLE_COMPONENTS].sort(() => Math.random() - 0.5).slice(0, 6);
        setComponents(shuffled);
        setStatus('success');
      } catch {
        setError('Unable to load component previews. Please try again.');
        setStatus('error');
      }
    }, 900);
  }, []);

  useEffect(() => {
    loadComponents();
  }, [loadComponents]);

  const RefreshCwIcon = Icons['RefreshCw'] || Icons['HelpCircle'];

  return (
    <section
      id="preview"
      className="relative py-20 px-6 md:px-8 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-blue-50/40"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-blue-200/30 blur-3xl" />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold mb-5">
            <SparklesIcon size={14} />
            <span data-imagine-id="component-preview-gallery-badge">Live AI Outputs</span>
          </div>

          <h2
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight"
            data-imagine-id="component-preview-gallery-title"
          >
            Real components, generated instantly
          </h2>
          <p
            className="mt-4 text-base md:text-lg text-slate-500 max-w-xl mx-auto leading-relaxed"
            data-imagine-id="component-preview-gallery-subtitle"
          >
            Browse AI-crafted React components built from plain-English prompts. Click copy and drop them straight into your project.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {status === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden animate-pulse"
                >
                  <div className="h-52 bg-slate-900/80 rounded-t-2xl" />
                  <div className="px-5 py-5 space-y-2">
                    <div className="h-4 w-32 bg-slate-200 rounded-md" />
                    <div className="h-3 w-full bg-slate-100 rounded-md" />
                    <div className="h-3 w-3/4 bg-slate-100 rounded-md" />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-4 py-16 px-8 rounded-2xl bg-red-50 border border-red-100 text-center max-w-md mx-auto"
            >
              <AlertCircleIcon size={32} className="text-red-400" />
              <p
                className="text-sm text-red-600 font-medium"
                data-imagine-id="component-preview-gallery-error-msg"
              >
                {error}
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={loadComponents}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
                data-imagine-id="component-preview-gallery-retry-btn"
              >
                <RefreshCwIcon size={15} /> Retry
              </motion.button>
            </motion.div>
          )}

          {status === 'success' && components.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center gap-4 py-16 px-8 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-md mx-auto"
            >
              <LayoutGridIcon size={32} className="text-slate-300" />
              <p
                className="text-sm text-slate-500"
                data-imagine-id="component-preview-gallery-empty-msg"
              >
                No components found yet. Generate your first one above!
              </p>
            </motion.div>
          )}

          {status === 'success' && components.length > 0 && (
            <motion.div
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4"
            >
              {components.map((comp, idx) => (
                <PreviewCard key={comp?.id ?? idx} component={comp} index={idx} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {status === 'success' && components.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="flex justify-center mt-10"
          >
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 8px 32px 0 rgba(37,99,235,0.18)' }}
              whileTap={{ scale: 0.97 }}
              onClick={loadComponents}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-md transition-colors"
              data-imagine-id="component-preview-gallery-load-more-btn"
            >
              <RefreshCwIcon size={16} />
              Shuffle examples
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default ComponentPreviewGallery;

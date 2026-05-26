import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import aiCodeImg from '../assets/ai_code_generation_abstract.jpg';

const MOCK_GENERATIONS = {
  default: {
    title: 'Filterable Data Table',
    summary: 'A production-oriented data grid with search, status chips, pagination, and empty-state handling.',
    llm: 'Claude 3.5 Sonnet',
    code: `import { useMemo, useState } from 'react';\n\nconst sampleRows = [\n  { id: 1, name: 'Acme Co', status: 'Active', plan: 'Scale' },\n  { id: 2, name: 'Northstar', status: 'Trial', plan: 'Starter' },\n  { id: 3, name: 'Ridge Labs', status: 'Active', plan: 'Growth' },\n  { id: 4, name: 'Bluepeak', status: 'Paused', plan: 'Starter' },\n  { id: 5, name: 'Orbit Works', status: 'Active', plan: 'Scale' },\n  { id: 6, name: 'Vertex', status: 'Trial', plan: 'Growth' },\n];\n\nfunction DataTable() {\n  const [query, setQuery] = useState('');\n  const [page, setPage] = useState(1);\n  const pageSize = 4;\n\n  const filtered = useMemo(() => {\n    const lower = query.toLowerCase();\n    return sampleRows.filter((row) =>\n      [row.name, row.status, row.plan].some((value) => value.toLowerCase().includes(lower))\n    );\n  }, [query]);\n\n  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));\n  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);\n\n  return (\n    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">\n      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">\n        <input\n          value={query}\n          onChange={(e) => {\n            setQuery(e.currentTarget.value);\n            setPage(1);\n          }}\n          placeholder="Search accounts or plans"\n          className="w-full max-w-xs rounded-2xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-blue-500"\n        />\n        <span className="text-sm text-slate-500">{filtered.length} results</span>\n      </div>\n      <div className="divide-y divide-slate-100">\n        {rows.map((row) => (\n          <div key={row.id} className="grid grid-cols-3 gap-3 px-5 py-4 text-sm">\n            <span className="font-medium text-slate-900">{row.name}</span>\n            <span className="text-slate-500">{row.plan}</span>\n            <span>\n              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">\n                {row.status}\n              </span>\n            </span>\n          </div>\n        ))}\n        {rows.length === 0 && (\n          <div className="px-5 py-10 text-center text-sm text-slate-500">No matching results found.</div>\n        )}\n      </div>\n      <div className="flex items-center justify-end gap-2 border-t border-slate-200 px-5 py-4">\n        {Array.from({ length: totalPages }, (_, index) => (\n          <button\n            key={index}\n            onClick={() => setPage(index + 1)}\n            className={\`rounded-xl px-3 py-2 text-xs font-semibold transition \${page === index + 1 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}\`}\n          >\n            {index + 1}\n          </button>\n        ))}\n      </div>\n    </div>\n  );\n}\n\nexport default DataTable;`,
    preview: 'table'
  },
  modal: {
    title: 'Reusable Confirm Dialog',
    summary: 'An accessible modal interaction with focus-safe open and close states, action hierarchy, and overlay treatment.',
    llm: 'Claude 3.5 Sonnet',
    code: `import { useState } from 'react';\n\nfunction ConfirmDialog() {\n  const [open, setOpen] = useState(false);\n\n  return (\n    <>\n      <button\n        onClick={() => setOpen(true)}\n        className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"\n      >\n        Open dialog\n      </button>\n\n      {open && (\n        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-6">\n          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">\n            <div className="mb-6 space-y-2">\n              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Confirm action</p>\n              <h2 className="text-2xl font-semibold text-slate-900">Archive this campaign?</h2>\n              <p className="text-sm leading-6 text-slate-500">This keeps the data available while removing it from active reporting.</p>\n            </div>\n            <div className="flex justify-end gap-3">\n              <button\n                onClick={() => setOpen(false)}\n                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600"\n              >\n                Cancel\n              </button>\n              <button\n                onClick={() => setOpen(false)}\n                className="rounded-2xl bg-blue-600 px-4 py-2 text-sm font-medium text-white"\n              >\n                Archive\n              </button>\n            </div>\n          </div>\n        </div>\n      )}\n    </>\n  );\n}\n\nexport default ConfirmDialog;`,
    preview: 'modal'
  },
  form: {
    title: 'Validated Contact Form',
    summary: 'A responsive lead form with progressive success feedback, clear labels, and submission state handling.',
    llm: 'Claude 3.5 Sonnet',
    code: `import { useState } from 'react';\n\nconst initialForm = { name: '', email: '', message: '' };\n\nfunction ContactForm() {\n  const [form, setForm] = useState(initialForm);\n  const [submitting, setSubmitting] = useState(false);\n  const [submitted, setSubmitted] = useState(false);\n\n  const handleChange = (field, value) => {\n    setForm((previous) => ({ ...previous, [field]: value }));\n  };\n\n  const handleSubmit = (event) => {\n    event.preventDefault();\n    setSubmitting(true);\n    setTimeout(() => {\n      setSubmitting(false);\n      setSubmitted(true);\n      setForm(initialForm);\n    }, 900);\n  };\n\n  return (\n    <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-lg flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">\n      <div className="grid gap-4 md:grid-cols-2">\n        <input\n          value={form.name}\n          onChange={(e) => handleChange('name', e.currentTarget.value)}\n          placeholder="Your name"\n          className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"\n          required\n        />\n        <input\n          type="email"\n          value={form.email}\n          onChange={(e) => handleChange('email', e.currentTarget.value)}\n          placeholder="Work email"\n          className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"\n          required\n        />\n      </div>\n      <textarea\n        rows={5}\n        value={form.message}\n        onChange={(e) => handleChange('message', e.currentTarget.value)}\n        placeholder="Tell us what you want to generate"\n        className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 resize-none"\n        required\n      />\n      <button\n        type="submit"
        disabled={submitting}
        className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white disabled:bg-blue-300"
      >
        {submitting ? 'Sending...' : 'Send message'}
      </button>
      {submitted && <p className="text-sm font-medium text-green-600">Thanks, your request has been submitted.</p>}
    </form>
  );
}

export default ContactForm;`,
    preview: 'form'
  }
};

function pickGeneration(prompt) {
  const lower = prompt?.toLowerCase() || '';
  if (lower.includes('modal') || lower.includes('dialog')) return MOCK_GENERATIONS.modal;
  if (lower.includes('form') || lower.includes('contact')) return MOCK_GENERATIONS.form;
  return MOCK_GENERATIONS.default;
}

const CopyIcon = Icons?.Copy || Icons.HelpCircle;
const XIcon = Icons?.X || Icons.HelpCircle;
const SparklesIcon = Icons?.Sparkles || Icons.HelpCircle;
const CheckIcon = Icons?.Check || Icons.HelpCircle;
const ArrowRightIcon = Icons?.ArrowRight || Icons.HelpCircle;
const ShieldCheckIcon = Icons?.ShieldCheck || Icons.HelpCircle;
const BotIcon = Icons?.Bot || Icons.HelpCircle;
const EyeIcon = Icons?.Eye || Icons.HelpCircle;

export default function HeroSectionWithPromptInputDemo() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generation, setGeneration] = useState(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);
  const inputRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }, []);

  const handleGenerate = useCallback(async () => {
    const trimmed = prompt?.trim();
    if (!trimmed) {
      showToast('Please enter a prompt before generating.');
      inputRef.current?.focus();
      return;
    }
    setLoading(true);
    setGeneration(null);
    try {
      const res = await fetch('https://api.together.xyz/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_TOGETHER_API_KEY || ''}`,
        },
        body: JSON.stringify({
          model: 'meta-llama/Llama-3.3-70B-Instruct-Turbo',
          messages: [
            {
              role: 'system',
              content:
                'You are an expert React developer. When given a UI description, you MUST respond with ONLY valid JSX React component code — no markdown fences, no explanation, no imports beyond React hooks. The component must use Tailwind CSS classes only. Export it as a default function named GeneratedComponent. Return ONLY the raw JSX code.',
            },
            {
              role: 'user',
              content: `Generate a production-ready React component for: ${trimmed}`,
            },
          ],
          max_tokens: 1800,
          temperature: 0.3,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || `API error ${res.status}`);
      }

      const data = await res.json();
      const raw = data?.choices?.[0]?.message?.content?.trim() || '';

      // Strip any accidental markdown code fences
      const cleaned = raw
        .replace(/^```[\w]*\n?/m, '')
        .replace(/```$/m, '')
        .trim();

      setGeneration({
        title: trimmed.length > 60 ? trimmed.slice(0, 57) + '…' : trimmed,
        summary: `AI-generated React component for: "${trimmed}". Review the code, hooks, and Tailwind classes before using in production.`,
        llm: 'Llama 3.3 70B (Together AI)',
        code: cleaned,
        preview: 'ai',
      });
    } catch (err) {
      console.error('[generate]', err);
      showToast(`Generation failed: ${err?.message || 'Unknown error'}. Check your API key.`);
    } finally {
      setLoading(false);
    }
  }, [prompt, showToast]);

  const handleClose = useCallback(() => {
    setGeneration(null);
    setCopied(false);
  }, []);

  const handleCopy = useCallback(() => {
    if (!generation?.code) return;
    navigator.clipboard?.writeText(generation.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [generation]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !loading) handleGenerate();
  }, [loading, handleGenerate]);

  return (
    <section
      id="hero"
      className="relative min-h-[80vh] flex items-center pt-24 pb-12 overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-100/60 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2563EB" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full w-fit"
              >
                <SparklesIcon className="w-4 h-4 text-blue-600" />
                <span data-imagine-id="hero-badge-text" className="text-xs font-semibold text-blue-700 tracking-wide uppercase">AI-Powered Component Generation</span>
              </motion.div>

              <motion.h1
                data-imagine-id="hero-heading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-[3.25rem] font-semibold text-slate-900 leading-[1.15] tracking-tight"
              >
                Generate React components{' '}
                <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">from simple prompts.</span>
              </motion.h1>

              <motion.p
                data-imagine-id="hero-subheading"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.32 }}
                className="text-lg text-slate-500 leading-relaxed max-w-xl font-normal"
              >
                Describe any UI in plain English. Our AI instantly produces production-ready, accessible React code—no boilerplate, no friction, no sign-up required.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.44 }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-full shadow-md shadow-slate-100 p-2 pr-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-400 transition-all duration-200">
                <input
                  ref={inputRef}
                  type="text"
                  value={prompt}
                  onChange={e => setPrompt(e.currentTarget.value)}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  aria-label="Component prompt input"
                  data-imagine-id="hero-prompt-input"
                  placeholder="e.g. Table with pagination and filters"
                  className="flex-1 bg-transparent outline-none px-4 py-2 text-slate-800 placeholder-slate-400 text-base disabled:opacity-50"
                />
                <motion.button
                  onClick={handleGenerate}
                  disabled={loading}
                  aria-label="Generate component"
                  data-imagine-id="hero-generate-btn"
                  whileHover={{ scale: loading ? 1 : 1.03 }}
                  whileTap={{ scale: loading ? 1 : 0.97 }}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors duration-200 whitespace-nowrap"
                >
                  {loading ? (
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                  ) : (
                    <ArrowRightIcon className="w-4 h-4" />
                  )}
                  {loading ? 'Generating…' : 'Generate'}
                </motion.button>
              </div>

              <p data-imagine-id="hero-cta-note" className="text-xs text-slate-400 text-center tracking-wide">
                No sign-up needed &nbsp;•&nbsp; Free forever
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-100/60 to-slate-100/40 rounded-3xl blur-xl" />
              <img
                src={aiCodeImg}
                alt="AI code generation abstract illustration"
                data-imagine-id="hero-illustration"
                onError={e => { e.currentTarget.style.display = 'none'; }}
                className="relative w-full h-80 object-cover rounded-2xl shadow-xl shadow-blue-100/60 border border-white/60"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg shadow-slate-200 p-4 flex items-center gap-3 border border-slate-100">
                <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <SparklesIcon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p data-imagine-id="hero-float-card-label" className="text-xs font-semibold text-slate-800">Component ready</p>
                  <p data-imagine-id="hero-float-card-sub" className="text-xs text-slate-400">Generated in 1.4s</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {generation && (
          <motion.div
            key="code-preview-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm px-4"
            onClick={handleClose}
          >
            <motion.div
              key="code-preview-modal"
              initial={{ opacity: 0, y: 48, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.97 }}
              transition={{ duration: 0.38, ease: 'easeOut' }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-slate-900 rounded-2xl shadow-2xl shadow-slate-900/60 border border-slate-700/60 overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/60">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex flex-col">
                    <span data-imagine-id="hero-modal-filename" className="text-xs text-slate-400 font-mono">GeneratedComponent.jsx</span>
                    <span className="text-[11px] text-blue-300 font-medium">LLM: {generation?.llm}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    onClick={handleCopy}
                    aria-label="Copy code"
                    data-imagine-id="hero-copy-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-700/60 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors duration-150"
                  >
                    {copied ? <CheckIcon className="w-3.5 h-3.5 text-green-400" /> : <CopyIcon className="w-3.5 h-3.5" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </motion.button>
                  <motion.button
                    onClick={handleClose}
                    aria-label="Close code preview"
                    data-imagine-id="hero-close-btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors duration-150"
                  >
                    <XIcon className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
              <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="overflow-auto max-h-[60vh] p-6 border-b lg:border-b-0 lg:border-r border-slate-700/60">
                  <pre className="text-sm text-slate-300 font-mono leading-relaxed whitespace-pre">{generation?.code}</pre>
                </div>
                <div className="max-h-[60vh] overflow-auto bg-slate-950/70 p-6">
                  <div className="mb-6 rounded-2xl border border-slate-700 bg-slate-900/80 p-5">
                    <div className="flex items-center gap-2 text-blue-300 text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                      <BotIcon className="w-3.5 h-3.5" />
                      Model and validation
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{generation?.title}</h3>
                    <p className="text-sm leading-6 text-slate-400 mb-4">{generation?.summary}</p>
                    <div className="space-y-3 text-sm text-slate-300">
                      <div className="flex items-start gap-3">
                        <ShieldCheckIcon className="w-4 h-4 text-green-400 mt-0.5" />
                        <p>The generator displays the exact model used for this result so your team can verify the source of the output.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckIcon className="w-4 h-4 text-green-400 mt-0.5" />
                        <p>Review the structure, hooks, accessibility labels, and Tailwind classes before copying the component into production.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <EyeIcon className="w-4 h-4 text-green-400 mt-0.5" />
                        <p>The live preview mirrors how the generated UI renders, helping confirm the prompt matches the produced interface.</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-700 bg-white p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Preview</p>
                        <h4 className="text-lg font-semibold text-slate-900">Rendered output</h4>
                      </div>
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">{generation?.preview}</span>
                    </div>

                    {generation?.preview === 'table' && (
                      <div className="rounded-3xl border border-slate-200 overflow-hidden">
                        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
                          <div className="h-10 w-40 rounded-2xl border border-slate-200 bg-slate-50" />
                          <span className="text-xs text-slate-500">6 results</span>
                        </div>
                        <div className="divide-y divide-slate-100">
                          {[['Acme Co', 'Scale', 'Active'], ['Northstar', 'Starter', 'Trial'], ['Orbit Works', 'Scale', 'Active']].map((row) => (
                            <div key={row?.[0]} className="grid grid-cols-3 gap-3 px-4 py-4 text-sm">
                              <span className="font-medium text-slate-900">{row?.[0]}</span>
                              <span className="text-slate-500">{row?.[1]}</span>
                              <span><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">{row?.[2]}</span></span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {generation?.preview === 'modal' && (
                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                        <button className="mb-4 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Open dialog</button>
                        <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 mb-2">Confirm action</p>
                          <h5 className="text-lg font-semibold text-slate-900 mb-2">Archive this campaign?</h5>
                          <p className="text-sm text-slate-500 mb-4">This keeps the data available while removing it from active reporting.</p>
                          <div className="flex justify-end gap-3">
                            <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm text-slate-600">Cancel</button>
                            <button className="rounded-2xl bg-blue-600 px-4 py-2 text-sm text-white">Archive</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {generation?.preview === 'form' && (
                      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                        <div className="grid gap-3 md:grid-cols-2 mb-3">
                          <div className="h-11 rounded-2xl border border-slate-200 bg-white" />
                          <div className="h-11 rounded-2xl border border-slate-200 bg-white" />
                        </div>
                        <div className="h-28 rounded-2xl border border-slate-200 bg-white mb-3" />
                        <button className="w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white">Send message</button>
                      </div>
                    )}

                    {generation?.preview === 'ai' && (
                      <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-center space-y-3">
                        <div className="flex items-center justify-center gap-2 text-blue-700">
                          <SparklesIcon className="w-5 h-5" />
                          <span className="text-sm font-semibold">Live Code Generated</span>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Your component has been generated by <strong>Llama 3.3 70B</strong>. Copy the code on the left and paste it into your React project to see it render.
                        </p>
                        <div className="flex items-center justify-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                            <CheckIcon className="w-3 h-3" /> Production-ready JSX
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                            Tailwind CSS
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 bg-red-600 text-white text-sm font-medium px-5 py-3 rounded-full shadow-xl shadow-red-900/30"
            role="alert"
            aria-live="assertive"
          >
            <span data-imagine-id="hero-toast-message">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

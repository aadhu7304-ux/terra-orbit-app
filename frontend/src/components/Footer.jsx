import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const socialLinks = [
  { name: 'Twitter', icon: 'Twitter', href: '#' },
  { name: 'GitHub', icon: 'Github', href: '#' },
  { name: 'LinkedIn', icon: 'Linkedin', href: '#' },
];

const navLinks = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.1,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ArrowUpIcon = Icons['ArrowUp'] || Icons['HelpCircle'];

  return (
    <footer className="relative w-full bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-700/40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <motion.div
        className="max-w-screen-xl mx-auto px-6 md:px-8 py-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <motion.div variants={childVariants} className="flex items-center gap-2">
            <span
              data-imagine-id="footer-logo"
              className="text-lg font-bold tracking-tight text-white font-inter select-none"
            >
              React<span className="text-blue-400">Gen</span>
            </span>
          </motion.div>

          <motion.div
            variants={childVariants}
            className="flex items-center gap-5"
          >
            {socialLinks.map((social) => {
              const SocialIcon = Icons[social?.icon] || Icons['HelpCircle'];
              return (
                <motion.a
                  key={social?.name}
                  href={social?.href}
                  aria-label={social?.name}
                  data-imagine-id={`footer-social-${social?.name?.toLowerCase()}`}
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  rel="noopener noreferrer"
                >
                  <SocialIcon size={18} strokeWidth={1.75} />
                </motion.a>
              );
            })}
          </motion.div>

          <motion.nav
            variants={childVariants}
            className="flex items-center gap-1"
            aria-label="Footer navigation"
          >
            {navLinks.map((link, idx) => (
              <a
                key={link?.label}
                href={link?.href}
                data-imagine-id={`footer-nav-${link?.label?.toLowerCase()}`}
                className="text-sm text-slate-400 hover:text-slate-100 hover:underline underline-offset-4 transition-colors duration-200 px-3 py-1 rounded-md"
              >
                {link?.label}
              </a>
            ))}

            <motion.button
              onClick={handleScrollTop}
              aria-label="Scroll to top"
              data-imagine-id="footer-scroll-top"
              className="ml-3 flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 border border-slate-700/60 text-slate-400 hover:text-blue-400 hover:border-blue-500/40 hover:bg-slate-700/60 transition-all duration-200"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.92 }}
            >
              <ArrowUpIcon size={14} strokeWidth={2} />
            </motion.button>
          </motion.nav>
        </div>

        <motion.div
          variants={childVariants}
          className="mt-6 pt-5 border-t border-slate-800/60"
        >
          <p
            data-imagine-id="footer-copyright"
            className="text-center text-xs text-slate-500 tracking-wide font-inter"
          >
            &copy; {year} ReactGen. All rights reserved.
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}

export default Footer;

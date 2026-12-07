import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { socialLinks } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'security', label: 'Security' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Floating liquid-glass navbar with scroll-reactive translucency and spring pill indicator.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-300 ${
          scrolled
            ? 'border-orange-200/80 bg-white/80 shadow-[0_14px_40px_-12px_rgba(249,115,22,0.22)] backdrop-blur-2xl'
            : 'border-white/75 bg-white/50 shadow-[0_8px_30px_-10px_rgba(249,115,22,0.12)] backdrop-blur-xl'
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 pl-1 pr-2"
          aria-label="Dhyey Rajpara home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 font-display text-sm font-bold text-white shadow-sm">
            DR
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight text-zinc-900 sm:inline">
            Dhyey Rajpara
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full bg-orange-50/70 p-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isCurrent = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActive(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isCurrent ? 'text-white' : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="nav-liquid-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 shadow-[0_4px_14px_rgba(234,88,12,0.4)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden h-9 w-9 place-items-center rounded-full border border-orange-200/70 bg-white/70 text-zinc-700 transition hover:border-orange-400 hover:text-orange-600 sm:grid"
          >
            <Github size={16} />
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden h-9 w-9 place-items-center rounded-full border border-orange-200/70 bg-white/70 text-zinc-700 transition hover:border-orange-400 hover:text-orange-600 sm:grid"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
          >
            Connect <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="grid h-9 w-9 place-items-center rounded-full border border-orange-200/70 bg-white/70 text-zinc-800 lg:hidden"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2 max-w-6xl p-3 lg:hidden"
          >
            <div className="grid gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActive(item.id);
                    setMenuOpen(false);
                  }}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                    active === item.id
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                      : 'text-zinc-700 hover:bg-orange-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

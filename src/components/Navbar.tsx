import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#intro', label: 'Intro', id: 'intro' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#work', label: 'Selected Work', id: 'work' },
  { href: '#process', label: 'How I Work', id: 'process' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

/**
 * Minimal luxury editorial navigation bar with subtle scroll transparency.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('intro');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-charcoal/10 bg-ivory/85 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#intro"
          className="font-script text-2xl text-charcoal transition-opacity hover:opacity-75"
        >
          Dhyey
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-charcoal' : 'text-muted hover:text-charcoal'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="editorial-nav-dot"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sec-emerald"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-charcoal/10 bg-sand/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-sec-emerald sm:inline-flex">
            <ShieldCheck className="h-3 w-3" />
            SEC // DEV
          </span>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-charcoal/15 text-charcoal transition hover:bg-charcoal/5 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-5 mt-1 rounded-2xl border border-charcoal/10 bg-ivory/95 p-4 shadow-editorial backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    active === link.id
                      ? 'bg-pastel-green/70 text-charcoal'
                      : 'text-muted hover:bg-charcoal/5 hover:text-charcoal'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

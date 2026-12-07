import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#intro', label: 'Intro', id: 'intro' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#experience', label: 'Experience', id: 'experience' },
  { href: '#work', label: 'Work', id: 'work' },
  { href: '#process', label: 'Process', id: 'process' },
  { href: '#resume', label: 'Resume', id: 'resume' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

/**
 * Floating transparent glassmorphic pill navbar.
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
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:top-5 sm:px-6">
      <div
        className={`pointer-events-auto mx-auto flex h-14 max-w-4xl items-center justify-between rounded-full border px-4 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-charcoal/15 bg-ivory/65 shadow-editorial backdrop-blur-xl'
            : 'border-charcoal/10 bg-ivory/45 shadow-card backdrop-blur-lg'
        }`}
      >
        <a
          href="#intro"
          className="pl-1 font-script text-xl text-charcoal transition-opacity hover:opacity-75 sm:text-2xl"
        >
          Dhyey Rajpara
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-charcoal' : 'text-muted hover:text-charcoal'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="editorial-glass-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-charcoal/10 bg-ivory/90 shadow-sm"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full border border-charcoal/15 bg-charcoal px-4 py-1.5 text-xs font-medium text-ivory transition hover:bg-charcoal/85 sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-charcoal/15 bg-ivory/70 text-charcoal transition hover:bg-ivory md:hidden"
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
            className="pointer-events-auto mx-auto mt-2 max-w-4xl rounded-3xl border border-charcoal/12 bg-ivory/85 p-4 shadow-editorial backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                    active === link.id
                      ? 'bg-pastel-green/75 text-charcoal'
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

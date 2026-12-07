import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, ShieldCheck, Terminal, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#about', label: 'ABOUT', code: '01', id: 'about' },
  { href: '#security', label: 'PRACTICE', code: '02', id: 'security' },
  { href: '#skills', label: 'ARSENAL', code: '03', id: 'skills' },
  { href: '#projects', label: 'PROJECTS', code: '04', id: 'projects' },
  { href: '#journey', label: 'TIMELINE', code: '05', id: 'journey' },
  { href: '#contact', label: 'CONTACT', code: '06', id: 'contact' },
];

/**
 * Unique Cyber Command HUD Navbar with telemetry status strip,
 * live scroll-progress laser line, and bracketed active route indicator.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['hero', ...navLinks.map((l) => l.id)];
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
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top tactical telemetry bar */}
      <div className="border-b border-cyber-500/15 bg-[#04070D]/95 px-4 py-1 font-mono text-[10px] text-slate-400 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="inline-flex items-center gap-2 text-cyber-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyber-400 shadow-[0_0_8px_#22FF9E]" />
            SYS.ONLINE // NODE:DEAKIN_GIFT
          </span>
          <span className="hidden items-center gap-4 sm:inline-flex">
            <span>PROTO: TLS_1.3</span>
            <span className="text-neon-cyan">AUTH: HARDENED</span>
            <span>SECTOR: 0x{active.toUpperCase()}</span>
          </span>
        </div>
      </div>

      {/* Main Command Deck */}
      <div
        className={`relative border-b transition-all duration-300 ${
          scrolled
            ? 'border-cyber-500/30 bg-[#060B14]/90 shadow-[0_12px_40px_-14px_rgba(0,229,136,0.22)] backdrop-blur-xl'
            : 'border-cyber-500/15 bg-[#05080F]/75 backdrop-blur-lg'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Cyber Emblem */}
          <a
            href="#hero"
            className="group inline-flex items-center gap-3 rounded-lg border border-cyber-500/25 bg-panel/80 px-3 py-1.5 transition-all hover:border-neon-cyan/60 hover:shadow-cyan-sm"
          >
            <span className="grid h-7 w-7 place-items-center rounded bg-gradient-to-br from-cyber-400 to-neon-cyan font-mono text-xs font-bold text-void shadow-[0_0_12px_rgba(0,229,136,0.55)]">
              DR
            </span>
            <div className="leading-none">
              <span className="block font-display text-sm font-bold tracking-wide text-white group-hover:text-neon-cyan">
                DHYEY_RAJPARA
              </span>
              <span className="mt-0.5 block font-mono text-[9px] tracking-[0.2em] text-cyber-400">
                SEC // ENGINEER
              </span>
            </div>
          </a>

          {/* Bracketed HUD Nav Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 font-mono text-[11px] font-medium tracking-wider transition-colors ${
                    isActive
                      ? 'text-cyber-300'
                      : 'text-slate-400 hover:text-neon-cyan'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cyber-nav-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded border border-cyber-400/45 bg-cyber-500/10 shadow-[0_0_16px_-4px_rgba(0,229,136,0.45)]"
                    />
                  )}
                  <span className="mr-1 text-[9px] text-cyber-500/80">{link.code}.</span>
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action & Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="group relative hidden items-center gap-2 overflow-hidden rounded border border-neon-cyan/50 bg-neon-cyan/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-neon-cyan transition-all hover:bg-neon-cyan hover:text-void hover:shadow-[0_0_24px_rgba(0,229,255,0.55)] sm:inline-flex"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>SSH // CONNECT</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="grid h-10 w-10 place-items-center rounded border border-cyber-500/35 bg-panel/85 text-cyber-300 transition hover:border-neon-cyan hover:text-neon-cyan lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Live Scroll Laser Line */}
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="h-[2px] w-full bg-gradient-to-r from-cyber-400 via-neon-cyan to-cyber-300 shadow-[0_0_10px_#00E5FF]"
        />
      </div>

      {/* Mobile Cyber Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-2 border border-cyber-500/35 bg-[#060B14]/95 p-4 shadow-cyber backdrop-blur-xl lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-cyber-500/20 pb-2 font-mono text-[10px] text-cyber-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                COMMAND_MENU
              </span>
              <span>ESC TO CLOSE</span>
            </div>
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded px-3 py-2.5 font-mono text-xs font-medium ${
                    active === link.id
                      ? 'border border-cyber-400/40 bg-cyber-500/15 text-cyber-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-neon-cyan'
                  }`}
                >
                  <span>
                    <span className="mr-2 text-cyber-500">{link.code}.</span>
                    {link.label}
                  </span>
                  <span className="text-[10px] text-slate-500">→</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const FULL_NAME = 'DHYEY RAJPARA';
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%/@*';

/**
 * Cybersecurity terminal preloader with orbiting DR monogram and cipher-decrypt reveal.
 */
export function LoadingScreen({ done }: { done: boolean }) {
  const [text, setText] = useState(FULL_NAME);

  useEffect(() => {
    let frame = 0;
    const total = 18;
    const id = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / total) * FULL_NAME.length);
      setText(
        FULL_NAME.split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < revealed) return ch;
            return GLYPHS[(frame * 7 + idx * 13) % GLYPHS.length];
          })
          .join(''),
      );
      if (frame >= total) window.clearInterval(id);
    }, 45);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#05080F] px-6"
    >
      <div
        aria-hidden="true"
        className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-cyber-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-neon-cyan/15 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="cyber-panel relative flex w-full max-w-sm flex-col items-center px-8 py-10 text-center"
      >
        <div className="relative mb-6 grid h-20 w-20 place-items-center">
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 7, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-cyber-400/65"
          />
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-cyber-400 to-neon-cyan font-mono text-2xl font-bold tracking-tight text-void shadow-[0_0_26px_rgba(0,229,136,0.6)]">
            DR
          </span>
        </div>

        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-cyber-300">
          &gt; DECRYPTING_PROFILE
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-wider text-white sm:text-[26px]">
          {text}
        </h1>
        <p className="mt-1.5 font-mono text-xs text-slate-400">
          CYBER SECURITY // FULL-STACK ENGINEER
        </p>

        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full rounded-full bg-gradient-to-r from-cyber-400 via-neon-cyan to-cyber-300"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

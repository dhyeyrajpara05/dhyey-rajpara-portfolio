import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const FULL_NAME = 'DHYEY RAJPARA';
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';

/**
 * Glassmorphic white-and-orange loading screen with monogram and cipher-decrypt reveal.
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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#FFFDF9] px-6"
    >
      {/* Ambient warm orange glass orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-amber-300/25 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="glass-panel relative flex w-full max-w-sm flex-col items-center px-8 py-10 text-center"
      >
        <div className="relative mb-6 grid h-20 w-20 place-items-center">
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-orange-400/60"
          />
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 font-display text-2xl font-bold tracking-tight text-white shadow-[0_10px_25px_-6px_rgba(234,88,12,0.55)]">
            DR
          </span>
        </div>

        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-orange-600">
          Initializing Portfolio
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-wider text-zinc-900 sm:text-[26px]">
          {text}
        </h1>
        <p className="mt-1.5 text-xs font-medium text-zinc-500">
          Cyber Security · Full-Stack Builder
        </p>

        <div className="mt-6 h-1.5 w-44 overflow-hidden rounded-full bg-orange-100">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

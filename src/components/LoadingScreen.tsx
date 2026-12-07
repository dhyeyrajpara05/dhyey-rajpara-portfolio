import { motion } from 'framer-motion';

/**
 * Luxury warm-ivory preloader with handwritten signature reveal.
 */
export function LoadingScreen({ done }: { done: boolean }) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-script text-5xl text-charcoal sm:text-6xl">
          Dhyey Rajpara
        </p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
          Software Developer &amp; Cyber Security
        </p>
      </motion.div>
    </motion.div>
  );
}

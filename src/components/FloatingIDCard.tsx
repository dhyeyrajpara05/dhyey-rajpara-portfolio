import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Lock, ShieldCheck, Terminal } from 'lucide-react';
import { type MouseEvent } from 'react';

/**
 * Hanging lanyard ID card with gentle pendulum swing, 3D pointer tilt,
 * and an animated placeholder portrait ready to be swapped for a photo later.
 */
export function FloatingIDCard() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 22,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="relative flex flex-col items-center pt-12 lg:items-end"
    >
      {/* Hanging Lanyard Assembly */}
      <motion.div
        animate={{ rotate: [-1.8, 1.8, -1.8] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        style={{ transformOrigin: '50% -48px' }}
        className="relative w-full max-w-[350px]"
      >
        {/* Woven Lanyard Strap + Metal Clasp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 left-1/2 flex -translate-x-1/2 flex-col items-center"
        >
          <div className="h-10 w-6 rounded-t-sm border-x border-charcoal/15 bg-gradient-to-b from-charcoal/85 to-charcoal shadow-sm" />
          <div className="h-3.5 w-8 rounded-md border border-charcoal/30 bg-gradient-to-b from-stone-200 to-stone-400 shadow-sm" />
          <div className="h-3 w-2.5 rounded-b-full border border-charcoal/30 bg-stone-300" />
        </div>

        {/* Floating & Tilting ID Badge */}
        <motion.div
          data-cursor="interactive"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="editorial-card relative overflow-hidden p-6 transition-shadow duration-300 hover:shadow-editorial"
        >
          {/* Slot Punch & Header */}
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              ID // DR-2026-SEC
            </span>
            <span className="h-2.5 w-11 rounded-full border border-charcoal/20 bg-sand shadow-inner" />
            <span className="inline-flex items-center gap-1 rounded-full bg-pastel-green px-2.5 py-0.5 font-mono text-[10px] font-medium text-sec-emerald">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sec-emerald" />
              ACTIVE
            </span>
          </div>

          {/* Animated Placeholder Portrait Frame */}
          <div className="relative overflow-hidden rounded-2xl border border-charcoal/10 bg-gradient-to-br from-pastel-beige via-ivory to-pastel-blue p-5">
            <div className="flex flex-col items-center text-center">
              <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-charcoal/12 bg-gradient-to-b from-charcoal to-[#2B2924] shadow-card">
                {/* Subtle animated scanner shimmer */}
                <motion.div
                  aria-hidden="true"
                  animate={{ y: ['-100%', '180%'] }}
                  transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-emerald-300/25 to-transparent"
                />
                {/* Animated stylized portrait silhouette placeholder */}
                <motion.svg
                  viewBox="0 0 120 120"
                  className="h-full w-full text-ivory/90"
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                  aria-label="Animated portrait placeholder"
                >
                  <circle cx="60" cy="42" r="19" fill="currentColor" opacity="0.92" />
                  <path
                    d="M25 112c2-21 16-34 35-34s33 13 35 34"
                    fill="currentColor"
                    opacity="0.88"
                  />
                </motion.svg>
                <span className="absolute bottom-1.5 right-1.5 grid h-6 w-6 place-items-center rounded-full border border-ivory bg-sec-emerald text-ivory">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
              </div>

              <p className="mt-4 font-script text-3xl leading-none text-charcoal">
                Dhyey Rajpara
              </p>
              <p className="mt-1.5 text-xs font-medium text-charcoal/80">
                Software Developer &amp; Cyber Security
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-muted">
                Deakin University · GIFT City
              </p>
            </div>
          </div>

          {/* Credential Details */}
          <div className="mt-5 space-y-2 border-t border-charcoal/10 pt-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Education
              </span>
              <span className="font-medium text-charcoal">
                Master of Cyber Security
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Leadership
              </span>
              <span className="font-medium text-charcoal">
                PT-GUI Co-Lead · Hardhat
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Flagship
              </span>
              <span className="font-medium text-sec-emerald">
                EcoCypher &amp; CTF-CORE
              </span>
            </div>
          </div>

          {/* Footer Security Strip */}
          <div className="mt-4 flex items-center justify-between rounded-xl bg-sand/85 px-3.5 py-2 font-mono text-[10px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3 w-3 text-charcoal" />
              dhyey@deakin-cyber
            </span>
            <span className="inline-flex items-center gap-1 text-sec-emerald">
              <Lock className="h-3 w-3" />
              TLS 1.3
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

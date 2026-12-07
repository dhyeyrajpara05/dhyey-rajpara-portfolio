import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Lock, ShieldCheck, Terminal } from 'lucide-react';
import { type MouseEvent } from 'react';

/**
 * Floating digital identity / security credential card with subtle tilt and 3D hover response.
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
      style={{ perspective: 1000 }}
      className="flex justify-center lg:justify-end"
    >
      <motion.div
        data-cursor="interactive"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ y: [-5, 5, -5] }}
        transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="editorial-card relative w-full max-w-[360px] rotate-2 overflow-hidden p-6 transition-shadow duration-300 hover:shadow-editorial"
      >
        {/* Top lanyard hole & badge header */}
        <div className="mb-5 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            ID // DR-2026-SEC
          </span>
          <span className="h-2.5 w-10 rounded-full border border-charcoal/15 bg-sand" />
          <span className="inline-flex items-center gap-1 rounded-full bg-pastel-green px-2.5 py-0.5 font-mono text-[10px] font-medium text-sec-emerald">
            <span className="h-1.5 w-1.5 rounded-full bg-sec-emerald" />
            VERIFIED
          </span>
        </div>

        {/* Editorial Portrait / Monogram Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-charcoal/10 bg-gradient-to-br from-pastel-beige via-ivory to-pastel-blue p-6">
          <div className="flex items-center gap-4">
            <div className="relative grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-charcoal text-ivory shadow-card">
              <span className="font-serif text-3xl font-semibold italic tracking-tight">
                DR
              </span>
              <span className="absolute -bottom-1.5 -right-1.5 grid h-7 w-7 place-items-center rounded-full border-2 border-ivory bg-sec-emerald text-ivory">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
            </div>

            <div>
              <p className="font-script text-2xl leading-none text-charcoal">
                Dhyey Rajpara
              </p>
              <p className="mt-1.5 text-xs font-medium text-charcoal/80">
                Creative Developer &amp; Security Engineer
              </p>
              <p className="mt-1 font-mono text-[10px] text-muted">
                Deakin University · GIFT City
              </p>
            </div>
          </div>
        </div>

        {/* Credential Details */}
        <div className="mt-5 space-y-2.5 border-t border-charcoal/10 pt-4 text-xs">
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
        <div className="mt-5 flex items-center justify-between rounded-xl bg-sand/80 px-3.5 py-2 font-mono text-[10px] text-muted">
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
  );
}

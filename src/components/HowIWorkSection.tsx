import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'LISTEN',
    bg: 'bg-pastel-green',
    accent: 'border-sec-emerald/25 bg-ivory/75 text-sec-emerald',
    tag: 'DISCOVERY & THREAT MODEL',
    desc: "Understand the client's vision, goals, user flows, and security requirements before writing a single line of code.",
  },
  {
    number: '02',
    title: 'SKETCH',
    bg: 'bg-pastel-blue',
    accent: 'border-sec-slate/25 bg-ivory/75 text-sec-slate',
    tag: 'ARCHITECTURE & DIRECTION',
    desc: 'Explore ideas, design clean system boundaries, and develop the visual direction alongside resilient data structures.',
  },
  {
    number: '03',
    title: 'BUILD',
    bg: 'bg-pastel-pink',
    accent: 'border-rose-900/20 bg-ivory/75 text-rose-900',
    tag: 'HARDENED ENGINEERING',
    desc: 'Transform concepts into responsive, functional full-stack experiences with authentication, validation, and DevSecOps baked in.',
  },
  {
    number: '04',
    title: 'REFINE',
    bg: 'bg-pastel-beige',
    accent: 'border-amber-900/20 bg-ivory/75 text-amber-900',
    tag: 'AUDIT & DELIVERY',
    desc: 'Polish every interaction, run automated tests and security scans, optimize performance, and ship with confidence.',
  },
];

function ProcessCard3D({
  step,
  idx,
}: {
  step: (typeof PROCESS_STEPS)[number];
  idx: number;
}) {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: idx * 0.08 }}
      style={{ perspective: 900 }}
    >
      <motion.div
        data-cursor="interactive"
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative flex h-full flex-col justify-between rounded-3xl ${step.bg} border border-charcoal/10 p-6 transition-shadow duration-300 hover:shadow-editorial sm:p-7`}
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-charcoal/65">
              {step.number}
            </span>

            {/* 3D Floating Isometric Prism Emblem */}
            <motion.div
              animate={{
                rotateX: hovered ? 22 : 12,
                rotateY: hovered ? 225 : 45,
                scale: hovered ? 1.12 : 1,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              style={{ transformStyle: 'preserve-3d', transform: 'translateZ(24px)' }}
              className={`grid h-9 w-9 place-items-center rounded-xl border shadow-sm ${step.accent}`}
            >
              <span className="font-mono text-[10px] font-bold">
                {step.number}
              </span>
            </motion.div>
          </div>

          <h3
            style={{ transform: 'translateZ(18px)' }}
            className="mt-7 font-serif text-3xl font-semibold tracking-wide text-charcoal"
          >
            {step.title}
          </h3>
          <p
            style={{ transform: 'translateZ(10px)' }}
            className="mt-3 text-sm leading-relaxed text-charcoal/80"
          >
            {step.desc}
          </p>
        </div>

        <div className="mt-8 border-t border-charcoal/10 pt-3 font-mono text-[10px] uppercase tracking-wider text-charcoal/60">
          {step.tag}
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Four horizontal 3D pastel process cards with pointer tilt and floating 3D emblems.
 */
export function HowIWorkSection() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sec-emerald">
            03 // CRAFT &amp; METHODOLOGY
          </p>
          <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-charcoal sm:text-5xl">
            How I <span className="italic">Work</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Every build balances refined visual craft with security-first software engineering.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <ProcessCard3D key={step.title} step={step} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

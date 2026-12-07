import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

const NODES = [
  { id: 'n1', top: '18%', left: '14%', label: '0x01 · AUTH', bg: 'bg-pastel-green/60' },
  { id: 'n2', top: '24%', left: '78%', label: '0x02 · TLS 1.3', bg: 'bg-pastel-blue/60' },
  { id: 'n3', top: '72%', left: '18%', label: '0x03 · CTF-CORE', bg: 'bg-pastel-pink/55' },
  { id: 'n4', top: '68%', left: '80%', label: '0x04 · DEVSECOPS', bg: 'bg-pastel-beige/70' },
];

/**
 * Interactive warm-ivory editorial background for the Intro screen
 * with pointer-tracking spotlight, subtle architectural grid, and hover-reactive nodes.
 */
export function IntroBackground({
  mouseX,
  mouseY,
  hovered,
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  hovered: boolean;
}) {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24 });

  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const orbShiftX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const orbShiftY = useTransform(smoothY, [-0.5, 0.5], [18, -18]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle architectural dot grid */}
      <motion.div
        animate={{ opacity: hovered ? 0.55 : 0.28 }}
        transition={{ duration: 0.4 }}
        style={{
          x: shiftX,
          y: shiftY,
          backgroundImage:
            'radial-gradient(rgba(28, 27, 24, 0.2) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        className="absolute -inset-10"
      />

      {/* Soft pastel floating orbs that react to hover & parallax */}
      <motion.div
        style={{ x: orbShiftX, y: orbShiftY }}
        animate={{ scale: hovered ? 1.08 : 1, opacity: hovered ? 0.75 : 0.45 }}
        transition={{ duration: 0.5 }}
        className="absolute left-[10%] top-[14%] h-72 w-72 rounded-full bg-pastel-green/70 blur-3xl"
      />
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        animate={{ scale: hovered ? 1.1 : 1, opacity: hovered ? 0.7 : 0.45 }}
        transition={{ duration: 0.5 }}
        className="absolute bottom-[12%] right-[10%] h-80 w-80 rounded-full bg-pastel-blue/70 blur-3xl"
      />

      {/* Interactive subtle concentric orbital rings behind the signature */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        animate={{
          scale: hovered ? 1.06 : 1,
          rotate: hovered ? 12 : 0,
          opacity: hovered ? 0.65 : 0.3,
        }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-charcoal/15 sm:h-[500px] sm:w-[500px]"
      />
      <motion.div
        style={{ x: orbShiftX, y: orbShiftY }}
        animate={{
          scale: hovered ? 1.04 : 0.98,
          rotate: hovered ? -10 : 0,
          opacity: hovered ? 0.5 : 0.22,
        }}
        transition={{ type: 'spring', stiffness: 110, damping: 20 }}
        className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-charcoal/10 sm:h-[370px] sm:w-[370px]"
      />

      {/* Hoverable floating editorial/security coordinate chips */}
      {NODES.map((node) => {
        const isNodeActive = activeNode === node.id;
        return (
          <motion.div
            key={node.id}
            style={{ top: node.top, left: node.left, x: shiftX, y: shiftY }}
            animate={{
              scale: isNodeActive ? 1.12 : hovered ? 1.02 : 0.96,
              opacity: hovered ? 0.95 : 0.45,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
            className={`pointer-events-auto hidden items-center gap-2 rounded-full border border-charcoal/12 px-3 py-1 font-mono text-[10px] tracking-wider text-charcoal/80 shadow-sm backdrop-blur-sm transition-colors hover:border-sec-emerald/50 hover:text-sec-emerald md:inline-flex md:absolute ${node.bg}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sec-emerald" />
            {node.label}
          </motion.div>
        );
      })}
    </div>
  );
}

export function useIntroPointer() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return {
    mouseX,
    mouseY,
    hovered,
    setHovered,
    onMouseMove,
  };
}

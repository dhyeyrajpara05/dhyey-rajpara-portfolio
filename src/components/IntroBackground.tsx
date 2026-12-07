import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

const NODES = [
  { id: 'n1', top: '20%', left: '11%', label: '0x01 · AUTH', bg: 'bg-pastel-green/90' },
  { id: 'n2', top: '22%', left: '77%', label: '0x02 · TLS 1.3', bg: 'bg-pastel-blue/90' },
  { id: 'n3', top: '73%', left: '14%', label: '0x03 · CTF-CORE', bg: 'bg-pastel-pink/90' },
  { id: 'n4', top: '71%', left: '76%', label: '0x04 · DEVSECOPS', bg: 'bg-pastel-beige/95' },
];

function FloatingCube3D({
  hovered,
  size,
  tint,
  duration,
}: {
  hovered: boolean;
  size: number;
  tint: string;
  duration: number;
}) {
  const half = (hovered ? size * 1.18 : size) / 2;
  const faceTransforms = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <motion.div
      animate={{
        rotateX: [18, 378],
        rotateY: [24, 384],
      }}
      transition={{
        repeat: Infinity,
        duration: hovered ? duration * 0.55 : duration,
        ease: 'linear',
      }}
      style={{
        width: size,
        height: size,
        transformStyle: 'preserve-3d',
      }}
      className="relative"
    >
      {faceTransforms.map((t, idx) => (
        <div
          key={idx}
          style={{
            transform: t,
            transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`absolute inset-0 rounded-xl border border-charcoal/30 ${tint} shadow-sm backdrop-blur-[2px]`}
        />
      ))}
    </motion.div>
  );
}

/**
 * Visible 3D interactive background for the Intro screen:
 * perspective floor grid, 3D tilted gyroscope rings, two floating 3D glass cubes,
 * and hover-reactive coordinate chips.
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

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-22, 22]);

  return (
    <div
      aria-hidden="true"
      style={{ perspective: 1100 }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle 3D Perspective Floor Grid */}
      <motion.div
        style={{
          rotateX: 68,
          y: shiftY,
          backgroundImage:
            'linear-gradient(to right, rgba(28, 27, 24, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 27, 24, 0.14) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)',
        }}
        animate={{ opacity: hovered ? 0.95 : 0.6 }}
        transition={{ duration: 0.35 }}
        className="absolute -bottom-36 left-[-15%] right-[-15%] h-[420px]"
      />

      {/* Centered 3D Gyroscope Rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[470px] sm:w-[470px]"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: hovered ? 14 : 28, ease: 'linear' }}
            style={{ transform: 'rotateX(62deg)' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-sec-emerald/35"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: hovered ? 18 : 34, ease: 'linear' }}
            style={{ transform: 'rotateY(58deg)' }}
            className="absolute inset-8 rounded-full border border-charcoal/25"
          />
        </motion.div>
      </div>

      {/* Left Floating 3D Cube */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute left-[14%] top-[36%] hidden md:block"
      >
        <FloatingCube3D
          hovered={hovered}
          size={84}
          tint="bg-pastel-green/55"
          duration={16}
        />
      </motion.div>

      {/* Right Floating 3D Cube */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute right-[14%] top-[38%] hidden md:block"
      >
        <FloatingCube3D
          hovered={hovered}
          size={92}
          tint="bg-pastel-blue/55"
          duration={20}
        />
      </motion.div>

      {/* Hoverable Coordinate Chips */}
      {NODES.map((node) => {
        const isNodeActive = activeNode === node.id;
        return (
          <motion.div
            key={node.id}
            style={{ top: node.top, left: node.left, x: shiftX, y: shiftY }}
            animate={{
              scale: isNodeActive ? 1.14 : hovered ? 1.04 : 1,
              opacity: hovered ? 1 : 0.85,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
            className={`pointer-events-auto hidden items-center gap-2 rounded-full border border-charcoal/25 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-wider text-charcoal shadow-card backdrop-blur-sm transition-colors hover:border-sec-emerald hover:text-sec-emerald md:absolute md:inline-flex ${node.bg}`}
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

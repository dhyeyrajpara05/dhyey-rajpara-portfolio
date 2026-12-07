import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

const NODES = [
  { id: 'n1', top: '16%', left: '9%', label: '0x01 · AUTH', bg: 'bg-pastel-green/95' },
  { id: 'n2', top: '19%', left: '78%', label: '0x02 · TLS 1.3', bg: 'bg-pastel-blue/95' },
  { id: 'n3', top: '77%', left: '11%', label: '0x03 · CTF-CORE', bg: 'bg-pastel-pink/95' },
  { id: 'n4', top: '75%', left: '77%', label: '0x04 · DEVSECOPS', bg: 'bg-pastel-beige/95' },
  { id: 'n5', top: '48%', left: '6%', label: '0x05 · ZERO-TRUST', bg: 'bg-pastel-blue/90' },
  { id: 'n6', top: '50%', left: '82%', label: '0x06 · HARDENED', bg: 'bg-pastel-green/90' },
];

const GLASS_CARDS = [
  {
    id: 'c1',
    pos: 'left-[20%] top-[20%]',
    title: 'PT-GUI',
    sub: 'Hardhat · Tauri',
    tint: 'bg-pastel-green/85',
    rotate: -8,
  },
  {
    id: 'c2',
    pos: 'right-[19%] top-[22%]',
    title: 'EcoCypher',
    sub: '200+ Players',
    tint: 'bg-pastel-blue/85',
    rotate: 7,
  },
  {
    id: 'c3',
    pos: 'left-[22%] bottom-[19%]',
    title: '64+ Tests',
    sub: 'Vitest · SAST',
    tint: 'bg-pastel-beige/90',
    rotate: 6,
  },
  {
    id: 'c4',
    pos: 'right-[21%] bottom-[18%]',
    title: 'Deakin',
    sub: 'M.CyberSec',
    tint: 'bg-pastel-pink/85',
    rotate: -6,
  },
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
  const half = (hovered ? size * 1.2 : size) / 2;
  const faceTransforms = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        animate={{
          rotateX: [22, 382],
          rotateY: [28, 388],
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
            className={`absolute inset-0 rounded-xl border-2 border-charcoal/45 ${tint} shadow-card backdrop-blur-[2px]`}
          />
        ))}
      </motion.div>
    </div>
  );
}

function FloatingDiamond3D({ hovered }: { hovered: boolean }) {
  return (
    <div style={{ perspective: 700 }}>
      <motion.div
        animate={{
          rotateY: [0, 360],
          rotateZ: 45,
          scale: hovered ? 1.2 : 1,
        }}
        transition={{
          rotateY: { repeat: Infinity, duration: hovered ? 6 : 12, ease: 'linear' },
          scale: { duration: 0.3 },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-14 w-14"
      >
        <div className="absolute inset-0 rounded-lg border-2 border-sec-emerald/60 bg-pastel-green/75 shadow-card" />
        <div
          style={{ transform: 'rotateY(90deg)' }}
          className="absolute inset-0 rounded-lg border-2 border-charcoal/45 bg-pastel-blue/70 shadow-card"
        />
      </motion.div>
    </div>
  );
}

/**
 * Rich 3D interactive background for the Intro screen with proper preserve-3d isolation.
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

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-22, 22]);
  const deepShiftX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const deepShiftY = useTransform(smoothY, [-0.5, 0.5], [18, -18]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top 3D Perspective Ceiling Grid */}
      <div style={{ perspective: 900 }} className="absolute -top-32 left-[-15%] right-[-15%] h-[360px]">
        <motion.div
          style={{
            rotateX: -68,
            y: deepShiftY,
            backgroundImage:
              'linear-gradient(to right, rgba(28, 27, 24, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 27, 24, 0.14) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
            maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 78%)',
          }}
          animate={{ opacity: hovered ? 0.9 : 0.55 }}
          transition={{ duration: 0.35 }}
          className="h-full w-full"
        />
      </div>

      {/* Bottom 3D Perspective Floor Grid */}
      <div style={{ perspective: 900 }} className="absolute -bottom-36 left-[-15%] right-[-15%] h-[420px]">
        <motion.div
          style={{
            rotateX: 68,
            y: shiftY,
            backgroundImage:
              'linear-gradient(to right, rgba(28, 27, 24, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 27, 24, 0.18) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)',
          }}
          animate={{ opacity: hovered ? 1 : 0.7 }}
          transition={{ duration: 0.35 }}
          className="h-full w-full"
        />
      </div>

      {/* Centered 3D Gyroscope Rings + Orbiting Satellites */}
      <div
        style={{ perspective: 1100 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[500px] sm:w-[500px]"
        >
          <motion.div
            style={{ rotateX: 62 }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: hovered ? 12 : 26, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-sec-emerald/45"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sec-emerald shadow-sm" />
          </motion.div>

          <motion.div
            style={{ rotateY: 58 }}
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: hovered ? 16 : 32, ease: 'linear' }}
            className="absolute inset-8 rounded-full border-2 border-charcoal/30"
          >
            <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-charcoal" />
          </motion.div>

          <motion.div
            style={{ rotateX: -54, rotateY: 24 }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: hovered ? 20 : 38, ease: 'linear' }}
            className="absolute inset-16 rounded-full border border-dotted border-sec-slate/45"
          />
        </motion.div>
      </div>

      {/* Left & Right Floating 3D Cubes */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute left-[12%] top-[34%] hidden md:block"
      >
        <FloatingCube3D
          hovered={hovered}
          size={86}
          tint="bg-pastel-green/70"
          duration={16}
        />
      </motion.div>

      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute right-[12%] top-[36%] hidden md:block"
      >
        <FloatingCube3D
          hovered={hovered}
          size={92}
          tint="bg-pastel-blue/70"
          duration={20}
        />
      </motion.div>

      {/* Extra Floating 3D Diamonds */}
      <motion.div
        style={{ x: deepShiftX, y: deepShiftY }}
        className="absolute left-[14%] bottom-[26%] hidden lg:block"
      >
        <FloatingDiamond3D hovered={hovered} />
      </motion.div>

      <motion.div
        style={{ x: deepShiftX, y: deepShiftY }}
        className="absolute right-[14%] top-[25%] hidden lg:block"
      >
        <FloatingDiamond3D hovered={hovered} />
      </motion.div>

      {/* Tilted 3D Editorial Glass Mini-Cards */}
      {GLASS_CARDS.map((card) => (
        <div key={card.id} style={{ perspective: 800 }} className={`absolute hidden lg:block ${card.pos}`}>
          <motion.div
            style={{
              x: deepShiftX,
              y: deepShiftY,
              rotateX: tiltX,
              rotateY: tiltY,
              rotateZ: card.rotate,
            }}
            animate={{ scale: hovered ? 1.07 : 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className={`pointer-events-auto rounded-2xl border border-charcoal/25 px-4 py-2.5 shadow-card backdrop-blur-md transition-transform hover:scale-110 ${card.tint}`}
          >
            <p className="font-serif text-base font-semibold leading-none text-charcoal">
              {card.title}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-charcoal/75">
              {card.sub}
            </p>
          </motion.div>
        </div>
      ))}

      {/* Hoverable Coordinate Chips */}
      {NODES.map((node) => {
        const isNodeActive = activeNode === node.id;
        return (
          <motion.div
            key={node.id}
            style={{ top: node.top, left: node.left, x: shiftX, y: shiftY }}
            animate={{
              scale: isNodeActive ? 1.14 : hovered ? 1.04 : 1,
              opacity: hovered ? 1 : 0.9,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
            className={`pointer-events-auto hidden items-center gap-2 rounded-full border border-charcoal/30 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-wider text-charcoal shadow-card backdrop-blur-sm transition-colors hover:border-sec-emerald hover:text-sec-emerald md:absolute md:inline-flex ${node.bg}`}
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

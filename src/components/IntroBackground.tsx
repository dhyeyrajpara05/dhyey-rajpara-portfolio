import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

interface ToolBadge {
  id: string;
  top: string;
  left: string;
  label: string;
  category: 'cyber' | 'dev';
  bg: string;
  icon: JSX.Element;
}

const TOOL_LOGOS: ToolBadge[] = [
  {
    id: 'kali',
    top: '16%',
    left: '9%',
    label: 'Kali Linux',
    category: 'cyber',
    bg: 'bg-pastel-green/95',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-sec-emerald" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 17c4-2 6-6 7-11 2 4 5 7 9 8-4 1-6 4-7 7-1-3-4-4-9-4z" />
      </svg>
    ),
  },
  {
    id: 'burp',
    top: '18%',
    left: '77%',
    label: 'Burp Suite',
    category: 'cyber',
    bg: 'bg-pastel-beige/95',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-800" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v5l4 3-4 3v7M8 8l-3 4 3 4" />
      </svg>
    ),
  },
  {
    id: 'wireshark',
    top: '48%',
    left: '6%',
    label: 'Wireshark',
    category: 'cyber',
    bg: 'bg-pastel-blue/95',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-sec-slate" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 16c4 0 5-10 10-10-1 4 1 8 8 10H3z" />
      </svg>
    ),
  },
  {
    id: 'react',
    top: '49%',
    left: '81%',
    label: 'React',
    category: 'dev',
    bg: 'bg-pastel-blue/95',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-700" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'typescript',
    top: '77%',
    left: '11%',
    label: 'TypeScript',
    category: 'dev',
    bg: 'bg-pastel-blue/90',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-blue-800" fill="currentColor">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <text x="12" y="16" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="monospace">TS</text>
      </svg>
    ),
  },
  {
    id: 'docker',
    top: '76%',
    left: '77%',
    label: 'Docker',
    category: 'dev',
    bg: 'bg-pastel-green/90',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-sec-emerald" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 13h16c-.5 4-3.5 6-8 6-4.5 0-7.5-2-8-6z" />
        <rect x="6" y="9" width="3" height="3" />
        <rect x="10" y="9" width="3" height="3" />
        <rect x="14" y="9" width="3" height="3" />
        <rect x="10" y="5" width="3" height="3" />
      </svg>
    ),
  },
];

const GLASS_CARDS = [
  {
    id: 'c1',
    pos: 'left-[21%] top-[22%]',
    title: 'PT-GUI',
    sub: 'Tauri · Rust',
    tint: 'bg-pastel-green/85',
    rotate: -7,
  },
  {
    id: 'c2',
    pos: 'right-[20%] top-[23%]',
    title: 'EcoCypher',
    sub: '200+ Players',
    tint: 'bg-pastel-blue/85',
    rotate: 6,
  },
  {
    id: 'c3',
    pos: 'left-[22%] bottom-[20%]',
    title: 'DevSecOps',
    sub: 'Jenkins · SAST',
    tint: 'bg-pastel-beige/90',
    rotate: 5,
  },
  {
    id: 'c4',
    pos: 'right-[21%] bottom-[19%]',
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
          willChange: 'transform',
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
            className={`absolute inset-0 rounded-xl border-2 border-charcoal/40 ${tint} shadow-card`}
          />
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Optimized 3D interactive background for the Intro screen featuring
 * dual perspective grids, 3D gyroscope rings, 3D cubes, and cyber/dev tool logos.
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
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
  const deepShiftX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const deepShiftY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top 3D Perspective Ceiling Grid */}
      <div style={{ perspective: 900 }} className="absolute -top-32 left-[-15%] right-[-15%] h-[340px]">
        <motion.div
          style={{
            rotateX: -68,
            y: deepShiftY,
            backgroundImage:
              'linear-gradient(to right, rgba(28, 27, 24, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 27, 24, 0.1) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
            maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 78%)',
          }}
          animate={{ opacity: hovered ? 0.85 : 0.5 }}
          transition={{ duration: 0.35 }}
          className="h-full w-full"
        />
      </div>

      {/* Bottom 3D Perspective Floor Grid */}
      <div style={{ perspective: 900 }} className="absolute -bottom-36 left-[-15%] right-[-15%] h-[400px]">
        <motion.div
          style={{
            rotateX: 68,
            y: shiftY,
            backgroundImage:
              'linear-gradient(to right, rgba(28, 27, 24, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 27, 24, 0.16) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)',
          }}
          animate={{ opacity: hovered ? 0.95 : 0.65 }}
          transition={{ duration: 0.35 }}
          className="h-full w-full"
        />
      </div>

      {/* Centered 3D Gyroscope Rings */}
      <div
        style={{ perspective: 1100 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[480px] sm:w-[480px]"
        >
          <motion.div
            style={{ rotateX: 62 }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: hovered ? 14 : 26, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-sec-emerald/40"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sec-emerald shadow-sm" />
          </motion.div>

          <motion.div
            style={{ rotateY: 58 }}
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: hovered ? 18 : 32, ease: 'linear' }}
            className="absolute inset-8 rounded-full border-2 border-charcoal/25"
          >
            <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-charcoal" />
          </motion.div>
        </motion.div>
      </div>

      {/* Left & Right Floating 3D Cubes */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute left-[12%] top-[34%] hidden md:block"
      >
        <FloatingCube3D hovered={hovered} size={80} tint="bg-pastel-green/70" duration={18} />
      </motion.div>

      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute right-[12%] top-[36%] hidden md:block"
      >
        <FloatingCube3D hovered={hovered} size={86} tint="bg-pastel-blue/70" duration={22} />
      </motion.div>

      {/* Tilted 3D Glass Mini-Cards */}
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
            animate={{ scale: hovered ? 1.06 : 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className={`pointer-events-auto rounded-2xl border border-charcoal/25 px-4 py-2.5 shadow-card backdrop-blur-sm transition-transform hover:scale-110 ${card.tint}`}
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

      {/* Cyber & Dev Tool Logo Badges */}
      {TOOL_LOGOS.map((tool) => {
        const isActive = activeTool === tool.id;
        return (
          <motion.div
            key={tool.id}
            style={{ top: tool.top, left: tool.left, x: shiftX, y: shiftY }}
            animate={{
              scale: isActive ? 1.14 : hovered ? 1.04 : 1,
              opacity: hovered ? 1 : 0.92,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onMouseEnter={() => setActiveTool(tool.id)}
            onMouseLeave={() => setActiveTool(null)}
            className={`pointer-events-auto hidden items-center gap-2 rounded-full border border-charcoal/25 px-3.5 py-1.5 font-mono text-[11px] font-medium text-charcoal shadow-card backdrop-blur-sm transition-colors hover:border-sec-emerald hover:text-sec-emerald md:absolute md:inline-flex ${tool.bg}`}
          >
            {tool.icon}
            <span>{tool.label}</span>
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

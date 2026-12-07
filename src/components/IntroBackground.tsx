import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

interface ToolBadge {
  id: string;
  pos: string;
  label: string;
  bg: string;
  icon: JSX.Element;
}

/* Outer perimeter positions — well clear of inner GLASS_CARDS and center text */
const TOOL_LOGOS: ToolBadge[] = [
  {
    id: 'kali',
    pos: 'left-[4%] top-[15%]',
    label: 'Kali Linux',
    bg: 'bg-pastel-green/95',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-sec-emerald" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 17c4-2 6-6 7-11 2 4 5 7 9 8-4 1-6 4-7 7-1-3-4-4-9-4z" />
      </svg>
    ),
  },
  {
    id: 'burp',
    pos: 'right-[4%] top-[15%]',
    label: 'Burp Suite',
    bg: 'bg-pastel-beige/95',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-800" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v5l4 3-4 3v7M8 8l-3 4 3 4" />
      </svg>
    ),
  },
  {
    id: 'wireshark',
    pos: 'left-[3%] top-[49%]',
    label: 'Wireshark',
    bg: 'bg-pastel-blue/95',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-sec-slate" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 16c4 0 5-10 10-10-1 4 1 8 8 10H3z" />
      </svg>
    ),
  },
  {
    id: 'react',
    pos: 'right-[3%] top-[49%]',
    label: 'React',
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
    pos: 'left-[4%] bottom-[12%]',
    label: 'TypeScript',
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
    pos: 'right-[4%] bottom-[12%]',
    label: 'Docker',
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

/* Inner-mid corners — well separated from outer TOOL_LOGOS and center title */
const GLASS_CARDS = [
  {
    id: 'c1',
    pos: 'left-[18%] top-[23%]',
    title: 'PT-GUI',
    sub: 'Tauri · Rust',
    tint: 'bg-pastel-green/85',
    rotate: -7,
  },
  {
    id: 'c2',
    pos: 'right-[18%] top-[23%]',
    title: 'EcoCypher',
    sub: '200+ Players',
    tint: 'bg-pastel-blue/85',
    rotate: 6,
  },
  {
    id: 'c3',
    pos: 'left-[19%] bottom-[22%]',
    title: 'DevSecOps',
    sub: 'Jenkins · SAST',
    tint: 'bg-pastel-beige/90',
    rotate: 5,
  },
  {
    id: 'c4',
    pos: 'right-[19%] bottom-[22%]',
    title: 'Deakin',
    sub: 'M.CyberSec',
    tint: 'bg-pastel-pink/85',
    rotate: -6,
  },
];

/* Compact interactive green dot field (16 cols x 10 rows = 160 nodes) */
const DOT_INDICES = Array.from({ length: 160 }, (_, i) => i);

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
 * Interactive green dot matrix background that highlights on hover,
 * paired with floating 3D cubes, mini-cards, and spinning tool icons on hover.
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
  const [hoveredDot, setHoveredDot] = useState<number | null>(null);

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 24 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const deepShiftX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const deepShiftY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Compact Interactive Green Dots Background Grid */}
      <div className="pointer-events-auto absolute left-1/2 top-1/2 z-0 grid h-[220px] w-[300px] -translate-x-1/2 -translate-y-1/2 grid-cols-10 grid-rows-[repeat(16,minmax(0,1fr))] place-items-center sm:h-[300px] sm:w-[540px] sm:grid-cols-[repeat(16,minmax(0,1fr))] sm:grid-rows-[repeat(10,minmax(0,1fr))]">
        {DOT_INDICES.map((idx) => {
          const isLit = hoveredDot === idx;
          const isNeighbor =
            hoveredDot !== null &&
            (Math.abs(hoveredDot - idx) === 1 || Math.abs(hoveredDot - idx) === 16);
          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredDot(idx)}
              onMouseLeave={() => setHoveredDot((prev) => (prev === idx ? null : prev))}
              className="grid h-full w-full place-items-center"
            >
              <motion.span
                animate={{
                  scale: isLit ? 2.4 : isNeighbor ? 1.6 : 1,
                  backgroundColor: isLit
                    ? '#10B981'
                    : isNeighbor
                      ? 'rgba(16, 185, 129, 0.6)'
                      : 'rgba(31, 94, 75, 0.24)',
                  boxShadow: isLit
                    ? '0 0 14px 3px rgba(16, 185, 129, 0.55)'
                    : isNeighbor
                      ? '0 0 8px 1px rgba(16, 185, 129, 0.25)'
                      : '0 0 0 0 rgba(0, 0, 0, 0)',
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="block h-1.5 w-1.5 rounded-full"
              />
            </div>
          );
        })}
      </div>

      {/* Left & Right Floating 3D Cubes */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="pointer-events-none absolute left-[14%] top-[44%] z-[5] hidden md:block"
      >
        <FloatingCube3D hovered={hovered} size={74} tint="bg-pastel-green/70" duration={18} />
      </motion.div>

      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="pointer-events-none absolute right-[14%] top-[44%] z-[5] hidden md:block"
      >
        <FloatingCube3D hovered={hovered} size={78} tint="bg-pastel-blue/70" duration={22} />
      </motion.div>

      {/* Tilted 3D Glass Mini-Cards */}
      {GLASS_CARDS.map((card) => (
        <div key={card.id} style={{ perspective: 800 }} className={`absolute z-[6] hidden lg:block ${card.pos}`}>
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

      {/* Cyber & Dev Tool Logo Badges — Icons Spin on Hover */}
      {TOOL_LOGOS.map((tool) => {
        const isActive = activeTool === tool.id;
        return (
          <motion.div
            key={tool.id}
            style={{ x: shiftX, y: shiftY }}
            animate={{
              scale: isActive ? 1.14 : hovered ? 1.04 : 1,
              opacity: hovered ? 1 : 0.92,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onMouseEnter={() => setActiveTool(tool.id)}
            onMouseLeave={() => setActiveTool(null)}
            className={`pointer-events-auto z-[7] hidden items-center gap-2 rounded-full border border-charcoal/25 px-3.5 py-1.5 font-mono text-[11px] font-medium text-charcoal shadow-card backdrop-blur-sm transition-colors hover:border-sec-emerald hover:text-sec-emerald md:absolute md:inline-flex ${tool.pos} ${tool.bg}`}
          >
            <motion.span
              animate={{ rotate: isActive ? 360 : 0 }}
              transition={
                isActive
                  ? { repeat: Infinity, duration: 0.9, ease: 'linear' }
                  : { duration: 0.25 }
              }
              className="inline-flex items-center justify-center"
            >
              {tool.icon}
            </motion.span>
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

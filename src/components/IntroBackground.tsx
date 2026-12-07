import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState, type MouseEvent } from 'react';

interface ToolBadge {
  id: string;
  pos: string;
  label: string;
  bg: string;
  icon: JSX.Element;
}

const TOOL_LOGOS: ToolBadge[] = [
  {
    id: 'kali',
    pos: 'left-[4%] top-[15%]',
    label: 'Kali Linux',
    bg: 'bg-pastel-green/95',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-sec-emerald" fill="none" stroke="currentColor" strokeWidth="1.9">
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
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-amber-800" fill="none" stroke="currentColor" strokeWidth="1.9">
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
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-sec-slate" fill="none" stroke="currentColor" strokeWidth="1.9">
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
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-700" fill="none" stroke="currentColor" strokeWidth="1.7">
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
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-blue-800" fill="currentColor">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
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
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-sec-emerald" fill="none" stroke="currentColor" strokeWidth="1.8">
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

/**
 * Full-bleed compact green dot matrix rendered on an interactive canvas:
 * small emerald dots evenly spaced that highlight & glow brightly around the cursor.
 */
function GreenDotMatrixCanvas({
  pointerPx,
}: {
  pointerPx: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const spacing = 22;
    const radiusMax = 125;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const parent = canvas.parentElement;
      if (parent) {
        const w = parent.clientWidth;
        const h = parent.clientHeight;
        ctx.clearRect(0, 0, w, h);

        const { x: px, y: py, active } = pointerPx.current;
        const cols = Math.floor(w / spacing);
        const rows = Math.floor(h / spacing);
        const offsetX = (w - cols * spacing) / 2;
        const offsetY = (h - rows * spacing) / 2;

        for (let r = 0; r <= rows; r++) {
          for (let c = 0; c <= cols; c++) {
            const dx = offsetX + c * spacing;
            const dy = offsetY + r * spacing;

            let intensity = 0;
            if (active) {
              const dist = Math.hypot(dx - px, dy - py);
              if (dist < radiusMax) {
                intensity = Math.pow(1 - dist / radiusMax, 1.6);
              }
            }

            if (intensity > 0.05) {
              // Soft glowing green halo around highlighted dot
              ctx.beginPath();
              ctx.arc(dx, dy, 2.2 + intensity * 6, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(16, 185, 129, ${(intensity * 0.24).toFixed(3)})`;
              ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(dx, dy, 1.5 + intensity * 2.2, 0, Math.PI * 2);
            ctx.fillStyle =
              intensity > 0.05
                ? `rgba(16, 185, 129, ${(0.32 + intensity * 0.68).toFixed(3)})`
                : 'rgba(31, 94, 75, 0.24)';
            ctx.fill();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [pointerPx]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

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
  const [cubeHovered, setCubeHovered] = useState(false);
  const active = hovered || cubeHovered;
  const half = (active ? size * 1.18 : size) / 2;
  const faceTransforms = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div
      style={{ perspective: 900 }}
      onMouseEnter={() => setCubeHovered(true)}
      onMouseLeave={() => setCubeHovered(false)}
      className="pointer-events-auto"
    >
      <motion.div
        animate={{
          rotateX: [22, 382],
          rotateY: [28, 388],
        }}
        transition={{
          repeat: Infinity,
          duration: cubeHovered ? 3.5 : active ? duration * 0.55 : duration,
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
 * Interactive green dot matrix background + floating 3D cubes, mini-cards,
 * and tool badges whose icons spin on hover.
 */
export function IntroBackground({
  mouseX,
  mouseY,
  hovered,
  pointerPx,
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  hovered: boolean;
  pointerPx: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
}) {
  const [activeTool, setActiveTool] = useState<string | null>(null);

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
      {/* Dense Green Dot Background highlighted on cursor hover */}
      <GreenDotMatrixCanvas pointerPx={pointerPx} />

      {/* Left & Right Floating 3D Cubes */}
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute left-[14%] top-[44%] z-[5] hidden md:block"
      >
        <FloatingCube3D hovered={hovered} size={74} tint="bg-pastel-green/70" duration={18} />
      </motion.div>

      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute right-[14%] top-[44%] z-[5] hidden md:block"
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

      {/* Floating Tool Badges — Icons Spin Smoothly on Hover */}
      {TOOL_LOGOS.map((tool) => {
        const isActive = activeTool === tool.id;
        return (
          <motion.div
            key={tool.id}
            style={{ x: shiftX, y: shiftY }}
            animate={{
              scale: isActive ? 1.15 : hovered ? 1.04 : 1,
              opacity: hovered ? 1 : 0.94,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onMouseEnter={() => setActiveTool(tool.id)}
            onMouseLeave={() => setActiveTool(null)}
            className={`pointer-events-auto z-[7] hidden items-center gap-2.5 rounded-full border border-charcoal/25 px-4 py-2 font-mono text-[11px] font-medium text-charcoal shadow-card backdrop-blur-sm transition-colors hover:border-emerald-600 hover:text-emerald-700 md:absolute md:inline-flex ${tool.pos} ${tool.bg}`}
          >
            <motion.span
              animate={{ rotate: isActive ? 360 : 0 }}
              transition={
                isActive
                  ? { repeat: Infinity, duration: 0.75, ease: 'linear' }
                  : { duration: 0.25 }
              }
              className="inline-flex shrink-0 items-center justify-center"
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
  const pointerPx = useRef({ x: 0, y: 0, active: false });
  const [hovered, setHovered] = useState(false);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    pointerPx.current = { x: relX, y: relY, active: true };
    mouseX.set(relX / rect.width - 0.5);
    mouseY.set(relY / rect.height - 0.5);
  };

  const resetPointer = () => {
    setHovered(false);
    pointerPx.current.active = false;
    mouseX.set(0);
    mouseY.set(0);
  };

  return {
    mouseX,
    mouseY,
    pointerPx,
    hovered,
    setHovered,
    onMouseMove,
    resetPointer,
  };
}

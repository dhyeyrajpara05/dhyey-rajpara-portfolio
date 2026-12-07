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
 * Optimized 3D interactive background for the Intro screen with non-overlapping
 * tool badges, tilted 3D glass cards, 3D cubes, and gyroscope rings.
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
  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const deepShiftX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const deepShiftY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Layered Pastel Aura Washes, Architectural Dot Matrix & Topographic Contours */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(28, 27, 24, 0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <svg
        viewBox="0 0 1200 800"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Unique Organic Topographic Contour Rings */}
        <path
          d="M-80 220 C 180 120, 420 340, 660 220 C 900 100, 1080 260, 1280 160"
          stroke="rgba(31, 94, 75, 0.25)"
          strokeWidth="1.2"
        />
        <path
          d="M-80 260 C 200 170, 440 380, 680 260 C 920 140, 1090 300, 1280 210"
          stroke="rgba(28, 27, 24, 0.14)"
          strokeWidth="1"
        />
        <path
          d="M-80 580 C 190 490, 420 680, 710 560 C 940 465, 1110 610, 1280 520"
          stroke="rgba(31, 94, 75, 0.22)"
          strokeWidth="1.2"
        />
        <path
          d="M-80 620 C 210 540, 440 720, 730 600 C 960 505, 1120 645, 1280 560"
          stroke="rgba(28, 27, 24, 0.12)"
          strokeWidth="1"
        />
      </svg>
      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-pastel-green/55 blur-3xl"
      />
      <motion.div
        style={{ x: deepShiftX, y: deepShiftY }}
        className="absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-pastel-blue/55 blur-3xl"
      />

      {/* 3D Left-to-Right Evolving Journey Branch Network */}
      <div
        style={{ perspective: 1100 }}
        className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
      >
        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
          animate={{ scale: hovered ? 1.03 : 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="relative h-[640px] w-full"
        >
          <svg
            viewBox="0 0 1400 640"
            fill="none"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            {/* Main Horizontal Spine: Left Edge (0) -> Right Edge (1400) */}
            <motion.path
              d="M 0 340 C 260 340, 380 280, 680 320 C 960 356, 1140 295, 1400 315"
              stroke="rgba(31, 94, 75, 0.35)"
              strokeWidth="2.8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
            <motion.path
              d="M 0 340 C 260 340, 380 280, 680 320 C 960 356, 1140 295, 1400 315"
              stroke="#1F5E4B"
              strokeWidth="2.2"
              strokeDasharray="8 14"
              animate={{ strokeDashoffset: [0, -88] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            />

            {/* Evolving Branch 1 (Up-Left): 2023-2026 BCA */}
            <motion.path
              d="M 220 330 C 270 250, 310 190, 410 155"
              stroke="rgba(28, 27, 24, 0.32)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.2 }}
            />
            <motion.path
              d="M 220 330 C 270 250, 310 190, 410 155"
              stroke="#1F5E4B"
              strokeWidth="1.8"
              strokeDasharray="5 10"
              animate={{ strokeDashoffset: [0, -60] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
            />

            {/* Evolving Branch 2 (Down-Left): SIT753 DevSecOps (HD) */}
            <motion.path
              d="M 380 308 C 430 400, 470 465, 560 495"
              stroke="rgba(28, 27, 24, 0.32)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.35 }}
            />
            <motion.path
              d="M 380 308 C 430 400, 470 465, 560 495"
              stroke="#2E4359"
              strokeWidth="1.8"
              strokeDasharray="5 10"
              animate={{ strokeDashoffset: [0, -60] }}
              transition={{ repeat: Infinity, duration: 2.7, ease: 'linear' }}
            />

            {/* Evolving Branch 3 (Up-Center-Right): Deakin M.CyberSec */}
            <motion.path
              d="M 740 326 C 800 235, 845 170, 945 140"
              stroke="rgba(28, 27, 24, 0.32)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.5 }}
            />
            <motion.path
              d="M 740 326 C 800 235, 845 170, 945 140"
              stroke="#1F5E4B"
              strokeWidth="1.8"
              strokeDasharray="5 10"
              animate={{ strokeDashoffset: [0, -60] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: 'linear' }}
            />

            {/* Evolving Sub-Branch 3b (Forking off Branch 3): PT-GUI Co-Lead */}
            <motion.path
              d="M 835 190 C 895 190, 940 225, 1020 225"
              stroke="#1F5E4B"
              strokeWidth="1.5"
              strokeDasharray="4 9"
              animate={{ strokeDashoffset: [0, -52] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
            />

            {/* Evolving Branch 4 (Down-Right): EcoCypher & CTF-CORE */}
            <motion.path
              d="M 960 332 C 1020 420, 1065 480, 1170 505"
              stroke="rgba(28, 27, 24, 0.32)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.65 }}
            />
            <motion.path
              d="M 960 332 C 1020 420, 1065 480, 1170 505"
              stroke="#1F5E4B"
              strokeWidth="1.8"
              strokeDasharray="5 10"
              animate={{ strokeDashoffset: [0, -60] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: 'linear' }}
            />

            {/* Branch Origin & Milestone Nodes */}
            {[
              [220, 330],
              [410, 155],
              [380, 308],
              [560, 495],
              [740, 326],
              [945, 140],
              [1020, 225],
              [960, 332],
              [1170, 505],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="6.5" fill="#F7F5F0" stroke="#1F5E4B" strokeWidth="2" />
                <circle cx={cx} cy={cy} r="2.8" fill="#1F5E4B" />
              </g>
            ))}
          </svg>

          {/* Journey Milestone Labels on Branches */}
          <span className="absolute left-[25%] top-[19%] rounded-full border border-charcoal/20 bg-ivory/90 px-2.5 py-0.5 font-mono text-[9px] font-medium text-charcoal shadow-sm">
            2023 · BCA
          </span>
          <span className="absolute left-[36%] bottom-[17%] rounded-full border border-charcoal/20 bg-ivory/90 px-2.5 py-0.5 font-mono text-[9px] font-medium text-charcoal shadow-sm">
            SIT753 · DevSecOps
          </span>
          <span className="absolute right-[26%] top-[17%] rounded-full border border-sec-emerald/35 bg-pastel-green/90 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-sec-emerald shadow-sm">
            Jul 2026 · M.CyberSec
          </span>
          <span className="absolute right-[19%] top-[32%] rounded-full border border-charcoal/20 bg-pastel-blue/90 px-2.5 py-0.5 font-mono text-[9px] font-medium text-charcoal shadow-sm">
            PT-GUI Co-Lead
          </span>
          <span className="absolute right-[11%] bottom-[16%] rounded-full border border-sec-emerald/35 bg-pastel-beige/95 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-sec-emerald shadow-sm">
            EcoCypher &amp; CTF-CORE
          </span>
        </motion.div>
      </div>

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
          className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[460px] sm:w-[460px]"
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
        className="absolute left-[14%] top-[44%] hidden md:block"
      >
        <FloatingCube3D hovered={hovered} size={74} tint="bg-pastel-green/70" duration={18} />
      </motion.div>

      <motion.div
        style={{ x: shiftX, y: shiftY }}
        className="absolute right-[14%] top-[44%] hidden md:block"
      >
        <FloatingCube3D hovered={hovered} size={78} tint="bg-pastel-blue/70" duration={22} />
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

      {/* Cyber & Dev Tool Logo Badges (outer perimeter, zero overlap) */}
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
            className={`pointer-events-auto hidden items-center gap-2 rounded-full border border-charcoal/25 px-3.5 py-1.5 font-mono text-[11px] font-medium text-charcoal shadow-card backdrop-blur-sm transition-colors hover:border-sec-emerald hover:text-sec-emerald md:absolute md:inline-flex ${tool.pos} ${tool.bg}`}
          >
            <motion.span
              animate={{ rotate: isActive ? 360 : 0 }}
              transition={
                isActive
                  ? { repeat: Infinity, duration: 0.85, ease: 'linear' }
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

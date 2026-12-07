import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Lock, ShieldAlert, Terminal, Unlock } from 'lucide-react';
import { useState, type MouseEvent } from 'react';

/**
 * Interactive 3D Holographic Cyber Cube in the hero section.
 * Tracks pointer tilt in 3D space and expands its 6 faces on hover to reveal the core.
 */
export function Hero3DElement() {
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [16, -16]), {
    stiffness: 220,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const depth = hovered ? 92 : 64;

  const faces = [
    { label: '0x01 // AUTH', transform: `rotateY(0deg) translateZ(${depth}px)` },
    { label: '0x02 // CTF', transform: `rotateY(180deg) translateZ(${depth}px)` },
    { label: '0x03 // SAST', transform: `rotateY(90deg) translateZ(${depth}px)` },
    { label: '0x04 // NET', transform: `rotateY(-90deg) translateZ(${depth}px)` },
    { label: '0x05 // REDIS', transform: `rotateX(90deg) translateZ(${depth}px)` },
    { label: '0x06 // ROOT', transform: `rotateX(-90deg) translateZ(${depth}px)` },
  ];

  return (
    <motion.div
      data-cursor="interactive"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 210, damping: 22, delay: 0.16 }}
      style={{ perspective: 1100 }}
      className="cyber-panel relative overflow-hidden p-5 sm:p-6"
    >
      {/* Top HUD bar */}
      <div className="mb-4 flex items-center justify-between border-b border-cyber-500/20 pb-3 font-mono text-[11px]">
        <span className="inline-flex items-center gap-2 text-cyber-300">
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-200 ${
              hovered
                ? 'animate-ping bg-neon-cyan'
                : 'bg-cyber-400 shadow-[0_0_8px_#22FF9E]'
            }`}
          />
          {hovered ? 'BREACH_SIM // CORE_UNLOCKED' : '3D_VAULT // HOVER_TO_INSPECT'}
        </span>
        <span className="rounded border border-cyber-500/30 bg-cyber-500/10 px-2 py-0.5 text-[10px] text-cyber-300">
          {hovered ? 'Z-DEPTH: +92px' : 'TLS 1.3'}
        </span>
      </div>

      {/* 3D Interactive Stage */}
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex h-[280px] w-full items-center justify-center rounded-xl border border-cyber-500/15 bg-[#04070D]/90"
      >
        {/* Floor cyber grid */}
        <div
          aria-hidden="true"
          className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-60"
        />

        {/* Animated scanner sweep on hover */}
        <motion.div
          aria-hidden="true"
          animate={{ y: hovered ? ['-120%', '120%'] : '-120%' }}
          transition={{ repeat: hovered ? Infinity : 0, duration: 1.8, ease: 'linear' }}
          className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-neon-cyan/20 to-transparent"
        />

        {/* Outer rotating orbital ring */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: hovered ? 6 : 16, ease: 'linear' }}
          className={`pointer-events-none absolute h-52 w-52 rounded-full border border-dashed transition-colors duration-300 ${
            hovered ? 'border-neon-cyan/60' : 'border-cyber-400/30'
          }`}
        />
        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: hovered ? 9 : 22, ease: 'linear' }}
          className={`pointer-events-none absolute h-64 w-64 rounded-full border border-dotted transition-colors duration-300 ${
            hovered ? 'border-cyber-400/50' : 'border-slate-700/60'
          }`}
        />

        {/* 3D Rotating Tesseract Cube */}
        <motion.div
          animate={{
            rotateX: hovered ? [22, 382] : [20, 380],
            rotateY: hovered ? [35, 395] : [30, 390],
          }}
          transition={{
            repeat: Infinity,
            duration: hovered ? 8 : 16,
            ease: 'linear',
          }}
          style={{
            transformStyle: 'preserve-3d',
            width: 128,
            height: 128,
          }}
          className="relative"
        >
          {/* Glowing inner core */}
          <div
            style={{ transform: 'translate3d(-50%, -50%, 0)' }}
            className={`absolute left-1/2 top-1/2 grid h-14 w-14 place-items-center rounded-xl border transition-all duration-300 ${
              hovered
                ? 'scale-110 border-neon-cyan bg-neon-cyan/25 text-neon-cyan shadow-[0_0_32px_rgba(0,229,255,0.85)]'
                : 'border-cyber-400/60 bg-cyber-500/15 text-cyber-300 shadow-[0_0_20px_rgba(0,229,136,0.45)]'
            }`}
          >
            {hovered ? <Unlock className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
          </div>

          {/* 6 exploded 3D cube faces */}
          {faces.map((face) => (
            <div
              key={face.label}
              style={{
                transform: face.transform,
                transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms',
              }}
              className={`absolute inset-0 flex flex-col items-center justify-center rounded-lg border backdrop-blur-sm ${
                hovered
                  ? 'border-neon-cyan/70 bg-cyan-950/35 shadow-[inset_0_0_20px_rgba(0,229,255,0.22)]'
                  : 'border-cyber-400/45 bg-emerald-950/30 shadow-[inset_0_0_14px_rgba(0,229,136,0.16)]'
              }`}
            >
              <span className="font-mono text-[10px] font-semibold tracking-wider text-cyber-200">
                {face.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Floating 3D Parallax Telemetry Chips */}
        <motion.div
          animate={{ y: hovered ? -4 : 0 }}
          style={{ transform: 'translateZ(42px)' }}
          className="absolute left-3 top-3 rounded-md border border-cyber-500/35 bg-[#080E1A]/90 px-2.5 py-1 font-mono text-[10px] text-cyber-300 shadow-cyber-sm"
        >
          <span className="text-slate-400">ROLE:</span> PT-GUI CO-LEAD
        </motion.div>

        <motion.div
          animate={{ y: hovered ? 4 : 0 }}
          style={{ transform: 'translateZ(48px)' }}
          className="absolute bottom-3 right-3 rounded-md border border-neon-cyan/40 bg-[#080E1A]/90 px-2.5 py-1 font-mono text-[10px] text-neon-cyan shadow-cyan-sm"
        >
          <span className="text-slate-400">PLATFORM:</span> ECOCYPHER
        </motion.div>
      </motion.div>

      {/* Bottom Interactive Status Strip */}
      <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[11px]">
        <div className="rounded-lg border border-slate-800 bg-void/70 px-3 py-2">
          <p className="text-[10px] text-slate-500">DEGREE</p>
          <p className="mt-0.5 truncate font-medium text-slate-200">M.CyberSec</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-void/70 px-3 py-2">
          <p className="text-[10px] text-slate-500">CAMPUS</p>
          <p className="mt-0.5 truncate font-medium text-slate-200">Deakin GIFT</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-void/70 px-3 py-2">
          <p className="text-[10px] text-slate-500">MODE</p>
          <p className="mt-0.5 flex items-center gap-1 truncate font-medium text-cyber-300">
            {hovered ? <ShieldAlert className="h-3 w-3 text-neon-cyan" /> : <Terminal className="h-3 w-3" />}
            {hovered ? 'INSPECT' : 'HARDENED'}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

/**
 * Custom cyber targeting-reticle cursor for fine-pointer (desktop) devices.
 */
export function CyberCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      {/* Outer HUD targeting bracket ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 46 : 30,
          height: hovering ? 46 : 30,
          rotate: hovering ? 45 : 0,
          scale: pressed ? 0.8 : 1,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
        className={`fixed left-0 top-0 rounded-md border transition-colors duration-150 ${
          hovering
            ? 'border-neon-cyan shadow-[0_0_16px_rgba(0,229,255,0.65)]'
            : 'border-cyber-400/70 shadow-[0_0_10px_rgba(0,229,136,0.3)]'
        }`}
      >
        <span className="absolute -left-[3px] -top-[3px] h-2 w-2 border-l-2 border-t-2 border-cyber-300" />
        <span className="absolute -right-[3px] -top-[3px] h-2 w-2 border-r-2 border-t-2 border-cyber-300" />
        <span className="absolute -bottom-[3px] -left-[3px] h-2 w-2 border-b-2 border-l-2 border-cyber-300" />
        <span className="absolute -bottom-[3px] -right-[3px] h-2 w-2 border-b-2 border-r-2 border-cyber-300" />
      </motion.div>

      {/* Instant center crosshair dot */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: pressed ? 1.5 : hovering ? 1.25 : 1,
        }}
        className={`fixed left-0 top-0 h-2 w-2 rounded-full ${
          hovering
            ? 'bg-neon-cyan shadow-[0_0_10px_#00E5FF]'
            : 'bg-cyber-400 shadow-[0_0_8px_#22FF9E]'
        }`}
      />
    </div>
  );
}

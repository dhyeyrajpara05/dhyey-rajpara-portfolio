import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="interactive"]';

/**
 * Subtle editorial cursor ring that trails the pointer on desktop devices.
 */
export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.45 });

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

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 46 : 28,
          height: hovering ? 46 : 28,
          borderColor: hovering ? 'rgba(31, 94, 75, 0.55)' : 'rgba(28, 27, 24, 0.28)',
          backgroundColor: hovering ? 'rgba(31, 94, 75, 0.06)' : 'rgba(28, 27, 24, 0)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className="fixed left-0 top-0 rounded-full border"
      />
    </div>
  );
}

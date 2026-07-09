import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorFollower() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Extremely tight spring — sits essentially on top of the cursor
  // with just enough lag to feel like a soft aura, not a trailing blob
  const x = useSpring(mouseX, { stiffness: 800, damping: 60, mass: 0.3 });
  const y = useSpring(mouseY, { stiffness: 800, damping: 60, mass: 0.3 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        pointerEvents: 'none',
        zIndex: 9999,
        width: 78,
        height: 78,
        borderRadius: '50%',
        // Soft pastel-yellow radial glow, fully centered on cursor
        background:
          'radial-gradient(circle, rgba(255,237,80,0.50) 0%, rgba(255,237,80,0.18) 55%, transparent 75%)',
        willChange: 'transform',
      }}
    />
  );
}

'use client';

import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="scroll-progress is-active"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

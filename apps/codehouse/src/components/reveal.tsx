'use client';

import { motion } from 'motion/react';

import { useEffect, useState } from 'react';

import type { ReactNode } from 'react';

/**
 * One quiet fade-and-rise on first scroll into view.
 *
 * Content is visible by default — server-rendered, no-JS and reduced-motion all read perfectly.
 * Animation only arms after mount, and only when the visitor has not asked for reduced motion
 * (checked directly via matchMedia, which is synchronous and reliable here). Arming after mount
 * means nothing is ever hidden waiting for JavaScript or IntersectionObserver to rescue it.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setArmed(true);
    }
  }, []);

  return (
    <motion.div
      className={className}
      initial={armed ? { opacity: 0, y: 18 } : false}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-60px' }}
      whileInView={armed ? { opacity: 1, y: 0 } : undefined}>
      {children}
    </motion.div>
  );
}

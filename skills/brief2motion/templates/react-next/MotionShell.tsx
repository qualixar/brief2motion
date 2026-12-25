'use client';
import { useEffect, type ReactNode } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';

export function MotionShell({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'ready';
  }, [reduced]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

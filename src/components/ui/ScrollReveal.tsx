"use client";

import React from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scaleIn';
  delay?: number;
  className?: string;
  threshold?: number;
}

export default function ScrollReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  className = '',
  threshold = 0.1,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal({ threshold });

  const baseClass = {
    fadeUp: 'reveal-hidden',
    fadeLeft: 'reveal-left',
    fadeRight: 'reveal-right',
    scaleIn: 'reveal-scale',
  }[variant];

  return (
    <div
      ref={ref}
      className={`${baseClass} ${isVisible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

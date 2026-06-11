"use client";

import { useState, useEffect } from 'react';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative border-t border-primary/10 bg-background/80 backdrop-blur-sm py-8">
      {/* Neon top border line */}
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          {/* System status */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse-dot" />
              <span className="font-code text-xs text-neon-green/70 tracking-wider uppercase">
                System Online
              </span>
            </div>
            <span className="text-muted-foreground/30">|</span>
            <span className="font-code text-xs text-muted-foreground/50 tracking-wider">
              v2.0.0
            </span>
          </div>

          {/* Copyright */}
          <p className="font-code text-xs text-muted-foreground/60 text-center tracking-wider">
            &copy; {year} <span className="text-primary/60">KISHAN BUSA</span> — Built with ❤️ & code
          </p>

          {/* Decorative bottom grid */}
          <div className="flex items-center gap-1 opacity-20">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="w-1 h-1 rounded-full bg-primary"
                style={{ opacity: Math.random() * 0.5 + 0.3 }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

const navItems = [
  { href: '#profile', label: 'Profile' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#blog', label: 'Blog' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      const sections = navItems.map(item => item.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? 'glass-nav shadow-lg shadow-primary/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group relative">
          <div className="relative">
            <span className="font-headline text-2xl font-bold tracking-wider text-primary neon-text transition-all duration-300 group-hover:animate-glitch">
              KB
            </span>
            {/* Glow dot */}
            <div className="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-primary animate-neon-pulse" />
          </div>
          <span className="hidden sm:inline font-code text-xs text-muted-foreground tracking-widest uppercase">
            .dev
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-body tracking-wide transition-all duration-300 rounded-md group ${
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {item.label}
                {/* Active indicator */}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-primary transition-all duration-300 ${
                    isActive ? 'w-full opacity-100 shadow-neon' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-50'
                  }`}
                />
                {/* Active dot */}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary animate-neon-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative border border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
              >
                <Menu className="h-5 w-5 text-primary" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="glass-card border-l border-primary/20 w-72"
            >
              <SheetHeader>
                <SheetTitle className="font-headline text-primary neon-text text-left">
                  Navigation
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-1 pt-6">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.href.replace('#', '');
                  return (
                    <SheetClose key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-body tracking-wide transition-all duration-300 ${
                          isActive
                            ? 'text-primary bg-primary/10 neon-border'
                            : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                        }`}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        {/* Neon bullet */}
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'bg-primary shadow-neon'
                              : 'bg-muted-foreground/30'
                          }`}
                        />
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>

              {/* Decorative bottom element */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="section-divider mb-4" />
                <p className="font-code text-xs text-muted-foreground/50 text-center tracking-wider">
                  SYS.NAV.v2.0
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

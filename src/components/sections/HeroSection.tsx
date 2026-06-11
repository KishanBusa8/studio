"use client";
import Image from 'next/image';
import { ArrowDown, Mail, Github, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function HeroSection() {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  const roles = [
    'FullStack Mobile App Developer',
    'Flutter Expert',
    'Node.js Backend Developer',
    'React.js/Next.js Developer',
    'React Native Developer',
    'UI/UX Enthusiast',
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentRole = roles[currentIndex];

      if (!isDeleting) {
        if (currentText.length < currentRole.length) {
          setCurrentText(currentRole.slice(0, currentText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(currentRole.slice(0, currentText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 150);

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isDeleting, roles]);

  return (
    <section
      id="profile"
      className="relative min-h-screen flex items-center justify-center py-20 md:py-28 text-center overflow-hidden"
    >
      {/* Section grid background */}
      <div className="absolute inset-0 bg-grid-scifi opacity-40 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Profile Image with Holographic Frame */}
        <ScrollReveal variant="scaleIn">
          <div className="relative mx-auto mb-10">
            <div className="relative h-36 w-36 md:h-44 md:w-44 mx-auto">
              {/* Rotating neon ring */}
              <div
                className="absolute inset-[-8px] rounded-full animate-rotate-slow"
                style={{
                  background: 'conic-gradient(from 0deg, hsl(185, 100%, 50%), hsl(300, 100%, 50%), hsl(258, 90%, 66%), hsl(185, 100%, 50%))',
                  opacity: 0.4,
                }}
              />
              {/* Dark inner ring */}
              <div className="absolute inset-[-4px] rounded-full bg-background" />

              {/* Energy ring pulse */}
              <div className="absolute inset-[-12px] rounded-full border border-primary/20 animate-energy-ring" />

              {/* Main image */}
              <div className="relative h-full w-full rounded-full overflow-hidden border-2 border-primary/30 neon-border">
                <Image
                  src="/profile.jpg"
                  alt="Kishan Busa - FullStack Developer"
                  width={200}
                  height={200}
                  className="object-cover w-full h-full"
                  priority
                  data-ai-hint="professional portrait Kishan Busa"
                />
                {/* Scan line overlay on image */}
                <div className="absolute inset-0 scan-line-overlay pointer-events-none" />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-3 -right-3 glass-card rounded-full px-2.5 py-1 neon-border animate-float-gentle">
                <span className="font-headline text-xs font-bold text-primary neon-text">7+</span>
              </div>
              <div
                className="absolute -bottom-3 -left-3 glass-card rounded-full px-2.5 py-1 neon-border-magenta animate-float-gentle"
                style={{ animationDelay: '1s' }}
              >
                <span className="font-headline text-xs font-bold text-accent neon-text-magenta">25+</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Name with Neon Gradient */}
        <ScrollReveal delay={200}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold mb-4 tracking-wider">
            <span
              className="bg-gradient-to-r from-primary via-accent to-neon-purple bg-clip-text text-transparent"
              style={{
                textShadow: 'none',
                filter: mounted ? 'drop-shadow(0 0 30px hsla(185, 100%, 50%, 0.3))' : 'none',
              }}
            >
              KISHAN BUSA
            </span>
          </h1>
        </ScrollReveal>

        {/* Typing Effect - Terminal Style */}
        <ScrollReveal delay={400}>
          <div className="h-8 md:h-10 mb-8 flex justify-center items-center">
            <div className="flex items-center gap-2 font-code text-lg md:text-xl">
              <span className="text-neon-green/60">&gt;</span>
              <span className="text-primary/80">{currentText}</span>
              <span className="typing-cursor text-primary">▌</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Description */}
        <ScrollReveal delay={600}>
          <div className="max-w-4xl mx-auto text-base md:text-lg text-left text-foreground/70 mb-12 space-y-5 glass-panel rounded-xl p-6 md:p-8">
            <p className="leading-relaxed">
              I am a highly skilled and results-driven{' '}
              <span className="text-primary font-semibold neon-text">FullStack Developer</span> with over{' '}
              <span className="text-accent font-bold neon-text-magenta">7 years</span> of experience in mobile
              application development using Flutter and React Native, and{' '}
              <span className="text-accent font-bold neon-text-magenta">2 years</span> of expertise in backend and
              frontend development with Node.js, Nest.js, and React.js.
            </p>
            <p className="leading-relaxed">
              My passion lies in creating{' '}
              <span className="text-primary font-semibold">robust, scalable solutions</span> and ensuring seamless user
              experiences across mobile and web platforms. Specializing in{' '}
              <span className="text-accent font-semibold">MVC and MVVM architecture</span> and state management
              techniques.
            </p>
            <p className="leading-relaxed">
              Beyond mobile development, I excel in{' '}
              <span className="text-primary font-semibold">backend engineering</span>, designing high-performance APIs
              and microservices with Node.js, Nest.js, and databases including{' '}
              <span className="text-accent font-semibold">MongoDB, PostgreSQL, and MySQL</span>.
            </p>
            <p className="leading-relaxed">
              On the frontend, I specialize in{' '}
              <span className="text-accent font-semibold">React.js and Next.js</span>, creating dynamic, responsive,
              and SEO-optimized web applications with server-side rendering and static site generation.
            </p>
            <p className="leading-relaxed">
              I maintain high code quality through comprehensive{' '}
              <span className="text-primary font-semibold">unit testing</span> across all application layers using Jest,
              Mocha, Mockito, and Playwright.
            </p>
          </div>
        </ScrollReveal>

        {/* CTA Buttons */}
        <ScrollReveal delay={800}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <Link
              href="#projects"
              className="btn-electric glass-card px-8 py-3 rounded-lg border border-primary/30 text-primary font-body font-medium tracking-wide flex items-center gap-2 hover:border-primary/60 transition-all duration-300"
            >
              View My Work
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </Link>

            <Link
              href="mailto:kishanbusa08@gmail.com"
              className="btn-electric glass-card px-8 py-3 rounded-lg border border-accent/30 text-accent font-body font-medium tracking-wide flex items-center gap-2 hover:border-accent/60 transition-all duration-300"
            >
              <Mail className="h-4 w-4" />
              Get In Touch
            </Link>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal delay={1000}>
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-10">
            {[
              { value: '7+', label: 'Years Experience', color: 'primary' },
              { value: '25+', label: 'Projects Completed', color: 'accent' },
              { value: '10+', label: 'Technologies', color: 'neon-purple' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="glass-card rounded-xl p-4 text-center holo-border"
              >
                <div
                  className={`text-2xl md:text-3xl font-headline font-bold ${
                    stat.color === 'primary'
                      ? 'text-primary neon-text'
                      : stat.color === 'accent'
                      ? 'text-accent neon-text-magenta'
                      : 'text-neon-purple neon-text-purple'
                  }`}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1 font-code tracking-wider uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Social Links */}
        <ScrollReveal delay={1200}>
          <div className="flex justify-center space-x-4">
            {[
              { href: 'https://github.com/KishanBusa8', icon: Github, label: 'GitHub' },
              { href: 'https://linkedin.com/in/kishanbusa', icon: Linkedin, label: 'LinkedIn' },
            ].map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="group relative w-12 h-12 flex items-center justify-center rounded-full glass-card border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:neon-shadow"
              >
                <social.icon className="h-5 w-5 text-primary/70 group-hover:text-primary transition-all duration-300 group-hover:scale-110" />
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 animate-bounce opacity-40">
            <span className="font-code text-xs text-primary/50 tracking-widest uppercase">Scroll</span>
            <ArrowDown className="h-4 w-4 text-primary/50" />
          </div>
        </div>
      </div>
    </section>
  );
}

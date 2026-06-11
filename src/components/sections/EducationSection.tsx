"use client";
import Image from 'next/image';
import { educationData } from '@/lib/education-data';
import { GraduationCap, Calendar } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function EducationSection() {
  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-grid-scifi opacity-15 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-primary via-accent to-neon-purple bg-clip-text text-transparent">
                Education
              </span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto">
          {educationData.map((edu, index) => (
            <ScrollReveal key={edu.id} delay={index * 200}>
              <div className="glass-card rounded-xl p-6 holo-border">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Logo with neon frame */}
                  <div className="flex-shrink-0 relative">
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-primary/20 neon-border p-1 bg-background/50">
                      <Image
                        src={edu.logoUrl}
                        alt={edu.logoHint}
                        width={80}
                        height={80}
                        className="rounded-lg object-contain w-full h-full"
                        data-ai-hint={edu.logoHint}
                      />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="font-headline text-base font-semibold text-primary tracking-wide mb-1 neon-text">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-foreground/70 flex items-center justify-center sm:justify-start gap-2 mt-1.5 font-body">
                      <GraduationCap className="w-4 h-4 text-accent" />
                      {edu.degree}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center justify-center sm:justify-start gap-2 mt-2 font-code tracking-wider">
                      <Calendar className="w-3.5 h-3.5 text-primary/50" />
                      {edu.period}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

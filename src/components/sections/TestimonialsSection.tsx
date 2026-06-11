"use client";
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  project: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Areeb Khan',
    role: 'Product Manager',
    company: 'Designora Solutions',
    avatar: 'AK',
    content: 'Kishan is really fast and professional. Resolved the issue in the given time. Fully recommended!',
    rating: 5,
    project: 'Eclean',
    date: 'August 2025'
  },
  {
    id: '2',
    name: 'Chetan Amin',
    role: 'CEO',
    company: 'Receipts And Returns',
    avatar: 'CA',
    content: 'Working with Kishan was a game-changer for our startup. His full-stack development skills and understanding of modern architecture helped us build a scalable platform. Highly recommended for any mobile or web project.',
    rating: 5,
    project: 'Receipts And Returns',
    date: 'January 2024'
  },
  {
    id: '3',
    name: 'Areeb Khan',
    role: 'Product Manager',
    company: 'Designora Solutions',
    avatar: 'AK',
    content: 'Kishan delivered an exceptional mobile app that exceeded our expectations. His expertise in Flutter and attention to detail resulted in a smooth, high-performance application. The project was completed on time and within budget.',
    rating: 5,
    project: 'Meetup',
    date: 'August 2025'
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-neon-amber fill-current drop-shadow-[0_0_6px_hsla(38,92%,50%,0.5)]' : 'text-muted-foreground/30'
        }`}
      />
    ));
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-grid-scifi opacity-15 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-primary via-accent to-neon-purple bg-clip-text text-transparent">
                What Clients Say
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Don't just take my word for it. Here's what my clients have to say about working with me.
            </p>
          </div>
        </ScrollReveal>

        {/* Main Testimonial Card */}
        <ScrollReveal>
          <div className="relative max-w-4xl mx-auto">
            <div className="glass-card rounded-xl p-8 md:p-12 relative overflow-hidden holo-border">
              {/* Decorative quote */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10" />

              {/* Background accents */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/5 to-transparent rounded-full -translate-y-20 translate-x-20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent/5 to-transparent rounded-full translate-y-16 -translate-x-16" />

              <div className="relative z-10">
                {/* Avatar + Info */}
                <div className="flex items-start gap-4 mb-6">
                  {/* Hexagonal avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center neon-border">
                      <span className="font-headline text-lg font-bold text-primary neon-text">
                        {current.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      {renderStars(current.rating)}
                    </div>
                    <h3 className="text-lg font-headline font-semibold text-primary tracking-wide">
                      {current.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body">
                      {current.role} at {current.company}
                    </p>
                    <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] font-code tracking-wider uppercase rounded-md bg-primary/5 text-primary/60 border border-primary/10">
                      {current.project}
                    </span>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-lg text-foreground/80 leading-relaxed italic font-body mb-6" style={{
                  textShadow: '0 0 30px hsla(185, 100%, 50%, 0.05)',
                }}>
                  "{current.content}"
                </blockquote>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-primary/10">
                  <span className="text-xs font-code text-muted-foreground tracking-wider">
                    {current.date}
                  </span>

                  {/* Navigation */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={prevTestimonial}
                      onMouseEnter={() => setIsAutoPlaying(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg border border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                    >
                      <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={nextTestimonial}
                      onMouseEnter={() => setIsAutoPlaying(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg border border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                    >
                      <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setIsAutoPlaying(false);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-primary w-6 shadow-neon'
                      : 'bg-muted-foreground/20 hover:bg-primary/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
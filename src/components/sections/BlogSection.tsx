"use client";
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { blogsData } from '@/lib/blogs-data';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-hex-grid opacity-15 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-primary via-accent to-neon-purple bg-clip-text text-transparent">
                From My Blog
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Insights, tutorials, and deep dives into mobile and web development.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {blogsData.map((blog, index) => (
            <ScrollReveal key={blog.id} delay={index * 150} variant="fadeUp">
              <div className="group glass-card rounded-xl overflow-hidden neon-glow-hover transition-all duration-400 h-full flex flex-col">
                {/* Image with scan line */}
                <Link href={blog.url} target="_blank" rel="noopener noreferrer" className="block relative corner-brackets">
                  <div className="relative w-full h-52">
                    <Image
                      src={blog.imageUrl}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      data-ai-hint={blog.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                    <div className="absolute inset-0 scan-line-overlay opacity-40" />
                    {/* Neon top accent */}
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                  </div>
                </Link>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-headline text-lg font-semibold text-primary/90 tracking-wide mb-3 group-hover:text-primary neon-text transition-all duration-300">
                    {blog.title}
                  </h3>
                  <p className="text-foreground/55 text-sm leading-relaxed font-body line-clamp-3 mb-5 flex-grow">
                    {blog.description}
                  </p>

                  <Link
                    href={blog.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-electric inline-flex items-center gap-2 self-start px-5 py-2 rounded-lg border border-primary/20 text-primary/80 font-body text-sm hover:border-primary/50 transition-all duration-300"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

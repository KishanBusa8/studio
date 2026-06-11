"use client";
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import Link from 'next/link';
import { projectsData } from '@/lib/projects-data';
import { useState } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      {/* Hex grid background */}
      <div className="absolute inset-0 bg-hex-grid opacity-30 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-primary via-accent to-neon-purple bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              A showcase of my latest work, demonstrating expertise in mobile app development,
              full-stack solutions, and innovative user experiences.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => {
            const githubLink = project.links?.find(link => link.name.toLowerCase() === 'github');
            const isHovered = hoveredProject === project.id;

            return (
              <ScrollReveal key={project.id} delay={index * 100} variant="fadeUp">
                <div
                  className={`group relative flex flex-col overflow-hidden rounded-xl glass-card holo-border transition-all duration-500 ease-out h-full ${
                    isHovered ? 'scale-[1.02] -translate-y-2' : ''
                  }`}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Project Image with Corner Brackets + Scan Line */}
                  <Link href={`/projects/${project.id}`} className="block relative overflow-hidden corner-brackets">
                    <div className="relative w-full h-48">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className={`object-cover transition-transform duration-700 ${
                          isHovered ? 'scale-110' : 'scale-100'
                        }`}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        data-ai-hint={project.imageHint}
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                      {/* Scan line effect */}
                      <div className="absolute inset-0 scan-line-overlay opacity-50" />
                      {/* Neon top line */}
                      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="flex flex-col flex-grow p-5">
                    <div className="mb-3">
                      <h3 className="font-headline text-lg font-semibold text-primary/90 group-hover:text-primary neon-text transition-all duration-300 tracking-wide mb-1">
                        {project.title}
                      </h3>
                      <Badge className="bg-primary/10 text-primary border-primary/20 font-code text-[10px] tracking-wider uppercase">
                        {project.technologies[0]}
                      </Badge>
                    </div>

                    <p className="text-foreground/60 mb-4 line-clamp-3 leading-relaxed text-sm font-body flex-grow">
                      {project.description}
                    </p>

                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] font-code tracking-wider rounded-md bg-primary/5 text-primary/70 border border-primary/10"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-0.5 text-[10px] font-code tracking-wider rounded-md bg-accent/5 text-accent/70 border border-accent/10">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center pt-3 border-t border-primary/10">
                      <Link
                        href={`/projects/${project.id}`}
                        className="btn-electric flex items-center gap-2 text-sm text-primary/80 hover:text-primary font-body transition-all duration-300 group/btn"
                      >
                        View Details
                        <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform duration-200" />
                      </Link>

                      <div className="flex gap-2">
                        {githubLink && (
                          <Link
                            href={githubLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-primary/10 hover:border-primary/40 hover:neon-shadow transition-all duration-300"
                          >
                            <Github className="h-3.5 w-3.5 text-primary/60 hover:text-primary" />
                          </Link>
                        )}
                        {project.links?.find(link =>
                          link.name.toLowerCase().includes('app') || link.name.toLowerCase().includes('demo')
                        ) && (
                          <Link
                            href={
                              project.links.find(link =>
                                link.name.toLowerCase().includes('app') || link.name.toLowerCase().includes('demo')
                              )?.url || '#'
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-accent/10 hover:border-accent/40 transition-all duration-300"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-accent/60 hover:text-accent" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* View All */}
        <ScrollReveal delay={300}>
          <div className="text-center mt-14">
            <Link
              href="#projects"
              className="btn-electric inline-flex items-center gap-2 glass-card px-8 py-3 rounded-lg border border-primary/20 text-primary font-body tracking-wide hover:border-primary/50 transition-all duration-300 hover:neon-shadow"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

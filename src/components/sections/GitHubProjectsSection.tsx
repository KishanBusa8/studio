"use client";
import { ArrowRight, Github, Terminal } from 'lucide-react';
import Link from 'next/link';
import { githubProjectsData } from '@/lib/github-projects-data';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function GitHubProjectsSection() {
  return (
    <section id="github-projects" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-grid-scifi opacity-15 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-primary via-neon-green to-primary bg-clip-text text-transparent">
                Open Source Contributions
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Explore my open-source projects on GitHub. Each repository showcases different technologies,
              problem-solving approaches, and my commitment to building quality software.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {githubProjectsData.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 100} variant="fadeUp">
              <div className="group glass-card rounded-xl overflow-hidden neon-glow-hover transition-all duration-400 h-full flex flex-col">
                {/* Terminal header bar */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-neon-green/10 bg-neon-green/5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-neon-green/60" />
                  </div>
                  <div className="flex items-center gap-1.5 ml-2">
                    <Terminal className="w-3 h-3 text-neon-green/60" />
                    <span className="font-code text-[10px] text-neon-green/60 tracking-wider">
                      ~/repos/{project.id}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="font-headline text-base font-semibold text-neon-green/90 tracking-wide mb-2 group-hover:text-neon-green transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-foreground/55 text-sm leading-relaxed font-body line-clamp-3 mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-code tracking-wider rounded-md bg-neon-green/5 text-neon-green/60 border border-neon-green/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 text-[10px] font-code tracking-wider rounded-md bg-primary/5 text-primary/60 border border-primary/10">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 pb-4 pt-3 border-t border-neon-green/10">
                  <Link
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-neon-green/15 text-neon-green/70 hover:text-neon-green hover:border-neon-green/40 hover:bg-neon-green/5 transition-all duration-300 font-code text-xs tracking-wider"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>&gt; git clone</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <div className="text-center mt-14">
            <Link
              href="https://github.com/KishanBusa8"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-electric inline-flex items-center gap-2 glass-card px-8 py-3 rounded-lg border border-neon-green/20 text-neon-green/80 font-body tracking-wide hover:border-neon-green/50 transition-all duration-300"
            >
              <Github className="h-4 w-4" />
              View All on GitHub
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
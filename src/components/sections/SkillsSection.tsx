"use client";
import type { Skill } from '@/types';
import { Code2, Server, Palette, Database, GitBranch, Smartphone, Brain, Settings, Cloud, TestTube2, Workflow, Star, Compass, Zap, Target, Rocket } from 'lucide-react';
import { useState, useEffect } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';

interface EnhancedSkill extends Skill {
  category: 'frontend' | 'backend' | 'mobile' | 'database' | 'tools' | 'soft-skills';
  progress: number;
  experience: string;
  projects: number;
}

const skillsData: EnhancedSkill[] = [
  { id: '1', name: 'Flutter / Dart', icon: Smartphone, level: 'Expert', category: 'mobile', progress: 95, experience: '7+ years', projects: 25 },
  { id: '2', name: 'React Native', icon: Smartphone, level: 'Proficient', category: 'mobile', progress: 80, experience: '2+ years', projects: 3 },
  { id: '3', name: 'React.js / Next.js', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M14.31 8l5.74 9.94"></path><path d="M9.69 8h11.48"></path><path d="M7.38 12l5.74-9.94"></path><path d="M9.69 16L3.95 6.06"></path><path d="M14.31 16H2.83"></path><path d="M16.62 12l-5.74 9.94"></path></svg>, level: 'Advanced', category: 'frontend', progress: 80, experience: '1.5 years', projects: 3 },
  { id: '4', name: 'JavaScript', icon: Code2, level: 'Advanced', category: 'frontend', progress: 88, experience: '5+ years', projects: 15 },
  { id: '5', name: 'TypeScript', icon: Code2, level: 'Advanced', category: 'frontend', progress: 85, experience: '3+ years', projects: 5 },
  { id: '6', name: 'Node.js / Nest.js', icon: Server, level: 'Expert', category: 'backend', progress: 92, experience: '2.5+ years', projects: 7 },
  { id: '7', name: 'MongoDB', icon: Compass, level: 'Advanced', category: 'database', progress: 85, experience: '2.5+ years', projects: 7 },
  { id: '8', name: 'PostgreSQL', icon: Database, level: 'Proficient', category: 'database', progress: 75, experience: '1+ years', projects: 7 },
  { id: '9', name: 'Firebase Services', icon: Cloud, level: 'Expert', category: 'database', progress: 90, experience: '5+ years', projects: 15 },
  { id: '10', name: 'State Management', icon: Workflow, level: 'Expert', category: 'tools', progress: 95, experience: '7+ years', projects: 25 },
  { id: '11', name: 'Unit Testing', icon: TestTube2, level: 'Advanced', category: 'tools', progress: 85, experience: '2+ years', projects: 15 },
  { id: '12', name: 'Agile & Scrum', icon: Brain, level: 'Advanced', category: 'soft-skills', progress: 88, experience: '5+ years', projects: 25 },
];

const categoryConfig = {
  frontend: { icon: Palette, color: 'from-neon-blue to-primary', neon: 'text-neon-blue' },
  backend: { icon: Server, color: 'from-neon-green to-primary', neon: 'text-neon-green' },
  mobile: { icon: Smartphone, color: 'from-neon-purple to-accent', neon: 'text-neon-purple' },
  database: { icon: Database, color: 'from-neon-amber to-accent', neon: 'text-neon-amber' },
  tools: { icon: Settings, color: 'from-primary to-neon-purple', neon: 'text-primary' },
  'soft-skills': { icon: Brain, color: 'from-primary to-neon-blue', neon: 'text-primary' }
};

const SkillIcon = ({ icon: IconComponent, className }: { icon: Skill['icon'], className?: string }) => {
  return <IconComponent className={className} />;
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [animatedProgress, setAnimatedProgress] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      const progressData: { [key: string]: number } = {};
      skillsData.forEach(skill => {
        progressData[skill.id] = skill.progress;
      });
      setAnimatedProgress(progressData);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredSkills = selectedCategory === 'all'
    ? skillsData
    : skillsData.filter(skill => skill.category === selectedCategory);

  const categories = [
    { id: 'all', name: 'All', count: skillsData.length },
    { id: 'mobile', name: 'Mobile', count: skillsData.filter(s => s.category === 'mobile').length },
    { id: 'frontend', name: 'Frontend', count: skillsData.filter(s => s.category === 'frontend').length },
    { id: 'backend', name: 'Backend', count: skillsData.filter(s => s.category === 'backend').length },
    { id: 'database', name: 'Database', count: skillsData.filter(s => s.category === 'database').length },
    { id: 'tools', name: 'Tools', count: skillsData.filter(s => s.category === 'tools').length },
  ];

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-hex-grid opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-primary via-accent to-neon-purple bg-clip-text text-transparent">
                Skills & Technologies
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              A comprehensive overview of my technical expertise, organized by category and proficiency level.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter */}
        <ScrollReveal delay={200}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-xs font-code tracking-wider uppercase transition-all duration-300 border ${
                  selectedCategory === category.id
                    ? 'bg-primary/10 text-primary border-primary/40 neon-border'
                    : 'bg-transparent text-muted-foreground border-border hover:border-primary/20 hover:text-primary/70'
                }`}
              >
                {category.name}
                <span className="ml-1.5 text-[10px] opacity-60">[{category.count}]</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, index) => {
            const config = categoryConfig[skill.category];
            const progress = animatedProgress[skill.id] || 0;

            return (
              <ScrollReveal key={skill.id} delay={index * 80} variant="scaleIn">
                <div className="group glass-card rounded-xl p-5 neon-glow-hover transition-all duration-400 relative overflow-hidden">
                  {/* Category gradient top line */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${config.color} opacity-40 group-hover:opacity-80 transition-opacity`} />

                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors border border-primary/10">
                        <SkillIcon icon={skill.icon} className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-headline text-sm font-semibold text-primary/90 tracking-wide">
                          {skill.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] font-code tracking-wider text-muted-foreground uppercase">
                            {skill.level}
                          </span>
                          <span className="text-muted-foreground/30">•</span>
                          <span className="text-[10px] font-code text-muted-foreground">
                            {skill.experience}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-headline font-bold text-primary neon-text">
                        {progress}%
                      </div>
                      <div className="text-[10px] font-code text-muted-foreground tracking-wider">
                        {skill.projects} PROJ
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-code text-muted-foreground tracking-wider uppercase">
                      <span>Proficiency</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="h-1.5 bg-secondary/50 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${config.color} rounded-full transition-all duration-1000 ease-out progress-neon relative`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Bottom stats */}
                  <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] font-code text-muted-foreground/60">
                    <div className="flex items-center gap-1.5">
                      <Target className="w-3 h-3" />
                      <span>Expert Level</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Rocket className="w-3 h-3" />
                      <span>Production Ready</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Summary Stats */}
        <ScrollReveal delay={400}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: '7+', label: 'Years Experience', glow: 'neon-text' },
              { value: '25+', label: 'Projects Done', glow: 'neon-text-magenta' },
              { value: '10+', label: 'Technologies', glow: 'neon-text' },
              { value: '95%', label: 'Success Rate', glow: 'neon-text-magenta' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-5 text-center holo-border">
                <div className={`text-2xl font-headline font-bold text-primary ${stat.glow}`}>
                  {stat.value}
                </div>
                <div className="text-[10px] font-code text-muted-foreground tracking-wider uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

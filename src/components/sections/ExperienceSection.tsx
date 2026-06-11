"use client";
import { Calendar, MapPin, Building2, Award, Smartphone, Code2, Server } from 'lucide-react';
import { useState } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';

interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  technologies: string[];
  achievements: string[];
  type: 'full-time' | 'freelance' | 'contract';
  icon: any;
}

const experiences: Experience[] = [
  {
    id: '1',
    title: 'Senior FullStack Mobile Developer',
    company: 'Freelance & Contract',
    location: 'Remote',
    duration: '2022 - Present',
    description: 'Leading development of mobile applications using Flutter and React Native, with full-stack capabilities including Node.js backend development.',
    technologies: ['Flutter', 'React Native', 'Node.js', 'Nest.js', 'MongoDB', 'PostgreSQL', 'Firebase'],
    achievements: [
      'Developed 15+ production mobile apps',
      'Achieved 4.8+ average app store rating',
      'Reduced development time by 40% through reusable components',
      'Mentored 5+ junior developers'
    ],
    type: 'freelance',
    icon: Smartphone
  },
  {
    id: '2',
    title: 'Lead Mobile App Developer',
    company: 'Various Companies',
    location: 'India',
    duration: '2020 - 2025',
    description: 'Specialized in Flutter development, creating high-performance mobile applications with modern architecture patterns.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'State Management'],
    achievements: [
      'Built 10+ successful mobile applications',
      'Implemented MVVM architecture patterns',
      'Integrated payment gateways and third-party services',
      'Optimized app performance and user experience'
    ],
    type: 'full-time',
    icon: Code2
  },
  {
    id: '3',
    title: 'FullStack Developer',
    company: 'Startup & Enterprise',
    location: 'India',
    duration: '2023 - 2025',
    description: 'Full-stack development focusing on web applications and backend services using modern JavaScript frameworks.',
    technologies: ['Flutter', 'Next.js', 'React.js', 'Node.js', 'MongoDB', 'PostgreSQL',],
    achievements: [
      'Developed scalable web applications',
      'Implemented CI/CD pipelines',
      'Database design and optimization',
      'API development and documentation'
    ],
    type: 'full-time',
    icon: Server
  }
];

const typeColors = {
  'full-time': { bg: 'bg-neon-green/10', text: 'text-neon-green', border: 'border-neon-green/20', dot: 'bg-neon-green' },
  'freelance': { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/20', dot: 'bg-primary' },
  'contract': { bg: 'bg-neon-purple/10', text: 'text-neon-purple', border: 'border-neon-purple/20', dot: 'bg-neon-purple' },
};

const typeLabels = {
  'full-time': 'Full Time',
  'freelance': 'Freelance',
  'contract': 'Contract'
};

export default function ExperienceSection() {
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);

  return (
    <section id="experience" className="py-20 md:py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-scifi opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-primary via-accent to-neon-purple bg-clip-text text-transparent">
                Professional Experience
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              My journey in software development, showcasing growth from junior developer to senior full-stack mobile expert.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Neon timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] transform -translate-x-1/2">
            <div className="h-full bg-gradient-to-b from-primary/50 via-accent/30 to-primary/50 rounded-full" />
            {/* Animated glow on the line */}
            <div
              className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-primary to-transparent rounded-full opacity-60"
              style={{ animation: 'scan-line 5s linear infinite' }}
            />
          </div>

          <div className="space-y-16">
            {experiences.map((experience, index) => {
              const isSelected = selectedExperience === experience.id;
              const isEven = index % 2 === 0;
              const colors = typeColors[experience.type];

              return (
                <ScrollReveal key={experience.id} variant={isEven ? 'fadeLeft' : 'fadeRight'} delay={index * 200}>
                  <div
                    className={`relative flex items-start ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-1/2 w-4 h-4 transform -translate-x-1/2 z-10">
                      <div className={`w-full h-full rounded-full ${colors.dot} animate-neon-pulse`} />
                      <div className={`absolute inset-0 rounded-full ${colors.dot} animate-energy-ring opacity-50`} />
                    </div>

                    {/* Card */}
                    <div className={`ml-12 md:ml-0 md:w-5/12 ${isEven ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'}`}>
                      <div
                        className={`group glass-card rounded-xl p-6 cursor-pointer transition-all duration-500 ${
                          isSelected ? 'neon-border scale-[1.02]' : 'neon-glow-hover'
                        }`}
                        onClick={() => setSelectedExperience(isSelected ? null : experience.id)}
                      >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/15 transition-colors">
                              <experience.icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-headline text-base font-semibold text-primary/90 tracking-wide">
                                {experience.title}
                              </h3>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <Building2 className="w-3 h-3 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground font-body">{experience.company}</span>
                              </div>
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 text-[10px] font-code tracking-wider uppercase rounded-md ${colors.bg} ${colors.text} ${colors.border} border`}>
                            {typeLabels[experience.type]}
                          </span>
                        </div>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4 font-code">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-primary/50" />
                            <span>{experience.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-primary/50" />
                            <span>{experience.location}</span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-foreground/60 text-sm mb-4 leading-relaxed font-body">
                          {experience.description}
                        </p>

                        {/* Tech */}
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {experience.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 text-[10px] font-code tracking-wider rounded-md bg-primary/5 text-primary/60 border border-primary/10"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Achievements (expandable) */}
                        {isSelected && (
                          <div className="pt-4 border-t border-primary/10 space-y-3 animate-fade-in">
                            <div className="flex items-center gap-2 text-xs font-headline text-primary tracking-wider uppercase">
                              <Award className="w-3 h-3" />
                              Key Achievements
                            </div>
                            <ul className="space-y-2">
                              {experience.achievements.map((achievement, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-foreground/60 font-body">
                                  <div className="w-1 h-1 bg-accent rounded-full mt-2 flex-shrink-0" />
                                  <span>{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Toggle */}
                        <button className="mt-3 text-xs font-code text-primary/50 hover:text-primary tracking-wider uppercase transition-colors">
                          {isSelected ? '[ — Collapse ]' : '[ + Expand ]'}
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
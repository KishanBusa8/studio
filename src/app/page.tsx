"use client";

import dynamic from 'next/dynamic';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import GitHubProjectsSection from '@/components/sections/GitHubProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import SecureContactSection from '@/components/sections/SecureContactSection';
import BlogSection from '@/components/sections/BlogSection';
import EducationSection from '@/components/sections/EducationSection';

// Lazy-load heavy 3D components
const ParticleField = dynamic(() => import('@/components/3d/ParticleField'), {
  ssr: false,
  loading: () => null,
});

const NebulaMist = dynamic(() => import('@/components/3d/NebulaMist'), {
  ssr: false,
  loading: () => null,
});

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Background layers (fixed, behind everything) */}
      <NebulaMist />
      <ParticleField />

      {/* Content layer */}
      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection />

          {/* Neon section divider */}
          <div className="container mx-auto px-4">
            <div className="section-divider" />
          </div>

          <ProjectsSection />

          <div className="container mx-auto px-4">
            <div className="section-divider" />
          </div>

          <ExperienceSection />

          <div className="container mx-auto px-4">
            <div className="section-divider" />
          </div>

          <SkillsSection />

          <div className="container mx-auto px-4">
            <div className="section-divider" />
          </div>

          <TestimonialsSection />

          <div className="container mx-auto px-4">
            <div className="section-divider" />
          </div>

          <GitHubProjectsSection />

          <div className="container mx-auto px-4">
            <div className="section-divider" />
          </div>

          <BlogSection />

          <div className="container mx-auto px-4">
            <div className="section-divider" />
          </div>

          <EducationSection />

          <div className="container mx-auto px-4">
            <div className="section-divider" />
          </div>

          <SecureContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

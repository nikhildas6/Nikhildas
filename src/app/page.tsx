'use client';

import React from 'react';
import { HeroSection } from '@/components/hero/HeroSection';
import { CareerRailway } from '@/components/timeline/CareerRailway';
import { ProjectsShowcase } from '@/components/projects/ProjectsShowcase';
import { SkillsSection } from '@/components/skills/SkillsSection';
import { NeuralResearchGraph } from '@/components/research/NeuralResearchGraph';
import { MissionControlContact } from '@/components/contact/MissionControlContact';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-cyber-cyan selection:text-white">
      {/* 3D AI Engineer Portfolio for Nikhildas R */}
      <div className="w-full min-h-screen">
        {/* 1. Hero Section with Frame-by-Frame Video Background + Nikhildas R Header */}
        <HeroSection videoSrc="/videos/hero-intro.mp4" />

        {/* 2. 3D Railway Career Timeline */}
        <CareerRailway />

        {/* 3. Card-by-Card Projects Showcase with AI Workflow Background Video */}
        <ProjectsShowcase />

        {/* 4. Production Skills & Stack Matrix */}
        <SkillsSection />

        {/* 5. Neural Research Network & Benchmark Papers */}
        <NeuralResearchGraph />

        {/* 6. Mission Control Contact & 3D Hologram Earth */}
        <MissionControlContact />
      </div>
    </main>
  );
}




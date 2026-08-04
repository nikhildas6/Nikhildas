'use client';

import React, { useState } from 'react';
import { TechCubesScene } from '../canvas/TechCubesScene';
import { Cpu, Code, Database, Sparkles, Server } from 'lucide-react';

interface TechItem {
  name: string;
  category: 'AI & AGENTS' | 'AUTOMATION & SAAS' | 'VECTOR DB & RAG' | 'ROBOTICS & CORE';
  level: string;
  icon: string;
}

const techMatrix: TechItem[] = [
  { name: 'LangGraph', category: 'AI & AGENTS', level: 'EXPERT', icon: '🤖' },
  { name: 'Qdrant Vector DB', category: 'VECTOR DB & RAG', level: 'EXPERT', icon: '🧠' },
  { name: 'FastAPI', category: 'AUTOMATION & SAAS', level: 'EXPERT', icon: '⚡' },
  { name: 'ROS2 & Nav2', category: 'ROBOTICS & CORE', level: 'ADVANCED', icon: '⚙️' },
  { name: 'OpenCV & YOLOv8', category: 'ROBOTICS & CORE', level: 'EXPERT', icon: '👁️' },
  { name: 'Shopify REST/GraphQL', category: 'AUTOMATION & SAAS', level: 'EXPERT', icon: '🛍️' },
  { name: 'Zoho CRM & Books', category: 'AUTOMATION & SAAS', level: 'EXPERT', icon: '💼' },
  { name: 'n8n Workflow Engine', category: 'AUTOMATION & SAAS', level: 'EXPERT', icon: '🔄' },
  { name: 'Python & PyTorch', category: 'AI & AGENTS', level: 'EXPERT', icon: '🐍' },
  { name: 'Next.js 14 & React', category: 'AUTOMATION & SAAS', level: 'EXPERT', icon: '⚛️' },
  { name: 'Docker & Redis', category: 'AUTOMATION & SAAS', level: 'EXPERT', icon: '🐳' },
  { name: 'LangChain', category: 'AI & AGENTS', level: 'EXPERT', icon: '🔗' },
];

export const TechWall: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'AI & AGENTS', 'AUTOMATION & SAAS', 'VECTOR DB & RAG', 'ROBOTICS & CORE'];

  const filteredTech = selectedCategory === 'ALL'
    ? techMatrix
    : techMatrix.filter((t) => t.category === selectedCategory);

  return (
    <section
      id="tech"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-bg-dark border-b border-cyber-cyan/15 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono text-xs font-bold">
            <Cpu className="w-3.5 h-3.5" />
            <span>INTERACTIVE 3D WEBGL CUBES - HOVER &amp; ROTATE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            The Tech Stack Matrix
          </h2>
          <p className="text-slate-300 font-sans text-base sm:text-lg">
            Interactive 3D WebGL floating cubes showcasing production technology proficiencies.
          </p>
        </div>

        {/* 3D WebGL Canvas Component */}
        <div className="relative rounded-2xl glass-panel border border-cyber-cyan/30 p-4 shadow-[0_0_50px_rgba(0,240,255,0.15)] overflow-hidden">
          <div className="w-full">
            <TechCubesScene />
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-cyber-cyan text-bg-darkest font-extrabold shadow-[0_0_15px_rgba(0,240,255,0.6)] scale-105'
                  : 'bg-bg-card text-slate-300 border border-slate-700 hover:border-cyber-cyan/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Tech Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredTech.map((tech) => (
            <div
              key={tech.name}
              className="glass-panel p-4 rounded-xl border border-slate-800 hover:border-cyber-cyan/50 transition-all flex items-center gap-3 group"
            >
              <div className="text-2xl group-hover:scale-125 transition-transform">
                {tech.icon}
              </div>
              <div>
                <div className="text-sm font-bold font-mono text-white group-hover:text-cyber-cyan transition-colors">
                  {tech.name}
                </div>
                <div className="text-[10px] font-mono text-slate-400 font-bold">
                  {tech.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

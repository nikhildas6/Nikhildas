'use client';

import React, { useState } from 'react';
import { Train, Cpu, Eye, Zap, Bot, Layers, Sparkles, ChevronRight, CheckCircle } from 'lucide-react';

interface Station {
  id: string;
  name: string;
  shortLabel: string;
  role: string;
  year: string;
  icon: React.ReactNode;
  summary: string;
  achievements: string[];
  tech: string[];
}

const stations: Station[] = [
  {
    id: 'engineering',
    name: 'STATION 01 - ENGINEERING',
    shortLabel: '01. ENGINEERING',
    role: 'Core Software Foundations',
    year: '2020 - 2021',
    icon: <Cpu className="w-5 h-5 text-cyber-cyan" />,
    summary: 'Mastered algorithmic complexity, system architecture, C++, Python, and high-concurrency database design.',
    achievements: [
      'Built distributed microservices handling high concurrency',
      'Optimized database queries decreasing latency by 65%',
      'Designed bulletproof RESTful & GraphQL API architectures',
    ],
    tech: ['Python', 'C++', 'PostgreSQL', 'Docker', 'Linux'],
  },
  {
    id: 'robotics',
    name: 'STATION 02 - ROBOTICS',
    shortLabel: '02. ROBOTICS',
    role: 'Autonomous Hardware Systems',
    year: '2021 - 2022',
    icon: <Zap className="w-5 h-5 text-amber-400" />,
    summary: 'Engineered sensor integration, Lidar telemetry, motion planning, and ROS2 node messaging.',
    achievements: [
      'Implemented real-time obstacle avoidance with ROS2 Navigation2',
      'Configured Lidar cloud point filters for autonomous rover mapping',
      'Designed micro-controller telemetry interfaces via UART/SPI',
    ],
    tech: ['ROS2', 'Lidar', 'Microcontrollers', 'C++', 'Gazebo'],
  },
  {
    id: 'vision',
    name: 'STATION 03 - VISION',
    shortLabel: '03. VISION',
    role: 'Vision & Perception Systems',
    year: '2022 - 2023',
    icon: <Eye className="w-5 h-5 text-emerald-400" />,
    summary: 'Developed real-time video detection pipelines, frame tracking, and neural object segmentation.',
    achievements: [
      'Deployed YOLOv8 custom object tracking model at 60 FPS on edge hardware',
      'Automated visual quality inspection using OpenCV pipeline filters',
      'Built multi-camera stream synchronization service',
    ],
    tech: ['OpenCV', 'PyTorch', 'YOLOv8', 'CUDA', 'Python'],
  },
  {
    id: 'automation',
    name: 'STATION 04 - AUTOMATION',
    shortLabel: '04. AUTOMATION',
    role: 'Enterprise Workflow Systems',
    year: '2023 - 2024',
    icon: <Layers className="w-5 h-5 text-cyber-purple" />,
    summary: 'Architected end-to-end automated business pipelines linking Shopify, Zoho CRM, Zoho Books, and n8n.',
    achievements: [
      'Automated full order-to-invoice workflow for multi-channel e-commerce',
      'Integrated webhook listeners handling 50,000+ daily events without data loss',
      'Engineered bidirectional Zoho CRM sales pipeline synchronization',
    ],
    tech: ['Shopify API', 'Zoho CRM', 'Zoho Books', 'n8n', 'FastAPI', 'Redis'],
  },
  {
    id: 'ai-generalist',
    name: 'STATION 05 - AI GENERALIST',
    shortLabel: '05. AI GENERALIST',
    role: 'LLMs & Machine Intelligence',
    year: '2024 - 2025',
    icon: <Sparkles className="w-5 h-5 text-pink-400" />,
    summary: 'Deep-dived into Large Language Models, prompt evaluation, vector embeddings, and fine-tuning.',
    achievements: [
      'Built custom domain evaluation benchmarks for specialized LLMs',
      'Integrated hybrid BM25 + dense vector semantic retrieval',
      'Optimized token consumption by 40% using structural JSON schemas',
    ],
    tech: ['OpenAI', 'Gemini', 'LangChain', 'Qdrant', 'Transformers'],
  },
  {
    id: 'agentic-ai',
    name: 'STATION 06 - AGENTIC AI',
    shortLabel: '06. AGENTIC AI',
    role: 'Multi-Agent Mesh Architectures',
    year: '2025 - Present',
    icon: <Bot className="w-5 h-5 text-cyber-blue" />,
    summary: 'Pioneered multi-agent mesh systems where specialized autonomous agents collaborate on complex tasks.',
    achievements: [
      'Created AgentVerse: 8-agent swarm with dynamic supervisor validation',
      'Implemented DAG-based stateful graph workflows with LangGraph',
      'Engineered persistent agent long-term memory using vector graphs',
    ],
    tech: ['LangGraph', 'AgentSwarm', 'Qdrant', 'FastAPI', 'Next.js'],
  },
  {
    id: 'ai-products',
    name: 'STATION 07 - AI PRODUCTS',
    shortLabel: '07. AI PRODUCTS',
    role: 'Production AI Engineer & Product Architect',
    year: 'CURRENT ERA',
    icon: <Train className="w-5 h-5 text-cyber-cyan" />,
    summary: 'Designing world-class production-grade AI platforms, automated OS portals, and intelligent enterprise software.',
    achievements: [
      'Shipped multi-tenant enterprise RAG platforms for global clients',
      'Built autonomous AI operating systems with full observability',
      'Consistently delivering end-to-end intelligent SaaS solutions',
    ],
    tech: ['Next.js', 'TypeScript', 'Three.js', 'Python', 'Docker', 'Kubernetes'],
  },
];

export const CareerRailway: React.FC = () => {
  const [activeStationIndex, setActiveStationIndex] = useState(5);

  const currentStation = stations[activeStationIndex];

  return (
    <section
      id="railway"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-slate-50 border-b border-cyber-cyan/20 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs font-bold">
            <Train className="w-4 h-4" />
            <span>CAREER RAILWAY - STATIONS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
            The Journey &amp; Evolution
          </h2>
          <p className="text-slate-600 font-sans text-base sm:text-lg font-normal">
            Select any station along Nikhildas R's engineering rail from foundations to production AI products.
          </p>
        </div>

        {/* Clean Railway Track Navigation */}
        <div className="space-y-4">
          {/* Railway Progress Bar Header */}
          <div className="relative w-full h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
            <div
              className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple transition-all duration-500 shadow-md"
              style={{
                width: `${((activeStationIndex + 1) / stations.length) * 100}%`,
              }}
            />
          </div>

          {/* Station Selector Buttons */}
          <div className="flex items-center gap-3 overflow-x-auto pb-4 pt-2 no-scrollbar">
            {stations.map((stn, idx) => {
              const isActive = activeStationIndex === idx;
              return (
                <button
                  key={stn.id}
                  onClick={() => {
                    setActiveStationIndex(idx);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border font-mono text-xs font-bold transition-all shrink-0 ${
                    isActive
                      ? 'bg-white border-cyber-cyan text-slate-900 shadow-lg scale-105'
                      : 'bg-white/80 border-slate-200 text-slate-700 hover:border-cyber-cyan/50 hover:text-slate-900'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                      isActive
                        ? 'bg-cyber-cyan text-white border-cyber-cyan font-extrabold'
                        : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {stn.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-extrabold text-slate-900">{stn.shortLabel}</div>
                    <div className="text-[11px] text-cyber-cyan font-semibold">{stn.year}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Station Inspection Detail Card */}
        <div className="relative glass-panel rounded-2xl p-6 sm:p-10 border border-cyber-cyan/30 shadow-xl transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Station Overview */}
            <div className="space-y-4 lg:col-span-1 border-b lg:border-b-0 lg:border-r border-slate-200 pb-6 lg:pb-0 lg:pr-8">
              <div className="inline-block px-3 py-1 rounded-md bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono text-xs font-bold">
                {currentStation.year}
              </div>
              <h3 className="text-2xl font-extrabold font-display text-slate-900">
                {currentStation.role}
              </h3>
              <div className="text-sm font-mono font-bold text-cyber-cyan">
                {currentStation.name}
              </div>
              <p className="text-slate-700 text-base leading-relaxed font-sans font-normal">
                {currentStation.summary}
              </p>

              {/* Technologies */}
              <div className="pt-2">
                <div className="text-xs font-mono font-bold text-slate-500 mb-2">STATION TECH STACK:</div>
                <div className="flex flex-wrap gap-2">
                  {currentStation.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 font-mono text-xs font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Achievements & Metrics */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-sm font-mono font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                KEY ENGINEERING ACHIEVEMENTS &amp; MILESTONES
              </h4>
              <div className="space-y-3">
                {currentStation.achievements.map((ach, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3.5 hover:border-cyber-cyan/50 transition-colors shadow-sm"
                  >
                    <div className="w-7 h-7 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                      0{idx + 1}
                    </div>
                    <span className="text-sm text-slate-800 font-sans font-medium leading-relaxed">
                      {ach}
                    </span>
                  </div>
                ))}
              </div>

              {/* Quick Navigation Buttons */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  disabled={activeStationIndex === 0}
                  onClick={() => {
                    setActiveStationIndex((prev) => Math.max(0, prev - 1));
                  }}
                  className="px-4 py-2 rounded-lg bg-white text-xs font-mono text-slate-700 hover:text-slate-900 disabled:opacity-30 disabled:pointer-events-none border border-slate-300 shadow-sm"
                >
                  ← PREV STATION
                </button>
                <button
                  disabled={activeStationIndex === stations.length - 1}
                  onClick={() => {
                    setActiveStationIndex((prev) => Math.min(stations.length - 1, prev + 1));
                  }}
                  className="px-4 py-2 rounded-lg bg-cyber-cyan text-white text-xs font-mono font-bold hover:bg-cyber-blue flex items-center gap-1 disabled:opacity-30 disabled:pointer-events-none shadow-sm"
                >
                  <span>NEXT STATION</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

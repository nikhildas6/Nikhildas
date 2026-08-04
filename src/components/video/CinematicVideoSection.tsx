'use client';

import React, { useState } from 'react';
import { Monitor, Activity } from 'lucide-react';

const videoFeeds = [
  {
    id: 'intro',
    title: 'PERSONAL INTRO - ENGINEERING FOCUS',
    subtitle: 'VS Code • Multi-Monitors • Deep Focus • System Planning',
    bgGradient: 'from-blue-950/70 via-slate-900/95 to-bg-darkest',
  },
  {
    id: 'automation',
    title: 'ENTERPRISE AUTOMATION - WORKFLOW ENGINE',
    subtitle: 'Shopify Webhooks • Zoho CRM • Zoho Books • n8n Pipelines',
    bgGradient: 'from-purple-950/70 via-slate-900/95 to-bg-darkest',
  },
  {
    id: 'agentverse',
    title: 'AGENTVERSE - MULTI-AGENT MESH',
    subtitle: 'Planner • Researcher • Architect • Coder • Reviewer • Supervisor',
    bgGradient: 'from-cyan-950/70 via-slate-900/95 to-bg-darkest',
  },
];

export const CinematicVideoSection: React.FC = () => {
  const [activeFeed] = useState(0);

  const currentFeed = videoFeeds[activeFeed];

  return (
    <section
      id="intro"
      className="relative py-20 flex flex-col justify-center items-center bg-bg-dark border-t border-b border-cyber-cyan/20 overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber-purple/15 border border-cyber-purple/40 text-cyber-purple font-mono text-xs font-bold">
            <Monitor className="w-4 h-4" />
            <span>CINEMATIC ENGINEERING FEED</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Philosophy &amp; Vision
          </h2>

          {/* Sequential Animated Statement */}
          <div className="py-2 space-y-3 font-mono text-lg sm:text-2xl">
            <p className="text-slate-200 font-medium">"I don't just build software."</p>
            <div className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple font-extrabold text-3xl sm:text-5xl text-glow-cyan">
              "I engineer intelligent systems."
            </div>
            <div className="text-xs sm:text-sm text-cyber-cyan font-bold tracking-widest pt-2">
              AI • AUTOMATION • ROBOTICS • MULTI-AGENT SYSTEMS
            </div>
          </div>
        </div>

        {/* Video Player Container */}
        <div className="relative rounded-2xl glass-panel p-2.5 border border-cyber-cyan/40 shadow-[0_0_50px_rgba(0,240,255,0.2)] overflow-hidden">
          <div
            className={`relative rounded-xl bg-gradient-to-br ${currentFeed.bgGradient} p-6 sm:p-8 flex flex-col justify-between overflow-hidden space-y-6`}
          >
            {/* Top Video Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 z-10 border-b border-slate-700/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-mono text-sm sm:text-base font-extrabold text-white tracking-wider">
                  {currentFeed.title}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyber-cyan bg-bg-card/90 px-3 py-1.5 rounded-lg border border-cyber-cyan/30">
                <Activity className="w-4 h-4" />
                <span>4K_HIGH_PRECISION_MODE</span>
              </div>
            </div>

            {/* Subtitle Description */}
            <div className="text-center font-mono text-sm font-bold text-slate-100 py-2">
              {currentFeed.subtitle}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

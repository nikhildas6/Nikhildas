'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Sparkles, Bot, Zap, Database, Layers } from 'lucide-react';

export interface SkillItem {
  name: string;
  category: 'AI & AGENTS' | 'AUTOMATION & APIS' | 'INFRASTRUCTURE & DATABASES';
  icon: string;
  level: 'EXPERT' | 'ADVANCED' | 'PROD READY';
}

const skillsData: SkillItem[] = [
  // AI & AGENTS
  { name: 'Python', category: 'AI & AGENTS', icon: '🐍', level: 'EXPERT' },
  { name: 'OpenAI', category: 'AI & AGENTS', icon: '🧠', level: 'EXPERT' },
  { name: 'Gemini', category: 'AI & AGENTS', icon: '✨', level: 'EXPERT' },
  { name: 'Claude', category: 'AI & AGENTS', icon: '🤖', level: 'EXPERT' },
  { name: 'LangChain', category: 'AI & AGENTS', icon: '🔗', level: 'EXPERT' },
  { name: 'LangGraph', category: 'AI & AGENTS', icon: '🕸️', level: 'EXPERT' },
  { name: 'CrewAI', category: 'AI & AGENTS', icon: '👥', level: 'EXPERT' },
  { name: 'Vector Database', category: 'AI & AGENTS', icon: '⚡', level: 'EXPERT' },
  { name: 'RAG', category: 'AI & AGENTS', icon: '📚', level: 'EXPERT' },
  { name: 'LLMs', category: 'AI & AGENTS', icon: '💡', level: 'EXPERT' },
  { name: 'Prompt Engineering', category: 'AI & AGENTS', icon: '🎯', level: 'EXPERT' },
  { name: 'AI Agents', category: 'AI & AGENTS', icon: '⚙️', level: 'EXPERT' },

  // AUTOMATION & APIS
  { name: 'n8n', category: 'AUTOMATION & APIS', icon: '🔄', level: 'EXPERT' },
  { name: 'FastAPI', category: 'AUTOMATION & APIS', icon: '⚡', level: 'EXPERT' },
  { name: 'REST API', category: 'AUTOMATION & APIS', icon: '🌐', level: 'EXPERT' },
  { name: 'Webhooks', category: 'AUTOMATION & APIS', icon: '🪝', level: 'EXPERT' },
  { name: 'Google Sheets', category: 'AUTOMATION & APIS', icon: '📊', level: 'EXPERT' },
  { name: 'WhatsApp API', category: 'AUTOMATION & APIS', icon: '💬', level: 'EXPERT' },
  { name: 'Telegram Bot API', category: 'AUTOMATION & APIS', icon: '✈️', level: 'EXPERT' },
  { name: 'Automation', category: 'AUTOMATION & APIS', icon: '🚀', level: 'EXPERT' },

  // INFRASTRUCTURE & DATABASES
  { name: 'Docker', category: 'INFRASTRUCTURE & DATABASES', icon: '🐳', level: 'EXPERT' },
  { name: 'GitHub', category: 'INFRASTRUCTURE & DATABASES', icon: '🐙', level: 'EXPERT' },
  { name: 'SQLite', category: 'INFRASTRUCTURE & DATABASES', icon: '🗄️', level: 'EXPERT' },
  { name: 'PostgreSQL', category: 'INFRASTRUCTURE & DATABASES', icon: '🐘', level: 'EXPERT' },
  { name: 'Firebase', category: 'INFRASTRUCTURE & DATABASES', icon: '🔥', level: 'EXPERT' },
];

const categories = ['ALL', 'AI & AGENTS', 'AUTOMATION & APIS', 'INFRASTRUCTURE & DATABASES'] as const;

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredSkills =
    selectedCategory === 'ALL'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-slate-50 border-t border-b border-slate-200 overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono text-xs font-bold shadow-sm">
            <Cpu className="w-4 h-4" />
            <span>TECHNICAL PROFICIENCIES &amp; STACK</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight font-display">
            Production Skills &amp; Stack
          </h2>
          <p className="text-slate-600 font-sans text-base sm:text-lg">
            Core AI models, multi-agent frameworks, automation engines, APIs, databases, and cloud infrastructure.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all duration-300 flex items-center gap-2 border ${
                  isActive
                    ? 'bg-cyber-cyan text-white border-cyber-cyan font-extrabold shadow-md scale-105'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-cyber-cyan/50 hover:text-slate-900 shadow-sm'
                }`}
              >
                {cat === 'AI & AGENTS' && <Bot className="w-3.5 h-3.5" />}
                {cat === 'AUTOMATION & APIS' && <Zap className="w-3.5 h-3.5" />}
                {cat === 'INFRASTRUCTURE & DATABASES' && <Database className="w-3.5 h-3.5" />}
                {cat === 'ALL' && <Layers className="w-3.5 h-3.5" />}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="group relative glass-panel p-5 rounded-2xl border border-slate-200 hover:border-cyber-cyan/60 hover:shadow-lg transition-all duration-300 flex items-center gap-4 bg-white"
              >
                <div className="w-12 h-12 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-cyber-cyan/20 transition-all duration-300 shrink-0">
                  {skill.icon}
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="font-mono font-bold text-sm sm:text-base text-slate-900 group-hover:text-cyber-cyan transition-colors truncate">
                    {skill.name}
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-500">
                    <span className="truncate">{skill.category}</span>
                    <span className="px-1.5 py-0.5 rounded bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30 shrink-0 ml-1">
                      {skill.level}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Skills Summary Banner */}
        <div className="glass-panel p-6 rounded-2xl border border-cyber-cyan/30 flex flex-wrap items-center justify-between gap-4 text-center sm:text-left bg-white shadow-md">
          <div className="space-y-1">
            <div className="font-mono text-xs text-cyber-cyan font-bold flex items-center gap-2 justify-center sm:justify-start">
              <Sparkles className="w-4 h-4" />
              <span>TOTAL PRODUCTION STACK: 25 CORE SKILLS</span>
            </div>
            <div className="text-sm font-sans text-slate-600">
              Architecting end-to-end intelligent agent swarms, automated SaaS workflows, and robust database systems.
            </div>
          </div>
          <a
            href="#contact"
            className="mx-auto sm:mx-0 px-6 py-3 rounded-xl bg-cyber-cyan text-white font-mono font-extrabold text-xs hover:bg-cyber-blue transition-colors shadow-md"
          >
            HIRE / CONSULT NIKHILDAS R
          </a>
        </div>
      </div>
    </section>
  );
};

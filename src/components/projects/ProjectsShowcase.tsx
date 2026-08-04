'use client';

import React from 'react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  architecture: string[];
  features: string[];
  isFlagship?: boolean;
}

const projectsList: Project[] = [
  {
    id: 'agentverse',
    number: 'PROJECT 01 - FLAGSHIP',
    title: 'AgentVerse Multi-Agent Mesh',
    tagline: 'One Goal. Multiple Autonomous Agents. One Coordinated Solution.',
    category: 'AGENTIC AI',
    isFlagship: true,
    architecture: ['Gateway', 'Planner', 'Researcher', 'Architect', 'Reviewer', 'Supervisor'],
    features: [
      '8 Autonomous specialized agents collaborating in real-time',
      'LangGraph stateful execution with supervisor quality gates',
      'Persistent vector long-term memory graph recall',
    ],
  },
  {
    id: 'shopify-automation',
    number: 'PROJECT 02',
    title: 'Enterprise Shopify & Zoho Engine',
    tagline: 'Zero-Touch Order-to-Invoice Automated Ledger',
    category: 'ENTERPRISE AUTOMATION',
    architecture: ['Shopify Webhook', 'Redis Queue', 'Zoho CRM', 'Zoho Books Invoice'],
    features: [
      'Redis task queue processing 50,000+ daily order webhooks',
      'Automated tax invoices generated instantly in Zoho Books',
      'Omnichannel customer notifications',
    ],
  },
  {
    id: 'zoho-crm',
    number: 'PROJECT 03',
    title: 'Zoho CRM AI Lead Qualifier',
    tagline: 'AI Lead Intent Scoring & Automated Sales Routing',
    category: 'ENTERPRISE AUTOMATION',
    architecture: ['Lead Intake', 'AI Intent Classifier', 'CRM Sync', 'Pipeline Route'],
    features: [
      'Real-time lead sentiment & intent scoring via LLMs',
      'Automated routing to specialized account executives',
    ],
  },
  {
    id: 'zoho-books',
    number: 'PROJECT 04',
    title: 'Zoho Books Financial Ledger',
    tagline: 'Automated Tax Reconciliation & Invoicing',
    category: 'ENTERPRISE AUTOMATION',
    architecture: ['Order Event', 'Tax Invoice PDF', 'Accounts Receivable', 'Ledger Sync'],
    features: [
      'Instant automated invoice creation upon checkout',
      'Multi-currency accounts ledger tracking',
    ],
  },
  {
    id: 'multi-rag',
    number: 'PROJECT 05',
    title: 'Multi-Brain Vector RAG Platform',
    tagline: 'Domain-Isolated Semantic Search Engines',
    category: 'RAG & VECTOR DB',
    architecture: ['Doc Ingestion', 'Qdrant Vector DB', 'BM25 Rerank', 'Grounded Answer'],
    features: [
      'Multi-tenant domain isolation across enterprise databases',
      'Hybrid BM25 keyword + vector semantic retrieval',
    ],
  },
  {
    id: 'n8n-automation',
    number: 'PROJECT 06',
    title: 'n8n Multi-API Integration Bus',
    tagline: 'High-Throughput Visual Workflow Pipeline',
    category: 'ENTERPRISE AUTOMATION',
    architecture: ['Webhook Event', 'AI Processor Node', 'Postgres DB', 'Dispatch'],
    features: [
      'Scalable node workflows with rate-limit recovery',
      'Real-time webhook sync across enterprise SaaS',
    ],
  },
  {
    id: 'robotics-vision',
    number: 'PROJECT 07',
    title: 'ROS2 & OpenCV Perception Rover',
    tagline: '3D Lidar Point-Cloud & Nav2 Obstacle Avoidance',
    category: 'ROBOTICS',
    architecture: ['Lidar Scan', 'OpenCV YOLOv8', 'Nav2 Costmap', 'Motor Control'],
    features: [
      'Real-time obstacle tracking at 60 FPS on edge hardware',
      '3D Lidar point-cloud filtering for autonomous mapping',
    ],
  },
];

export const ProjectsShowcase: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative min-h-screen py-20 flex flex-col justify-center bg-white border-t border-b border-slate-200 overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs font-bold shadow-sm backdrop-blur-md">
            <Sparkles className="w-4 h-4" />
            <span>FEATURED PRODUCTION PROJECTS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight font-display">
            Production-Grade AI Systems
          </h2>
        </div>

        {/* Minimal High-Impact Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsList.map((project) => (
            <div
              key={project.id}
              className={`relative glass-panel rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between space-y-5 ${
                project.isFlagship
                  ? 'border-cyber-cyan bg-cyber-cyan/5 shadow-xl md:col-span-2 lg:col-span-3'
                  : 'border-slate-200 bg-white hover:border-cyber-cyan/60 hover:shadow-lg'
              }`}
            >
              {/* Card Top Header */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-cyber-cyan">
                    {project.number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono text-xs font-bold">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
                  {project.title}
                </h3>
                <div className="text-sm sm:text-base font-mono font-semibold text-cyber-cyan">
                  "{project.tagline}"
                </div>
              </div>

              {/* Architecture Pipeline */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold text-slate-500">ARCHITECTURE:</div>
                <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono text-slate-800">
                  {project.architecture.map((node, idx) => (
                    <React.Fragment key={node}>
                      <span className="font-extrabold text-slate-900">{node}</span>
                      {idx < project.architecture.length - 1 && (
                        <span className="text-cyber-cyan font-extrabold">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold text-emerald-600 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> KEY FEATURES
                </div>
                <div className="space-y-2">
                  {project.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm sm:text-base font-sans text-slate-800 flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-cyber-cyan/10 text-cyber-cyan font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="font-medium leading-normal">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Action */}
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyber-cyan text-white font-mono font-extrabold text-xs sm:text-sm hover:bg-cyber-blue transition-colors shadow-md"
                >
                  <span>VIEW CASE STUDY</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

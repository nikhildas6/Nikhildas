'use client';

import React, { useState } from 'react';
import { soundFx } from '../audio/SoundManager';
import { Network, CheckCircle2, BookOpen } from 'lucide-react';

interface ResearchNode {
  id: string;
  title: string;
  category: string;
  date: string;
  abstract: string;
  findings: string[];
  x: number;
  y: number;
}

const researchNodes: ResearchNode[] = [
  {
    id: 'agentic-mesh',
    title: 'Multi-Agent Mesh Networks: Scalable Task Decomposition in LangGraph',
    category: 'AGENTIC AI & SWARMS',
    date: 'Q1 2026',
    abstract: 'Investigating stateful Directed Acyclic Graph (DAG) workflow routing across autonomous agent swarms. Evaluates supervisor latency vs agent decision confidence.',
    findings: [
      'Supervisor node validation reduces hallucinations by 84% compared to monolithic LLM prompts.',
      'Parallel sub-agent execution speeds up complex task completion by 3.2x.',
      'LangGraph state serialization enables crash recovery mid-stream.',
    ],
    x: 20,
    y: 30,
  },
  {
    id: 'vector-rag',
    title: 'Hybrid Dense-Sparse Vector Retrieval in Qdrant for Enterprise RAG',
    category: 'RAG & VECTOR SEARCH',
    date: 'Q4 2025',
    abstract: 'Comparative analysis of BM25 sparse keyword ranking combined with OpenAI text-embedding-3-large dense vectors across 100k+ technical documentation pages.',
    findings: [
      'Hybrid scoring achieved a 96.8% top-3 retrieval recall rate on specialized legal and engineering schemas.',
      'Metadata filtering in Qdrant reduced latency from 140ms to 12ms per query.',
      'Dynamic semantic chunking outperforms static token windowing by 38%.',
    ],
    x: 50,
    y: 20,
  },
  {
    id: 'robotics-vision',
    title: 'Real-Time Edge Perception with OpenCV & ROS2 Nav2 Costmaps',
    category: 'ROBOTICS & VISION',
    date: 'Q3 2025',
    abstract: 'Optimizing Lidar point-cloud obstacle filters and YOLOv8 object segmentation pipelines on low-power ARM edge hardware.',
    findings: [
      'CUDA-accelerated tensor parsing delivered 60 FPS object tracking under 12W power draw.',
      'Dynamic local costmaps prevented rover deadlocks in dense industrial layouts.',
      'ROS2 QoS message parameters eliminated packet drops over lossy Wi-Fi.',
    ],
    x: 80,
    y: 35,
  },
  {
    id: 'enterprise-automation',
    title: 'Zero-Touch Event-Driven Automation: Shopify Webhooks to Zoho Ledger',
    category: 'ENTERPRISE AUTOMATION',
    date: 'Q2 2025',
    abstract: 'Design principles for fault-tolerant asynchronous event buses handling high-concurrency order webhooks and automated tax invoice reconciliation.',
    findings: [
      'Redis queue buffering handled 50,000 daily order webhooks with zero dropped events.',
      'Automated Deluge scripts reduced accounting reconciliation workload from 20 hours/week to 0.',
      'Bi-directional Zoho CRM deal tracking improved sales pipeline visibility by 100%.',
    ],
    x: 35,
    y: 70,
  },
  {
    id: 'llm-reasoning',
    title: 'Structural JSON Schema Enforcement in LLM Function Calling',
    category: 'LLM REASONING',
    date: 'Q1 2025',
    abstract: 'Evaluating strict JSON schema outputs vs free-form markdown generation for downstream deterministic database mutations.',
    findings: [
      'Strict schema enforcement achieved 100% syntactical validation across 10,000 trial prompts.',
      'Token consumption decreased by 40% by eliminating conversational preambles.',
      'Substantially faster parsing time for automated backend controllers.',
    ],
    x: 70,
    y: 75,
  },
];

export const NeuralResearchGraph: React.FC = () => {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  const activeNode = researchNodes[activeNodeIndex];

  return (
    <section
      id="research"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-white border-b border-slate-200 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs font-bold">
            <Network className="w-3.5 h-3.5" />
            <span>NEURAL RESEARCH NETWORK</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
            Research &amp; Case Papers
          </h2>
          <p className="text-slate-600 font-sans text-base sm:text-lg">
            Applied AI research papers, multi-agent benchmarks, vector retrieval evaluations, and enterprise system studies.
          </p>
        </div>

        {/* Neural Graph Visualizer Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: Interactive Graph Map */}
          <div className="lg:col-span-1 glass-panel rounded-2xl p-6 border border-cyber-cyan/30 shadow-md relative min-h-[420px] flex flex-col justify-between bg-white">
            <div className="text-xs font-mono text-cyber-cyan font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping" />
              <span>SELECT RESEARCH NODE</span>
            </div>

            {/* Neural Map Canvas Area */}
            <div className="relative w-full h-[320px] bg-slate-50 rounded-xl border border-slate-200 overflow-hidden p-4">
              {/* Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="20%" y1="30%" x2="50%" y2="20%" stroke="rgba(2, 132, 199, 0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="50%" y1="20%" x2="80%" y2="35%" stroke="rgba(124, 58, 237, 0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="20%" y1="30%" x2="35%" y2="70%" stroke="rgba(2, 132, 199, 0.4)" strokeWidth="1.5" />
                <line x1="50%" y1="20%" x2="70%" y2="75%" stroke="rgba(5, 150, 105, 0.4)" strokeWidth="1.5" />
                <line x1="80%" y1="35%" x2="70%" y2="75%" stroke="rgba(217, 119, 6, 0.4)" strokeWidth="1.5" />
              </svg>

              {/* Research Nodes */}
              {researchNodes.map((node, idx) => {
                const isActive = activeNodeIndex === idx;
                return (
                  <button
                    key={node.id}
                    onClick={() => {
                      soundFx.playClick();
                      setActiveNodeIndex(idx);
                    }}
                    onMouseEnter={() => soundFx.playHover()}
                    className={`absolute rounded-full p-2.5 transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center ${
                      isActive
                        ? 'bg-cyber-cyan border-2 border-white shadow-lg scale-125 z-20'
                        : 'bg-white border border-cyber-cyan/40 hover:border-cyber-cyan z-10 shadow-sm'
                    }`}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    title={node.title}
                  >
                    <BookOpen className={`w-4 h-4 ${isActive ? 'text-white' : 'text-cyber-cyan'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Research Article Detail Card */}
          <div className="lg:col-span-2 glass-panel rounded-2xl p-6 sm:p-10 border border-cyber-cyan/30 shadow-md space-y-6 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="inline-block px-3 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs font-bold">
                {activeNode.category}
              </div>
              <span className="font-mono text-xs text-slate-500 font-bold">PUBLISHED: {activeNode.date}</span>
            </div>

            <h3 className="text-2xl font-bold font-display text-slate-900 leading-tight">
              {activeNode.title}
            </h3>

            <div className="space-y-2">
              <div className="text-xs font-mono text-slate-500 font-bold">RESEARCH ABSTRACT:</div>
              <p className="text-slate-700 text-sm font-sans leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                {activeNode.abstract}
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-mono text-emerald-600 font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> EMPIRICAL FINDINGS & BENCHMARKS
              </div>
              <div className="space-y-2">
                {activeNode.findings.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-sans text-slate-800 flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-cyber-cyan/10 text-cyber-cyan font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

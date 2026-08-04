'use client';

import React, { useState } from 'react';
import { soundFx } from '../audio/SoundManager';
import { Layers, Database, Search, FileText, Bot, Sparkles, CheckCircle2, ArrowRight, RefreshCw, Cpu } from 'lucide-react';

interface Brain {
  id: string;
  name: string;
  desc: string;
  documents: number;
  sampleQuery: string;
  sampleAnswer: string;
  icon: React.ReactNode;
}

const ragBrains: Brain[] = [
  {
    id: 'support',
    name: 'SUPPORT AGENT BRAIN',
    desc: 'Specialized index over technical manuals, SLAs, and trouble tickets.',
    documents: 14200,
    sampleQuery: 'How do I configure OAuth2 SSO with Qdrant vector backend?',
    sampleAnswer: 'According to Section 4.2 of the Security Manual, mount the client credentials at /etc/qdrant/sso.json and enable bearer token verification in qdrant.yaml.',
    icon: <Bot className="w-5 h-5 text-cyber-cyan" />,
  },
  {
    id: 'product',
    name: 'PRODUCT CATALOG BRAIN',
    desc: 'Dense embeddings over 50,000+ SKU specifications and inventory matrices.',
    documents: 52100,
    sampleQuery: 'Which microprocessors support vector extension instruction set AVX-512?',
    sampleAnswer: 'The Product Catalog index matches 4 SKUs: Intel Xeon Scalable 4th Gen, Core i9-14900K, and AMD EPYC 9004 series.',
    icon: <Database className="w-5 h-5 text-cyber-purple" />,
  },
  {
    id: 'policy',
    name: 'POLICY & COMPLIANCE BRAIN',
    desc: 'Indexed GDPR, HIPAA, ISO27001 compliance standards and internal legal guidelines.',
    documents: 8900,
    sampleQuery: 'What is the required data retention period for user telemetry logs?',
    sampleAnswer: 'Per Compliance Article 12, user telemetry logs must be encrypted with AES-256 and purged after 90 days unless an active legal audit hold exists.',
    icon: <FileText className="w-5 h-5 text-emerald-400" />,
  },
  {
    id: 'booking',
    name: 'BOOKING & SCHEDULING BRAIN',
    desc: 'Real-time calendar availability matrix and resource scheduling rules.',
    documents: 3400,
    sampleQuery: 'Find available consultation slots for AI System Architecture review next Tuesday.',
    sampleAnswer: 'Slots available on Tuesday: 10:00 AM EST, 2:30 PM EST, and 4:00 PM EST with Nikhildas R.',
    icon: <Sparkles className="w-5 h-5 text-amber-400" />,
  },
];

export const MultiRAGPlatform: React.FC = () => {
  const [selectedBrainIndex, setSelectedBrainIndex] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [showAnswer, setShowAnswer] = useState(true);

  const currentBrain = ragBrains[selectedBrainIndex];

  const handleQuerySearch = () => {
    soundFx.playClick();
    setIsSearching(true);
    setShowAnswer(false);

    setTimeout(() => {
      soundFx.playAgentPulse();
      setIsSearching(false);
      setShowAnswer(true);
    }, 1200);
  };

  return (
    <section
      id="rag"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-bg-dark border-b border-cyber-cyan/15 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs">
            <Layers className="w-3.5 h-3.5" />
            <span>PROJECT 05 // MULTI-BRAIN RAG PLATFORM</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Domain-Specialized Vector Knowledge
          </h2>
          <p className="text-slate-300 font-sans text-base sm:text-lg">
            Multi-tenant RAG architecture indexing enterprise knowledge into domain-isolated vector brains powered by Qdrant, BM25 hybrid reranking, and LangChain.
          </p>
        </div>

        {/* Brain Switcher Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ragBrains.map((brain, idx) => {
            const isSelected = selectedBrainIndex === idx;
            return (
              <button
                key={brain.id}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedBrainIndex(idx);
                  setShowAnswer(true);
                }}
                onMouseEnter={() => soundFx.playHover()}
                className={`p-5 rounded-xl text-left glass-panel transition-all duration-300 border ${
                  isSelected
                    ? 'border-cyber-cyan bg-cyber-cyan/15 shadow-[0_0_25px_rgba(0,240,255,0.4)] scale-105'
                    : 'border-slate-800 bg-bg-card/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-bg-dark border border-slate-800">
                    {brain.icon}
                  </div>
                  <span className="text-[10px] font-mono text-cyber-cyan">
                    {brain.documents.toLocaleString()} DOCS
                  </span>
                </div>
                <div className="font-mono text-xs font-bold text-white mb-1">
                  {brain.name}
                </div>
                <div className="text-[11px] font-sans text-slate-400">
                  {brain.desc}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Brain Interactive Tester & Pipeline Visualizer */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-cyber-cyan/30 shadow-[0_0_40px_rgba(0,240,255,0.15)] space-y-8">
          {/* RAG Pipeline Flow Steps */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-slate-400">
              RAG VECTOR RETRIEVAL PIPELINE:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center text-xs font-mono">
              <div className="p-3 rounded-lg bg-bg-card border border-slate-800 text-slate-300">
                1. Upload PDF/JSON
              </div>
              <div className="p-3 rounded-lg bg-bg-card border border-slate-800 text-cyber-cyan">
                2. Chunk & Embed
              </div>
              <div className="p-3 rounded-lg bg-bg-card border border-slate-800 text-cyber-purple">
                3. Qdrant Vector DB
              </div>
              <div className="p-3 rounded-lg bg-bg-card border border-slate-800 text-emerald-400">
                4. Hybrid Rerank
              </div>
              <div className="p-3 rounded-lg bg-bg-card border border-slate-800 text-amber-400">
                5. LLM Synthesis
              </div>
              <div className="p-3 rounded-lg bg-bg-card border border-cyber-cyan/50 text-white font-bold">
                6. Grounded Answer
              </div>
            </div>
          </div>

          {/* Query Test Panel */}
          <div className="space-y-4 bg-bg-card p-6 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono text-cyber-cyan flex items-center gap-2">
                <Search className="w-4 h-4" />
                <span>QUERY TESTER // {currentBrain.name}</span>
              </div>
              <button
                onClick={handleQuerySearch}
                disabled={isSearching}
                className="px-4 py-1.5 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan font-mono text-xs hover:bg-cyber-cyan/20 transition-colors flex items-center gap-1.5"
              >
                {isSearching ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                <span>EXECUTE VECTOR RETRIEVAL</span>
              </button>
            </div>

            <div className="bg-[#020409] p-4 rounded-lg border border-slate-800 font-mono text-xs text-white">
              <span className="text-cyber-cyan font-bold">QUERY: </span>
              {currentBrain.sampleQuery}
            </div>

            {/* Answer Display */}
            <div className="bg-[#020409] p-5 rounded-lg border border-cyber-cyan/30 font-mono text-xs text-slate-200 space-y-2 min-h-[100px] flex flex-col justify-center">
              {isSearching ? (
                <div className="text-cyber-cyan animate-pulse flex items-center gap-2">
                  <Cpu className="w-4 h-4 animate-spin" />
                  <span>Searching Qdrant Vector Index & Reranking Chunks...</span>
                </div>
              ) : showAnswer ? (
                <>
                  <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> GROUNDED VECTOR RESPONSE (100% FACTUAL):
                  </div>
                  <p className="text-slate-300 leading-relaxed font-sans text-sm">
                    {currentBrain.sampleAnswer}
                  </p>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

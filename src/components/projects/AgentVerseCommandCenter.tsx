'use client';

import React, { useState, useEffect } from 'react';
import { soundFx } from '../audio/SoundManager';
import { Bot, Play, CheckCircle2, Sparkles, Terminal, Code2, Database, ShieldCheck, Cpu, ArrowRight, Github, ExternalLink, RefreshCw } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  role: string;
  color: string;
  glowColor: string;
  status: 'IDLE' | 'THINKING' | 'EXECUTING' | 'DONE';
  lastMessage: string;
}

const initialAgents: Agent[] = [
  { id: 'planner', name: 'PLANNER', role: 'Task Decomposition & DAG', color: 'text-cyber-cyan', glowColor: 'border-cyber-cyan', status: 'IDLE', lastMessage: 'Standing by for goal decomposition.' },
  { id: 'researcher', name: 'RESEARCHER', role: 'Vector DB & RAG Knowledge Retrieval', color: 'text-cyber-purple', glowColor: 'border-cyber-purple', status: 'IDLE', lastMessage: 'Knowledge indices mounted.' },
  { id: 'architect', name: 'ARCHITECT', role: 'System Design & Protocols', color: 'text-emerald-400', glowColor: 'border-emerald-400', status: 'IDLE', lastMessage: 'Design specs initialized.' },
  { id: 'memory', name: 'MEMORY', role: 'Qdrant Vector Context & Session Graph', color: 'text-pink-400', glowColor: 'border-pink-400', status: 'IDLE', lastMessage: 'Long-term memory loaded.' },
  { id: 'coder', name: 'CODER', role: 'Production Code Generation', color: 'text-amber-400', glowColor: 'border-amber-400', status: 'IDLE', lastMessage: 'Code compilers primed.' },
  { id: 'reviewer', name: 'REVIEWER', role: 'Lint & Security Verification', color: 'text-cyan-300', glowColor: 'border-cyan-300', status: 'IDLE', lastMessage: 'Validation rules ready.' },
  { id: 'executor', name: 'EXECUTOR', role: 'Sandbox Tool & API Dispatch', color: 'text-indigo-400', glowColor: 'border-indigo-400', status: 'IDLE', lastMessage: 'API sandbox online.' },
  { id: 'supervisor', name: 'SUPERVISOR', role: 'Master Orchestration & Quality Gate', color: 'text-rose-400', glowColor: 'border-rose-400', status: 'IDLE', lastMessage: 'Awaiting user goal input.' },
];

const presetGoals = [
  'Create a roadmap to become a Senior AI Engineer',
  'Build an automated Shopify to Zoho CRM pipeline',
  'Architect a Multi-Brain RAG platform with Qdrant',
  'Design an autonomous ROS2 robotic navigation agent',
];

export const AgentVerseCommandCenter: React.FC = () => {
  const [selectedGoal, setSelectedGoal] = useState(presetGoals[0]);
  const [customGoal, setCustomGoal] = useState('');
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [logs, setLogs] = useState<{ agent: string; text: string; time: string }[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(-1);
  const [finalRoadmapReady, setFinalRoadmapReady] = useState(false);

  const goalToRun = customGoal.trim() || selectedGoal;

  const runSimulation = () => {
    soundFx.playClick();
    setIsSimulating(true);
    setLogs([]);
    setFinalRoadmapReady(false);
    setActiveStepIndex(0);

    const simulationSteps = [
      {
        agentId: 'supervisor',
        agentName: 'SUPERVISOR',
        msg: `Goal received: "${goalToRun}". Initiating AgentVerse multi-agent mesh coordination.`,
      },
      {
        agentId: 'planner',
        agentName: 'PLANNER',
        msg: 'Decomposing goal into 4 structured sub-tasks: [1. Prereqs, 2. RAG & LLMs, 3. Multi-Agent, 4. Production Deployment].',
      },
      {
        agentId: 'researcher',
        agentName: 'RESEARCHER',
        msg: 'Querying Qdrant Vector Store for verified AI Engineer learning paths & industry benchmarks...',
      },
      {
        agentId: 'memory',
        agentName: 'MEMORY',
        msg: 'Retrieved 14 knowledge graph nodes on PyTorch, LangGraph, Qdrant, ROS2, and Shopify/Zoho API automation.',
      },
      {
        agentId: 'architect',
        agentName: 'ARCHITECT',
        msg: 'Formulating step-by-step engineering curriculum and enterprise system architectural patterns.',
      },
      {
        agentId: 'coder',
        agentName: 'CODER',
        msg: 'Compiling structured markdown roadmap payload with code snippets and API integration guides.',
      },
      {
        agentId: 'reviewer',
        agentName: 'REVIEWER',
        msg: 'Auditing curriculum completeness, technical accuracy, and industry relevance... [VERIFIED 100%].',
      },
      {
        agentId: 'supervisor',
        agentName: 'SUPERVISOR',
        msg: 'Final review approved! Swarm execution succeeded with zero errors. Rendering final output.',
      },
    ];

    simulationSteps.forEach((step, idx) => {
      setTimeout(() => {
        soundFx.playAgentPulse();
        setActiveStepIndex(idx);

        // Update Agent Statuses
        setAgents((prev) =>
          prev.map((a) => {
            if (a.id === step.agentId) {
              return { ...a, status: 'THINKING', lastMessage: step.msg };
            }
            return a;
          })
        );

        setLogs((prev) => [
          ...prev,
          {
            agent: step.agentName,
            text: step.msg,
            time: new Date().toLocaleTimeString(),
          },
        ]);

        if (idx === simulationSteps.length - 1) {
          setTimeout(() => {
            setIsSimulating(false);
            setFinalRoadmapReady(true);
            setAgents((prev) => prev.map((a) => ({ ...a, status: 'DONE' })));
          }, 600);
        }
      }, (idx + 1) * 1100);
    });
  };

  return (
    <section
      id="agentverse"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-bg-dark border-b border-cyber-cyan/20 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-25 pointer-events-none" />
      <div className="scanline-overlay absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Flagship Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyber-cyan/15 border border-cyber-cyan/40 text-cyber-cyan font-mono text-xs shadow-[0_0_20px_rgba(0,240,255,0.3)]">
            <Bot className="w-4 h-4" />
            <span>FLAGSHIP PROJECT // AGENTVERSE MESH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            AgentVerse Command Center
          </h2>
          <div className="text-lg sm:text-xl font-mono text-cyber-cyan font-semibold">
            One Goal. Multiple Intelligent Agents. One Coordinated Solution.
          </div>
          <p className="text-slate-300 text-sm sm:text-base font-sans">
            Witness 8 autonomous AI agents collaborate in real-time. The Supervisor orchestrates Planner, Researcher, Architect, Memory, Coder, Reviewer, and Executor nodes live.
          </p>
        </div>

        {/* Command Center Main Container */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-cyber-cyan/30 shadow-[0_0_50px_rgba(0,240,255,0.2)] space-y-8">
          {/* User Input & Presets */}
          <div className="space-y-4 bg-bg-card p-6 rounded-xl border border-slate-800">
            <div className="text-xs font-mono text-slate-300 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyber-cyan" />
              <span>COMMAND CENTER INPUT: DEFINE SWARM GOAL</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                placeholder={`e.g., "${selectedGoal}"`}
                className="flex-1 bg-[#020409] border border-cyber-cyan/30 rounded-xl px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-cyber-cyan transition-colors"
              />

              <button
                disabled={isSimulating}
                onClick={runSimulation}
                onMouseEnter={() => soundFx.playHover()}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple text-white font-mono font-bold text-sm tracking-wider shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSimulating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>SWARM EXECUTING...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>RUN MULTI-AGENT SWARM</span>
                  </>
                )}
              </button>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs font-mono text-slate-400">PRESET GOALS:</span>
              {presetGoals.map((preset) => (
                <button
                  key={preset}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedGoal(preset);
                    setCustomGoal('');
                  }}
                  className={`text-xs font-mono px-3 py-1 rounded-lg border transition-all ${
                    selectedGoal === preset && !customGoal
                      ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan font-bold'
                      : 'bg-bg-dark border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* 8 Autonomous Agents Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {agents.map((agent, idx) => {
              const isThinking = agent.status === 'THINKING';
              return (
                <div
                  key={agent.id}
                  className={`p-4 rounded-xl glass-panel transition-all duration-300 border ${
                    isThinking
                      ? `${agent.glowColor} bg-cyber-cyan/10 scale-105 shadow-[0_0_25px_rgba(0,240,255,0.4)]`
                      : 'border-slate-800 bg-bg-card/70'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          isThinking ? 'bg-cyber-cyan animate-ping' : 'bg-slate-700'
                        }`}
                      />
                      <span className={`font-mono text-xs font-bold ${agent.color}`}>
                        {agent.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      NODE 0{idx + 1}
                    </span>
                  </div>

                  <div className="text-[11px] font-sans text-slate-400 mb-2">
                    {agent.role}
                  </div>

                  <div className="bg-[#02040a] p-2.5 rounded-lg border border-slate-800/80 text-[11px] font-mono text-slate-300 min-h-[44px] flex items-center">
                    {agent.lastMessage}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Swarm Execution Log */}
          <div className="space-y-3 bg-[#02040a] p-6 rounded-xl border border-cyber-cyan/30 shadow-inner">
            <div className="flex items-center justify-between text-xs font-mono text-cyber-cyan border-b border-slate-800 pb-3">
              <span className="flex items-center gap-2">
                <Terminal className="w-4 h-4" /> LIVE SWARM EXECUTION LOG
              </span>
              <span className="text-slate-400">
                {logs.length > 0 ? `${logs.length} / 8 STEPS RECORDED` : 'AWAITING DISPATCH'}
              </span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto font-mono text-xs">
              {logs.length === 0 ? (
                <div className="text-slate-400 py-4 text-center">
                  Click "RUN MULTI-AGENT SWARM" to initiate live reasoning stream.
                </div>
              ) : (
                logs.map((log, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-2 rounded bg-bg-card/50 border border-slate-800 text-slate-300"
                  >
                    <span className="text-[10px] text-cyber-cyan shrink-0 font-bold">
                      [{log.time}]
                    </span>
                    <span className="text-emerald-400 font-bold shrink-0">
                      [{log.agent}]
                    </span>
                    <span>{log.text}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Final Generated Roadmap Artifact Output */}
          {finalRoadmapReady && (
            <div className="p-6 rounded-xl bg-gradient-to-r from-emerald-950/40 via-bg-card to-cyber-cyan/10 border border-emerald-500/50 space-y-4 animate-fade-in">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-sm font-bold">
                <CheckCircle2 className="w-5 h-5" />
                FINAL AGENTVERSE SWARM OUTPUT GENERATED
              </div>

              <div className="bg-[#020409] p-5 rounded-lg border border-slate-800 text-xs font-mono text-slate-200 space-y-3">
                <div className="text-cyber-cyan font-bold text-sm">
                  🎯 SOLUTION: {goalToRun}
                </div>
                <div className="space-y-2 text-slate-300">
                  <p>1. <strong className="text-white">Core Foundations:</strong> Python 3.12, AsyncIO, PyTorch 2.4, C++ performance optimizations.</p>
                  <p>2. <strong className="text-white">Vector DB & RAG:</strong> Qdrant hybrid BM25 + dense embedding indexing, LangChain retriever nodes.</p>
                  <p>3. <strong className="text-white">Multi-Agent Swarm:</strong> LangGraph stateful graphs, Supervisor validation, Planner DAG trees.</p>
                  <p>4. <strong className="text-white">Production Deployment:</strong> FastAPI endpoints, Docker containers, Redis pub/sub queues, Next.js dashboard.</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact"
                  onClick={() => soundFx.playClick()}
                  className="px-5 py-2.5 rounded-lg bg-cyber-cyan text-bg-darkest font-mono font-bold text-xs hover:bg-cyber-blue transition-colors flex items-center gap-2"
                >
                  <span>REQUEST CUSTOM AGENTVERSE SYSTEM</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* System Architecture Flow Pipeline */}
          <div className="pt-4 border-t border-slate-800 space-y-4">
            <div className="text-xs font-mono text-slate-400">
              AGENTVERSE MESH ARCHITECTURE PIPELINE:
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#02040a] p-4 rounded-xl border border-slate-800 text-xs font-mono">
              <span className="text-slate-300">USER</span>
              <span className="text-cyber-cyan">→ Gateway →</span>
              <span className="text-cyber-purple font-bold">PLANNER</span>
              <span className="text-cyber-cyan">→ Task Queue →</span>
              <span className="text-emerald-400">RESEARCHER</span>
              <span className="text-cyber-cyan">→ Memory (Qdrant) →</span>
              <span className="text-amber-400">CODER / REVIEWER</span>
              <span className="text-cyber-cyan">→</span>
              <span className="text-rose-400 font-bold">SUPERVISOR</span>
              <span className="text-emerald-400">→ OUTPUT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

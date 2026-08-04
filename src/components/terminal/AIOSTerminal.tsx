'use client';

import React, { useState, useRef, useEffect } from 'react';
import { soundFx } from '../audio/SoundManager';
import { Terminal, Shield, Cpu, CornerDownLeft, Sparkles } from 'lucide-react';

interface CommandOutput {
  command: string;
  output: React.ReactNode;
}

export const AIOSTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      command: 'system_init',
      output: (
        <div className="space-y-1 text-cyber-cyan">
          <div>NIKHILDAS R // AI OPERATING SYSTEM SHELL [v4.2.0-RELEASE]</div>
          <div>Type <span className="font-bold text-white">help</span> to view all available commands.</div>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    soundFx.playClick();
    let responseNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        responseNode = (
          <div className="space-y-1 text-slate-300">
            <div className="text-cyber-cyan font-bold">AVAILABLE COMMANDS:</div>
            <div><span className="text-white font-mono font-bold">help</span> - Display command registry</div>
            <div><span className="text-white font-mono font-bold">whoami</span> - Developer credentials & summary</div>
            <div><span className="text-white font-mono font-bold">agentverse</span> - Flagship 8-agent swarm specs</div>
            <div><span className="text-white font-mono font-bold">projects</span> - View all 7 production projects</div>
            <div><span className="text-white font-mono font-bold">skills</span> - Full technology matrix</div>
            <div><span className="text-white font-mono font-bold">career</span> - Career railway stations</div>
            <div><span className="text-white font-mono font-bold">automation</span> - Shopify & Zoho integration specs</div>
            <div><span className="text-white font-mono font-bold">rag</span> - Multi-Brain vector DB platforms</div>
            <div><span className="text-white font-mono font-bold">robotics</span> - ROS2 & OpenCV sensor specs</div>
            <div><span className="text-white font-mono font-bold">contact</span> - Direct email & communication protocol</div>
            <div><span className="text-white font-mono font-bold">clear</span> - Clear terminal buffer</div>
          </div>
        );
        break;

      case 'whoami':
        responseNode = (
          <div className="space-y-1 text-slate-200">
            <div className="text-cyber-cyan font-bold">NAME: Nikhildas R</div>
            <div className="text-cyber-purple font-bold">ROLE: AI Engineer | Automation Specialist | Agentic AI Builder</div>
            <div>LOCATION: Global / Remote</div>
            <div className="text-slate-400">SPECIALTY: Multi-Agent Systems, RAG Vector Search, Shopify/Zoho Automation, ROS2 Robotics.</div>
          </div>
        );
        break;

      case 'agentverse':
        responseNode = (
          <div className="space-y-1 text-slate-200">
            <div className="text-cyber-cyan font-bold">AGENTVERSE MESH ENGINE</div>
            <div>Nodes: Planner, Researcher, Architect, Memory, Coder, Reviewer, Executor, Supervisor</div>
            <div className="text-emerald-400">STATUS: 8 Nodes Online & Synchronized</div>
          </div>
        );
        break;

      case 'projects':
        responseNode = (
          <div className="space-y-1 text-slate-300">
            <div className="text-cyber-cyan font-bold">FEATURED PRODUCTION PROJECTS:</div>
            <div>1. <span className="text-white font-bold">AgentVerse</span> - Flagship Multi-Agent Command Center</div>
            <div>2. <span className="text-white font-bold">Enterprise Shopify Automation</span> - Webhook order-to-invoice pipeline</div>
            <div>3. <span className="text-white font-bold">Zoho CRM Automation</span> - AI lead scoring & pipeline</div>
            <div>4. <span className="text-white font-bold">Zoho Books Automation</span> - Financial accounting ledger</div>
            <div>5. <span className="text-white font-bold">Multi-Brain RAG Platform</span> - Domain vector Qdrant indices</div>
            <div>6. <span className="text-white font-bold">n8n Workflow Engine</span> - Multi-API event bus</div>
            <div>7. <span className="text-white font-bold">ROS2 & OpenCV Robotics</span> - Autonomous rover motion planning</div>
          </div>
        );
        break;

      case 'skills':
        responseNode = (
          <div className="space-y-1 text-slate-300">
            <div className="text-cyber-cyan font-bold">TECH MATRIX:</div>
            <div>AI: Python, LangChain, LangGraph, Qdrant, OpenAI, Gemini, PyTorch</div>
            <div>Backend: FastAPI, Next.js 14, TypeScript, Docker, Redis, PostgreSQL</div>
            <div>Automation: Shopify API, Zoho CRM, Zoho Books, n8n, Webhooks</div>
            <div>Robotics: ROS2, OpenCV, Lidar, Gazebo, CUDA</div>
          </div>
        );
        break;

      case 'contact':
        responseNode = (
          <div className="space-y-1 text-slate-200">
            <div className="text-cyber-cyan font-bold">MISSION CONTROL CONTACT:</div>
            <div>Email: nikhildas.r.ai@gmail.com</div>
            <div>Status: Available for High-Impact AI & Automation Contracts / Systems Roles</div>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        responseNode = (
          <div className="text-rose-400">
            Command not recognized: "{cmd}". Type <span className="text-white font-bold">help</span> for valid commands.
          </div>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output: responseNode }]);
    setInputVal('');
  };

  return (
    <section
      id="terminal"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-bg-dark border-b border-cyber-cyan/15 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs">
            <Terminal className="w-3.5 h-3.5" />
            <span>INTERACTIVE LINUX SHELL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            AI_OS Command Line
          </h2>
        </div>

        {/* Terminal Window */}
        <div className="glass-panel rounded-2xl border border-cyber-cyan/30 shadow-[0_0_50px_rgba(0,240,255,0.2)] overflow-hidden font-mono text-xs">
          {/* Terminal Titlebar */}
          <div className="bg-[#020409] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-slate-400 ml-2 font-bold">nikhildas@ai-os:~</span>
            </div>
            <div className="text-[10px] text-cyber-cyan">BASH 5.2.15</div>
          </div>

          {/* Terminal Output Body */}
          <div className="p-6 bg-[#02040a]/95 min-h-[380px] max-h-[480px] overflow-y-auto space-y-4">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center gap-2 text-cyber-cyan">
                  <span className="text-emerald-400">nikhildas@ai-os:~$</span>
                  <span className="text-white">{item.command}</span>
                </div>
                <div className="pl-4">{item.output}</div>
              </div>
            ))}

            {/* Input Form */}
            <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 pt-2">
              <span className="text-emerald-400 font-bold">nikhildas@ai-os:~$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type 'help'..."
                className="flex-1 bg-transparent text-white font-mono focus:outline-none"
                autoFocus
              />
              <button type="submit" className="text-cyber-cyan hover:text-white">
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </form>
            <div ref={bottomRef} />
          </div>
        </div>
      </div>
    </section>
  );
};

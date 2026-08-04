'use client';

import React, { useState, useEffect } from 'react';
import { soundFx } from '../audio/SoundManager';
import { Terminal, Shield, Cpu, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

const bootLogs = [
  'INITIALIZING QUANTUM NEURAL ARCHITECTURE...',
  'CONNECTING TO MULTI-AGENT MESH NETWORK [8 AGENTS READY]...',
  'SYNCHRONIZING ENTERPRISE AUTOMATION ENGINES [SHOPIFY/ZOHO]...',
  'LOADING RAG VECTOR RETRIEVAL PIPELINE (QDRANT/LANGGRAPH)...',
  'ESTABLISHING ROS2 ROBOTICS TELEMETRY BRIDGE...',
  'COMPILING SHADER CORE WEBGL CANVAS ENVIRONMENT...',
  'ALL MODULES VERIFIED. SYSTEM STATUS: OPTIMAL.',
];

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [isBooted, setIsBooted] = useState(false);

  const handleSkip = () => {
    soundFx.playClick();
    setIsBooted(true);
    setTimeout(() => {
      onComplete();
    }, 300);
  };

  useEffect(() => {
    soundFx.playBootSound();

    const duration = 2800; // ~2.8s fast boot
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      const logIndex = Math.min(
        bootLogs.length - 1,
        Math.floor((pct / 100) * bootLogs.length)
      );
      setCurrentLogIndex(logIndex);

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsBooted(true);
          setTimeout(() => {
            onComplete();
          }, 400);
        }, 300);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#03050c] flex flex-col items-center justify-center transition-opacity duration-500 ${
        isBooted ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

      {/* Main OS Diagnostic Container */}
      <div className="relative max-w-xl w-full mx-4 p-8 glass-panel rounded-2xl border border-cyber-cyan/40 shadow-[0_0_50px_rgba(0,240,255,0.25)] flex flex-col items-center text-center">
        
        {/* Skip Button */}
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan font-mono text-xs font-bold hover:bg-cyber-cyan/20 transition-all flex items-center gap-1.5 z-20"
        >
          <span>SKIP BOOT</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {/* Core Arc Ring */}
        <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-cyber-cyan/40 animate-ping opacity-20" />
          <div className="absolute inset-0 rounded-full border-2 border-t-cyber-cyan border-r-transparent border-b-cyber-purple border-l-transparent animate-spin duration-1000" />
          
          <div className="flex flex-col items-center justify-center z-10">
            <Zap className="w-8 h-8 text-cyber-cyan mb-1 animate-pulse" />
            <span className="font-mono text-2xl font-extrabold text-white tracking-widest">
              {progress}%
            </span>
          </div>
        </div>

        <h1 className="text-2xl font-mono font-extrabold tracking-wider text-white mb-2 flex items-center gap-2">
          <Terminal className="w-6 h-6 text-cyber-cyan" />
          AI_OS BOOT SEQUENCE
        </h1>

        <div className="text-xs font-mono text-cyber-cyan font-bold mb-6 flex items-center justify-center gap-4">
          <span className="flex items-center gap-1">
            <Cpu className="w-4 h-4" /> ARCH: x86_64_AI
          </span>
          <span className="flex items-center gap-1">
            <Shield className="w-4 h-4 text-cyber-purple" /> SEC: ENCRYPTED
          </span>
        </div>

        {/* Dynamic Log Stream */}
        <div className="w-full bg-[#020409] p-4 rounded-xl border border-slate-700 text-left font-mono text-xs space-y-2.5 h-32 overflow-hidden mb-6">
          {bootLogs.slice(0, currentLogIndex + 1).map((log, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2.5 ${
                idx === currentLogIndex ? 'text-cyber-cyan font-bold' : 'text-slate-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
              <span className="leading-snug">{log}</span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-cyber-cyan/30 mb-4">
          <div
            className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple rounded-full transition-all duration-75 shadow-[0_0_15px_rgba(0,240,255,0.9)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="font-mono text-xs font-bold text-slate-200 tracking-wider">
          {progress === 100 ? (
            <span className="text-emerald-400 font-extrabold tracking-widest animate-pulse">
              WELCOME TO AI OPERATING SYSTEM
            </span>
          ) : (
            <span>INITIALIZING NIKHILDAS R PORTFOLIO CORE...</span>
          )}
        </div>
      </div>
    </div>
  );
};

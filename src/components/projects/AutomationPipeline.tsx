'use client';

import React, { useState } from 'react';
import { soundFx } from '../audio/SoundManager';
import { Workflow, Layers, CheckCircle2, Play, RefreshCw, Zap, ArrowRight } from 'lucide-react';

const automationWorkflows = [
  {
    id: 'zoho-crm',
    title: 'PROJECT 03 // ZOHO CRM AUTOMATION',
    subtitle: 'Lead Capture & AI Pipeline Scoring',
    flow: ['Lead Capture', 'AI Qualification', 'CRM Sync', 'Sales Pipeline', 'Customer Conversion'],
    desc: 'Automates lead intake, evaluates purchasing intent via AI classification, and routes qualified leads directly to account executives with contextual summaries.',
  },
  {
    id: 'zoho-books',
    title: 'PROJECT 04 // ZOHO BOOKS AUTOMATION',
    subtitle: 'Financial Accounting & Automated Ledger',
    flow: ['Order Verified', 'Tax Invoice Created', 'Payment Gateway', 'Reconciliation', 'Financial Report'],
    desc: 'Instant generation of localized tax invoices upon payment gateway webhook trigger. Syncs accounts receivable directly into corporate ledgers.',
  },
  {
    id: 'n8n-apis',
    title: 'PROJECT 06 // N8N WORKFLOW AUTOMATION',
    subtitle: 'Multi-API Event Bus Engine',
    flow: ['Instagram/Web', 'Webhook Trigger', 'AI Processor', 'CRM Database', 'Email & SMS Notify'],
    desc: 'Scalable n8n workflow pipeline orchestrating custom webhooks, OpenAI sentiment analysis, PostgreSQL storage, and omnichannel notifications.',
  },
];

export const AutomationPipeline: React.FC = () => {
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(0);
  const [activeStep, setActiveStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);

  const currentWorkflow = automationWorkflows[activeWorkflowIndex];

  const runWorkflowTest = () => {
    soundFx.playClick();
    setIsRunning(true);
    setActiveStep(0);

    currentWorkflow.flow.forEach((_, idx) => {
      setTimeout(() => {
        soundFx.playAgentPulse();
        setActiveStep(idx);

        if (idx === currentWorkflow.flow.length - 1) {
          setTimeout(() => {
            setIsRunning(false);
          }, 500);
        }
      }, (idx + 1) * 750);
    });
  };

  return (
    <section
      id="automation-pipelines"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-bg-dark border-b border-cyber-cyan/15 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs">
            <Workflow className="w-3.5 h-3.5" />
            <span>PROJECTS 03, 04 & 06 // ENTERPRISE PIPELINES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Automated Business Engines
          </h2>
          <p className="text-slate-300 font-sans text-base sm:text-lg">
            High-throughput visual workflows automating enterprise sales, accounting, and multi-API integrations without manual intervention.
          </p>
        </div>

        {/* Workflow Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {automationWorkflows.map((wf, idx) => (
            <button
              key={wf.id}
              onClick={() => {
                soundFx.playClick();
                setActiveWorkflowIndex(idx);
                setActiveStep(-1);
              }}
              onMouseEnter={() => soundFx.playHover()}
              className={`px-5 py-3 rounded-xl font-mono text-xs transition-all border ${
                activeWorkflowIndex === idx
                  ? 'bg-cyber-cyan text-bg-darkest font-bold border-cyber-cyan shadow-[0_0_20px_rgba(0,240,255,0.5)]'
                  : 'bg-bg-card text-slate-300 border-slate-800 hover:border-cyber-cyan/40'
              }`}
            >
              {wf.title.split('//')[1]}
            </button>
          ))}
        </div>

        {/* Active Workflow Interactive Execution Card */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-cyber-cyan/30 shadow-[0_0_40px_rgba(0,240,255,0.15)] space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <span className="text-xs font-mono text-cyber-cyan">{currentWorkflow.title}</span>
              <h3 className="text-2xl font-bold font-display text-white mt-1">
                {currentWorkflow.subtitle}
              </h3>
              <p className="text-sm font-sans text-slate-300 max-w-xl mt-2">
                {currentWorkflow.desc}
              </p>
            </div>

            <button
              disabled={isRunning}
              onClick={runWorkflowTest}
              onMouseEnter={() => soundFx.playHover()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple text-white font-mono font-bold text-xs tracking-wider shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.7)] transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>STEP EXECUTING...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>TEST WORKFLOW EXECUTION</span>
                </>
              )}
            </button>
          </div>

          {/* Visual Step Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {currentWorkflow.flow.map((stepName, idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl glass-panel border transition-all duration-300 ${
                    isActive
                      ? 'border-cyber-cyan bg-cyber-cyan/15 scale-105 shadow-[0_0_20px_rgba(0,240,255,0.5)]'
                      : isPast
                      ? 'border-emerald-500/50 bg-emerald-950/20'
                      : 'border-slate-800 bg-bg-card/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono text-cyber-cyan font-bold">
                      STEP 0{idx + 1}
                    </span>
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Zap className={`w-3.5 h-3.5 ${isActive ? 'text-cyber-cyan animate-pulse' : 'text-slate-600'}`} />
                    )}
                  </div>
                  <div className="font-mono text-xs font-bold text-white">
                    {stepName}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

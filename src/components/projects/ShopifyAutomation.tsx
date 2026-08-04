'use client';

import React, { useState } from 'react';
import { soundFx } from '../audio/SoundManager';
import { ShoppingBag, Webhook, Cpu, Database, FileText, Bell, BarChart3, CheckCircle2, Play, ArrowRight, RefreshCw } from 'lucide-react';

const pipelineNodes = [
  { id: 'customer', name: 'Customer Order', sub: 'Shopify Store Checkout', icon: <ShoppingBag className="w-5 h-5 text-pink-400" /> },
  { id: 'webhook', name: 'Webhook Event', sub: 'POST /api/v1/orders/create', icon: <Webhook className="w-5 h-5 text-cyber-cyan" /> },
  { id: 'engine', name: 'Automation Engine', sub: 'FastAPI + Celery Task Queue', icon: <Cpu className="w-5 h-5 text-cyber-purple" /> },
  { id: 'crm', name: 'Zoho CRM', sub: 'Lead & Contact Sync', icon: <Database className="w-5 h-5 text-emerald-400" /> },
  { id: 'books', name: 'Zoho Books', sub: 'Automated Tax Invoice', icon: <FileText className="w-5 h-5 text-amber-400" /> },
  { id: 'notification', name: 'Customer Notify', sub: 'Email & WhatsApp Trigger', icon: <Bell className="w-5 h-5 text-cyan-300" /> },
  { id: 'analytics', name: 'Real-time Analytics', sub: 'Dashboard Revenue Update', icon: <BarChart3 className="w-5 h-5 text-indigo-400" /> },
];

export const ShopifyAutomation: React.FC = () => {
  const [activeNodeIndex, setActiveNodeIndex] = useState(-1);
  const [isSimulating, setIsSimulating] = useState(false);
  const [lastOrder, setLastOrder] = useState<string | null>(null);

  const triggerOrderSimulation = () => {
    soundFx.playClick();
    setIsSimulating(true);
    setActiveNodeIndex(0);
    const orderId = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    setLastOrder(orderId);

    pipelineNodes.forEach((_, idx) => {
      setTimeout(() => {
        soundFx.playAgentPulse();
        setActiveNodeIndex(idx);

        if (idx === pipelineNodes.length - 1) {
          setTimeout(() => {
            setIsSimulating(false);
          }, 500);
        }
      }, (idx + 1) * 800);
    });
  };

  return (
    <section
      id="automation"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-hero-gradient border-b border-cyber-cyan/15 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono text-xs">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>PROJECT 02 // ENTERPRISE SHOPIFY & ZOHO AUTOMATION</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Automated E-Commerce Ecosystem
          </h2>
          <p className="text-slate-300 font-sans text-base sm:text-lg">
            Zero-touch workflow linking Shopify stores with Zoho CRM, Zoho Books invoicing, inventory sync, customer notifications, and executive financial dashboards.
          </p>
        </div>

        {/* Pipeline Visualizer & Simulation Panel */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-cyber-cyan/30 shadow-[0_0_40px_rgba(0,240,255,0.15)] space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-bg-card p-4 rounded-xl border border-slate-800">
            <div className="font-mono text-xs text-slate-300">
              SIMULATE LIVE SHOPIFY CHECKOUT EVENT
            </div>
            <button
              disabled={isSimulating}
              onClick={triggerOrderSimulation}
              onMouseEnter={() => soundFx.playHover()}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-cyan text-white font-mono font-bold text-xs tracking-wider hover:shadow-[0_0_25px_rgba(112,0,255,0.6)] transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>EXECUTING PIPELINE...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>DISPATCH ORDER SIMULATION</span>
                </>
              )}
            </button>
          </div>

          {/* Node Flow Chain */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3">
            {pipelineNodes.map((node, idx) => {
              const isActive = activeNodeIndex === idx;
              const isPast = activeNodeIndex > idx;
              return (
                <div
                  key={node.id}
                  className={`p-4 rounded-xl glass-panel flex flex-col justify-between border transition-all duration-300 ${
                    isActive
                      ? 'border-cyber-cyan bg-cyber-cyan/15 scale-105 shadow-[0_0_20px_rgba(0,240,255,0.5)]'
                      : isPast
                      ? 'border-emerald-500/50 bg-emerald-950/20'
                      : 'border-slate-800 bg-bg-card/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-lg bg-bg-dark border border-slate-800">
                      {node.icon}
                    </div>
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <span className="text-[10px] font-mono text-slate-500">0{idx + 1}</span>
                    )}
                  </div>

                  <div>
                    <div className="font-mono text-xs font-bold text-white mb-1">
                      {node.name}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      {node.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Simulation Output Box */}
          {lastOrder && (
            <div className="bg-[#020409] p-5 rounded-xl border border-cyber-cyan/30 font-mono text-xs text-slate-300 space-y-2">
              <div className="text-cyber-cyan font-bold flex items-center justify-between">
                <span>ORDER TELEMETRY: {lastOrder}</span>
                <span className="text-emerald-400 font-bold">STATUS: 200 OK</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                Order {lastOrder} successfully captured via Shopify webhook → Created Deal #Z-8841 in Zoho CRM → Generated Invoice #INV-2026-90 in Zoho Books → SMS & Email sent to customer → Financial Dashboard updated.
              </p>
            </div>
          )}

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
            <div className="p-4 rounded-xl bg-bg-card/70 border border-slate-800 space-y-2">
              <h4 className="font-mono text-xs font-bold text-cyber-cyan">
                ⚡ HIGH CONCURRENCY WEBHOOK ENGINE
              </h4>
              <p className="text-xs text-slate-300 font-sans">
                Engineered with Redis task queues to ensure zero order loss even during peak flash sale events.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-bg-card/70 border border-slate-800 space-y-2">
              <h4 className="font-mono text-xs font-bold text-cyber-purple">
                📊 BIDIRECTIONAL ZOHO RECONCILIATION
              </h4>
              <p className="text-xs text-slate-300 font-sans">
                Automatic customer deduplication and multi-currency tax ledger sync across Zoho CRM and Books.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-bg-card/70 border border-slate-800 space-y-2">
              <h4 className="font-mono text-xs font-bold text-emerald-400">
                📈 EXECUTIVE ANALYTICS DASHBOARD
              </h4>
              <p className="text-xs text-slate-300 font-sans">
                Real-time lifetime value (LTV) and inventory velocity tracking delivered directly to executive teams.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

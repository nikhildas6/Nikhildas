'use client';

import React, { useState } from 'react';
import { HologramEarthScene } from '../canvas/HologramEarthScene';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2, Globe, Radio, RefreshCw } from 'lucide-react';

export const MissionControlContact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Multi-Agent AI System',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      // 1. Send via Next.js Contact API Route
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log('Dispatch status:', data);
    } catch (err) {
      console.error('API Dispatch failed, fallback triggered', err);
    }

    // 2. Open mailto link as instant user mail backup
    const mailtoSubject = encodeURIComponent(`Portfolio Inquiry: ${formData.projectType} from ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Name / Organisation: ${formData.name}\nEmail: ${formData.email}\nProject Category: ${formData.projectType}\n\nDetails:\n${formData.message}`);
    window.open(`mailto:nikhildas4990@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`, '_blank');

    setIsSubmitting(false);
    setIsSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0284c7', '#7c3aed', '#059669'],
    });
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-slate-50 border-t border-slate-200 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs font-bold">
            <Radio className="w-3.5 h-3.5" />
            <span>MISSION CONTROL - COMMUNICATE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
            Initiate Contact Protocol
          </h2>
          <p className="text-slate-600 font-sans text-base sm:text-lg">
            Ready to engineer production multi-agent swarms, RAG platforms, enterprise automations, or robotics solutions? Send a message to Nikhildas R.
          </p>
        </div>

        {/* Mission Control Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: 3D Hologram Earth */}
          <div className="relative glass-panel rounded-2xl p-6 border border-cyber-cyan/30 shadow-md flex flex-col items-center justify-center text-center bg-white">
            <div className="w-full">
              <HologramEarthScene />
            </div>

            <div className="mt-4 space-y-2">
              <div className="font-mono text-xs text-cyber-cyan font-bold flex items-center justify-center gap-2">
                <Globe className="w-4 h-4" /> SATELLITE TELEMETRY: GLOBAL UPLINK READY
              </div>
              <div className="font-mono text-xs text-slate-600 font-bold">
                DIRECT EMAIL: <a href="mailto:nikhildas4990@gmail.com" className="text-slate-900 hover:text-cyber-cyan underline font-bold">nikhildas4990@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Right: Glassmorphism Form */}
          <div className="glass-panel rounded-2xl p-8 sm:p-10 border border-cyber-cyan/30 shadow-md bg-white">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold font-display text-slate-900">
                  TRANSMISSION RECEIVED!
                </h3>
                <p className="text-slate-600 font-sans text-sm max-w-md mx-auto">
                  Thank you for reaching out. Nikhildas R has received your message via the AI Operating System gateway and will respond shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan font-mono text-xs font-bold hover:bg-cyber-cyan/20 transition-colors"
                >
                  SEND ANOTHER TRANSMISSION
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 font-mono text-xs">
                <div>
                  <label className="block text-slate-700 font-bold mb-2">FULL NAME / ORGANISATION</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. CTO / Tech Lead"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-cyber-cyan transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-2">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-cyber-cyan transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-2">PROJECT CATEGORY</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-cyber-cyan transition-colors"
                  >
                    <option value="Multi-Agent AI System">Multi-Agent AI Swarm (AgentVerse)</option>
                    <option value="Enterprise Shopify / Zoho Automation">Enterprise Shopify &amp; Zoho Automation</option>
                    <option value="Multi-Brain RAG Platform">Multi-Brain Vector RAG Platform</option>
                    <option value="ROS2 / Vision Robotics">ROS2 &amp; OpenCV Robotics</option>
                    <option value="Full AI Engineering Consultation">Full AI Engineering Role / Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-2">TRANSMISSION DETAILS / GOALS</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your technical requirements..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-cyber-cyan transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple text-white font-bold text-sm tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>DISPATCHING TRANSMISSION...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>DISPATCH TRANSMISSION</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center text-xs font-mono text-slate-500 font-bold pt-12 border-t border-slate-200">
          <div>© {new Date().getFullYear()} NIKHILDAS R - ALL RIGHTS RESERVED</div>
        </div>
      </div>
    </section>
  );
};

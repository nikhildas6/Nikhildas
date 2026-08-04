'use client';

import React, { useState, useEffect } from 'react';
import { soundFx } from '../audio/SoundManager';
import { Eye, Radio, Cpu, Navigation, Zap, CheckCircle2, RefreshCw, Activity } from 'lucide-react';

export const RoboticsSection: React.FC = () => {
  const [scanAngle, setScanAngle] = useState(0);
  const [detectedObjects, setDetectedObjects] = useState([
    { id: 1, label: 'Obstacle Box #1', x: 65, y: 35, dist: '1.4m', status: 'AVOID' },
    { id: 2, label: 'Human Worker', x: 25, y: 70, dist: '2.8m', status: 'CAUTION' },
    { id: 3, label: 'Target Docking Station', x: 80, y: 80, dist: '3.1m', status: 'PATH_SET' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanAngle((prev) => (prev + 5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="robotics"
      className="relative min-h-screen py-24 flex flex-col justify-center bg-hero-gradient border-b border-cyber-cyan/15 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 font-mono text-xs">
            <Radio className="w-3.5 h-3.5" />
            <span>PROJECT 07 // ROS2 & OPENCV ROBOTICS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Autonomous Perception & Robotics
          </h2>
          <p className="text-slate-300 font-sans text-base sm:text-lg">
            ROS2 node architecture, 3D Lidar point-cloud motion planning, Gazebo simulation, and OpenCV computer vision tracking for real-world robotics.
          </p>
        </div>

        {/* Lidar & Sensor Telemetry Dashboard */}
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-amber-400/30 shadow-[0_0_40px_rgba(255,183,0,0.15)] grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Simulated Lidar Radar Screen */}
          <div className="relative w-full aspect-square max-w-md mx-auto rounded-full bg-[#02040a] border-2 border-amber-400/40 p-4 flex items-center justify-center overflow-hidden shadow-[0_0_30px_rgba(255,183,0,0.2)]">
            {/* Concentric Distance Rings */}
            <div className="absolute w-3/4 h-3/4 rounded-full border border-amber-400/20" />
            <div className="absolute w-1/2 h-1/2 rounded-full border border-amber-400/20" />
            <div className="absolute w-1/4 h-1/4 rounded-full border border-amber-400/30" />

            {/* Radar Crosshairs */}
            <div className="absolute w-full h-px bg-amber-400/20" />
            <div className="absolute h-full w-px bg-amber-400/20" />

            {/* Rotating Radar Beam */}
            <div
              className="absolute w-1/2 h-1/2 top-0 right-0 origin-bottom-left bg-gradient-to-tr from-transparent via-amber-400/30 to-amber-400/60 pointer-events-none"
              style={{
                transform: `rotate(${scanAngle}deg)`,
              }}
            />

            {/* Center Robot Node */}
            <div className="z-10 w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center shadow-[0_0_15px_rgba(255,183,0,0.8)]">
              <Cpu className="w-4 h-4 text-bg-darkest font-bold" />
            </div>

            {/* Detected Obstacle Points */}
            {detectedObjects.map((obj) => (
              <div
                key={obj.id}
                className="absolute z-20 flex items-center gap-1 bg-bg-card/90 px-2 py-0.5 rounded border border-amber-400/60 text-[10px] font-mono text-amber-300 shadow-md"
                style={{
                  left: `${obj.x}%`,
                  top: `${obj.y}%`,
                }}
              >
                <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span>{obj.label} ({obj.dist})</span>
              </div>
            ))}

            <div className="absolute bottom-3 font-mono text-[10px] text-amber-400 bg-bg-card/80 px-3 py-1 rounded-full border border-amber-400/30">
              ROS2 NAV2: ACTIVE SCAN (360°)
            </div>
          </div>

          {/* Robotics Stack Details & Metrics */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono text-amber-400">ROS2 MICRO-SERVICES</div>
              <h3 className="text-2xl font-bold font-display text-white">
                Real-Time Motion Planning & Vision
              </h3>
              <p className="text-slate-300 text-sm font-sans leading-relaxed">
                Integrated ROS2 Navigation2 stack with OpenCV video streams. Calculates real-time costmaps, trajectory optimization, and sensor fusion for hardware autonomous rovers.
              </p>
            </div>

            {/* Sensor Capabilities */}
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-bg-card/80 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-300">
                  <Eye className="w-4 h-4 text-cyber-cyan" /> OpenCV Object Segmentation
                </span>
                <span className="text-emerald-400 font-bold">60 FPS REALTIME</span>
              </div>

              <div className="p-3.5 rounded-xl bg-bg-card/80 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-300">
                  <Radio className="w-4 h-4 text-amber-400" /> 3D Lidar Point-Cloud Filter
                </span>
                <span className="text-emerald-400 font-bold">120,000 PTS/SEC</span>
              </div>

              <div className="p-3.5 rounded-xl bg-bg-card/80 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-300">
                  <Navigation className="w-4 h-4 text-cyber-purple" /> Trajectory Costmap Planner
                </span>
                <span className="text-emerald-400 font-bold">5ms REPLAN DELAY</span>
              </div>
            </div>

            {/* Action */}
            <a
              href="#contact"
              onClick={() => soundFx.playClick()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-bg-darkest font-mono font-bold text-xs hover:bg-amber-300 transition-colors shadow-[0_0_20px_rgba(255,183,0,0.4)]"
            >
              <span>INQUIRE ABOUT ROBOTICS ARCHITECTURE</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

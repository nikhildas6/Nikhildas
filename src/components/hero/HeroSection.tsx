'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  videoSrc?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ videoSrc = '/videos/hero-intro.mp4' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Ultra-compact 110vh height for fast, seamless scroll transition
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Spring physics for ultra-smooth continuous scroll progression
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.0001,
  });

  // High-performance requestAnimationFrame LERP for 60 FPS video frame scrubbing
  useEffect(() => {
    let animationFrameId: number;
    const targetTimeRef = { current: 0 };

    if (videoRef.current) {
      videoRef.current.pause();
    }

    const unsubscribe = smoothProgress.on('change', (latest) => {
      if (videoRef.current && videoRef.current.duration) {
        targetTimeRef.current = Math.max(0, Math.min(latest * videoRef.current.duration, videoRef.current.duration - 0.05));
      }
    });

    const updateVideoFrame = () => {
      if (videoRef.current && videoRef.current.duration) {
        const diff = targetTimeRef.current - videoRef.current.currentTime;
        if (Math.abs(diff) > 0.005) {
          // Silky smooth LERP interpolation
          videoRef.current.currentTime += diff * 0.28;
        }
      }
      animationFrameId = requestAnimationFrame(updateVideoFrame);
    };

    updateVideoFrame();

    return () => {
      unsubscribe();
      cancelAnimationFrame(animationFrameId);
    };
  }, [smoothProgress]);

  // Smooth Video Scale Effect
  const videoScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.03, 1.06]);

  // STAGE 1: Nikhildas R & AI Engineer ONLY (Active 0% - 45%)
  const opacityStage1 = useTransform(smoothProgress, [0, 0.35, 0.48], [1, 1, 0]);
  const yStage1 = useTransform(smoothProgress, [0, 0.35, 0.48], [0, 0, -25]);

  // STAGE 2: Statement (Active 48% - 75%)
  const opacityStage2 = useTransform(smoothProgress, [0.48, 0.58, 0.78], [0, 1, 0]);

  // STAGE 3: Disciplines (Active 78% - 100%, advances directly into Vision section)
  const opacityStage3 = useTransform(smoothProgress, [0.78, 0.88, 1], [0, 1, 1]);

  return (
    <section ref={containerRef} id="hero" className="relative h-[110vh] bg-bg-darkest">
      {/* Sticky Fullscreen Frame-Scrubbed Video Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Frame-by-Frame Video Background Layer */}
        <motion.div
          style={{
            scale: videoScale,
          }}
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {videoSrc ? (
            <video
              ref={videoRef}
              src={videoSrc}
              preload="auto"
              muted
              playsInline
              className="w-full h-full object-cover opacity-85"
              onLoadedMetadata={() => {
                if (videoRef.current) {
                  videoRef.current.pause();
                }
              }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-950 via-slate-900 to-bg-darkest opacity-85" />
          )}

          {/* Vignette Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] via-[#f8fafc]/30 to-transparent pointer-events-none" />
          <div className="absolute inset-0 cyber-grid-bg opacity-20 pointer-events-none" />
        </motion.div>

        {/* STAGE 1 OVERLAY: ONLY Nikhildas R & AI Engineer */}
        <motion.div
          style={{ opacity: opacityStage1, y: yStage1 }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20 flex flex-col items-center text-center space-y-4"
        >
          <div className="space-y-3">
            <h1 className="text-6xl sm:text-8xl lg:text-9xl font-extrabold tracking-tight text-slate-900 font-display drop-shadow-[0_4px_20px_rgba(255,255,255,0.9)]">
              Nikhildas R
            </h1>
            <div className="text-3xl sm:text-5xl lg:text-6xl font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple font-extrabold drop-shadow-md">
              AI Engineer
            </div>
          </div>

          {/* Scroll Prompt */}
          <div className="pt-10 animate-bounce text-cyber-cyan font-mono text-xs font-bold flex items-center gap-1.5">
            <span>SCROLL TO SCRUB VIDEO ANIMATION</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </motion.div>

        {/* STAGE 2 OVERLAY */}
        <motion.div
          style={{ opacity: opacityStage2 }}
          className="absolute inset-0 pointer-events-none z-30 flex flex-col items-center justify-center text-center px-4"
        >
          <div className="font-mono text-2xl sm:text-4xl text-slate-800 font-medium mb-3 drop-shadow-sm">
            "I don't just build software."
          </div>
          <div className="font-mono text-3xl sm:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple drop-shadow-md">
            "I engineer intelligent systems."
          </div>
        </motion.div>

        {/* STAGE 3 OVERLAY */}
        <motion.div
          style={{ opacity: opacityStage3 }}
          className="absolute inset-0 pointer-events-none z-30 flex flex-col items-center justify-center text-center px-4 space-y-4"
        >
          <div className="text-xl sm:text-3xl lg:text-4xl font-mono font-extrabold text-slate-900 tracking-widest bg-white/95 px-8 py-5 rounded-2xl border border-cyber-cyan/40 shadow-xl backdrop-blur-md">
            AI • AUTOMATION • ROBOTICS • MULTI-AGENT SYSTEMS
          </div>
        </motion.div>
      </div>
    </section>
  );
};

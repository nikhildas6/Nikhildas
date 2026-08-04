'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Video, Activity, Sparkles, Terminal } from 'lucide-react';

interface HeroVideoScrollProps {
  videoSrc?: string;
}

export const HeroVideoScroll: React.FC<HeroVideoScrollProps> = ({ videoSrc }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Scroll Progress Hook (0 to 1 as user scrolls through container)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Synchronize Video Playback Frame-by-Frame with Scroll Depth
  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (videoRef.current && videoRef.current.duration) {
      // Seek video currentTime strictly frame-by-frame matching scroll progress
      const targetTime = progress * videoRef.current.duration;
      if (!isNaN(targetTime) && isFinite(targetTime)) {
        videoRef.current.currentTime = targetTime;
      }
    }
  });

  // Ensure Video is Paused and Preloaded for Smooth Frame Scrubbing
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  // Frame Zoom & Transform Values
  const videoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1.25]);
  const videoRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -4]);

  // Scroll Text Overlays
  const opacityText1 = useTransform(scrollYProgress, [0.05, 0.25, 0.4], [0, 1, 0]);
  const opacityText2 = useTransform(scrollYProgress, [0.4, 0.6, 0.75], [0, 1, 0]);
  const opacityText3 = useTransform(scrollYProgress, [0.75, 0.9, 1], [0, 1, 1]);
  const scaleText2 = useTransform(scrollYProgress, [0.4, 0.6], [0.9, 1.1]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-bg-dark border-t border-b border-cyber-cyan/20">
      {/* Sticky Fullscreen Frame Scrubbing Window */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Cyber Grid */}
        <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

        {/* Scroll Frame-Scrubbed Video Box */}
        <motion.div
          style={{
            scale: videoScale,
            rotateX: videoRotateX,
          }}
          className="relative w-full max-w-6xl mx-4 aspect-video rounded-3xl overflow-hidden glass-panel border-2 border-cyber-cyan/40 shadow-[0_0_80px_rgba(0,240,255,0.25)] transition-shadow duration-300"
        >
          {videoSrc ? (
            <video
              ref={videoRef}
              src={videoSrc}
              preload="auto"
              muted
              playsInline
              className="w-full h-full object-cover"
              onLoadedMetadata={() => {
                if (videoRef.current) {
                  videoRef.current.pause();
                }
              }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-950/90 via-slate-900 to-bg-darkest flex flex-col justify-between p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.15),transparent_70%)] pointer-events-none" />

              <div className="flex items-center justify-between z-10 border-b border-slate-700/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-sm font-bold text-white tracking-wider flex items-center gap-2">
                    <Video className="w-4 h-4 text-cyber-cyan" /> NIKHILDAS_R_FRAME_SCRUB.MP4
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyber-cyan bg-bg-card/90 px-3.5 py-1.5 rounded-lg border border-cyber-cyan/30">
                  <Activity className="w-4 h-4" /> FRAME_BY_FRAME_SCRUB
                </div>
              </div>

              <div className="my-auto z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="bg-[#020409]/90 p-5 rounded-xl border border-cyber-cyan/40 font-mono text-xs text-slate-200 space-y-2">
                  <div className="text-cyber-cyan font-bold flex items-center gap-2 border-b border-slate-800 pb-2">
                    <Terminal className="w-4 h-4" /> SCROLL FRAME CONTROL
                  </div>
                  <p className="text-slate-300">&gt; video.currentTime = scrollProgress * duration;</p>
                  <p className="text-emerald-400">&gt; [OK] Frame scrubbing active at 60 FPS.</p>
                </div>

                <div className="flex flex-col items-center justify-center p-6 glass-panel rounded-xl border border-cyber-cyan/30 text-center space-y-3">
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-2 border-cyber-cyan animate-spin duration-7000" />
                    <Sparkles className="w-10 h-10 text-cyber-cyan animate-pulse" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-200">
                    SCROLL DOWN TO SCRUB FRAMES FORWARD
                  </span>
                </div>
              </div>

              <div className="z-10 flex items-center justify-between border-t border-slate-700/80 pt-4 font-mono text-xs text-slate-300">
                <span>MODE: APPLE-STYLE FRAME BY FRAME SCRUB</span>
                <span className="text-cyber-cyan font-bold">NIKHILDAS R // AI OS</span>
              </div>
            </div>
          )}

          {/* Dark Overlay Gradient for Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-darkest/90 via-bg-darkest/30 to-transparent pointer-events-none" />
        </motion.div>

        {/* Scroll Animated Overlaid Text Statements */}
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center px-4">
          <motion.div
            style={{ opacity: opacityText1 }}
            className="absolute font-mono text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-wider text-glow-cyan"
          >
            "I don't just build software."
          </motion.div>

          <motion.div
            style={{ opacity: opacityText2, scale: scaleText2 }}
            className="absolute font-mono text-3xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple drop-shadow-[0_0_35px_rgba(0,240,255,0.8)]"
          >
            "I engineer intelligent systems."
          </motion.div>

          <motion.div
            style={{ opacity: opacityText3 }}
            className="absolute space-y-4 max-w-3xl"
          >
            <div className="text-xl sm:text-3xl font-mono font-extrabold text-white tracking-widest bg-bg-card/90 px-6 py-3 rounded-2xl border border-cyber-cyan/50 shadow-[0_0_30px_rgba(0,240,255,0.4)]">
              AI • AUTOMATION • ROBOTICS • MULTI-AGENT SYSTEMS
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

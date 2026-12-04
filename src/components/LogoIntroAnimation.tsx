import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface LogoIntroAnimationProps {
  onDismiss?: () => void;
  onComplete?: () => void;
}

export const LogoIntroAnimation: React.FC<LogoIntroAnimationProps> = ({ onDismiss, onComplete }) => {
  const [stage, setStage] = useState<'streaking' | 'formed'>('streaking');
  const [isExiting, setIsExiting] = useState(false);
  const dismissedRef = useRef(false);

  // Smooth dismissal sequence
  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setIsExiting(true);

    // Allow 450ms smooth fade-out transition before unmounting from parent
    setTimeout(() => {
      if (onComplete) onComplete();
      if (onDismiss) onDismiss();
    }, 450);
  }, [onComplete, onDismiss]);

  // Stage 1 (streaking) -> Stage 2 (formed) -> Fixed delay auto-dismiss
  useEffect(() => {
    // 1. Formation animation starts at 850ms
    const formTimer = setTimeout(() => {
      setStage('formed');
    }, 850);

    // 2. Fixed display duration: auto-fade out at 2600ms total elapsed time
    const autoDismissTimer = setTimeout(() => {
      dismiss();
    }, 2600);

    return () => {
      clearTimeout(formTimer);
      clearTimeout(autoDismissTimer);
    };
  }, [dismiss]);

  // Early dismissal on user interaction (Esc key, Enter key, or scrolling down)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismiss();
      }
    };

    const handleScroll = () => {
      // If the user scrolls even slightly down, dismiss immediately
      if (window.scrollY > 30) {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [dismiss]);

  return (
    <aside
      aria-label="Welcome intro animation"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070a10]/95 backdrop-blur-md select-none transition-all duration-500 ease-out ${
        isExiting
          ? 'opacity-0 -translate-y-4 pointer-events-none scale-[0.98]'
          : 'opacity-100 translate-y-0 pointer-events-auto scale-100'
      }`}
    >
      {/* Background Radial Atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-[#00E5B3]/15 via-blue-600/10 to-transparent rounded-full blur-3xl animate-pulse duration-[4000ms]" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />
      </div>

      {/* Top action: Enter directly / Skip button */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-3">
        <button
          onClick={dismiss}
          type="button"
          aria-label="Skip intro animation and enter site"
          className="text-xs font-mono text-slate-300 hover:text-white px-3.5 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 backdrop-blur transition-all hover:border-[#00E5B3]/40 cursor-pointer flex items-center gap-1.5 shadow-sm"
        >
          <span>Enter Site</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#00E5B3]" />
        </button>
      </div>

      {/* Center Cinematic Logo Stage */}
      <div className="relative flex flex-col items-center justify-center p-8 max-w-lg mx-auto">
        {/* Dynamic Lines Entering Screen to form the X */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
          {/* Shockwave energy pulse when lines meet */}
          {stage === 'formed' && (
            <div className="absolute w-36 h-36 rounded-full border border-[#00E5B3]/40 bg-[#00E5B3]/10 animate-ping pointer-events-none duration-1000" />
          )}

          {/* Precision SVG Brandmark Composition */}
          <svg
            viewBox="0 0 160 140"
            className="w-full h-full drop-shadow-[0_0_28px_rgba(0,229,179,0.45)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* STAGE 1: Line 1 entering from top-left down toward bottom-right */}
            <line
              x1="-100"
              y1="-50"
              x2="260"
              y2="190"
              stroke="#00E5B3"
              strokeWidth="7"
              strokeLinecap="round"
              className={`transition-all duration-700 ease-out will-change-[stroke-dashoffset,opacity] ${
                stage === 'streaking'
                  ? 'opacity-90 [stroke-dasharray:120_240] [stroke-dashoffset:180] animate-pulse'
                  : 'opacity-0'
              }`}
            />

            {/* STAGE 1: Line 2 entering from bottom-left up toward top-right */}
            <line
              x1="-100"
              y1="190"
              x2="260"
              y2="-50"
              stroke="#00E5B3"
              strokeWidth="7"
              strokeLinecap="round"
              className={`transition-all duration-700 ease-out will-change-[stroke-dashoffset,opacity] ${
                stage === 'streaking'
                  ? 'opacity-90 [stroke-dasharray:120_240] [stroke-dashoffset:-180] animate-pulse'
                  : 'opacity-0'
              }`}
            />

            {/* STAGE 2: The Octagonal White C */}
            <path
              d="M 88 30 
                 L 64 30 
                 L 36 58 
                 L 36 82 
                 L 64 110 
                 L 88 110 
                 L 88 93 
                 L 69 93 
                 L 53 76 
                 L 53 64 
                 L 69 47 
                 L 88 47 
                 Z"
              fill="#FFFFFF"
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform will-change-[transform,opacity] ${
                stage === 'streaking'
                  ? 'opacity-0 scale-75'
                  : 'opacity-100 scale-100 drop-shadow-[0_0_15px_rgba(255,255,255,0.35)]'
              }`}
            />

            {/* STAGE 1 -> 2: X Bar 1 (Top-Left to Bottom-Right) */}
            <path
              d="M 68 40 
                 L 84 40 
                 L 120 98 
                 L 104 98 
                 Z"
              fill="#00E5B3"
              className={`transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
                stage === 'streaking'
                  ? 'opacity-30 -translate-x-14 -translate-y-14'
                  : 'opacity-100 translate-x-0 translate-y-0 drop-shadow-[0_0_22px_rgba(0,229,179,0.65)]'
              }`}
            />

            {/* STAGE 1 -> 2: X Bar 2 (Bottom-Left to Top-Right) */}
            <path
              d="M 68 98 
                 L 84 98 
                 L 120 40 
                 L 104 40 
                 Z"
              fill="#00E5B3"
              className={`transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
                stage === 'streaking'
                  ? 'opacity-30 -translate-x-14 translate-y-14'
                  : 'opacity-100 translate-x-0 translate-y-0 drop-shadow-[0_0_22px_rgba(0,229,179,0.65)]'
              }`}
            />
          </svg>
        </div>

        {/* Text Reveal under the logo */}
        <div
          className={`flex flex-col items-center text-center mt-3 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
            stage === 'formed'
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-[0.25em]">
            CODEX
          </div>
          <div className="font-mono text-xs sm:text-sm text-slate-300 tracking-[0.35em] uppercase font-semibold mt-1">
            TECHNOLOGIES
          </div>
          <div className="font-mono text-[10px] sm:text-xs text-[#00E5B3] tracking-[0.3em] uppercase font-medium mt-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5B3] animate-pulse" />
            <span>BUILDING WHAT&apos;S NEXT.</span>
          </div>
        </div>
      </div>

      {/* Bottom Dismiss / Scroll Indicator */}
      <div
        onClick={dismiss}
        className={`absolute bottom-8 z-20 flex flex-col items-center gap-2 cursor-pointer transition-all duration-700 ease-out group ${
          stage === 'formed' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <span className="text-[11px] font-mono tracking-widest text-slate-400 group-hover:text-[#00E5B3] uppercase transition-colors flex items-center gap-1">
          <span>Click anywhere to explore</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </span>
        <div className="w-6 h-9 rounded-full border border-white/20 group-hover:border-[#00E5B3]/60 flex items-start justify-center p-1.5 transition-colors">
          <div className="w-1.5 h-2 rounded-full bg-[#00E5B3] animate-[bounce_1.5s_infinite]" />
        </div>
      </div>
    </aside>
  );
};

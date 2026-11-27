import React, { useEffect, useState } from 'react';
import { KrevoLogoMark } from './KrevoLogo';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setHidden(true);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 450;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(() => {
          setHidden(true);
          onComplete?.();
        }, 380);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (hidden) return null;

  const activePhase =
    progress < 34 ? 'Branding' : progress < 68 ? 'Promotion' : 'Marketing';

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A090A] transition-transform duration-500 ease-[cubic-bezier(0.83,0,0.17,1)] pointer-events-none ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-4">
        <KrevoLogoMark className="w-12 h-12 sm:w-14 sm:h-14" variant="dark" />
        <div className="font-display text-sm sm:text-base font-bold tracking-[0.22em] uppercase text-[#F4F1EC]">
          Krevo <span className="text-[#DF542B]">Media</span>
        </div>
        <div className="w-52 sm:w-56 flex flex-col gap-2">
          <div className="w-full h-[2px] bg-white/10 overflow-hidden">
            <div className="h-full bg-[#DF542B]" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-[#9B958E]">
            <span>{activePhase}</span>
            <span className="text-[#F4F1EC] tabular-nums">{String(progress).padStart(2, '0')}%</span>
          </div>
        </div>
        <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#9B958E]/70 pt-1">
          Brand • Grow • Engage
        </div>
      </div>
    </div>
  );
};

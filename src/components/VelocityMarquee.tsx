import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'BRAND • GROW • ENGAGE',
  'BRANDING',
  'PROMOTION',
  'MARKETING',
  'SMM',
  'PERFORMANCE ADS',
  'SEO',
  'CONTENT WRITING',
  'WEBSITE DEVELOPMENT',
];

export const VelocityMarquee: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackOneRef = useRef<HTMLDivElement>(null);
  const trackTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const skew = gsap.utils.clamp(-8, 8, velocity / 320);
          if (trackOneRef.current) {
            gsap.to(trackOneRef.current, {
              skewX: skew,
              duration: 0.35,
              ease: 'power2.out',
            });
          }
          if (trackTwoRef.current) {
            gsap.to(trackTwoRef.current, {
              skewX: -skew,
              duration: 0.35,
              ease: 'power2.out',
            });
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderTrackContent = () => (
    <div className="flex items-center gap-8 pr-8 shrink-0">
      {MARQUEE_ITEMS.map((item, idx) => (
        <React.Fragment key={idx}>
          <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.06em] whitespace-nowrap">
            {item}
          </span>
          <span className="w-2.5 h-2.5 rotate-45 border border-current inline-block shrink-0 opacity-75" />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="relative z-10 py-10 sm:py-14 overflow-hidden select-none"
      aria-label="Krevo Media capabilities ticker"
    >
      {/* Primary Signal Orange Band */}
      <div className="-rotate-1 bg-[#DF542B] text-white py-4 shadow-[0_18px_50px_rgba(223,84,43,0.22)]">
        <div ref={trackOneRef} className="flex w-max animate-marquee-slow will-change-transform">
          {renderTrackContent()}
          {renderTrackContent()}
        </div>
      </div>

      {/* Counter-Scrolling Matte Charcoal Band */}
      <div className="rotate-1 -mt-2 bg-[#1A1819] border-y border-white/10 text-[#F4F1EC]/85 py-3.5">
        <div ref={trackTwoRef} className="flex w-max animate-marquee-reverse will-change-transform">
          {renderTrackContent()}
          {renderTrackContent()}
        </div>
      </div>
    </div>
  );
};

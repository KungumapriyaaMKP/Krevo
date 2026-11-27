import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { CORE_PILLARS, PillarItem } from '../data/brand';
import { Tilt3DCard } from './Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

const PillarGeometricIcon: React.FC<{ id: PillarItem['id'] }> = ({ id }) => {
  if (id === 'branding') {
    return (
      <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none">
        <circle cx="32" cy="32" r="24" stroke="#F4F1EC" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="14" stroke="#DF542B" strokeWidth="2" />
        <polygon points="32,14 44,32 32,50 20,32" stroke="#F4F1EC" strokeWidth="1.6" />
        <circle cx="32" cy="32" r="4" fill="#DF542B" />
      </svg>
    );
  }
  if (id === 'promotion') {
    return (
      <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none">
        <polygon points="14,22 44,12 44,52 14,42" stroke="#F4F1EC" strokeWidth="1.8" />
        <path d="M48 24C52 27.5 52 36.5 48 40" stroke="#DF542B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M53 18C59 24.5 59 39.5 53 46" stroke="#DF542B" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="20" y="27" width="12" height="10" fill="#DF542B" fillOpacity="0.35" stroke="#DF542B" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none">
      <rect x="10" y="38" width="9" height="16" stroke="#F4F1EC" strokeOpacity="0.5" strokeWidth="1.6" />
      <rect x="27" y="26" width="9" height="28" stroke="#F4F1EC" strokeWidth="1.6" />
      <rect x="44" y="14" width="9" height="40" fill="#DF542B" fillOpacity="0.25" stroke="#DF542B" strokeWidth="2" />
      <path d="M12 28L30 16L48 8" stroke="#DF542B" strokeWidth="2" strokeLinecap="round" />
      <circle cx="48" cy="8" r="3" fill="#DF542B" />
    </svg>
  );
};

export const PillarsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (watermarkRef.current) {
          gsap.to(watermarkRef.current, {
            xPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          });
        }
      });

      gsap.from('.pillar-card-reveal', {
        y: 56,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pillars-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="pillars"
      ref={sectionRef}
      className="relative z-10 py-18 sm:py-28 lg:py-32 px-5 sm:px-8 overflow-hidden"
    >
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-14 left-0 whitespace-nowrap font-display text-[14vw] font-extrabold uppercase tracking-[-0.04em] text-stroke-bone opacity-50 select-none"
      >
        BRAND • GROW • ENGAGE
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="font-mono text-xs tracking-[0.22em] uppercase text-[#DF542B] mb-3">
              Core Capabilities // 01 - 03
            </div>
            <h2 className="font-display text-[clamp(1.75rem,6.5vw,3.75rem)] font-extrabold uppercase tracking-[-0.03em] text-[#F4F1EC] leading-[0.96]">
              Three Disciplines.
              <br />
              One Growth Engine.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#A39E98] leading-relaxed">
            Most agencies split brand strategy from paid acquisition. Krevo Media unifies{' '}
            <span className="text-[#F4F1EC]">Branding, Promotion, and Marketing</span> under a single creative and technical roof.
          </p>
        </div>

        <div className="pillars-grid grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {CORE_PILLARS.map((pillar) => (
            <div key={pillar.id} className="pillar-card-reveal h-full">
              <Tilt3DCard
                maxTilt={6.5}
                className="h-full rounded-2xl border border-white/10 bg-[#121112] lg:bg-[#121112]/85 lg:backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <div style={{ transform: 'translateZ(30px)' }} className="flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#DF542B]">
                      {pillar.index} / {pillar.subtitle}
                    </span>
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                      <PillarGeometricIcon id={pillar.id} />
                    </div>
                  </div>

                  <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F1EC] mb-4">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-[#A39E98] leading-relaxed mb-7 flex-1">
                    {pillar.description}
                  </p>
                </div>

                <div style={{ transform: 'translateZ(42px)' }} className="pt-6 border-t border-white/10 mt-auto">
                  <ul className="space-y-2.5 mb-7">
                    {pillar.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F4F1EC]/90">
                        <Check className="w-3.5 h-3.5 text-[#DF542B] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-baseline justify-between rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#A39E98]">
                      {pillar.metricLabel}
                    </span>
                    <span className="font-display text-2xl font-extrabold text-[#DF542B]">
                      {pillar.metricValue}
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

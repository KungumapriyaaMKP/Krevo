import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/brand';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const laserBeamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (laserBeamRef.current) {
        gsap.fromTo(
          laserBeamRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.process-timeline',
              start: 'top 68%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.process-step-card', {
        y: 50,
        opacity: 0,
        rotateX: 12,
        transformPerspective: 900,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-timeline',
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 lg:py-32 px-5 sm:px-8 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <div className="font-mono text-xs tracking-[0.22em] uppercase text-[#DF542B] mb-3">
            Operating Cadence // Sprint Architecture
          </div>
          <h2 className="font-display text-[clamp(1.75rem,6vw,3.2rem)] font-extrabold uppercase tracking-[-0.03em] text-[#F4F1EC] leading-[0.98]">
            From Zero to Market Momentum
          </h2>
        </div>

        <div className="process-timeline relative max-w-5xl mx-auto">
          {/* Background vertical rail */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/10" />
          {/* Scrubbed glowing orange beam */}
          <div
            ref={laserBeamRef}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#DF542B] via-[#FF774C] to-[#DF542B] origin-top shadow-[0_0_20px_rgba(223,84,43,0.7)]"
          />

          <div className="space-y-6 sm:space-y-10 md:space-y-14">
            {PROCESS_STEPS.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.step}
                  className={`process-step-card relative flex flex-col md:flex-row items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Center Node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-11 h-11 rounded-full border-2 border-[#DF542B] bg-[#0A090A] items-center justify-center font-mono text-xs font-bold text-[#F4F1EC] z-10 shadow-[0_0_24px_rgba(223,84,43,0.45)]">
                    {item.step}
                  </div>

                  <div
                    className={`w-full md:w-[44%] rounded-2xl border border-white/10 bg-[#121112] lg:bg-[#121112]/90 lg:backdrop-blur-xl p-5 sm:p-7 hover:border-[#DF542B]/50 transition-colors ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-[#DF542B] mb-3">
                      <span>Phase {item.step}</span>
                      <span className="text-[#A39E98]">{item.duration}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#F4F1EC] mb-3">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#A39E98] leading-relaxed mb-5">
                      {item.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.outputs.map((out) => (
                        <span
                          key={out}
                          className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[#F4F1EC]/85"
                        >
                          {out}
                        </span>
                      ))}
                    </div>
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

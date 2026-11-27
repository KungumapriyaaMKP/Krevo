import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { CORE_SERVICES, ServiceId } from '../data/brand';
import { Tilt3DCard } from './Tilt3DCard';
import { scrollTelemetry } from '../utils/scrollStore';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectServiceForBrief: (serviceTitle: string) => void;
}

const ServiceBlueprintGraphic: React.FC<{ id: ServiceId }> = ({ id }) => {
  return (
    <div className="pointer-events-none absolute top-6 right-6 w-36 h-36 opacity-20">
      {id === 'smm' && (
        <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
          <rect x="14" y="20" width="38" height="62" rx="6" stroke="#DF542B" strokeWidth="1.4" />
          <rect x="42" y="12" width="38" height="62" rx="6" stroke="#F4F1EC" strokeWidth="1.4" />
          <rect x="70" y="26" width="38" height="62" rx="6" stroke="#DF542B" strokeWidth="1.4" />
        </svg>
      )}
      {id === 'ads' && (
        <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
          <circle cx="60" cy="60" r="46" stroke="#F4F1EC" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="60" cy="60" r="30" stroke="#DF542B" strokeWidth="1.6" />
          <circle cx="60" cy="60" r="12" stroke="#F4F1EC" strokeWidth="1.4" />
          <line x1="60" y1="6" x2="60" y2="114" stroke="#DF542B" strokeWidth="1" />
          <line x1="6" y1="60" x2="114" y2="60" stroke="#DF542B" strokeWidth="1" />
        </svg>
      )}
      {id === 'seo' && (
        <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
          <rect x="16" y="76" width="14" height="28" stroke="#F4F1EC" strokeWidth="1.2" />
          <rect x="40" y="58" width="14" height="46" stroke="#F4F1EC" strokeWidth="1.2" />
          <rect x="64" y="40" width="14" height="64" stroke="#DF542B" strokeWidth="1.4" />
          <rect x="88" y="20" width="14" height="84" stroke="#DF542B" strokeWidth="1.6" />
          <path d="M18 64 L47 46 L71 30 L95 12" stroke="#DF542B" strokeWidth="1.8" />
        </svg>
      )}
      {id === 'content' && (
        <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
          <path d="M16 32 C42 18, 78 46, 104 32" stroke="#DF542B" strokeWidth="1.6" />
          <path d="M16 54 C42 40, 78 68, 104 54" stroke="#F4F1EC" strokeWidth="1.4" />
          <path d="M16 76 C42 62, 78 90, 104 76" stroke="#DF542B" strokeWidth="1.6" />
          <path d="M16 98 C42 84, 78 112, 104 98" stroke="#F4F1EC" strokeWidth="1.2" />
        </svg>
      )}
      {id === 'webdev' && (
        <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
          <polygon points="60,12 104,36 104,84 60,108 16,84 16,36" stroke="#F4F1EC" strokeWidth="1.4" />
          <polygon points="60,26 90,43 90,77 60,94 30,77 30,43" stroke="#DF542B" strokeWidth="1.6" />
          <line x1="60" y1="12" x2="60" y2="108" stroke="#F4F1EC" strokeOpacity="0.4" strokeWidth="1" />
        </svg>
      )}
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForBrief,
}) => {
  const [activeId, setActiveId] = useState<ServiceId>('smm');
  const sectionRef = useRef<HTMLElement>(null);

  const activeService =
    CORE_SERVICES.find((s) => s.id === activeId) ?? CORE_SERVICES[0];

  const handleSelect = (id: ServiceId) => {
    setActiveId(id);
    scrollTelemetry.activeService = id;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-row-anim', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 lg:py-32 px-5 sm:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="font-mono text-xs tracking-[0.22em] uppercase text-[#DF542B] mb-3">
              Capabilities Index // 01 - 05
            </div>
            <h2 className="font-display text-[clamp(1.75rem,6.5vw,3.75rem)] font-extrabold uppercase tracking-[-0.03em] text-[#F4F1EC] leading-[0.96]">
              Full-Stack Digital
              <br />
              Execution
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#9B958E] leading-relaxed">
            Every channel engineered as a unified revenue system across social, paid acquisition, organic search, conversion copy, and web development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 border-t border-white/[0.08]">
            {CORE_SERVICES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onMouseEnter={() => handleSelect(service.id)}
                  onClick={() => handleSelect(service.id)}
                  className={`service-row-anim w-full text-left py-4 sm:py-6 border-b border-white/[0.08] flex items-center justify-between gap-4 transition-colors ${
                    isActive ? 'text-[#F4F1EC]' : 'text-[#9B958E] hover:text-[#F4F1EC]'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-5">
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-[#DF542B]' : 'text-[#9B958E]/60'
                      }`}
                    >
                      {service.index}
                    </span>
                    <div>
                      <div className="font-display text-xl sm:text-3xl font-extrabold uppercase tracking-tight">
                        {service.shortTitle}
                      </div>
                      <div className="text-xs text-[#9B958E] mt-1">{service.title}</div>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isActive
                        ? 'text-[#DF542B] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#9B958E]/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <Tilt3DCard
              maxTilt={5}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121112] lg:bg-[#121112]/90 lg:backdrop-blur-xl p-6 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#DF542B]/70 to-transparent" />
              <ServiceBlueprintGraphic id={activeService.id} />

              <div
                style={{ transform: 'translateZ(22px)' }}
                className="relative z-10 flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/[0.08]"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#DF542B]">
                    {activeService.index} · {activeService.shortTitle}
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#F4F1EC] mt-1.5">
                    {activeService.title}
                  </h3>
                </div>

                <div className="text-left sm:text-right">
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#DF542B] leading-none">
                    {activeService.outcomeStat}
                  </div>
                  <div className="text-xs text-[#9B958E] mt-1">
                    {activeService.outcomeLabel}
                  </div>
                </div>
              </div>

              <div style={{ transform: 'translateZ(30px)' }} className="relative z-10 py-7 space-y-6">
                <p className="text-base sm:text-lg text-[#F4F1EC] font-medium leading-snug">
                  {activeService.tagline}
                </p>

                <p className="text-sm sm:text-base text-[#9B958E] leading-relaxed">
                  {activeService.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#F4F1EC]/90 py-1.5"
                    >
                      <Check className="w-4 h-4 text-[#DF542B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{ transform: 'translateZ(24px)' }}
                className="relative z-10 pt-6 border-t border-white/[0.08] flex items-center justify-end"
              >
                <button
                  type="button"
                  onClick={() => onSelectServiceForBrief(activeService.shortTitle)}
                  className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#DF542B] hover:bg-[#F26438] text-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] transition-colors shadow-[0_10px_28px_rgba(223,84,43,0.3)]"
                >
                  <span>Scope {activeService.shortTitle}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
};

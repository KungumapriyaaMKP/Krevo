import React, { Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Instagram } from 'lucide-react';
import { AGENCY_INFO } from '../data/brand';
import { HeroCanvas3D } from './three/HeroCanvas3D';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgWatermarkRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const isFinePointer = useRef(false);

  useEffect(() => {
    isFinePointer.current = window.matchMedia('(pointer: fine)').matches;

    const ctx = gsap.context(() => {
      gsap.from('.hero-line-mask', {
        yPercent: 115,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power4.out',
        delay: 0.25,
      });

      gsap.from('.hero-reveal-item', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.35,
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (contentRef.current) {
          gsap.to(contentRef.current, {
            yPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        }

        if (bgWatermarkRef.current) {
          gsap.to(bgWatermarkRef.current, {
            yPercent: -22,
            xPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.85,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isFinePointer.current || !sectionRef.current || !spotlightRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.background = `radial-gradient(640px circle at ${x}px ${y}px, rgba(223, 84, 43, 0.09), transparent 65%)`;
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 px-5 sm:px-10 overflow-hidden studio-grid"
    >
      {/* Interactive cursor-following grid illumination (desktop fine pointer) */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
      />

      {/* Whisper-subtle depth watermark */}
      <div
        ref={bgWatermarkRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 select-none overflow-hidden whitespace-nowrap opacity-[0.035]"
      >
        <div className="font-display text-[21vw] font-extrabold uppercase leading-none tracking-[-0.05em] text-[#F4F1EC]">
          KREVO MEDIA
        </div>
      </div>

      {/* Desktop: Full-bleed edge-to-edge 3D stage; Mobile: dedicated clean stage below headline */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto flex flex-col lg:block pointer-events-none">
        <div ref={contentRef} className="w-full lg:max-w-[50%] flex flex-col items-start pointer-events-auto">
          <div className="hero-reveal-item text-[11px] sm:text-xs font-mono tracking-[0.2em] uppercase text-[#9B958E] mb-4 sm:mb-5">
            Digital Marketing Agency
          </div>

          <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(2.35rem,8.8vw,5.1rem)] lg:text-[clamp(3.6rem,5.9vw,5.75rem)] text-[#F4F1EC] mb-5 sm:mb-6">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-mask block">BRAND.</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-mask block text-[#DF542B]">GROW.</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-mask block">ENGAGE.</span>
            </span>
          </h1>

          <div className="hero-reveal-item flex flex-wrap items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6 text-xs sm:text-sm font-medium text-[#F4F1EC]/90">
            <span>Branding</span>
            <span className="text-[#DF542B]">•</span>
            <span>Promotion</span>
            <span className="text-[#DF542B]">•</span>
            <span>Marketing</span>
          </div>

          <p className="hero-reveal-item max-w-md text-xs sm:text-sm text-[#A39E98] leading-relaxed mb-6 sm:mb-7">
            We build measurable growth engines uniting{' '}
            <span className="text-[#F4F1EC]">
              SMM, Performance Ads, SEO, Content Writing, and Website Development
            </span>{' '}
            for modern brands.
          </p>

          <div className="hero-reveal-item flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#DF542B] hover:bg-[#F26438] text-white px-5 py-2.5 min-h-[42px] text-xs font-semibold transition-all duration-300"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-white/15 bg-[#0A090A]/60 hover:border-white/40 text-[#F4F1EC] px-5 py-2.5 min-h-[42px] text-xs font-medium transition-colors"
            >
              <span>Explore Services</span>
              <ArrowDownRight className="w-3.5 h-3.5 text-[#DF542B]" />
            </button>

            <a
              href={AGENCY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 min-h-[40px] text-xs font-medium text-[#9B958E] hover:text-[#DF542B] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#DF542B]" />
              <span>{AGENCY_INFO.instagramHandle}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Responsive 3D Canvas: clean standalone box on mobile (<lg), full-bleed on desktop (lg+) */}
      <div className="mt-4 lg:mt-0 lg:contents pointer-events-auto">
        <Suspense
          fallback={
            <div className="w-full h-[290px] sm:h-[360px] lg:hidden bg-[#0A090A]" />
          }
        >
          <HeroCanvas3D />
        </Suspense>
      </div>

      {/* Desktop readability gradient */}
      <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#0A090A]/92 via-[#0A090A]/50 to-transparent z-[5]" />

      {/* Bottom Service Strip */}
      <div className="relative z-10 max-w-7xl w-full mx-auto pt-6 sm:pt-8 mt-4 sm:mt-8 border-t border-white/[0.08] flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2 text-[11px] sm:text-xs font-medium text-[#9B958E] pointer-events-none">
        <span>SMM</span>
        <span>Ads</span>
        <span>SEO</span>
        <span>Content Writing</span>
        <span>Website Development</span>
      </div>
    </section>
  );
};

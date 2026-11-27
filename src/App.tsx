import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VelocityMarquee } from './components/VelocityMarquee';
import { PillarsSection } from './components/PillarsSection';
import { scrollTelemetry } from './utils/scrollStore';

// Code-split below-the-fold sections for instant initial load & parse
const ParallaxManifesto = lazy(() =>
  import('./components/ParallaxManifesto').then((m) => ({ default: m.ParallaxManifesto }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  useEffect(() => {
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    // Use native hardware momentum scrolling on touchscreens (zero JS scroll latency),
    // and ultra-snappy Lenis on desktop mouse/trackpads
    if (!isCoarsePointer) {
      lenis = new Lenis({
        duration: 0.72,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', (e: { progress: number; velocity: number }) => {
        scrollTelemetry.progress = e.progress || 0;
        scrollTelemetry.velocity = e.velocity || 0;
        ScrollTrigger.update();
      });

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    } else {
      const onNativeScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        scrollTelemetry.progress = max > 0 ? window.scrollY / max : 0;
        ScrollTrigger.update();
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    const onPointerMove = (e: PointerEvent) => {
      scrollTelemetry.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollTelemetry.mouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    if (isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      if (isFinePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      if (tick) {
        gsap.ticker.remove(tick);
      }
      lenis?.destroy();
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleScopeService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="relative min-h-screen bg-[#0A090A] text-[#F4F1EC]">
      <Preloader />
      <Navbar onNavigate={scrollToSection} />

      <main className="relative z-10">
        <HeroSection onNavigate={scrollToSection} />
        <VelocityMarquee />
        <PillarsSection />

        <Suspense fallback={<div className="min-h-[400px]" />}>
          <ParallaxManifesto />
          <ServicesSection onSelectServiceForBrief={handleScopeService} />
          <ProcessSection />
          <ContactSection preselectedService={preselectedService} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer onNavigate={scrollToSection} />
      </Suspense>
    </div>
  );
}

export default App;

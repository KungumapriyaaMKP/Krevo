import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { KrevoLockup } from './KrevoLogo';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { index: '01', label: 'Pillars', id: 'pillars' },
  { index: '02', label: 'Services', id: 'services' },
  { index: '03', label: 'Process', id: 'process' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafPending = false;
    const checkOrder = ['contact', 'process', 'services', 'pillars', 'hero'];

    const updateNav = () => {
      rafPending = false;
      const y = window.scrollY;
      setScrolled(y > 32);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min((y / max) * 100, 100) : 0);

      const offset = y + window.innerHeight * 0.35;
      for (const id of checkOrder) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          setActiveId(id);
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateNav);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateNav();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A090A]/85 backdrop-blur-2xl border-b border-white/[0.08] py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#0A090A]/80 to-transparent py-4'
      }`}
    >
      {/* Glowing Scroll Progress Laser */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-[#DF542B] shadow-[0_0_12px_rgba(223,84,43,0.8)] transition-all duration-75"
        style={{ width: `${progress}%` }}
      />

      <div className="w-full px-4 sm:px-6 flex items-center justify-between">
        {/* Left Edge: Krevo Logo */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="text-left focus:outline-none transition-transform duration-300 hover:scale-[1.02]"
        >
          <KrevoLockup variant="dark" size="sm" />
        </button>

        {/* Center Architectural Glass Dock with Scroll-Spy & Kinetic Text Roll */}
        <nav className="hidden md:flex items-center gap-1 rounded-[4px] border border-white/[0.1] bg-[#121112]/75 backdrop-blur-xl p-1 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`group relative flex items-center gap-2 rounded-[3px] px-4 py-1.5 text-xs font-medium tracking-[0.06em] uppercase transition-all duration-300 ${
                  isActive
                    ? 'bg-white/[0.08] text-[#F4F1EC]'
                    : 'text-[#9B958E] hover:text-[#F4F1EC] hover:bg-white/[0.04]'
                }`}
              >
                <span
                  className={`font-mono text-[10px] transition-colors ${
                    isActive ? 'text-[#DF542B]' : 'text-[#9B958E]/60 group-hover:text-[#DF542B]'
                  }`}
                >
                  {item.index}
                </span>

                {/* Kinetic Roll Label */}
                <span className="relative h-4 overflow-hidden inline-flex flex-col leading-4">
                  <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    {item.label}
                  </span>
                  <span className="block text-[#F4F1EC] transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    {item.label}
                  </span>
                </span>

                {/* Active Bottom Accent Indicator */}
                <span
                  className={`absolute bottom-0 left-2 right-2 h-[1.5px] bg-[#DF542B] transition-transform duration-300 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Edge: Sharp Architectural CTA with Sheen */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="group relative overflow-hidden hidden sm:inline-flex items-center gap-2 rounded-[4px] bg-[#DF542B] hover:bg-[#F26438] text-white px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase transition-all duration-300 shadow-[0_6px_22px_rgba(223,84,43,0.3)] hover:shadow-[0_8px_28px_rgba(223,84,43,0.5)]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <span className="relative z-10">Start a Project</span>
            <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-[4px] border border-white/15 bg-[#121112] text-[#F4F1EC]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0A090A]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6 flex flex-col gap-3">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="text-left py-2.5 flex items-center gap-3 text-base font-display font-semibold text-[#F4F1EC] border-b border-white/5"
            >
              <span className="font-mono text-xs text-[#DF542B]">{item.index}</span>
              <span>{item.label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="mt-2 w-full rounded-[4px] bg-[#DF542B] text-white py-3 text-sm font-semibold uppercase tracking-wide"
          >
            Start a Project
          </button>
        </div>
      )}
    </header>
  );
};

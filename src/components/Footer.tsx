import React from 'react';
import { ArrowUp, ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';
import { AGENCY_INFO } from '@/data/brand';
import { KrevoLockup } from '@/components/KrevoLogo';
import { CrowdCanvas } from '@/components/ui/skiper39';

interface FooterProps {
  onNavigate: (id: string) => void;
}

const CROWD_SPRITE_URL =
  'https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png';

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 bg-[#0A090A] border-t border-white/[0.08] pt-16 overflow-hidden">
      {/* Top Studio Columns: Balanced Left / Center / Right */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pb-14 items-start">
          {/* Left: Brand Lockup & Summary */}
          <div className="lg:justify-self-start space-y-4 max-w-xs">
            <KrevoLockup variant="dark" size="lg" showSubtitle />
            <div className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#F4F1EC] pt-1">
              {AGENCY_INFO.tagline}
            </div>
            <p className="font-mono text-xs text-[#9B958E] leading-relaxed">
              Full-spectrum digital marketing agency crafting brand identities, promotional campaigns, and high-converting digital experiences.
            </p>
          </div>

          {/* Center: Core Pillars & Services Paired Evenly */}
          <div className="lg:justify-self-center flex flex-wrap gap-14 sm:gap-20">
            <div className="space-y-3.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF542B]">
                Core Pillars
              </div>
              <ul className="space-y-2.5 font-mono text-xs text-[#F4F1EC]/80">
                <li>Branding</li>
                <li>Promotion</li>
                <li>Marketing</li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF542B]">
                Services
              </div>
              <ul className="space-y-2.5 font-mono text-xs text-[#F4F1EC]/80">
                <li>SMM</li>
                <li>Ads</li>
                <li>SEO</li>
                <li>Content Writing</li>
                <li>Website Development</li>
              </ul>
            </div>
          </div>

          {/* Right: Connect & Action */}
          <div className="lg:justify-self-end flex flex-col lg:items-end lg:text-right space-y-3.5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF542B]">
              Connect
            </div>

            <a
              href={AGENCY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F1EC]/85 hover:text-[#DF542B] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#DF542B] shrink-0" />
              <span>{AGENCY_INFO.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <div className="flex items-start lg:justify-end gap-2 font-mono text-xs text-[#9B958E]">
              <Phone className="w-3.5 h-3.5 text-[#DF542B] shrink-0 mt-0.5" />
              <div className="flex flex-col space-y-1 tabular-nums">
                {AGENCY_INFO.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:+91${phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#DF542B] transition-colors"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center lg:justify-end gap-2 font-mono text-xs text-[#9B958E]">
              <MapPin className="w-3.5 h-3.5 text-[#DF542B] shrink-0" />
              <span>{AGENCY_INFO.location}</span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('hero')}
                className="inline-flex items-center gap-2 rounded-[4px] border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F1EC] hover:border-[#DF542B] hover:text-[#DF542B] transition-colors"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Integrated CrowdCanvas Footer Stage (Light Bone Surface for crisp ink figures) */}
      <div className="relative w-full bg-[#F4F1EC] text-[#1A1819] border-t border-black/10">
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 pt-8 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 z-10 pointer-events-none">
          <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1819]">
            Every brand moves a crowd.
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#5A5550]">
            Brand • Grow • Engage
          </div>
        </div>

        <div className="relative h-[260px] sm:h-[380px] lg:h-[440px] w-full overflow-hidden">
          <CrowdCanvas
            src={CROWD_SPRITE_URL}
            rows={15}
            cols={7}
            className="absolute inset-0 h-full w-full"
          />
        </div>

        <div className="border-t border-[#1A1819]/10 bg-[#F4F1EC]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-center text-center font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#5A5550]">
            <span>© 2026 Krevo Media. Digital Marketing Agency. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

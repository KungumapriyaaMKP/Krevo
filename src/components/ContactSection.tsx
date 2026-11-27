import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, MapPin, Phone, Send } from 'lucide-react';
import { AGENCY_INFO } from '../data/brand';

const CAPABILITY_OPTIONS = [
  'Branding',
  'Promotion',
  'SMM',
  'Ads',
  'SEO',
  'Content Writing',
  'Website Development',
];

interface ContactSectionProps {
  preselectedService: string | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Branding',
    'SMM',
  ]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string>('');

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
    }
  }, [preselectedService]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    const code = `KM-${Math.floor(1000 + Math.random() * 9000)}`;
    const servicesText =
      selectedServices.length > 0 ? selectedServices.join(', ') : 'Digital Growth';
    const messageLines = [
      `Hi Krevo Media,`,
      `Ref: ${code}`,
      `Name: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      `Services: ${servicesText}`,
      notes.trim() ? `Brief: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${encodeURIComponent(messageLines)}`;
    setWhatsappUrl(url);
    setSubmittedRef(code);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-32 px-6 sm:px-10 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Agency Summary & Direct Contact */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="font-mono text-xs tracking-[0.18em] uppercase text-[#DF542B] mb-3">
              Start a Project
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F1EC] leading-[1.08] mb-5">
              Ready to build your next growth era?
            </h2>
            <p className="text-sm sm:text-base text-[#9B958E] leading-relaxed">
              Tell us what you need. Our team responds within one business day.
            </p>
          </div>

          <div className="rounded-md border border-white/[0.08] bg-[#121112] px-6 py-5 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3.5">
              <Phone className="w-4 h-4 text-[#DF542B] shrink-0" />
              <div className="flex flex-col text-sm font-medium text-[#F4F1EC] leading-snug">
                {AGENCY_INFO.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:+91${phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#DF542B] transition-colors tabular-nums"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="h-9 w-[1px] bg-[#DF542B]/60 hidden sm:block" />

            <div className="flex items-center gap-2.5 text-sm font-medium text-[#F4F1EC]">
              <MapPin className="w-4 h-4 text-[#DF542B] shrink-0" />
              <span>{AGENCY_INFO.location}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Minimal Essential Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-md border border-white/15 bg-[#181618] p-6 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
            <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#DF542B]/80 to-transparent" />
            {submittedRef ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-12 h-12 rounded-[4px] bg-[#DF542B]/15 border border-[#DF542B] flex items-center justify-center mx-auto text-[#DF542B]">
                  <Check className="w-6 h-6" />
                </div>

                <div className="font-mono text-xs tracking-[0.16em] uppercase text-[#DF542B]">
                  Reference {submittedRef}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                  Ready to Send on WhatsApp
                </h3>

                <p className="max-w-md mx-auto text-sm text-[#9B958E] leading-relaxed">
                  Thank you, <span className="text-[#F4F1EC] font-medium">{name}</span>. Your brief for{' '}
                  <span className="text-[#F4F1EC]">
                    {selectedServices.length > 0 ? selectedServices.join(', ') : 'Digital Growth'}
                  </span>{' '}
                  is pre-filled for WhatsApp (+91 93440 34026).
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#DF542B] hover:bg-[#F26438] text-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wide transition-colors"
                  >
                    <span>Open WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={AGENCY_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-white/20 hover:border-[#DF542B] text-[#F4F1EC] px-5 py-2.5 font-mono text-xs font-medium transition-colors"
                  >
                    <span>{AGENCY_INFO.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="rounded-[4px] border border-white/15 px-4 py-2.5 font-mono text-xs font-medium text-[#9B958E] hover:text-[#F4F1EC] hover:border-white/35 transition-colors"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4F1EC] mb-3">
                    Services Needed
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CAPABILITY_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`rounded-[4px] px-3.5 py-2 font-mono text-xs font-medium tracking-wide transition-all border ${
                            active
                              ? 'bg-[#DF542B] border-[#DF542B] text-white shadow-[0_6px_18px_rgba(223,84,43,0.35)]'
                              : 'bg-white/[0.06] border-white/20 text-[#F4F1EC]/85 hover:border-white/45 hover:text-white'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="brief-name" className="block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4F1EC] mb-2">
                      Your Name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-[4px] border border-white/20 bg-[#100F10] px-4 py-2.5 font-mono text-xs sm:text-sm text-[#F4F1EC] placeholder:text-[#A39E98] focus:border-[#DF542B] focus:bg-[#121011] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="brief-contact" className="block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4F1EC] mb-2">
                      Email or Phone *
                    </label>
                    <input
                      id="brief-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="you@company.com or +91 ..."
                      className="w-full rounded-[4px] border border-white/20 bg-[#100F10] px-4 py-2.5 font-mono text-xs sm:text-sm text-[#F4F1EC] placeholder:text-[#A39E98] focus:border-[#DF542B] focus:bg-[#121011] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="brief-notes" className="block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4F1EC] mb-2">
                    Project Brief
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly share your goals or timeline..."
                    className="w-full rounded-[4px] border border-white/20 bg-[#100F10] px-4 py-2.5 font-mono text-xs sm:text-sm text-[#F4F1EC] placeholder:text-[#A39E98] focus:border-[#DF542B] focus:bg-[#121011] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#DF542B] hover:bg-[#F26438] text-white py-3.5 px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all shadow-[0_8px_24px_rgba(223,84,43,0.35)] hover:shadow-[0_10px_30px_rgba(223,84,43,0.5)]"
                >
                  <span>Send Inquiry</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

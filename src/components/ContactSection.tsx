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
    setSubmittedRef(code);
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
          <div className="rounded-md border border-white/[0.08] bg-[#121112] p-6 sm:p-8">
            {submittedRef ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-12 h-12 rounded-[4px] bg-[#DF542B]/15 border border-[#DF542B] flex items-center justify-center mx-auto text-[#DF542B]">
                  <Check className="w-6 h-6" />
                </div>

                <div className="font-mono text-xs tracking-[0.16em] uppercase text-[#DF542B]">
                  Reference {submittedRef}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EC]">
                  Inquiry Received
                </h3>

                <p className="max-w-md mx-auto text-sm text-[#9B958E] leading-relaxed">
                  Thank you, <span className="text-[#F4F1EC] font-medium">{name}</span>. Your brief for{' '}
                  <span className="text-[#F4F1EC]">
                    {selectedServices.length > 0 ? selectedServices.join(', ') : 'Digital Growth'}
                  </span>{' '}
                  has been logged.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={AGENCY_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#DF542B] hover:bg-[#F26438] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
                  >
                    <span>Message {AGENCY_INFO.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="rounded-[4px] border border-white/15 px-5 py-2.5 text-xs font-medium text-[#F4F1EC] hover:border-white/35 transition-colors"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-medium text-[#9B958E] mb-3">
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
                          className={`rounded-[4px] px-3.5 py-2 text-xs font-medium transition-colors border ${
                            active
                              ? 'bg-[#DF542B]/15 border-[#DF542B] text-[#F4F1EC]'
                              : 'bg-[#0A090A]/60 border-white/10 text-[#9B958E] hover:border-white/25 hover:text-[#F4F1EC]'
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
                    <label htmlFor="brief-name" className="block text-xs font-medium text-[#9B958E] mb-2">
                      Your Name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-[4px] border border-white/10 bg-[#0A090A] px-4 py-2.5 text-sm text-[#F4F1EC] placeholder:text-[#5A5550] focus:border-[#DF542B] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="brief-contact" className="block text-xs font-medium text-[#9B958E] mb-2">
                      Email or Phone *
                    </label>
                    <input
                      id="brief-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="you@company.com or +91 ..."
                      className="w-full rounded-[4px] border border-white/10 bg-[#0A090A] px-4 py-2.5 text-sm text-[#F4F1EC] placeholder:text-[#5A5550] focus:border-[#DF542B] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="brief-notes" className="block text-xs font-medium text-[#9B958E] mb-2">
                    Project Brief
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly share your goals or timeline..."
                    className="w-full rounded-[4px] border border-white/10 bg-[#0A090A] px-4 py-2.5 text-sm text-[#F4F1EC] placeholder:text-[#5A5550] focus:border-[#DF542B] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#DF542B] hover:bg-[#F26438] text-white py-3 px-6 text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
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

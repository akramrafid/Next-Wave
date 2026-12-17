import React from 'react';
import Link from 'next/link';
import { ArrowUpRightIcon } from './Icons';
import { CLIENT_LOGOS, FOUNDER_EXPERIENCE_LOGOS, clientLogoSrc, clientLogoStyle } from '../data/clientLogosData';

const MOBILE_LOGO_ROWS = [
  { items: CLIENT_LOGOS.slice(0, 17), trackClass: 'clients-marquee-ltr' },
  { items: CLIENT_LOGOS.slice(17), trackClass: 'clients-marquee-ltr-slow' },
];

function ClientLogoImage({ logo, blendMultiply = false }) {
  return (
    <img
      src={clientLogoSrc(logo.name)}
      alt={logo.alt}
      style={clientLogoStyle(logo)}
      className={`object-contain shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 motion-reduce:transition-none motion-reduce:transform-none ${logo.roundedBadge ? 'rounded-[2px]' : ''} ${blendMultiply ? 'mix-blend-multiply' : ''}`.trim()}
      loading="lazy"
      decoding="async"
    />
  );
}

function PartnerCtaLink({ className = '' }) {
  return (
    <Link
      href="/contact"
      className={`h-24 sm:h-28 px-6 flex items-center justify-between gap-4 bg-[#F7F7F7] hover:bg-[#262626] text-[#262626] hover:text-white transition-colors duration-150 group ${className}`.trim()}
    >
      <div>
        <span className="block font-poppins font-semibold text-sm sm:text-base tracking-[-0.01em]">
          Your Brand Next
        </span>
        <span className="block font-sans text-xs text-[#076C96] group-hover:text-[#0E9ED9] mt-0.5 transition-colors">
          Partner with Next Wave →
        </span>
      </div>
      <ArrowUpRightIcon size={18} className="text-[#076C96] group-hover:text-white transition-colors shrink-0" />
    </Link>
  );
}

const Clients = () => {
  return (
    <section id="clients" className="bg-white text-[#262626] w-full py-20 md:py-28 relative border-b border-[#CCCCCC]">
      <div className="max-w-[1560px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section 1: NextWave Clients & Partners */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-poppins font-semibold tracking-[-0.02em] text-[#262626]">
              Clients &amp; Partners
            </h2>
            <p className="text-[#262626]/75 text-sm sm:text-base max-w-[44ch] font-sans leading-relaxed [text-wrap:pretty]">
              Building long-term enterprise and brand partnerships through strategic clarity, distinct creative and disciplined execution.
            </p>
          </div>

          {/* Phone-Only Automatic Left-to-Right Logo Marquee (< 640px) */}
          <div className="sm:hidden border border-[#CCCCCC] bg-white">
            <div className="divide-y divide-[#CCCCCC]">
              {MOBILE_LOGO_ROWS.map((row, rowIdx) => (
                <div key={rowIdx} className="relative overflow-hidden bg-white">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white via-white/80 to-transparent z-10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white via-white/80 to-transparent z-10"
                  />

                  <div className={row.trackClass}>
                    {[0, 1].map((dup) => (
                      <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
                        {row.items.map((logo) => (
                          <div
                            key={`${dup}-${logo.name}`}
                            title={logo.alt}
                            className="group w-[164px] h-28 px-3 flex items-center justify-center overflow-hidden shrink-0 border-r border-[#CCCCCC] bg-white"
                          >
                            <ClientLogoImage logo={logo} />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <PartnerCtaLink className="border-t border-[#CCCCCC]" />
          </div>

          {/* Tablet & Desktop Static Swiss Identity Matrix (>= 640px: 34 logos + 2-col terminal cell = 36 slots) */}
          <div className="hidden sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 border-t border-l border-[#CCCCCC]">
            {CLIENT_LOGOS.map((logo) => (
              <div
                key={logo.name}
                title={logo.alt}
                className="group h-28 px-3 flex items-center justify-center overflow-hidden border-r border-b border-[#CCCCCC] bg-white"
              >
                <ClientLogoImage logo={logo} />
              </div>
            ))}

            <PartnerCtaLink className="col-span-2 border-r border-b border-[#CCCCCC]" />
          </div>
        </div>

        {/* Section 2: Distinct Founder Professional Experience (BSRM spans 2 cols on mobile -> 0 orphans at 2 and 5 cols) */}
        <div className="pt-14 border-t border-[#CCCCCC]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div>
              <h3 className="text-2xl sm:text-3xl font-poppins font-semibold text-[#262626] tracking-[-0.02em] mb-2">
                Selected Professional Experience
              </h3>
              <p className="text-sm text-[#262626]/75 font-sans max-w-[54ch] leading-relaxed">
                Selected brands and organisations associated with Abdullah Al Kaisar’s executive background prior to founding NextWave 360 Solutions.
              </p>
            </div>

            <p className="bg-[#F7F7F7] px-5 py-4 max-w-lg text-xs text-[#262626]/85 font-sans leading-relaxed border border-[#CCCCCC]">
              Attribution note: Selected organisations associated with our Founder’s previous professional background are presented separately and are not represented as NextWave clients.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 border-t border-l border-[#CCCCCC]">
            {FOUNDER_EXPERIENCE_LOGOS.map((logo) => (
              <div
                key={logo.name}
                title={logo.alt}
                className={`group ${logo.spanTwoOnMobile ? 'col-span-2 md:col-span-1' : ''} bg-white px-3 h-28 border-r border-b border-[#CCCCCC] flex items-center justify-center overflow-hidden`}
              >
                <ClientLogoImage logo={logo} blendMultiply={logo.blendMultiply} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;

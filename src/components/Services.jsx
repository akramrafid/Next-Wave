'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronRightIcon } from './Icons';

const SERVICES_DATA = [
  {
    code: '01',
    name: 'Strategy',
    image: '/services/strategy.jpg',
    imageAlt: 'Next Wave brand strategy studio desk with architectural layouts and growth analytics',
    summary:
      'Clear strategic direction is the foundation of every lasting brand. At Next Wave, our strategists deliver brand strategy, communication planning, campaign design, and media strategy tailored to your commercial goals. We align market insight with disciplined positioning so every initiative builds measurable momentum and long-term competitive advantage.',
  },
  {
    code: '02',
    name: 'Creative & Design',
    image: '/services/creative-design.jpg',
    imageAlt: 'Bespoke luxury packaging systems, brand identity stationery, and azure color swatches',
    summary:
      'We turn strategic thinking into ideas, stories, and visual worlds people remember. Our creative team crafts cohesive brand identities, graphic design, persuasive copywriting, audio-visual direction, content systems, and tactile packaging that elevate how audiences experience your business across every physical and digital touchpoint.',
  },
  {
    code: '03',
    name: 'Digital & Performance',
    image: '/services/digital-performance.jpg',
    imageAlt: 'Modern agency studio display showing luminous blue digital campaign performance curves',
    summary:
      'Connecting brands with modern audiences requires precision across every digital channel. Our specialists drive growth through social media management, targeted paid campaigns, search engine optimization, high-converting web design, and full-funnel performance marketing—turning attention into qualified leads and sustained revenue.',
  },
  {
    code: '04',
    name: 'Production & Activation',
    image: '/services/production-activation.jpg',
    imageAlt: 'Commercial cinema camera rig and softbox studio lighting inside a production stage',
    summary:
      'We bring ambitious concepts to life through studio-grade production and memorable on-ground experiences. From event management and experiential BTL activations to OVC and TVC commercials and commercial photography, our production crews handle creative direction, logistics, and execution seamlessly from concept to launch.',
  },
  {
    code: '05',
    name: 'PR & Communications',
    image: '/services/pr-communications.jpg',
    imageAlt: 'Executive keynote auditorium stage with minimalist glass podium and architectural lighting',
    summary:
      'Trust is built through clarity, consistency, and confidence. Our communications specialists safeguard and strengthen your public standing through corporate affairs, CSR and advocacy programs, proactive reputation management, and rapid crisis communication so your organisation leads every conversation with authority.',
  },
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES_DATA.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((idx + 1) % SERVICES_DATA.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((idx - 1 + SERVICES_DATA.length) % SERVICES_DATA.length);
    }
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 48) {
      setActiveIndex((prev) =>
        deltaX < 0
          ? (prev + 1) % SERVICES_DATA.length
          : (prev - 1 + SERVICES_DATA.length) % SERVICES_DATA.length
      );
    }
  };

  const activeService = SERVICES_DATA[activeIndex];

  return (
    <section
      id="services"
      className="bg-white text-[#262626] w-full py-20 lg:py-24 relative border-b border-[#CCCCCC]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Centered Header: Compact Soft Pill + Single-Line Two-Tone Headline */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 text-center mb-12 lg:mb-14">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F7F7F7] border border-[#CCCCCC]/50 text-[#262626] font-poppins text-xs font-medium">
          Our Services
        </span>

        <h2 className="mt-4 font-poppins font-semibold text-2xl sm:text-3xl tracking-[-0.02em] leading-snug">
          <span className="text-[#666666]">Services Where Our </span>
          <span className="text-[#262626]">360° Marketing Expertise</span>
          <span className="text-[#666666]"> Drives Our </span>
          <span className="text-[#262626]">Partner&apos;s Growth</span>
        </h2>
      </div>

      {/* Full-Bleed-Left 50/50 Showcase Split */}
      <div
        className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Visual Column (Flush Left Edge on Desktop + Centered Horizontal Dash Bars) */}
        <div className="lg:col-span-6 px-6 sm:px-10 lg:px-0">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#091345]">
            {SERVICES_DATA.map((service, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <img
                  key={service.code}
                  src={service.image}
                  alt={service.imageAlt}
                  width={1280}
                  height={720}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-out ${
                    isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
              );
            })}
          </div>

          {/* Centered Horizontal Dash Indicators */}
          <div
            role="tablist"
            aria-label="Next Wave service capabilities"
            className="flex items-center justify-center gap-2 mt-3"
          >
            {SERVICES_DATA.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.code}
                  type="button"
                  role="tab"
                  id={`service-tab-${idx}`}
                  aria-selected={isActive}
                  aria-controls="service-showcase-panel"
                  aria-label={`${service.code} ${service.name}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="group py-3 px-0.5 flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block h-[2.5px] w-7 rounded-full transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#076C96]'
                        : 'bg-[#0E9ED9]/30 group-hover:bg-[#0E9ED9]/65'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Narrative Column (Clean, Uncluttered, Airy Whitespace) */}
        <div
          id="service-showcase-panel"
          role="tabpanel"
          aria-labelledby={`service-tab-${activeIndex}`}
          className="lg:col-span-6 px-6 sm:px-10 lg:pl-14 xl:pl-16 lg:pr-12 xl:pr-20 flex items-center"
        >
          <div key={activeService.code} className="service-panel-enter max-w-[640px] w-full pb-6 lg:pb-8">
            <h3 className="font-poppins font-semibold text-2xl sm:text-3xl tracking-[-0.02em] mb-4 flex items-baseline gap-2.5">
              <span className="text-[#666666]/70 tabular-nums">{activeService.code}</span>
              <span className="text-[#262626]">{activeService.name}</span>
            </h3>

            <p className="font-sans text-sm sm:text-base text-[#666666] leading-relaxed mb-6 [text-wrap:pretty]">
              {activeService.summary}
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0E9ED9]/10 hover:bg-[#076C96] text-[#076C96] hover:text-white font-poppins font-medium text-xs transition-colors duration-200 min-h-[38px]"
            >
              <span>Learn More</span>
              <ChevronRightIcon size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

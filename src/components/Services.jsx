'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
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
  const [slideState, setSlideState] = useState({ current: 0, previous: null, animId: 0 });
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(null);

  const goToIndex = useCallback((nextIdx) => {
    setSlideState((prev) => {
      const normalized = (nextIdx + SERVICES_DATA.length) % SERVICES_DATA.length;
      if (normalized === prev.current) return prev;
      return { current: normalized, previous: prev.current, animId: prev.animId + 1 };
    });
  }, []);

  // Preload all 5 local service visuals once on mount so left-to-right slides never flash
  useEffect(() => {
    SERVICES_DATA.slice(1).forEach((item) => {
      const img = new window.Image();
      img.src = item.image;
    });
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setSlideState((prev) => ({
        current: (prev.current + 1) % SERVICES_DATA.length,
        previous: prev.current,
        animId: prev.animId + 1,
      }));
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      goToIndex(idx + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      goToIndex(idx - 1);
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
      goToIndex(deltaX > 0 ? slideState.current + 1 : slideState.current - 1);
    }
  };

  const activeService = SERVICES_DATA[slideState.current];
  const previousService =
    slideState.previous !== null ? SERVICES_DATA[slideState.previous] : null;

  return (
    <section
      id="services"
      className="bg-white text-[#262626] w-full py-20 lg:py-24 relative border-b border-[#CCCCCC]"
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

      {/* Full-Bleed-Left 50/50 Showcase Split with Automatic Left-to-Right Slide */}
      <div
        className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Visual Column (Flush Left Edge on Desktop + Centered Horizontal Dash Bars) */}
        <div className="lg:col-span-6 px-6 sm:px-10 lg:px-0">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#091345]">
            {previousService && (
              <img
                key={`out-${slideState.animId}`}
                src={previousService.image}
                alt=""
                aria-hidden="true"
                width={1280}
                height={720}
                className="service-slide-out-right absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
              />
            )}
            <img
              key={`in-${slideState.animId}`}
              src={activeService.image}
              alt={activeService.imageAlt}
              width={1280}
              height={720}
              loading="eager"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-center z-10 ${
                previousService ? 'service-slide-in-ltr' : ''
              }`}
            />
          </div>

          {/* Centered Horizontal Dash Indicators */}
          <div
            role="tablist"
            aria-label="Next Wave service capabilities"
            className="flex items-center justify-center gap-2 mt-3"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {SERVICES_DATA.map((service, idx) => {
              const isActive = idx === slideState.current;
              return (
                <button
                  key={service.code}
                  type="button"
                  role="tab"
                  id={`service-tab-${idx}`}
                  aria-selected={isActive}
                  aria-controls="service-showcase-panel"
                  aria-label={`${service.code} ${service.name}`}
                  onClick={() => goToIndex(idx)}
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

        {/* Right Narrative Column (Synchronized Left-to-Right Slide) */}
        <div
          id="service-showcase-panel"
          role="tabpanel"
          aria-labelledby={`service-tab-${slideState.current}`}
          className="lg:col-span-6 px-6 sm:px-10 lg:pl-14 xl:pl-16 lg:pr-12 xl:pr-20 flex items-center overflow-hidden"
        >
          <div
            key={`text-${slideState.animId}`}
            className={`max-w-[640px] w-full pb-6 lg:pb-8 ${
              previousService ? 'service-text-in-ltr' : ''
            }`}
          >
            <h3 className="font-poppins font-semibold text-2xl sm:text-3xl tracking-[-0.02em] mb-4 flex items-baseline gap-2.5">
              <span className="text-[#666666]/70 tabular-nums">{activeService.code}</span>
              <span className="text-[#262626]">{activeService.name}</span>
            </h3>

            <p className="font-sans text-sm sm:text-base text-[#666666] leading-relaxed mb-6 [text-wrap:pretty]">
              {activeService.summary}
            </p>

            <Link
              href="/contact"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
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

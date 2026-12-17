'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRightIcon } from './Icons';
import { BrandWaveOutline } from './BrandWatermark';

const ANIMATED_SERVICES = [
  'Brand Strategy',
  'Creative & Design',
  'Digital & Performance Marketing',
  'Brand Identity & Packaging',
  'Social Media & Paid Campaigns',
  'SEO & Web Design',
  'OVC, TVC & Audio-Visual',
  'Event Management & Activation',
  'PR & Corporate Communications',
  '360° Marketing Solutions',
];

const Hero = () => {
  const containerRef = useRef(null);
  const [serviceIndex, setServiceIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(ANIMATED_SERVICES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 12,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const currentWord = ANIMATED_SERVICES[serviceIndex];

    if (!hasStarted) {
      const startTimer = setTimeout(() => {
        setHasStarted(true);
        setIsDeleting(true);
      }, 1500);
      return () => clearTimeout(startTimer);
    }

    if (!isDeleting && displayedText === currentWord) {
      const holdTimer = setTimeout(() => setIsDeleting(true), 1600);
      return () => clearTimeout(holdTimer);
    }

    if (isDeleting && displayedText === '') {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setServiceIndex((prev) => (prev + 1) % ANIMATED_SERVICES.length);
      }, 220);
      return () => clearTimeout(nextTimer);
    }

    const stepTimer = setTimeout(
      () => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentWord.slice(0, Math.max(0, prev.length - 1))
            : currentWord.slice(0, prev.length + 1)
        );
      },
      isDeleting ? 28 : 54
    );

    return () => clearTimeout(stepTimer);
  }, [serviceIndex, displayedText, isDeleting, hasStarted]);

  return (
    <section
      ref={containerRef}
      className="bg-nw-gradient text-white w-full pt-[100px] relative overflow-hidden flex flex-col justify-between border-b border-[#CCCCCC]"
    >
      {/* Signature Brand Guide Outline Watermark (mobile/phone only) */}
      <BrandWaveOutline
        className="md:hidden pointer-events-none select-none absolute -right-16 top-16 w-[420px] sm:w-[560px] h-[420px] sm:h-[560px] text-white"
        strokeOpacity={0.2}
      />

      {/* Main Architectural Full-Width Hero Frame */}
      <div className="max-w-[1560px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10 w-full">
        <div className="border-x border-white/20">
          <div className="px-7 sm:px-12 lg:px-16 py-20 sm:py-28 lg:py-36 min-h-[560px] sm:min-h-[640px] lg:min-h-[calc(100svh-104px)] flex flex-col items-center justify-center text-center">
            <div className="max-w-5xl mx-auto w-full flex flex-col items-center">
              <h1 className="hero-anim font-poppins font-medium text-[clamp(2.5rem,5.2vw,4.75rem)] tracking-[-0.025em] leading-[1.06] text-white mb-7 [text-wrap:balance]">
                Marketing That Moves Business Forward.
              </h1>

              {/* Next Line: "We provide" + Kinetic Animated Services */}
              <div
                className="hero-anim min-h-[4.25rem] sm:min-h-[3.5rem] lg:min-h-[4rem] mb-9 flex items-center justify-center w-full"
                aria-live="off"
              >
                <p className="font-poppins text-xl sm:text-3xl lg:text-4xl tracking-[-0.015em] leading-snug text-white/85 text-center">
                  <span className="font-normal">We provide </span>
                  <span className="inline font-semibold text-white border-b-2 border-[#0E9ED9] pb-0.5">
                    {displayedText}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hero-caret inline-block align-middle w-[3px] h-[0.92em] ml-1.5 -mt-1 bg-[#0E9ED9]"
                  />
                  <span className="sr-only">
                    Brand Strategy, Creative &amp; Design, Digital &amp; Performance Marketing, Production &amp; Activation, and PR &amp; Communications.
                  </span>
                </p>
              </div>

              {/* Hero CTAs */}
              <div className="hero-anim flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-[#F7F7F7] text-[#262626] px-7 py-3.5 rounded-[2px] font-poppins font-semibold text-xs uppercase tracking-[0.12em] transition-colors duration-150 min-h-[48px]"
                >
                  <span>Say Hello</span>
                  <ArrowUpRightIcon size={16} />
                </Link>

                <a
                  href="#work"
                  className="inline-flex items-center gap-2 border border-white/55 hover:border-white hover:bg-white/10 text-white px-7 py-3.5 rounded-[2px] font-poppins font-medium text-xs uppercase tracking-[0.12em] transition-colors duration-150 min-h-[48px]"
                >
                  <span>Explore Our Work</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

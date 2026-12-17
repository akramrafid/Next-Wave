'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRightIcon, BehanceIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

const BEHANCE_URL = 'https://www.behance.net/nextwavesagency';

const BEHANCE_PROJECTS = [
  {
    id: '253176415',
    embedUrl: 'https://www.behance.net/embed/project/253176415?ilo0=1',
    title: 'Sultan Nur Brand Identity Design',
    coverUrl:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/b56b2e253176415.Y3JvcCwyMDQ0LDE1OTksMTA3Nyww.jpg',
    coverAlt: 'Sultan Nur Brand Identity Design showcase cover by Next Wave',
  },
  {
    id: '253315545',
    embedUrl: 'https://www.behance.net/embed/project/253315545?ilo0=1',
    title: 'Multi-Industry Social Media Design',
    coverUrl:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/382c88253315545.Y3JvcCwyNTU2LDIwMDAsMTc0MCww.jpg',
    coverAlt: 'Multi-Industry Social Media Design campaign grid by Next Wave',
  },
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function FabulaWorkTile({ project, large = false }) {
  return (
    <a
      href={BEHANCE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — View on Next Wave Behance`}
      className="sw-reveal group flex flex-col focus-visible:outline-offset-4"
    >
      <div
        className={`relative w-full overflow-hidden bg-[#F7F7F7] ${
          large ? 'aspect-[404/316] lg:h-full lg:aspect-auto' : 'aspect-[404/316]'
        }`}
      >
        <img
          src={project.coverUrl}
          alt={project.coverAlt}
          width={808}
          height={632}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.035] motion-reduce:transform-none"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <h3 className="font-poppins font-medium text-sm sm:text-base text-[#262626] group-hover:text-[#076C96] transition-colors duration-200 leading-snug">
          {project.title}
        </h3>
        <ArrowUpRightIcon
          size={15}
          className="text-[#076C96] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0 motion-reduce:opacity-100 motion-reduce:transform-none"
        />
      </div>
    </a>
  );
}

/**
 * Renders Behance works in Fabula Branding's alternating mosaic rhythm:
 * - Full 5-project blocks render as 1 large hero tile + 2x2 smaller tiles (alternating sides)
 * - Remaining items (including the current 2 Behance projects) render cleanly in a borderless gallery grid
 */
function FabulaMosaicGrid({ projects }) {
  const fullBlocks = [];
  let cursor = 0;

  while (cursor + 5 <= projects.length) {
    fullBlocks.push({
      lead: projects[cursor],
      quad: projects.slice(cursor + 1, cursor + 5),
      reverse: fullBlocks.length % 2 === 1,
    });
    cursor += 5;
  }

  const remainder = projects.slice(cursor);

  return (
    <div className="space-y-8 lg:space-y-10">
      {fullBlocks.map((block, idx) => (
        <div
          key={`block-${idx}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch"
        >
          <div className={`lg:col-span-6 flex flex-col ${block.reverse ? 'lg:order-2' : ''}`}>
            <FabulaWorkTile project={block.lead} large />
          </div>
          <div
            className={`lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-7 ${
              block.reverse ? 'lg:order-1' : ''
            }`}
          >
            {block.quad.map((item) => (
              <FabulaWorkTile key={item.id} project={item} />
            ))}
          </div>
        </div>
      ))}

      {remainder.length > 0 && (
        <div
          className={`grid grid-cols-1 gap-x-6 lg:gap-x-8 gap-y-10 ${
            remainder.length === 1
              ? 'md:grid-cols-1 max-w-3xl'
              : remainder.length === 2
              ? 'md:grid-cols-2'
              : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {remainder.map((project) => (
            <FabulaWorkTile key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

const SelectedWork = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.sw-reveal', {
        y: 16,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="bg-white text-[#262626] w-full py-20 md:py-28 relative border-b border-[#CCCCCC]"
    >
      <div className="max-w-[1560px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Clean Minimal Gallery Header */}
        <div className="sw-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-semibold tracking-[-0.025em] text-[#262626]">
            Selected Work
          </h2>

          <a
            href={BEHANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group self-start sm:self-auto inline-flex items-center gap-2 text-[#076C96] hover:text-[#262626] font-poppins text-xs font-semibold uppercase tracking-[0.12em] transition-colors min-h-[44px]"
          >
            <BehanceIcon size={17} />
            <span>behance.net/nextwavesagency</span>
            <ArrowUpRightIcon
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Pure Borderless Fabula-Style Behance Gallery */}
        <FabulaMosaicGrid projects={BEHANCE_PROJECTS} />

        {/* Quiet Behance Portfolio Footer Row */}
        <div className="sw-reveal mt-12 pt-6 border-t border-[#CCCCCC]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-sans text-sm text-[#666666]">
            Explore more brand identities and campaign work on our official Behance portfolio.
          </p>

          <a
            href={BEHANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 bg-[#262626] hover:bg-[#076C96] text-white px-6 py-3 rounded-[2px] font-poppins text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-150 min-h-[44px] self-start sm:self-auto"
          >
            <BehanceIcon size={16} />
            <span>View Full Behance Portfolio</span>
            <ArrowUpRightIcon
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;

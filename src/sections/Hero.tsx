import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Word mask reveals — each .reveal-line slides up from overflow-hidden parent
      tl.from('.hero-line', {
        yPercent: 115,
        duration: 1.4,
        ease: 'expo.out',
        stagger: 0.1,
      });

      // Fade in supporting content
      tl.from('.hero-sub', {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
      }, '-=0.6');

      // Scroll indicator
      tl.from('.hero-scroll', {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.4');
    });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-6 lg:px-12 pt-32 pb-24 overflow-hidden"
    >
      {/* Background image — cinematic dark photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=2400&q=80"
          alt=""
          className="w-full h-full object-cover opacity-20"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/30 to-bg" />
      </div>

      {/* Accent glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[120px] z-0 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px]">
        {/* Eyebrow */}
        <div className="overflow-hidden mb-4">
          <p className="hero-sub text-small text-muted tracking-widest uppercase">
            Creative Studio — Est. 2022
          </p>
        </div>

        {/* Main headline — three lines with mask reveals */}
        <h1 className="font-display leading-[0.88] tracking-tightest mb-12">
          <span className="block overflow-hidden">
            <span className="hero-line block text-h2 text-muted font-light italic">
              We build
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block text-display text-fg">
              BRANDS
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block text-display text-fg">
              THAT{' '}
              <span className="text-accent italic">MOVE.</span>
            </span>
          </span>
        </h1>

        {/* Sub content row */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <p className="hero-sub max-w-[48ch] text-body-lg text-muted leading-relaxed text-pretty">
            Aurvana is a full-service creative studio specializing in branding,
            marketing, and building digital presence that turns attention into growth.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="hero-sub group inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-fg font-body font-semibold text-small rounded-full hover:bg-fg transition-all duration-300"
            >
              Start a project
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#work"
              className="hero-sub text-small text-muted hover:text-fg transition-colors duration-200"
            >
              View work ↓
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-micro text-muted/50 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-muted/40 to-transparent" />
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export function Cta() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.cta-line', {
        yPercent: 110,
        duration: 1.4,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 70%',
        },
      });

      gsap.from('.cta-sub', {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: 'power3.out',
        delay: 0.4,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 70%',
        },
      });
    });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      id="contact"
      className="relative px-6 lg:px-12 py-40 overflow-hidden bg-surface"
    >
      {/* Accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/8 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <p className="font-mono text-micro text-muted/60 tracking-widest uppercase mb-12">
          ( Ready? )
        </p>

        <h2 className="font-display leading-[0.88] tracking-tightest mb-16">
          <span className="block overflow-hidden">
            <span className="cta-line block text-display text-fg">LET'S</span>
          </span>
          <span className="block overflow-hidden">
            <span className="cta-line block text-display text-accent italic">BUILD</span>
          </span>
          <span className="block overflow-hidden">
            <span className="cta-line block text-display text-fg">TOGETHER.</span>
          </span>
        </h2>

        <div className="cta-sub flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.a
            href="mailto:hello@aurvanacreative.com"
            whileHover={{ scale: 1.03, boxShadow: '0 0 60px rgba(255, 77, 23, 0.4)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-accent-fg font-body font-semibold text-body rounded-full"
          >
            Start a project →
          </motion.a>
          <a
            href="mailto:hello@aurvanacreative.com"
            className="text-body text-muted hover:text-fg transition-colors duration-200"
          >
            hello@aurvanacreative.com
          </a>
        </div>
      </div>
    </section>
  );
}

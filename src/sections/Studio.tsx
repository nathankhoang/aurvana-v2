import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Studio() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.studio-enter').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
          },
        });
      });

      // Parallax on the image
      gsap.to('.studio-img', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="studio" className="px-6 lg:px-12 py-32">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <p className="studio-enter font-mono text-micro text-muted/60 tracking-widest uppercase mb-16">
          ( Studio )
        </p>

        {/* Editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Pull quote */}
          <div className="studio-enter">
            <blockquote className="font-display text-h1 leading-[1.05] tracking-tighter text-fg text-balance">
              "We don't just make things look good — we make things{' '}
              <em className="text-accent not-italic">work.</em>"
            </blockquote>
          </div>

          {/* Body content */}
          <div className="studio-enter flex flex-col gap-8 pt-4">
            <p className="text-body-lg text-muted leading-relaxed text-pretty">
              Aurvana was born from a frustration with creative agencies that prioritize aesthetics
              over outcomes. We fuse design intelligence with marketing strategy to build brands
              that don't just turn heads — they open wallets.
            </p>
            <p className="text-body text-muted/80 leading-relaxed text-pretty">
              Every client gets a dedicated team, a direct line to decision-makers, and a
              process built around your goals. No layers, no bloat, no excuses.
            </p>

            <div className="flex flex-wrap gap-6 pt-4 border-t border-border">
              {['Remote-first', 'Strategy-led', 'Full-service', 'Results-focused'].map((val) => (
                <span key={val} className="text-small text-accent">
                  ↳ {val}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width image below */}
        <div className="studio-enter overflow-hidden rounded-lg mt-20 h-[50vh]">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=2000&q=80"
            alt="Aurvana studio workspace"
            className="studio-img w-full h-[60vh] object-cover object-center"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

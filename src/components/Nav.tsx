import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Nav() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 'top -80',
      end: 99999,
      onUpdate: (self) => {
        if (ref.current) {
          ref.current.classList.toggle('scrolled', self.scroll() > 80);
        }
      },
    });

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(ref.current, {
        y: -20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 1.8,
      });
    });
  }, { scope: ref });

  return (
    <nav
      ref={ref}
      className="nav fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 py-6 transition-all duration-500"
    >
      <a href="/" className="font-display text-fg text-xl font-bold tracking-tight" aria-label="Aurvana home">
        AURVANA
      </a>

      <div className="flex items-center gap-8">
        <ul className="hidden md:flex items-center gap-8 text-small text-muted">
          {['Work', 'Services', 'Studio'].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-fg transition-colors duration-200"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="px-5 py-2.5 rounded-full border border-fg/20 text-small text-fg hover:bg-fg hover:text-bg transition-all duration-300"
        >
          Start a project
        </a>
      </div>

      <style>{`
        .nav { background: transparent; }
        .nav.scrolled { background: rgba(8, 8, 8, 0.85); backdrop-filter: blur(16px); border-bottom: 1px solid rgba(240, 237, 230, 0.08); }
      `}</style>
    </nav>
  );
}

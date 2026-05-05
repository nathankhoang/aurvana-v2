import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';

interface MarqueeProps {
  items: string[];
  speed?: number;
  reverse?: boolean;
}

export function Marquee({ items, speed = 35, reverse = false }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const track = ref.current?.querySelector('.marquee-track');
      if (!track) return;
      gsap.to(track, {
        xPercent: reverse ? 50 : -50,
        duration: speed,
        ease: 'none',
        repeat: -1,
      });
    });
  }, { scope: ref });

  const doubled = [...items, ...items];

  return (
    <div ref={ref} className="overflow-hidden">
      <div className="marquee-track flex w-max">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 font-display italic text-h2 text-fg/20 whitespace-nowrap select-none"
          >
            {item}
            <span className="text-accent not-italic">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

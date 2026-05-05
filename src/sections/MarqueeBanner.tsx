import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { Marquee } from '@/components/ui/Marquee';

const items = ['Branding', 'Marketing', 'Web Design', 'Strategy', 'Identity', 'Motion'];

export function MarqueeBanner() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(ref.current, {
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 90%',
        },
      });
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="py-16 border-y border-border overflow-hidden">
      <Marquee items={items} speed={40} />
    </div>
  );
}

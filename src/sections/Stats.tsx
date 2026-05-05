import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 48, suffix: '+', label: 'Brands built' },
  { value: 3, suffix: 'M+', label: 'Revenue generated for clients' },
  { value: 12, suffix: '', label: 'Industries served' },
  { value: 100, suffix: '%', label: 'Client retention rate' },
];

export function Stats() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.stat-item').forEach((el, i) => {
        const numEl = el.querySelector('.stat-number');
        const target = stats[i];
        if (!numEl) return;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: target.value,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 80%' },
          onUpdate: () => {
            numEl.textContent =
              target.value >= 100
                ? Math.round(obj.val) + target.suffix
                : obj.val.toFixed(0) + target.suffix;
          },
        });

        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: 'top 82%' },
        });
      });
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="px-6 lg:px-12 py-24 border-y border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="stat-item flex flex-col gap-2">
            <p className="font-display text-h1 leading-none tracking-tighter text-fg">
              <span className="stat-number">0</span>
            </p>
            <p className="text-small text-muted leading-snug">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

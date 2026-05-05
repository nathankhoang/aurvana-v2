import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: '01',
    title: 'Branding',
    description:
      'Logo systems, visual identity, brand guidelines, and the full language that makes your business instantly recognizable and unforgettable.',
    tags: ['Logo Design', 'Identity Systems', 'Brand Voice', 'Style Guides'],
  },
  {
    number: '02',
    title: 'Marketing',
    description:
      'Strategy-led campaigns, content creation, social media management, and paid media that converts attention into measurable growth.',
    tags: ['Content Strategy', 'Social Media', 'Paid Ads', 'Email Marketing'],
  },
  {
    number: '03',
    title: 'Web & Digital',
    description:
      'Award-winning websites, e-commerce, landing pages, and digital experiences engineered to perform as well as they look.',
    tags: ['Web Design', 'Development', 'E-Commerce', 'SEO'],
  },
];

export function Services() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.service-header', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.service-header',
          start: 'top 80%',
        },
      });

      gsap.utils.toArray<HTMLElement>('.service-card').forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
          delay: i * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
          },
        });
      });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="services" className="px-6 lg:px-12 py-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="service-header flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-20 pb-8 border-b border-border">
          <h2 className="font-display text-h1 leading-[1] tracking-tighter text-fg text-balance">
            What we do
          </h2>
          <p className="max-w-[40ch] text-body text-muted leading-relaxed text-pretty">
            Full-service creative support from strategy through execution — everything your brand needs to stand out and scale.
          </p>
        </div>

        {/* Service cards — asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {services.map((service) => (
            <div
              key={service.number}
              className="service-card bg-bg p-10 flex flex-col gap-6 group hover:bg-surface transition-colors duration-500 cursor-default"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-micro text-muted/60">( {service.number} )</span>
                <span className="w-8 h-px bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-3" />
              </div>

              <h3 className="font-display text-h2 leading-[1] tracking-tight text-fg group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-body text-muted leading-relaxed text-pretty flex-1">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-micro text-muted border border-border rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

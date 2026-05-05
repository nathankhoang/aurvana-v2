import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: '01',
    client: 'Meridian Hospitality',
    category: 'Branding / Web',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80',
    color: '#1a1a1a',
  },
  {
    number: '02',
    client: 'Volta Athletics',
    category: 'Identity / Marketing',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1533681904393-9ab6eee7e408?w=1600&q=80',
    color: '#111111',
  },
  {
    number: '03',
    client: 'Ōra Wellness',
    category: 'Web / E-Commerce',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=1600&q=80',
    color: '#0f0f0f',
  },
];

export function Work() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Pinned scroll-scrub — cycle through projects as user scrolls
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.work-pin',
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 1,
        },
      });

      const cards = gsap.utils.toArray<HTMLElement>('.work-card');
      const infos = gsap.utils.toArray<HTMLElement>('.work-info');

      cards.forEach((card, i) => {
        if (i === 0) return; // first card visible by default
        tl.from(card, { opacity: 0, scale: 1.04, duration: 1 }, i * 2);
        tl.from(infos[i], { opacity: 0, y: 20, duration: 0.6 }, i * 2);
        if (i > 0) {
          tl.to(cards[i - 1], { opacity: 0, duration: 0.4 }, i * 2 + 0.6);
          tl.to(infos[i - 1], { opacity: 0, y: -10, duration: 0.3 }, i * 2 + 0.6);
        }
      });

      // Header reveal
      gsap.from('.work-header', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-header',
          start: 'top 85%',
        },
      });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="work" className="bg-bg">
      {/* Pre-pin header */}
      <div className="work-header px-6 lg:px-12 pt-24 pb-16 flex items-end justify-between border-t border-border">
        <h2 className="font-display text-h1 leading-[1] tracking-tighter text-fg">
          Selected work
        </h2>
        <a href="#all-work" className="text-small text-muted hover:text-fg transition-colors duration-200 hidden md:block">
          View all projects →
        </a>
      </div>

      {/* Pinned section */}
      <div className="work-pin relative h-screen overflow-hidden">
        {projects.map((project, i) => (
          <div
            key={project.number}
            className={`work-card absolute inset-0 ${i === 0 ? '' : 'opacity-0'}`}
            style={{ background: project.color }}
          >
            <img
              src={project.image}
              alt={`${project.client} project`}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
          </div>
        ))}

        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-12 pb-12 z-10">
          {projects.map((project, i) => (
            <div
              key={project.number}
              className={`work-info absolute bottom-12 left-6 right-6 lg:left-12 lg:right-12 ${i === 0 ? '' : 'opacity-0'}`}
            >
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-mono text-micro text-accent mb-3">( {project.number} / 0{projects.length} )</p>
                  <h3 className="font-display text-h1 leading-[1] tracking-tight text-fg">
                    {project.client}
                  </h3>
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-small text-muted">{project.category}</p>
                  <p className="text-small text-muted/50">{project.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

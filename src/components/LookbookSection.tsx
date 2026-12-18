import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LOOKBOOK } from '../data/salon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LookbookSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.look-card', {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const scrollRail = (direction: 'prev' | 'next') => {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.72, 520);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="atmosphere"
      ref={sectionRef}
      className="relative z-40 -mt-8 rounded-t-[32px] bg-[#F4F0EA] pb-20 pt-16 text-[#141210] md:-mt-12 md:rounded-t-[48px] md:pb-28 md:pt-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E665E]">
              03 / Атмосфера и работы
            </p>
            <h2 className="mt-3 font-serif text-[clamp(38px,5.6vw,74px)] font-light leading-[0.96] tracking-[-0.03em] text-[#141210]">
              Свет, текстура{' '}
              <em className="font-light italic text-[#6E665E]">и живой результат</em>
            </h2>
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p className="max-w-[20rem] text-[13px] leading-[1.55] text-[#6E665E] md:text-right">
              Свайпайте вбок — реальное настроение нашего пространства на левом берегу.
            </p>
            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => scrollRail('prev')}
                aria-label="Предыдущий кадр"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#141210]/15 text-[#141210] transition-colors hover:border-[#141210] hover:bg-[#141210] hover:text-[#F5F1EB] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('next')}
                aria-label="Следующий кадр"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#141210]/15 text-[#141210] transition-colors hover:border-[#141210] hover:bg-[#141210] hover:text-[#F5F1EB] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Editorial Scroll-Snap Rail */}
      <div
        ref={railRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-6 sm:px-8 md:mt-14 md:px-10 lg:px-12"
      >
        {LOOKBOOK.map((item) => (
          <article
            key={item.id}
            className={`look-card group shrink-0 snap-start ${
              item.aspect === 'wide'
                ? 'w-[84vw] sm:w-[68vw] md:w-[580px] lg:w-[660px]'
                : 'w-[74vw] sm:w-[50vw] md:w-[360px] lg:w-[390px]'
            }`}
          >
            <div className="relative h-[340px] w-full overflow-hidden rounded-[24px] bg-[#E5DDD2] sm:h-[410px] md:h-[460px] md:rounded-[30px]">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute left-4 top-4 rounded-full glass-light px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-[#141210] tabular-nums">
                {item.index}
              </span>
            </div>

            <div className="mt-4 pr-2">
              <h3 className="font-serif text-[26px] font-normal leading-[1.1] text-[#141210]">
                {item.title}
              </h3>
              <p className="mt-1.5 max-w-[26rem] text-[13px] leading-[1.55] text-[#6E665E]">
                {item.subtitle}
              </p>
            </div>
          </article>
        ))}
        {/* Trailing breathing spacer for clean end snap */}
        <div className="w-2 shrink-0 sm:w-6" aria-hidden="true" />
      </div>
    </section>
  );
}

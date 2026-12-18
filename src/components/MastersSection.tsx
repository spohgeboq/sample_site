import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { MASTERS, type MasterItem } from '../data/salon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface MastersSectionProps {
  onSelectMaster: (master: MasterItem) => void;
}

export function MastersSection({ onSelectMaster }: MastersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.master-card', {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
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

  return (
    <section
      id="masters"
      ref={sectionRef}
      className="relative z-40 bg-[#F4F0EA] pb-28 pt-8 text-[#141210] md:pb-36 md:pt-12"
    >
      <div className="mx-auto max-w-[1440px] border-t border-[#141210]/10 px-5 pt-16 sm:px-8 md:px-10 md:pt-24 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E665E]">
              04 / Мастера ателье
            </p>
            <h2 className="mt-3 font-serif text-[clamp(38px,5.6vw,74px)] font-light leading-[0.96] tracking-[-0.03em] text-[#141210]">
              Руки, которым{' '}
              <em className="font-light italic text-[#6E665E]">спокойно доверять</em>
            </h2>
          </div>

          <p className="max-w-[24rem] text-[14px] leading-[1.6] text-[#6E665E] md:text-right">
            У нас нет «младших» и «дежурных» мастеров. Каждый специалист ведёт гостя от первой
            консультации до домашнего ухода.
          </p>
        </div>

        {/* Mobile: horizontal swipe carousel | Desktop: crisp 3-col editorial portrait grid */}
        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 md:mt-14 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:pb-0">
          {MASTERS.map((master) => (
            <article
              key={master.id}
              className="master-card group flex w-[82vw] max-w-[340px] shrink-0 snap-center flex-col md:w-auto md:max-w-none"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] bg-[#E3DBD0] md:rounded-[30px]">
                <img
                  src={master.image}
                  alt={`${master.name} — ${master.role}`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(14,13,12,0) 60%, rgba(14,13,12,0.52) 100%)',
                  }}
                />
                {/* Next slot glass chip */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full glass-dark px-3 py-1.5 text-[11px] font-medium text-[#F5F1EB]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C78F72]" />
                  <span>{master.nextSlot}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A6755B]">
                    {master.role}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[30px] font-normal leading-[1.08] text-[#141210]">
                    {master.name}
                  </h3>
                  <p className="mt-2 text-[12px] text-[#6E665E]">{master.experience}</p>
                  <p className="mt-3 border-l border-[#141210]/15 pl-3 font-serif text-[18px] italic leading-[1.35] text-[#141210]/80">
                    «{master.quote}»
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectMaster(master)}
                  className="mt-6 inline-flex min-h-[46px] w-full items-center justify-between rounded-full border border-[#141210]/15 px-5 text-[13px] font-medium text-[#141210] transition-all duration-300 hover:border-[#141210] hover:bg-[#141210] hover:text-[#F5F1EB] active:scale-[0.98] cursor-pointer"
                >
                  <span>Записаться к мастеру</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

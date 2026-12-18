import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { CATEGORIES, SERVICES, type CategoryId, type ServiceItem } from '../data/salon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('hair');

  const filteredServices = useMemo(
    () => SERVICES.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const previewService = useMemo(() => {
    return (
      filteredServices.find((s) => s.id === hoveredId) ??
      filteredServices[0] ??
      SERVICES[0]
    );
  }, [filteredServices, hoveredId]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.services-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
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
      id="rituals"
      ref={sectionRef}
      className="relative z-20 -mt-8 rounded-t-[32px] bg-[#F4F0EA] px-5 pb-24 pt-16 text-[#141210] sm:px-8 md:-mt-12 md:rounded-t-[48px] md:px-10 md:pb-32 md:pt-24 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="services-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E665E]">
              01 / Меню ритуалов
            </p>
            <h2 className="mt-3 font-serif text-[clamp(38px,5.6vw,74px)] font-light leading-[0.96] tracking-[-0.03em] text-[#141210]">
              Прозрачный прайс{' '}
              <em className="font-light italic text-[#6E665E]">без сюрпризов</em>
            </h2>
          </div>

          <p className="max-w-[24rem] text-[14px] leading-[1.6] text-[#6E665E] md:text-right">
            В стоимость каждого визита входят диагностика, уходовые составы премиум-линий, укладка и
            спокойный травяной чай или эспрессо.
          </p>
        </div>

        {/* Category Filter Tabs (scroll-snap on mobile so zero ugly wrapping) */}
        <div className="services-reveal no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 md:mt-14">
          {CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setHoveredId(null);
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#141210] text-[#F5F1EB] shadow-[0_6px_20px_rgba(20,18,16,0.16)]'
                    : 'bg-[#EAE4DB] text-[#141210]/75 hover:bg-[#E1D9CD] hover:text-[#141210]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] tracking-[0.12em] tabular-nums ${
                    isActive ? 'text-[#DFCBBB]' : 'text-[#6E665E]'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Split Content: Interactive Menu Left + Sticky Editorial Preview Right */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Service rows */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#141210]/12">
              {filteredServices.map((service) => {
                const isSelected = previewService.id === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(service.id)}
                    onFocus={() => setHoveredId(service.id)}
                    onClick={() => onSelectService(service)}
                    className={`group flex w-full flex-col gap-3 border-b border-[#141210]/12 py-6 text-left transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-7 cursor-pointer ${
                      isSelected ? 'lg:pl-3' : 'lg:pl-0'
                    }`}
                  >
                    <div className="max-w-[30rem]">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-serif text-[25px] font-normal leading-[1.1] tracking-[-0.01em] text-[#141210] transition-colors group-hover:text-[#A6755B] sm:text-[29px]">
                          {service.name}
                        </h3>
                        {service.badge && (
                          <span className="rounded-full bg-[#141210]/[0.07] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#6E665E]">
                            {service.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[14px] leading-[1.55] text-[#6E665E]">
                        {service.note}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-5 pt-1 sm:flex-col sm:items-end sm:gap-1.5 sm:pt-0">
                      <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                        <span className="text-[18px] font-medium tracking-[-0.01em] text-[#141210] tabular-nums sm:text-[20px]">
                          {service.price}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[12px] text-[#6E665E] tabular-nums">
                          <Clock className="h-3 w-3" />
                          {service.duration}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full border border-[#141210]/15 px-3.5 py-1.5 text-[12px] font-medium text-[#141210] transition-all duration-300 group-hover:border-[#141210] group-hover:bg-[#141210] group-hover:text-[#F5F1EB] sm:mt-2">
                        <span>Выбрать</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Editorial Preview Card (Desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-[#141210] shadow-[0_24px_60px_rgba(20,18,16,0.12)]">
                <img
                  key={previewService.image}
                  src={previewService.image}
                  alt={previewService.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(14,13,12,0.04) 45%, rgba(14,13,12,0.84) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-7 text-[#F5F1EB]">
                  <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFCBBB]">
                    <span>{previewService.duration}</span>
                    <span className="tabular-nums">{previewService.price}</span>
                  </div>
                  <p className="mt-2 font-serif text-[30px] font-light leading-[1.08]">
                    {previewService.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectService(previewService)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F5F1EB] py-2 pl-5 pr-2 text-[13px] font-medium text-[#141210] transition-colors hover:bg-white cursor-pointer"
                  >
                    <span>Записаться на ритуал</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141210] text-[#F5F1EB]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          '.hero-media',
          { scale: 1.09, opacity: 0.35 },
          { scale: 1, opacity: 1, duration: 1.6, ease: 'power2.out' },
          0
        )
          .from(
            '.hero-eyebrow',
            { y: 18, opacity: 0, duration: 0.75 },
            0.15
          )
          .from(
            '.hero-line',
            { yPercent: 112, duration: 1.0, stagger: 0.12 },
            0.22
          )
          .from(
            '.hero-fade',
            { y: 22, opacity: 0, duration: 0.8, stagger: 0.1 },
            0.48
          );

        gsap.to('.hero-media', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0E0D0C] pb-16 pt-28 md:pb-24 md:pt-32"
    >
      {/* Background Editorial Photography */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-portrait.webp"
          alt="NÉRA Астана — журнальный бьюти-портрет в тёплом скульптурном свете"
          className="hero-media h-full w-full object-cover object-[74%_8%] sm:object-[68%_18%] will-change-transform"
          fetchPriority="high"
        />
        {/* Sculpted directional scrim: protects left & bottom typography without muddying the lit face */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(14,13,12,0.86) 0%, rgba(14,13,12,0.52) 42%, rgba(14,13,12,0.12) 76%, rgba(14,13,12,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,13,12,0.5) 0%, rgba(14,13,12,0.04) 32%, rgba(14,13,12,0.24) 68%, rgba(14,13,12,0.94) 100%)',
          }}
        />
      </div>

      {/* Subtle architectural guide lines (desktop) */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] hidden w-full max-w-[1440px] -translate-x-1/2 border-x border-[#F5F1EB]/[0.06] px-12 lg:block" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-end px-5 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Left editorial column */}
          <div className="lg:col-span-8">
            {/* Live Astana slot badge */}
            <div className="hero-eyebrow mb-6 inline-flex items-center gap-2.5 rounded-full glass-dark px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/85">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A6755B] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C78F72]" />
              </span>
              <span>{SALON_INFO.district}</span>
              <span className="hidden text-[#F5F1EB]/30 sm:inline">·</span>
              <span className="hidden text-[#D9C7B8] sm:inline">Окно {SALON_INFO.nearestSlot.toLowerCase()}</span>
            </div>

            {/* Masked Display Headline */}
            <h1 className="font-serif text-[clamp(46px,11.5vw,112px)] font-light leading-[0.9] tracking-[-0.03em] text-[#F5F1EB] [text-shadow:0_16px_38px_rgba(0,0,0,0.32)]">
              <span className="line-mask">
                <span className="hero-line block">Красота, которую</span>
              </span>
              <span className="line-mask pb-2">
                <span className="hero-line block">
                  <em className="font-light italic text-[#DFCBBB]">чувствуешь</em> кожей
                </span>
              </span>
            </h1>

            {/* Calm editorial lede */}
            <p className="hero-fade mt-5 max-w-[30rem] text-[15px] leading-[1.6] font-light text-[#F5F1EB]/75 sm:text-[17px]">
              Ателье волос, кожи и тихих ритуалов в Астане. Четыре кресла, спокойный свет и работа
              мастеров, после которой не хочется прятать лицо за фильтром.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="group inline-flex min-h-[52px] items-center justify-between gap-4 rounded-full bg-[#F5F1EB] py-2 pl-6 pr-2 text-[14px] font-medium text-[#141210] shadow-[0_12px_36px_rgba(0,0,0,0.32)] transition-all duration-300 hover:bg-white active:scale-[0.98] sm:justify-start cursor-pointer"
              >
                <span>Записаться онлайн</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141210] text-[#F5F1EB] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </button>

              <a
                href="#rituals"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full glass-dark px-6 text-[14px] font-normal text-[#F5F1EB]/90 transition-all duration-300 hover:bg-[#F5F1EB]/12 hover:text-white active:scale-[0.98]"
              >
                <span>Смотреть ритуалы и цены</span>
              </a>
            </div>
          </div>

          {/* Right quiet proof & scroll cue */}
          <div className="hero-fade hidden flex-col items-end justify-end gap-5 lg:col-span-4 lg:flex">
            <div className="w-[260px] rounded-[24px] glass-dark p-5 text-[#F5F1EB]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[#DFCBBB]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#F5F1EB]/50">2ГИС</span>
              </div>
              <p className="mt-3 font-serif text-[34px] font-light leading-none tracking-[-0.02em] tabular-nums">
                4.9 <span className="font-sans text-[13px] font-normal text-[#F5F1EB]/55">/ 5.0</span>
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#F5F1EB]/65">
                380+ честных отзывов гостей с левого берега Астаны
              </p>
            </div>

            <a
              href="#rituals"
              className="group inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F1EB]/55 transition-colors hover:text-[#F5F1EB]"
            >
              <span>Листать вниз</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F1EB]/20 transition-transform duration-300 group-hover:translate-y-0.5">
                <ArrowDown className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

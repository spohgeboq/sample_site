import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MANIFESTO_WORDS, STATS } from '../data/salon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Scroll-linked word illumination (Orvante signature adapted for GSAP ScrollTrigger)
        gsap.fromTo(
          '.manifesto-word',
          { opacity: 0.34 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: statementRef.current,
              start: 'top 86%',
              end: 'center 50%',
              scrub: 0.5,
            },
          }
        );

        gsap.from('.stat-card', {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 84%',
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
      id="philosophy"
      ref={sectionRef}
      className="relative z-30 -mt-8 rounded-t-[32px] bg-[#0E0D0C] px-5 pb-28 pt-14 text-[#F5F1EB] sm:px-8 md:-mt-12 md:rounded-t-[48px] md:px-10 md:pb-36 md:pt-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Architectural Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F1EB]/12 pb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#938B82]">
          <span>02 / Философия</span>
          <span className="hidden items-center gap-2 text-[#F5F1EB]/75 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A6755B]" />
            Тишина · Свет · Точность
          </span>
          <span className="tabular-nums">51.1282° N · 71.4304° E</span>
        </div>

        {/* Scroll-lit Manifesto */}
        <div className="mx-auto max-w-[980px] py-20 text-left sm:py-28 md:py-36 md:text-center">
          <p
            ref={statementRef}
            className="font-serif text-[clamp(30px,5.2vw,66px)] font-light leading-[1.15] tracking-[-0.025em] text-[#F5F1EB]"
          >
            {MANIFESTO_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="manifesto-word inline-block will-change-opacity"
              >
                {word}
                {index < MANIFESTO_WORDS.length - 1 ? '\u00A0' : ''}
              </span>
            ))}
          </p>

          <p className="mx-auto mt-10 max-w-[34rem] text-[15px] leading-[1.65] font-light text-[#938B82] md:text-[16px]">
            Никакого шума фенов над ухом и спешки между записями. Только персональный ритм,
            бережная диагностика и составы, которым мы доверяем сами.
          </p>
        </div>

        {/* Architectural Stats Strip */}
        <div className="stats-grid grid grid-cols-1 gap-8 border-t border-[#F5F1EB]/12 pt-12 sm:grid-cols-3 md:gap-12 md:pt-16">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-card flex flex-col">
              <div className="font-serif text-[clamp(48px,6vw,78px)] font-light leading-none tracking-[-0.03em] text-[#F5F1EB] tabular-nums">
                {stat.value}
                <span className="ml-1.5 text-[0.52em] italic text-[#DFCBBB]">{stat.suffix}</span>
              </div>
              <p className="mt-3 max-w-[16rem] text-[13px] leading-[1.55] text-[#938B82]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

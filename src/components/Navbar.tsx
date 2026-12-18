import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salon';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#rituals', label: 'Ритуалы', index: '01' },
  { href: '#philosophy', label: 'Философия', index: '02' },
  { href: '#atmosphere', label: 'Атмосфера', index: '03' },
  { href: '#masters', label: 'Мастера', index: '04' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [astanaTime, setAstanaTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('ru-RU', {
          timeZone: 'Asia/Almaty',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date());
        setAstanaTime(formatted);
      } catch {
        setAstanaTime('16:00');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-4 md:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-10 lg:px-12">
          {/* Left: Brand + Astana live time */}
          <a
            href="#top"
            className={`group flex items-center gap-3 rounded-full px-4 py-2 transition-all duration-300 ${
              scrolled ? 'glass-dark shadow-[0_8px_30px_rgba(0,0,0,0.22)]' : 'bg-transparent'
            }`}
          >
            <span className="font-serif text-[22px] md:text-[24px] font-normal tracking-[0.14em] text-[#F5F1EB]">
              {SALON_INFO.brand}
              <sup className="ml-0.5 text-[10px] opacity-60">®</sup>
            </span>
            <span className="hidden h-3.5 w-px bg-[#F5F1EB]/20 sm:inline-block" />
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/60 sm:inline-block tabular-nums">
              {SALON_INFO.city} {astanaTime && `· ${astanaTime}`}
            </span>
          </a>

          {/* Center: Floating glass pill nav (Desktop) */}
          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-1 rounded-full glass-dark px-2 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative rounded-full px-4 py-1.5 text-[13px] font-normal tracking-[0.02em] text-[#F5F1EB]/80 transition-colors duration-200 hover:bg-[#F5F1EB]/10 hover:text-[#F5F1EB]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Primary CTA + Mobile menu trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenBooking}
              className="group inline-flex items-center gap-2 rounded-full bg-[#F5F1EB] py-2 pl-4 pr-2 text-[13px] font-medium text-[#141210] shadow-[0_6px_24px_rgba(0,0,0,0.24)] transition-all duration-300 hover:bg-white active:scale-[0.97] cursor-pointer"
            >
              <span>Записаться</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141210] text-[#F5F1EB] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full glass-dark text-[#F5F1EB] transition-transform active:scale-95 md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#0E0D0C] px-6 pt-28 pb-safe transition-all duration-500 md:hidden ${
          mobileOpen
            ? 'visible pointer-events-auto opacity-100 translate-y-0'
            : 'invisible pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <nav className="flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="group flex items-baseline justify-between border-b border-[#F5F1EB]/10 py-4"
            >
              <span className="font-serif text-[38px] font-light leading-none tracking-[-0.02em] text-[#F5F1EB]">
                {link.label}
              </span>
              <span className="text-[11px] font-medium tracking-[0.18em] text-[#938B82] tabular-nums">
                {link.index}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-5 pb-6">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="flex w-full items-center justify-between rounded-full bg-[#F5F1EB] py-3.5 pl-6 pr-3 text-[15px] font-medium text-[#141210]"
          >
            <span>Записаться онлайн</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141210] text-[#F5F1EB]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>

          <div className="flex items-end justify-between text-[12px] text-[#938B82]">
            <div>
              <p className="text-[#F5F1EB]/80">{SALON_INFO.address}</p>
              <p className="mt-0.5">{SALON_INFO.hours}</p>
            </div>
            <a href={`tel:${SALON_INFO.phoneRaw}`} className="text-[#F5F1EB] underline underline-offset-4">
              {SALON_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

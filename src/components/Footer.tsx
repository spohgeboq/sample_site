import { ArrowUpRight, MapPin, Phone, Clock } from 'lucide-react';
import { SALON_INFO } from '../data/salon';

interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer
      id="contacts"
      className="relative z-50 -mt-8 overflow-hidden rounded-t-[32px] bg-[#0E0D0C] pt-20 text-[#F5F1EB] md:-mt-12 md:rounded-t-[48px] md:pt-28"
    >
      {/* Subtle top bronze glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            'radial-gradient(640px circle at 50% 0%, rgba(166,117,91,0.16), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Closing Editorial CTA */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-[#F5F1EB]/12 pb-16 md:flex-row md:items-end md:pb-24">
          <div className="max-w-[44rem]">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#938B82]">
              05 / Запись и контакты
            </p>
            <h2 className="mt-4 font-serif text-[clamp(40px,6.8vw,86px)] font-light leading-[0.94] tracking-[-0.03em] text-[#F5F1EB]">
              Подарите себе{' '}
              <em className="font-light italic text-[#DFCBBB]">два часа тишины</em>
            </h2>
            <p className="mt-5 max-w-[30rem] text-[15px] leading-[1.6] font-light text-[#938B82]">
              Выберите удобное окно онлайн — подтвердим визит за 3 минуты и подготовим ваш любимый
              напиток к приходу.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:flex-col lg:flex-row">
            <button
              type="button"
              onClick={onOpenBooking}
              className="group inline-flex min-h-[54px] items-center justify-between gap-4 rounded-full bg-[#F5F1EB] py-2 pl-6 pr-2 text-[14px] font-medium text-[#141210] transition-all duration-300 hover:bg-white active:scale-[0.98] cursor-pointer"
            >
              <span>Выбрать время визита</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141210] text-[#F5F1EB] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>

            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#F5F1EB]/18 px-6 text-[14px] font-normal text-[#F5F1EB]/90 transition-colors hover:border-[#F5F1EB]/40 hover:bg-[#F5F1EB]/8"
            >
              <Phone className="h-4 w-4 text-[#DFCBBB]" />
              <span>{SALON_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 gap-8 py-12 text-[14px] sm:grid-cols-3 md:py-16">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#938B82]">
              <MapPin className="h-3.5 w-3.5 text-[#A6755B]" />
              Адрес в Астане
            </p>
            <p className="text-[16px] text-[#F5F1EB]">{SALON_INFO.address}</p>
            <p className="text-[13px] text-[#938B82]">{SALON_INFO.landmark}</p>
          </div>

          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#938B82]">
              <Clock className="h-3.5 w-3.5 text-[#A6755B]" />
              График работы
            </p>
            <p className="text-[16px] text-[#F5F1EB]">{SALON_INFO.hours}</p>
            <p className="text-[13px] text-[#938B82]">Удобный заезд и подземный паркинг</p>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#938B82]">
              Мессенджеры и соцсети
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {[
                { label: 'Instagram', handle: SALON_INFO.instagram, href: '#contacts' },
                { label: 'Telegram', handle: SALON_INFO.telegram, href: '#contacts' },
                { label: '2ГИС · 4.9★', handle: 'Маршрут', href: '#contacts' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBooking();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F1EB]/14 px-3.5 py-1.5 text-[12px] text-[#F5F1EB]/85 transition-colors hover:border-[#F5F1EB]/40 hover:text-white"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Monumental Architectural Wordmark */}
        <div className="select-none overflow-hidden border-t border-[#F5F1EB]/10 pt-6 pb-20 md:pb-8">
          <div className="flex items-baseline justify-between">
            <span className="font-serif text-[clamp(86px,24vw,300px)] font-light leading-[0.82] tracking-[-0.04em] text-[#F5F1EB]/[0.92]">
              {SALON_INFO.brand}
            </span>
            <span className="hidden text-right text-[11px] uppercase tracking-[0.18em] text-[#938B82] md:block">
              © 2026 {SALON_INFO.brand} ASTANA
              <br />
              АТЕЛЬЕ ТИХИХ РИТУАЛОВ
            </span>
          </div>
          <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#938B82] md:hidden">
            <span>© 2026 {SALON_INFO.brand} ASTANA</span>
            <span>Казахстан</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

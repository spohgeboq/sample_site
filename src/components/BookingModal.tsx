import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Clock, Sparkles, X } from 'lucide-react';
import {
  CATEGORIES,
  MASTERS,
  SALON_INFO,
  SERVICES,
  TIME_SLOTS,
  type CategoryId,
  type MasterItem,
  type ServiceItem,
} from '../data/salon';

interface BookingModalProps {
  open: boolean;
  initialService: ServiceItem | null;
  initialMaster: MasterItem | null;
  onClose: () => void;
}

type Step = 1 | 2 | 3 | 'done';

export function BookingModal({
  open,
  initialService,
  initialMaster,
  onClose,
}: BookingModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [catFilter, setCatFilter] = useState<CategoryId>('hair');
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES[0]);
  const [selectedMasterId, setSelectedMasterId] = useState<string>('any');
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0].slots[0]);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNote, setGuestNote] = useState('');

  useEffect(() => {
    if (!open) return;

    if (initialService) {
      setSelectedService(initialService);
      setCatFilter(initialService.category);
      setSelectedMasterId(initialMaster?.id ?? 'any');
      setStep(2);
    } else if (initialMaster) {
      setSelectedMasterId(initialMaster.id);
      setCatFilter(initialMaster.category);
      const matchingService =
        SERVICES.find((s) => s.category === initialMaster.category) ?? SERVICES[0];
      setSelectedService(matchingService);
      setStep(1);
    } else {
      setStep(1);
    }
  }, [open, initialService, initialMaster]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectedMasterObj = MASTERS.find((m) => m.id === selectedMasterId);
  const activeDay = TIME_SLOTS[selectedDayIdx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;
    setStep('done');
  };

  const resetAndClose = () => {
    setStep(1);
    setGuestName('');
    setGuestPhone('');
    setGuestNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#0E0D0C]/70 backdrop-blur-md md:items-stretch md:justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[28px] bg-[#F4F0EA] text-[#141210] shadow-[0_-24px_80px_rgba(0,0,0,0.45)] md:h-full md:max-h-none md:w-[500px] md:rounded-none md:rounded-l-[32px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab indicator */}
        <div className="flex justify-center pt-3 md:hidden">
          <div className="h-1 w-10 rounded-full bg-[#141210]/15" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#141210]/10 px-6 py-4 md:px-8 md:py-6">
          <div className="flex items-center gap-3">
            {step !== 1 && step !== 'done' && (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                aria-label="Назад"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#141210]/15 text-[#141210] hover:bg-[#141210] hover:text-[#F5F1EB] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#6E665E]">
                {step === 'done'
                  ? 'Запись подтверждена'
                  : `Онлайн-запись · Шаг ${step} из 3`}
              </p>
              <h2
                id="booking-modal-title"
                className="font-serif text-[26px] font-normal leading-tight text-[#141210]"
              >
                {step === 1 && 'Выберите ритуал'}
                {step === 2 && 'Мастер и время'}
                {step === 3 && 'Ваши контакты'}
                {step === 'done' && 'Ждём вас в NÉRA'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Закрыть окно записи"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#141210]/12 text-[#141210] transition-colors hover:bg-[#141210] hover:text-[#F5F1EB] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 md:px-8 md:py-6">
          {/* STEP 1: SERVICE */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCatFilter(cat.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                      catFilter === cat.id
                        ? 'bg-[#141210] text-[#F5F1EB]'
                        : 'bg-[#EAE4DB] text-[#141210]/75 hover:bg-[#DFD7CB]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {SERVICES.filter((s) => s.category === catFilter).map((service) => {
                  const active = selectedService.id === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setSelectedService(service);
                        setStep(2);
                      }}
                      className={`flex w-full items-start justify-between gap-4 rounded-[20px] border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#141210] bg-[#141210] text-[#F5F1EB]'
                          : 'border-[#141210]/10 bg-white/60 text-[#141210] hover:border-[#141210]/30'
                      }`}
                    >
                      <div>
                        <p className="font-serif text-[21px] leading-snug">{service.name}</p>
                        <p
                          className={`mt-1 text-[12px] ${
                            active ? 'text-[#F5F1EB]/70' : 'text-[#6E665E]'
                          }`}
                        >
                          {service.duration}
                        </p>
                      </div>
                      <span className="shrink-0 text-[15px] font-medium tabular-nums">
                        {service.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: MASTER & TIME */}
          {step === 2 && (
            <div className="space-y-6">
              {/* Selected service summary chip */}
              <div className="flex items-center justify-between rounded-[18px] bg-[#EAE4DB] px-4 py-3 text-[13px]">
                <div className="min-w-0 pr-3">
                  <p className="truncate font-medium text-[#141210]">{selectedService.name}</p>
                  <p className="text-[12px] text-[#6E665E]">
                    {selectedService.duration} · {selectedService.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="shrink-0 text-[12px] font-medium text-[#A6755B] underline underline-offset-4 cursor-pointer"
                >
                  Изменить
                </button>
              </div>

              {/* Master selector */}
              <div>
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6E665E]">
                  Мастер
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedMasterId('any')}
                    className={`flex items-center justify-between rounded-[16px] border px-4 py-3 text-left text-[13px] transition-all cursor-pointer ${
                      selectedMasterId === 'any'
                        ? 'border-[#141210] bg-[#141210] text-[#F5F1EB]'
                        : 'border-[#141210]/12 bg-white/60 text-[#141210]'
                    }`}
                  >
                    <span className="font-medium">Любой свободный мастер</span>
                    <span className="text-[11px] opacity-70">Ближайшее окно</span>
                  </button>

                  {MASTERS.map((m) => {
                    const active = selectedMasterId === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedMasterId(m.id)}
                        className={`flex items-center justify-between gap-3 rounded-[16px] border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#141210] bg-[#141210] text-[#F5F1EB]'
                            : 'border-[#141210]/12 bg-white/60 text-[#141210]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={m.image}
                            alt={m.name}
                            className="h-10 w-10 rounded-full object-cover object-top"
                          />
                          <div>
                            <p className="text-[13px] font-medium">{m.name}</p>
                            <p className="text-[11px] opacity-70">{m.role}</p>
                          </div>
                        </div>
                        {active && <Check className="h-4 w-4 shrink-0 text-[#DFCBBB]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date selector */}
              <div>
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6E665E]">
                  Дата визита
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((d, idx) => {
                    const active = idx === selectedDayIdx;
                    return (
                      <button
                        key={d.date}
                        type="button"
                        onClick={() => {
                          setSelectedDayIdx(idx);
                          setSelectedTime(d.slots[0]);
                        }}
                        className={`rounded-[16px] border py-3 text-center transition-all cursor-pointer ${
                          active
                            ? 'border-[#141210] bg-[#141210] text-[#F5F1EB]'
                            : 'border-[#141210]/12 bg-white/60 text-[#141210]'
                        }`}
                      >
                        <p className="text-[13px] font-medium">{d.day}</p>
                        <p className="mt-0.5 text-[11px] opacity-70">{d.date}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time chips */}
              <div>
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6E665E]">
                  Свободное время (Астана)
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeDay.slots.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`min-h-[42px] rounded-full border px-4 text-[13px] font-medium tabular-nums transition-all cursor-pointer ${
                          active
                            ? 'border-[#A6755B] bg-[#A6755B] text-[#F5F1EB]'
                            : 'border-[#141210]/14 bg-white/60 text-[#141210] hover:border-[#141210]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: GUEST DETAILS */}
          {step === 3 && (
            <form id="nera-booking-form" onSubmit={handleSubmit} className="space-y-5">
              <div className="rounded-[20px] bg-[#141210] p-5 text-[#F5F1EB]">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#DFCBBB]">
                  Ваш визит
                </p>
                <p className="mt-1.5 font-serif text-[24px] leading-snug">{selectedService.name}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#F5F1EB]/75">
                  <span>{selectedMasterObj ? selectedMasterObj.name : 'Любой свободный мастер'}</span>
                  <span>·</span>
                  <span className="tabular-nums">
                    {activeDay.day}, {activeDay.date} в {selectedTime}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F5F1EB]/12 pt-3 text-[13px]">
                  <span className="inline-flex items-center gap-1.5 text-[#F5F1EB]/70">
                    <Clock className="h-3.5 w-3.5" />
                    {selectedService.duration}
                  </span>
                  <span className="text-[16px] font-medium tabular-nums">
                    {selectedService.price}
                  </span>
                </div>
              </div>

              <div className="space-y-3.5">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E665E]">
                    Ваше имя
                  </span>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Например, Алина"
                    className="min-h-[48px] w-full rounded-[16px] border border-[#141210]/15 bg-white/80 px-4 text-[15px] text-[#141210] outline-none transition-colors focus:border-[#141210]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E665E]">
                    Телефон или WhatsApp
                  </span>
                  <input
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+7 (707) 000-00-00"
                    className="min-h-[48px] w-full rounded-[16px] border border-[#141210]/15 bg-white/80 px-4 text-[15px] text-[#141210] outline-none transition-colors focus:border-[#141210]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6E665E]">
                    Пожелание к визиту (необязательно)
                  </span>
                  <textarea
                    rows={2}
                    value={guestNote}
                    onChange={(e) => setGuestNote(e.target.value)}
                    placeholder="Например, травяной чай без сахара или тихий визит без бесед"
                    className="w-full resize-none rounded-[16px] border border-[#141210]/15 bg-white/80 px-4 py-3 text-[14px] text-[#141210] outline-none transition-colors focus:border-[#141210]"
                  />
                </label>
              </div>
            </form>
          )}

          {/* STEP DONE: CONFIRMATION */}
          {step === 'done' && (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#141210] text-[#DFCBBB]">
                <Sparkles className="h-7 w-7" strokeWidth={1.5} />
              </div>

              <h3 className="mt-5 font-serif text-[34px] font-light leading-tight text-[#141210]">
                {guestName}, время за вами
              </h3>
              <p className="mt-2 max-w-[22rem] text-[14px] leading-relaxed text-[#6E665E]">
                Отправили напоминание и схему парковки в WhatsApp на номер{' '}
                <span className="font-medium text-[#141210]">{guestPhone}</span>.
              </p>

              <div className="mt-7 w-full space-y-2.5 rounded-[22px] border border-[#141210]/10 bg-white/70 p-5 text-left text-[13px]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#6E665E]">Ритуал</span>
                  <span className="text-right font-medium text-[#141210]">
                    {selectedService.name}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6E665E]">Мастер</span>
                  <span className="text-right font-medium text-[#141210]">
                    {selectedMasterObj ? selectedMasterObj.name : 'Подберём лучшего'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6E665E]">Дата и время</span>
                  <span className="text-right font-medium text-[#141210] tabular-nums">
                    {activeDay.day}, {activeDay.date} · {selectedTime}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6E665E]">Адрес</span>
                  <span className="text-right font-medium text-[#141210]">
                    {SALON_INFO.city}, {SALON_INFO.address}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#141210]/10 pt-2.5">
                  <span className="text-[#6E665E]">Стоимость</span>
                  <span className="text-[15px] font-semibold text-[#141210] tabular-nums">
                    {selectedService.price}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Actions */}
        <div className="border-t border-[#141210]/10 bg-[#F4F0EA] px-6 py-4 pb-safe md:px-8 md:py-5">
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(3)}
              className="flex min-h-[52px] w-full items-center justify-between rounded-full bg-[#141210] py-2 pl-6 pr-2 text-[14px] font-medium text-[#F5F1EB] transition-colors hover:bg-[#26221F] cursor-pointer"
            >
              <span>Продолжить · {selectedTime}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F1EB] text-[#141210]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          )}

          {step === 3 && (
            <button
              type="submit"
              form="nera-booking-form"
              className="flex min-h-[52px] w-full items-center justify-between rounded-full bg-[#141210] py-2 pl-6 pr-2 text-[14px] font-medium text-[#F5F1EB] transition-colors hover:bg-[#26221F] cursor-pointer"
            >
              <span>Подтвердить запись</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F1EB] text-[#141210]">
                <Check className="h-4 w-4" />
              </span>
            </button>
          )}

          {step === 'done' && (
            <button
              type="button"
              onClick={resetAndClose}
              className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#141210] text-[14px] font-medium text-[#F5F1EB] transition-colors hover:bg-[#26221F] cursor-pointer"
            >
              Вернуться на сайт
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

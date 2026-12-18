import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SALON_INFO } from '../data/salon';

interface MobileThumbBarProps {
  onOpenBooking: () => void;
  hidden: boolean;
}

export function MobileThumbBar({ onOpenBooking, hidden }: MobileThumbBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const show = visible && !hidden;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-safe pt-2 transition-all duration-500 md:hidden ${
        show
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <div className="mx-auto flex max-w-[420px] items-center justify-between gap-3 rounded-full glass-dark p-1.5 pl-4 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-2 text-[12px] text-[#F5F1EB]/85">
          <span className="h-2 w-2 rounded-full bg-[#C78F72]" />
          <span className="truncate">{SALON_INFO.nearestSlot}</span>
        </div>

        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-[#F5F1EB] py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-[#141210] active:scale-[0.97] cursor-pointer"
        >
          <span>Записаться</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141210] text-[#F5F1EB]">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </div>
  );
}

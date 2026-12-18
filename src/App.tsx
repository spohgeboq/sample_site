import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ManifestoSection } from './components/ManifestoSection';
import { LookbookSection } from './components/LookbookSection';
import { MastersSection } from './components/MastersSection';
import { Footer } from './components/Footer';
import { MobileThumbBar } from './components/MobileThumbBar';
import { BookingModal } from './components/BookingModal';
import type { MasterItem, ServiceItem } from './data/salon';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedMaster, setSelectedMaster] = useState<MasterItem | null>(null);

  const openGeneralBooking = () => {
    setSelectedService(null);
    setSelectedMaster(null);
    setBookingOpen(true);
  };

  const openServiceBooking = (service: ServiceItem) => {
    setSelectedService(service);
    setSelectedMaster(null);
    setBookingOpen(true);
  };

  const openMasterBooking = (master: MasterItem) => {
    setSelectedMaster(master);
    setSelectedService(null);
    setBookingOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#0E0D0C]">
      {/* Subtle film grain unifying photography & surfaces */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar onOpenBooking={openGeneralBooking} />

      <main>
        <Hero onOpenBooking={openGeneralBooking} />
        <ServicesSection onSelectService={openServiceBooking} />
        <ManifestoSection />
        <LookbookSection />
        <MastersSection onSelectMaster={openMasterBooking} />
      </main>

      <Footer onOpenBooking={openGeneralBooking} />

      <MobileThumbBar onOpenBooking={openGeneralBooking} hidden={bookingOpen} />

      <BookingModal
        open={bookingOpen}
        initialService={selectedService}
        initialMaster={selectedMaster}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { CompletedWorkSection } from './components/CompletedWorkSection';
import { FlashDesignsSection } from './components/FlashDesignsSection';
import { BookingSection } from './components/BookingSection';
import { LocationsContactSection } from './components/LocationsContactSection';
import { Footer } from './components/Footer';
import {
  createInitialBookingState,
  mapCompletedWorkToBookingDefaults,
  mapFlashDesignToBookingDefaults,
  mapGalleryItemToBookingDefaults,
  mapServiceToBookingDefaults,
  type BookingFormData,
} from './utils/booking';

export default function App() {
  const [bookingForm, setBookingForm] = useState<BookingFormData>(
    createInitialBookingState,
  );

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceId: string) => {
    const defaults = mapServiceToBookingDefaults(serviceId);
    setBookingForm((prev) => ({ ...prev, ...defaults }));
    scrollToSection('booking');
  };

  const handleBookSimilarArtwork = (itemId: string) => {
    const defaults = mapGalleryItemToBookingDefaults(itemId);
    setBookingForm((prev) => ({ ...prev, ...defaults }));
    scrollToSection('booking');
  };

  const handleBookSimilarCompletedWork = (workId: string) => {
    const defaults = mapCompletedWorkToBookingDefaults(workId);
    setBookingForm((prev) => ({ ...prev, ...defaults }));
    scrollToSection('booking');
  };

  const handleSelectFlashDesign = (designId: string) => {
    const defaults = mapFlashDesignToBookingDefaults(designId);
    setBookingForm((prev) => ({ ...prev, ...defaults }));
    scrollToSection('booking');
  };

  const handleSelectLocation = (address: string) => {
    setBookingForm((prev) => ({ ...prev, studioLocation: address }));
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-[#070708] text-[#F4F1EA]">
      <Navbar onNavigateToBooking={() => scrollToSection('booking')} />

      <main>
        <Hero
          onBookClick={() => scrollToSection('booking')}
          onExploreClick={() => scrollToSection('gallery')}
        />
        <ServicesSection onSelectService={handleSelectService} />
        <GallerySection onBookSimilar={handleBookSimilarArtwork} />
        <CompletedWorkSection onBookSimilarWork={handleBookSimilarCompletedWork} />
        <FlashDesignsSection onSelectDesign={handleSelectFlashDesign} />
        <BookingSection formData={bookingForm} onChange={setBookingForm} />
        <LocationsContactSection onSelectLocationForBooking={handleSelectLocation} />
      </main>

      <Footer />
    </div>
  );
}

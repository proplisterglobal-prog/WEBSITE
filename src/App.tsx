import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { MandateModelSection } from './components/MandateModelSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessTimelineSection } from './components/ProcessTimelineSection';
import { WhyUsSection } from './components/WhyUsSection';
import { PartnershipCtaSection } from './components/PartnershipCtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import type { MandateSelection } from './data/siteContent';

export default function App() {
  const [selectedMandate, setSelectedMandate] = useState<MandateSelection>(
    'Sole Mandate Partnership',
  );

  const handleSelectMandate = (mandate: MandateSelection) => {
    setSelectedMandate(mandate);
    const enquirySection = document.getElementById('enquiry');
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#102D59]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MandateModelSection onSelectMandate={handleSelectMandate} />
        <ServicesSection />
        <ProcessTimelineSection />
        <WhyUsSection />
        <PartnershipCtaSection />
        <ContactSection
          selectedMandate={selectedMandate}
          onMandateChange={setSelectedMandate}
        />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}

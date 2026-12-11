import { useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { RegistrationForm } from './components/RegistrationForm';
import { StorySection } from './components/StorySection';
import { SystemStepsSection } from './components/SystemStepsSection';
import type { PackageId, SelectedMembershipId } from './data/coachingData';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<SelectedMembershipId>('help');

  const scrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPackage = (pkgId: PackageId) => {
    setSelectedPackage(pkgId);
    scrollToRegister();
  };

  return (
    <div className="min-h-screen bg-[#08060e] text-white">
      <Navbar onStartClick={scrollToRegister} />
      <main>
        <HeroSection onPrimaryAction={scrollToRegister} />
        <StorySection />
        <SystemStepsSection />
        <PackagesSection
          selectedPackage={selectedPackage}
          onSelectPackage={handleSelectPackage}
        />
        <RegistrationForm
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
        />
        <Footer />
      </main>
    </div>
  );
}

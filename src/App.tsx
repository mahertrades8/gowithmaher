import { CommunityResultsSection } from './components/CommunityResultsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GoOsSection } from './components/GoOsSection';
import { HeroSection } from './components/HeroSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { Navbar } from './components/Navbar';
import { RegistrationForm } from './components/RegistrationForm';
import { StorySection } from './components/StorySection';
import { SystemStepsSection } from './components/SystemStepsSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const scrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08060e] text-white">
      <Navbar onStartClick={scrollToRegister} />
      <main>
        <HeroSection onPrimaryAction={scrollToRegister} />
        <StorySection />
        <SystemStepsSection />
        <HowWeWorkSection />
        <TestimonialsSection onBookCall={scrollToRegister} />
        <GoOsSection />
        <CommunityResultsSection />
        <FaqSection />
        <RegistrationForm />
        <Footer />
      </main>
    </div>
  );
}

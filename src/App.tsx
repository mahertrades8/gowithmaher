import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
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
        <TestimonialsSection onBookCall={scrollToRegister} />
        <RegistrationForm />
        <Footer />
      </main>
    </div>
  );
}

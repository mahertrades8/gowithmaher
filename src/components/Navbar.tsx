import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onStartClick: () => void;
}

const NAV_LINKS = [
  { href: '#story', id: 'story', label: 'القصة' },
  { href: '#how-we-work', id: 'how-we-work', label: 'كيف نعمل معاً' },
  { href: '#go-os', id: 'go-os', label: 'GO OS' },
  { href: '#results', id: 'results', label: 'النتائج' },
  { href: '#testimonials', id: 'testimonials', label: 'تجارب المتدربين' },
  { href: '#faq', id: 'faq', label: 'الأسئلة الشائعة' },
] as const;

export function Navbar({ onStartClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollOffset = 140;
      const candidates: Array<{ id: string; top: number }> = [];

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          candidates.push({ id: link.id, top: el.getBoundingClientRect().top });
        }
      }

      candidates.sort((a, b) => a.top - b.top);

      let current = '';
      for (const section of candidates) {
        if (section.top <= scrollOffset) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08060e]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-4 md:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          dir="ltr"
          className="font-brand text-lg font-black tracking-tight text-white whitespace-nowrap shrink-0 sm:text-xl lg:text-2xl"
        >
          GO WITH MAHER
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`text-sm font-bold transition-colors duration-150 underline-offset-8 decoration-[#22c55e] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#22c55e] underline'
                    : 'text-slate-300 hover:text-[#22c55e] hover:underline'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + compact mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartClick}
            className="min-h-[42px] rounded-full bg-[#22c55e] px-5 py-2 text-sm font-black text-[#08060e] transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
          >
            احجز مكالمتك
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/5 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="border-t border-white/10 bg-[#130b24] px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-bold transition-colors ${
                    isActive
                      ? 'bg-[#22c55e]/12 text-[#22c55e]'
                      : 'text-slate-200 hover:bg-white/5 hover:text-[#22c55e]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

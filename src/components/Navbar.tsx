import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onStartClick: () => void;
}

const NAV_LINKS = [
  { href: '#story', label: 'القصّة' },
  { href: '#how-we-work', label: 'كيف نعمل معاً' },
  { href: '#testimonials', label: 'تجارب المتدربين' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export function Navbar({ onStartClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08060e]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-8 px-5 py-4 md:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          dir="ltr"
          className="font-brand text-xl font-black tracking-tight text-white whitespace-nowrap shrink-0 md:text-2xl"
        >
          GO WITH MAHER
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-slate-300 transition-colors duration-150 hover:text-white hover:underline underline-offset-8 decoration-[#22c55e] whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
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
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/5 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="border-t border-white/10 bg-[#130b24] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-bold text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

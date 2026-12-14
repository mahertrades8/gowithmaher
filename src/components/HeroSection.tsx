import { useState } from 'react';
import { ArrowDownLeft, Info, TrendingUp } from 'lucide-react';
import { COACH_PORTRAIT_URL, RISK_DISCLAIMER_TEXT } from '../data/coachingData';

interface HeroSectionProps {
  onPrimaryAction: () => void;
}

export function HeroSection({ onPrimaryAction }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Content column */}
          <div className="flex flex-col justify-center lg:col-span-7 lg:py-4">
            {/* Clean unboxed editorial kicker */}
            <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#c4b5fd]">
              <span>GO WITH MAHER</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>نظام + مدرب</span>
            </p>

            <h1 className="mt-5 text-[clamp(2rem,4.1vw,3.15rem)] font-black leading-[1.25] tracking-tight text-white">
              بلشت من الصفر... واليوم بساعد غيري يبني مهارة حقيقية في الأسواق المالية بنظام واضح.
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-[1.9] text-slate-300 md:text-lg">
              نظام متكامل يجمع بين التعلم، الفهم، وتوظيف الذكاء الاصطناعي في الأسواق المالية — مع
              متابعة مباشرة خطوة بخطوة حتى لو كنت تبدأ من الصفر.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onPrimaryAction}
                className="min-h-[52px] rounded-full bg-[#22c55e] px-8 py-3.5 text-base font-black text-[#08060e] transition-opacity duration-150 hover:opacity-92 cursor-pointer whitespace-nowrap shrink-0"
              >
                احجز مكالمتك الاستشارية الآن
              </button>

              <a
                href="#testimonials"
                className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold text-slate-200 transition-colors duration-150 hover:text-[#22c55e] whitespace-nowrap shrink-0"
              >
                <span>شاهد تجارب المتدربين</span>
                <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Attached portrait of Coach Maher */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#0d0818]">
              <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden bg-[#08060e] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[460px]">
                {!imgError ? (
                  <img
                    src={COACH_PORTRAIT_URL}
                    alt="صورة كوتش ماهر — GO WITH MAHER"
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1a0f2e] to-[#08060e] p-8 text-center">
                    <TrendingUp className="h-12 w-12 text-[#22c55e]" aria-hidden="true" />
                    <p className="mt-4 font-brand text-2xl font-black text-white">GO WITH MAHER</p>
                    <p className="mt-2 text-sm text-slate-300">نظام + مدرب في الأسواق المالية</p>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 bg-[#130b24] px-6 py-4">
                <p className="text-xs font-bold text-[#c4b5fd]">
                  GO WITH MAHER · التعلم، الفهم، وتوظيف الذكاء الاصطناعي
                </p>
                <p className="mt-1 text-sm font-extrabold text-white tabular-nums">
                  من دوام 10 ساعات إلى فريق ومتدربين في 7 دول حول العالم.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Disclaimer below Hero */}
        <div
          role="note"
          className="mt-10 flex items-start gap-3 rounded-2xl border border-white/10 bg-[#130b24]/80 px-5 py-4 text-xs leading-relaxed text-slate-300 sm:items-center sm:text-sm"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#c4b5fd] sm:mt-0" aria-hidden="true" />
          <p>{RISK_DISCLAIMER_TEXT}</p>
        </div>
      </div>
    </section>
  );
}

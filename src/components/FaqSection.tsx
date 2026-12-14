import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/coachingData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-bold text-[#c4b5fd]">الأسئلة الشائعة</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-black leading-[1.25] text-white">
              إجابات سريعة قبل حجز مكالمتك
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              أبرز الأسئلة التي يطرحها المتقدمون قبل بدء التدريب والمتابعة.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-right text-base font-extrabold text-white transition-colors hover:text-[#22c55e] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#22c55e]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-[1.85] text-slate-300">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

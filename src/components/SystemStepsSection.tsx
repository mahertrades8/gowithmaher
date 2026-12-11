import { SYSTEM_PILLARS } from '../data/coachingData';

export function SystemStepsSection() {
  return (
    <section id="system" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#c4b5fd]">كيف بيشتغل النظام</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-[1.25] text-white">
            نظام واضح من 3 مراحل يبني مهارتك خطوة بخطوة
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SYSTEM_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="flex flex-col justify-between rounded-[20px] border border-white/10 bg-[#130b24] p-7 transition-colors duration-150 hover:border-[#7c3aed]/60"
            >
              <div>
                <span className="font-brand text-2xl font-black text-[#22c55e] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="mt-3 text-2xl font-black text-white">{pillar.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

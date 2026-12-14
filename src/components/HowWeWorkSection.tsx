import { HOW_WE_WORK_STEPS } from '../data/coachingData';

export function HowWeWorkSection() {
  return (
    <section id="how-we-work" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#c4b5fd]">آلية التدريب والمتابعة</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-[1.25] text-white">
            كيف نعمل معاً؟
          </h2>
          <p className="mt-3 text-base text-slate-300">
            مسار عملي واضح يبدأ بفهم وضعك وهدفك، ويمتد بالتطبيق والمتابعة الأسبوعية حتى تبني
            قرارك بثبات.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOW_WE_WORK_STEPS.map((step) => (
            <article
              key={step.number}
              className="flex flex-col justify-between rounded-[20px] border border-white/10 bg-[#130b24] p-7 transition-colors duration-150 hover:border-[#7c3aed]/60"
            >
              <div>
                <span className="font-brand text-2xl font-black text-[#c4b5fd] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-3 text-xl font-black leading-snug text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.85] text-slate-300">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

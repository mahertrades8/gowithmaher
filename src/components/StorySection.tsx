import { STORY_MILESTONES } from '../data/coachingData';

export function StorySection() {
  return (
    <section id="story" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#c4b5fd]">القصّة والانتشار</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-[1.25] text-white">
            رحلة حقيقية بدأت من الصفر ووصلت إلى 7 دول
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {STORY_MILESTONES.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between rounded-[20px] border border-white/10 bg-[#130b24] p-7 transition-colors duration-150 hover:border-[#7c3aed]/60"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-brand text-xl font-black text-[#c4b5fd] tabular-nums">
                    {item.number}
                  </span>
                  {item.highlight && (
                    <span
                      dir="ltr"
                      className="font-brand text-lg font-black text-[#22c55e] tabular-nums"
                    >
                      {item.highlight}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-black text-white">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  {item.description}
                </p>
                {item.note && (
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {item.note}
                  </p>
                )}
              </div>

              {item.countries && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-bold text-slate-200">
                    {item.countries.map((country, idx) => (
                      <span key={country} className="inline-flex items-center gap-2.5">
                        <span>{country}</span>
                        {idx < item.countries!.length - 1 && (
                          <span aria-hidden="true" className="text-white/35">
                            •
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

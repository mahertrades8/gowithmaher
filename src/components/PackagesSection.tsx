import { Check } from 'lucide-react';
import {
  TRADING_PACKAGES,
  type PackageId,
  type SelectedMembershipId,
} from '../data/coachingData';

interface PackagesSectionProps {
  selectedPackage: SelectedMembershipId;
  onSelectPackage: (pkgId: PackageId) => void;
}

export function PackagesSection({
  selectedPackage,
  onSelectPackage,
}: PackagesSectionProps) {
  return (
    <section id="packages" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#c4b5fd]">الباقات والعضويات</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-[1.25] text-white">
            اختر العضوية المناسبة لمستواك وابدأ بخطة واضحة
          </h2>
          <p className="mt-3 text-base text-slate-300">
            اضغط على أي باقة لتحديدها تلقائياً والانتقال مباشرة إلى نموذج التسجيل.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {TRADING_PACKAGES.map((pkg) => {
            const isSelected = selectedPackage === pkg.id;

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-[20px] p-7 transition-transform duration-150 ${
                  pkg.featured
                    ? 'border-2 border-[#facc15] bg-[#1a0f2e] text-white'
                    : 'border border-white/15 bg-white text-[#111111]'
                }`}
              >
                <div>
                  {pkg.featuredLabel && (
                    <p className="mb-2 text-sm font-extrabold text-[#facc15]">
                      {pkg.featuredLabel}
                    </p>
                  )}

                  <div className="flex items-baseline justify-between gap-3">
                    <h3
                      dir="ltr"
                      className="font-brand text-2xl font-black tracking-tight"
                    >
                      {pkg.name}
                    </h3>
                    <span
                      dir="ltr"
                      className={`font-brand text-2xl font-black tabular-nums ${
                        pkg.featured ? 'text-[#facc15]' : 'text-[#111111]'
                      }`}
                    >
                      {pkg.price}
                    </span>
                  </div>

                  <p
                    className={`mt-2.5 text-sm font-bold leading-relaxed ${
                      pkg.featured ? 'text-[#d8b4fe]' : 'text-[#555555]'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <div
                    className={`my-5 border-t ${
                      pkg.featured ? 'border-white/12' : 'border-neutral-200'
                    }`}
                  />

                  <ul className="space-y-3 text-sm leading-relaxed">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            pkg.featured ? 'text-[#22c55e]' : 'text-emerald-600'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`font-semibold ${
                            pkg.featured ? 'text-slate-100' : 'text-neutral-800'
                          }`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <div
                    className={`border-t pt-4 ${
                      pkg.featured ? 'border-white/12' : 'border-neutral-200'
                    }`}
                  >
                    <p
                      className={`text-sm font-extrabold leading-relaxed ${
                        pkg.featured ? 'text-white' : 'text-[#111111]'
                      }`}
                    >
                      النتيجة: {pkg.result}
                    </p>
                    <p
                      className={`mt-2.5 text-xs font-semibold leading-relaxed tabular-nums ${
                        pkg.featured ? 'text-zinc-400' : 'text-neutral-600'
                      }`}
                    >
                      {pkg.billingNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id)}
                    className={`mt-5 min-h-[50px] w-full rounded-full px-6 py-3.5 text-base font-black transition-opacity duration-150 hover:opacity-92 cursor-pointer whitespace-nowrap ${
                      pkg.featured
                        ? 'bg-[#22c55e] text-[#08060e]'
                        : isSelected
                          ? 'bg-[#08060e] text-white'
                          : 'bg-[#22c55e] text-[#08060e]'
                    }`}
                  >
                    {isSelected ? `مختارة الآن · أكمل التسجيل` : pkg.ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

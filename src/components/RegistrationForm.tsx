import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, RotateCcw } from 'lucide-react';
import {
  EXPERIENCE_OPTIONS,
  GOOGLE_SCRIPT_URL,
  HELP_PACKAGE_LABEL,
  TRADING_PACKAGES,
  WHATSAPP_NUMBER,
  type SelectedMembershipId,
} from '../data/coachingData';

interface RegistrationFormProps {
  selectedPackage: SelectedMembershipId;
  onPackageChange: (pkgId: SelectedMembershipId) => void;
}

interface FormValues {
  name: string;
  age: string;
  nationality: string;
  experience: string;
  phone: string;
}

interface SubmittedData extends FormValues {
  packageLabel: string;
  whatsappUrl: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  age: '',
  nationality: '',
  experience: EXPERIENCE_OPTIONS[0],
  phone: '',
};

function buildWhatsAppUrl(data: FormValues, packageLabel: string): string {
  const message = [
    'مرحباً كابتن ماهر، قمت بالتسجيل عبر صفحة GO WITH MAHER وهذه بياناتي:',
    `الاسم الكامل: ${data.name}`,
    `العمر: ${data.age}`,
    `الجنسية: ${data.nationality}`,
    `الخبرة: ${data.experience}`,
    `رقم الواتساب: ${data.phone}`,
    `العضوية المهتم بها: ${packageLabel}`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function RegistrationForm({
  selectedPackage,
  onPackageChange,
}: RegistrationFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  const packageLabel =
    selectedPackage === 'help'
      ? HELP_PACKAGE_LABEL
      : (TRADING_PACKAGES.find((p) => p.id === selectedPackage) ?? TRADING_PACKAGES[2])
          .selectValue;

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};

    if (values.name.trim().length < 3) {
      nextErrors.name = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).';
    }

    const ageNum = Number(values.age);
    if (!values.age.trim() || Number.isNaN(ageNum) || ageNum < 16 || ageNum > 85) {
      nextErrors.age = 'يرجى إدخال عمر صحيح بين 16 و 85.';
    }

    if (values.nationality.trim().length < 2) {
      nextErrors.nationality = 'يرجى إدخال الجنسية.';
    }

    const digits = values.phone.replace(/[^\d]/g, '');
    if (digits.length < 8 || digits.length > 15) {
      nextErrors.phone = 'يرجى إدخال رقم واتساب صحيح مع رمز الدولة أو الرقم المحلي.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const cleaned: FormValues = {
      name: values.name.trim(),
      age: values.age.trim(),
      nationality: values.nationality.trim(),
      experience: values.experience,
      phone: values.phone.trim(),
    };

    const payload = new URLSearchParams({
      name: cleaned.name,
      age: cleaned.age,
      nationality: cleaned.nationality,
      phone: cleaned.phone,
      experience: cleaned.experience,
      package: packageLabel,
      country: cleaned.nationality,
      source: 'GO WITH MAHER - Landing Page',
      date: new Date().toISOString(),
    });

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: payload.toString(),
      });

      const whatsappUrl = buildWhatsAppUrl(cleaned, packageLabel);
      setSubmitted({
        ...cleaned,
        packageLabel,
        whatsappUrl,
      });
    } catch {
      setSubmitError(
        'تعذر إرسال البيانات حالياً بسبب اتصال الإنترنت. يرجى المحاولة مرة أخرى.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitError(null);
  };

  return (
    <section id="register" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-sm font-bold text-[#c4b5fd]">نموذج التسجيل</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-[1.25] text-white">
            سجل بياناتك وابدأ بخطة واضحة
          </h2>
          <p className="mt-3 text-base text-slate-300">
            عبّئ بياناتك بالأسفل وسنجهز لك رسالة واتساب مباشرة للتواصل والبدء مع الكابتن ماهر.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[640px] rounded-[20px] border border-[#7c3aed] bg-[#1a0f2e] p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-6">
              <div className="flex items-start gap-3 border-b border-white/12 pb-5">
                <CheckCircle2
                  className="mt-1 h-7 w-7 shrink-0 text-[#22c55e]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xl font-black text-white">تم تسجيل بياناتك بنجاح</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    شكراً لك يا {submitted.name}. الخطوة الأخيرة الآن هي الضغط على زر الواتساب
                    بالأسفل لإرسال رسالتك الجاهزة والبدء مباشرة مع فريق GO WITH MAHER.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-bold text-slate-400">العضوية المختارة</dt>
                  <dd className="mt-0.5 font-extrabold text-[#facc15]">
                    {submitted.packageLabel}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-400">مستوى الخبرة</dt>
                  <dd className="mt-0.5 font-bold text-white">{submitted.experience}</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-400">الجنسية · العمر</dt>
                  <dd className="mt-0.5 font-bold text-white tabular-nums">
                    {submitted.nationality} · {submitted.age} سنة
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-400">رقم الواتساب</dt>
                  <dd
                    dir="ltr"
                    className="mt-0.5 text-right font-brand font-bold text-white tabular-nums"
                  >
                    {submitted.phone}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3 border-t border-white/12 pt-5">
                <a
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#22c55e] px-6 py-4 text-base font-black text-[#08060e] transition-opacity duration-150 hover:opacity-92"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>إرسال الرسالة عبر واتساب الآن</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold text-slate-300 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>تسجيل طلب جديد</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <div>
                <label htmlFor="reg-name" className="mb-2 block text-sm font-extrabold text-white">
                  الاسم الكامل
                </label>
                <input
                  id="reg-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="اكتب اسمك الكامل"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full rounded-xl border bg-[#0f0a1e] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-[#a855f7] ${
                    errors.name ? 'border-rose-400' : 'border-white/15'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Age & Nationality (.grid-2 responsive) */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-age" className="mb-2 block text-sm font-extrabold text-white">
                    العمر
                  </label>
                  <input
                    id="reg-age"
                    name="age"
                    type="number"
                    min={16}
                    max={85}
                    placeholder="مثال: 27"
                    value={values.age}
                    onChange={(e) => handleChange('age', e.target.value)}
                    aria-invalid={Boolean(errors.age)}
                    className={`w-full rounded-xl border bg-[#0f0a1e] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-[#a855f7] tabular-nums ${
                      errors.age ? 'border-rose-400' : 'border-white/15'
                    }`}
                  />
                  {errors.age && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.age}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-nationality"
                    className="mb-2 block text-sm font-extrabold text-white"
                  >
                    الجنسية
                  </label>
                  <input
                    id="reg-nationality"
                    name="nationality"
                    type="text"
                    placeholder="مثال: عراقي، سعودي، أردني..."
                    value={values.nationality}
                    onChange={(e) => handleChange('nationality', e.target.value)}
                    aria-invalid={Boolean(errors.nationality)}
                    className={`w-full rounded-xl border bg-[#0f0a1e] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-[#a855f7] ${
                      errors.nationality ? 'border-rose-400' : 'border-white/15'
                    }`}
                  />
                  {errors.nationality && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.nationality}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Experience & WhatsApp Phone */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-experience"
                    className="mb-2 block text-sm font-extrabold text-white"
                  >
                    الخبرة
                  </label>
                  <select
                    id="reg-experience"
                    name="experience"
                    value={values.experience}
                    onChange={(e) => handleChange('experience', e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0f0a1e] px-4 py-3.5 text-sm font-bold text-white outline-none transition-colors focus:border-[#a855f7]"
                  >
                    {EXPERIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-phone"
                    className="mb-2 block text-sm font-extrabold text-white"
                  >
                    رقم الواتساب
                  </label>
                  <input
                    id="reg-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    placeholder="+964 7XX XXX XXXX"
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-xl border bg-[#0f0a1e] px-4 py-3.5 text-right text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-[#a855f7] tabular-nums ${
                      errors.phone ? 'border-rose-400' : 'border-white/15'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Package selector (auto-synced with PackagesSection) */}
              <div className="mt-4">
                <label
                  htmlFor="reg-package"
                  className="mb-2 block text-sm font-extrabold text-white"
                >
                  العضوية المهتم بها
                </label>
                <select
                  id="reg-package"
                  name="package"
                  value={selectedPackage}
                  onChange={(e) => onPackageChange(e.target.value as SelectedMembershipId)}
                  className="w-full rounded-xl border border-white/15 bg-[#0f0a1e] px-4 py-3.5 text-sm font-bold text-white outline-none transition-colors focus:border-[#a855f7]"
                >
                  <option value="help">{HELP_PACKAGE_LABEL}</option>
                  {TRADING_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.selectValue}
                      {pkg.featured ? ' — الأكثر طلباً' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-rose-400/50 bg-rose-950/50 px-4 py-3 text-sm font-bold text-rose-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#22c55e] px-6 py-4 text-base font-black text-[#08060e] transition-opacity duration-150 hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-75 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    <span>جاري إرسال بياناتك...</span>
                  </>
                ) : (
                  <span>إرسال البيانات والتواصل عبر واتساب</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

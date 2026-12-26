import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, MessageCircle } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  EXPERIENCE_OPTIONS,
  GOOGLE_SCRIPT_URL,
  RISK_DISCLAIMER_TEXT,
  WHATSAPP_NUMBER,
} from '../data/coachingData';

interface FormValues {
  name: string;
  age: string;
  nationality: string;
  experience: string;
  phone: string;
  budget: string;
}

interface SubmittedData extends FormValues {
  whatsappUrl: string;
}

interface DailySubmissionRecord {
  dateKey: string;
  phoneDigits: string;
  data: SubmittedData;
}

const DAILY_STORAGE_KEY = 'go_with_maher_daily_submission_v1';

const DUPLICATE_NOTICE =
  'لقد استلمنا طلبك اليوم بنجاح! سنتواصل معك عبر واتساب لتأكيد موعد مكالمتك الاستشارية.';

const INITIAL_VALUES: FormValues = {
  name: '',
  age: '',
  nationality: '',
  experience: '',
  phone: '',
  budget: '',
};

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function normalizePhone(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

function readTodaySubmission(): DailySubmissionRecord | null {
  try {
    const raw = localStorage.getItem(DAILY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DailySubmissionRecord;
    if (parsed && parsed.dateKey === getTodayKey() && parsed.data) {
      return parsed;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return null;
}

function saveTodaySubmission(record: DailySubmissionRecord): void {
  try {
    localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage write errors in restricted environments
  }
}

function buildWhatsAppUrl(data: FormValues): string {
  const message = [
    'مرحباً كوتش ماهر، قمت بالتسجيل عبر صفحة GO WITH MAHER لحجز المكالمة الاستشارية وهذه بياناتي:',
    `الاسم الكامل: ${data.name}`,
    `العمر: ${data.age}`,
    `الجنسية: ${data.nationality}`,
    `الخبرة: ${data.experience}`,
    `رقم الواتساب: ${data.phone}`,
    `الميزانية المخصصة: ${data.budget}`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function RegistrationForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);
  const [alreadySubmittedToday, setAlreadySubmittedToday] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    const existing = readTodaySubmission();
    if (existing) {
      setSubmitted(existing.data);
      setAlreadySubmittedToday(true);
    }
  }, []);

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

    if (!values.name.trim()) {
      nextErrors.name = 'يرجى إدخال الاسم الكامل.';
    } else if (values.name.trim().length < 3) {
      nextErrors.name = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).';
    }

    const ageNum = Number(values.age);
    if (!values.age.trim()) {
      nextErrors.age = 'يرجى إدخال العمر.';
    } else if (Number.isNaN(ageNum) || ageNum < 18 || ageNum > 85) {
      nextErrors.age = 'يرجى إدخال عمر صحيح (الحد الأدنى 18 سنة).';
    }

    if (!values.nationality.trim()) {
      nextErrors.nationality = 'يرجى إدخال الجنسية.';
    } else if (values.nationality.trim().length < 2) {
      nextErrors.nationality = 'يرجى إدخال جنسية صحيحة.';
    }

    if (!values.experience) {
      nextErrors.experience = 'يرجى اختيار مستوى الخبرة.';
    }

    const digits = normalizePhone(values.phone);
    if (!values.phone.trim()) {
      nextErrors.phone = 'يرجى إدخال رقم الواتساب.';
    } else if (digits.length < 8 || digits.length > 15) {
      nextErrors.phone = 'يرجى إدخال رقم واتساب صحيح مع رمز الدولة أو الرقم المحلي.';
    }

    if (!values.budget) {
      nextErrors.budget = 'يرجى اختيار الميزانية المناسبة من القائمة.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;
    if (!validate()) return;

    // Prevent duplicate submission from the same browser or phone on the same day
    const existing = readTodaySubmission();
    const phoneDigits = normalizePhone(values.phone);
    if (existing && (existing.dateKey === getTodayKey() || existing.phoneDigits === phoneDigits)) {
      setSubmitted(existing.data);
      setAlreadySubmittedToday(true);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);

    const cleaned: FormValues = {
      name: values.name.trim(),
      age: values.age.trim(),
      nationality: values.nationality.trim(),
      experience: values.experience,
      phone: values.phone.trim(),
      budget: values.budget,
    };

    const payload = new URLSearchParams({
      name: cleaned.name,
      age: cleaned.age,
      nationality: cleaned.nationality,
      experience: cleaned.experience,
      phone: cleaned.phone,
      budget: cleaned.budget,
      package: cleaned.budget,
      country: cleaned.nationality,
      source: 'GO WITH MAHER',
      date: new Date().toISOString(),
    });

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: payload.toString(),
      });

      const whatsappUrl = buildWhatsAppUrl(cleaned);
      const completedData: SubmittedData = {
        ...cleaned,
        whatsappUrl,
      };

      saveTodaySubmission({
        dateKey: getTodayKey(),
        phoneDigits,
        data: completedData,
      });

      setSubmitted(completedData);
      setAlreadySubmittedToday(false);
    } catch {
      setSubmitError(
        'تعذر إرسال البيانات حالياً بسبب اتصال الإنترنت. يرجى المحاولة مرة أخرى.',
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section id="register" className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-sm font-bold text-[#c4b5fd]">حجز المكالمة الاستشارية</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-[1.25] text-white">
            احجز مكالمتك الاستشارية وابدأ بخطة واضحة
          </h2>
          <p className="mt-3 text-base text-slate-300">
            عبّئ بياناتك بالأسفل وسنجهز لك رسالة واتساب مباشرة للتواصل والبدء مع كوتش ماهر.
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
                  <h3 className="text-xl font-black text-white">
                    {alreadySubmittedToday ? 'تم استلام طلبك مسبقاً اليوم' : 'تم تسجيل بياناتك بنجاح'}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {DUPLICATE_NOTICE}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    الخطوة التالية: اضغط على زر الواتساب بالأسفل لإرسال رسالتك الجاهزة وتأكيد
                    الموعد مع فريق GO WITH MAHER.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-bold text-slate-400">الاسم الكامل</dt>
                  <dd className="mt-0.5 font-bold text-white">{submitted.name}</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-400">الميزانية المخصصة</dt>
                  <dd className="mt-0.5 font-extrabold text-[#facc15] tabular-nums">
                    {submitted.budget}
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
                <div className="sm:col-span-2">
                  <dt className="font-bold text-slate-400">رقم الواتساب</dt>
                  <dd
                    dir="ltr"
                    className="mt-0.5 text-right font-brand font-bold text-white tabular-nums"
                  >
                    {submitted.phone}
                  </dd>
                </div>
              </dl>

              <div className="border-t border-white/12 pt-5">
                <a
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#22c55e] px-6 py-4 text-base font-black text-[#08060e] transition-opacity duration-150 hover:opacity-92"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>إرسال الرسالة عبر واتساب الآن</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <div>
                <label htmlFor="reg-name" className="mb-2 block text-sm font-extrabold text-white">
                  الاسم الكامل <span className="text-rose-400" aria-hidden="true">*</span>
                </label>
                <input
                  id="reg-name"
                  name="name"
                  type="text"
                  required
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

              {/* Age & Nationality */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-age" className="mb-2 block text-sm font-extrabold text-white">
                    العمر <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="reg-age"
                    name="age"
                    type="number"
                    required
                    min={18}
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
                    الجنسية <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="reg-nationality"
                    name="nationality"
                    type="text"
                    required
                    placeholder="مثال: سوري، عراقي، أردني..."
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
                    الخبرة <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="reg-experience"
                    name="experience"
                    required
                    value={values.experience}
                    onChange={(e) => handleChange('experience', e.target.value)}
                    aria-invalid={Boolean(errors.experience)}
                    className={`w-full rounded-xl border bg-[#0f0a1e] px-4 py-3.5 text-sm font-bold outline-none transition-colors focus:border-[#a855f7] ${
                      values.experience ? 'text-white' : 'text-slate-400'
                    } ${errors.experience ? 'border-rose-400' : 'border-white/15'}`}
                  >
                    <option value="" disabled>
                      اختر مستوى الخبرة...
                    </option>
                    {EXPERIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.experience && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.experience}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-phone"
                    className="mb-2 block text-sm font-extrabold text-white"
                  >
                    رقم الواتساب <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="reg-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    required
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

              {/* Financial Qualification Budget Dropdown */}
              <div className="mt-5">
                <label
                  htmlFor="reg-budget"
                  className="mb-2 block text-sm font-extrabold leading-relaxed text-white"
                >
                  كم الميزانية المتاحة عندك حالياً للاستثمار في تطوير دخلك/مهارتك والبدء بشكل جدي؟{' '}
                  <span className="text-rose-400" aria-hidden="true">*</span>
                </label>

                <select
                  id="reg-budget"
                  name="budget"
                  required
                  value={values.budget}
                  onChange={(e) => handleChange('budget', e.target.value)}
                  aria-invalid={Boolean(errors.budget)}
                  aria-describedby="reg-budget-help"
                  className={`w-full rounded-xl border bg-[#0f0a1e] px-4 py-3.5 text-sm font-bold outline-none transition-colors focus:border-[#a855f7] tabular-nums ${
                    values.budget ? 'text-white' : 'text-slate-400'
                  } ${errors.budget ? 'border-rose-400' : 'border-white/15'}`}
                >
                  <option value="" disabled>
                    اختر الميزانية المناسبة...
                  </option>
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-white">
                      {option}
                    </option>
                  ))}
                </select>

                <p id="reg-budget-help" className="mt-2 text-xs leading-relaxed text-slate-400">
                  هذا السؤال يساعدنا على تجهيز الخطة الأنسب لوضعك قبل المكالمة الاستشارية.
                </p>

                {errors.budget && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.budget}</span>
                  </p>
                )}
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
                    <span>جاري إرسال طلبك...</span>
                  </>
                ) : (
                  <span>احجز مكالمتك الاستشارية الآن</span>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Risk Disclaimer below Registration Form */}
        <div
          role="note"
          className="mx-auto mt-6 flex max-w-[640px] items-start gap-3 rounded-2xl border border-white/10 bg-[#130b24]/80 px-5 py-4 text-xs leading-relaxed text-slate-300 sm:items-center"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#c4b5fd] sm:mt-0" aria-hidden="true" />
          <p>{RISK_DISCLAIMER_TEXT}</p>
        </div>
      </div>
    </section>
  );
}

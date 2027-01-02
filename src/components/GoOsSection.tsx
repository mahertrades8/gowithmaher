import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Expand,
  Info,
  PieChart,
  TrendingUp,
  X,
} from 'lucide-react';

interface GoOsTool {
  id: string;
  title: string;
  englishLabel: string;
  subtitle: string;
  description: string;
  icon: typeof BookOpen;
}

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  eyebrow: string;
  caption: string;
  description: string;
  subcaption: string;
  zoomLabel: string;
  orientation: 'vertical' | 'horizontal';
}

const GO_OS_TOOLS: GoOsTool[] = [
  {
    id: 'education',
    title: 'التعليم الذكي',
    englishLabel: 'Education',
    subtitle: 'افهم السوق من جذوره وبأسلوب عملي.',
    description:
      'مكتبة متكاملة من الكورسات المسجلة التي تأخذك خطوة بخطوة لتتعرف على الأسواق المالية وكيفية قراءتها باحترافية، باستخدام أقوى الاستراتيجيات والمدارس التحليلية المعتمدة عالمياً.',
    icon: BookOpen,
  },
  {
    id: 'trading',
    title: 'التداول بالذكاء الاصطناعي',
    englishLabel: 'Trading',
    subtitle: 'فرص مدروسة تصلك وقت حدوثها.',
    description:
      'يعمل الذكاء الاصطناعي على رصد السوق باستمرار ليرسل لك أهم الصفقات المتاحة على أبرز الأصول مثل الذهب (XAU/USD) والناسداك (US100)، بالإضافة إلى الصفقات المرتبطة بالأخبار الاقتصادية والأحداث الجيوسياسية.',
    icon: Cpu,
  },
  {
    id: 'investing',
    title: 'الاستثمار الذكي',
    englishLabel: 'Investing',
    subtitle: 'دع رأس مالك يعمل برؤية منظمة.',
    description:
      'خطوة بخطوة نحو بناء محفظة طويلة الأمد؛ يمكنك متابعة محفظة الخبير والاستفادة من توجيهاته، كما يساعدك الذكاء الاصطناعي على توزيع وتوظيف مبلغك في أهم الأسهم التي ترغب في الاستثمار فيها بناءً على معطيات واضحة.',
    icon: PieChart,
  },
];

const PERFORMANCE_STATS = [
  {
    value: '73%',
    label: 'نسبة النجاح (Win Rate)',
    tone: 'text-[#22c55e]',
  },
  {
    value: '33',
    label: 'صفقة رابحة',
    tone: 'text-[#22c55e]',
  },
  {
    value: '12',
    label: 'صفقة خاسرة',
    tone: 'text-rose-300',
  },
  {
    value: '45',
    label: 'إجمالي الصفقات المغلقة (آخر 30 يوماً)',
    tone: 'text-white',
  },
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'dashboard',
    src: '/assets/go-os/dashboard.jpg',
    alt: 'لوحة تحكم GO OS للأداء الشخصي خلال آخر 30 يوماً بنسبة نجاح 73%',
    eyebrow: 'TRADING DASHBOARD · COMBAT RECORD',
    caption: 'لوحة الأداء الشخصي — آخر 30 يوماً',
    description:
      'لقطة مباشرة من لوحة الأداء داخل منظومة GO OS تعرض سجل الصفقات المغلقة خلال آخر 30 يوماً بشفافية كاملة بين الصفقات الرابحة والخاسرة، مع إدارة مخاطرة متزنة (Risk · Moderate) لمتابعة الأداء بالأرقام لا بالتخمين.',
    subcaption: 'نسبة النجاح 73% · 33 صفقة رابحة · 12 صفقة خاسرة · إجمالي 45 صفقة مغلقة',
    zoomLabel: 'اضغط لتكبير اللوحة',
    orientation: 'vertical',
  },
  {
    id: 'signals-1',
    src: '/assets/go-os/signals-1.jpg',
    alt: 'سجل إشارات الذكاء الاصطناعي المباشرة على GO OS — الجزء الأول',
    eyebrow: 'AI SIGNALS · PART 01',
    caption: 'سجل إشارات الذكاء الاصطناعي المباشرة — الجزء الأول',
    description:
      'نموذج من الإشارات والصفقات المرصودة عبر الذكاء الاصطناعي مع نقاط الدخول والأهداف وإدارة المخاطر بوضوح كامل.',
    subcaption: 'XAU/USD · GBP/USD · EUR/USD · USD/JPY',
    zoomLabel: 'اضغط للتكبير وعرض تفاصيل الصفقات',
    orientation: 'horizontal',
  },
  {
    id: 'signals-2',
    src: '/assets/go-os/signals-2.jpg',
    alt: 'سجل إشارات الذكاء الاصطناعي المباشرة على GO OS — الجزء الثاني',
    eyebrow: 'AI SIGNALS · PART 02',
    caption: 'سجل إشارات الذكاء الاصطناعي المباشرة — الجزء الثاني',
    description:
      'متابعة إضافية لسجل الإشارات المباشرة وتحديثات الصفقات المغلقة عبر أزواج العملات والذهب.',
    subcaption: 'XAU/USD · GBP/USD · EUR/USD · CHF/JPY',
    zoomLabel: 'اضغط للتكبير وعرض تفاصيل الصفقات',
    orientation: 'horizontal',
  },
];

export function GoOsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const scrollToSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(targetIndex, GALLERY_ITEMS.length - 1));
    const container = sliderRef.current;
    const card = cardRefs.current[clamped];

    setActiveSlide(clamped);

    if (container && card) {
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const delta = cardRect.right - containerRect.right;
      container.scrollBy({ left: delta, behavior: 'smooth' });
    }
  };

  const handleSliderScroll = () => {
    const container = sliderRef.current;
    if (!container) return;

    const containerRight = container.getBoundingClientRect().right;
    let closestIndex = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;

    for (let i = 0; i < GALLERY_ITEMS.length; i += 1) {
      const card = cardRefs.current[i];
      if (!card) continue;
      const distance = Math.abs(card.getBoundingClientRect().right - containerRight);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = i;
      }
    }

    setActiveSlide(closestIndex);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = sliderRef.current;
    if (!container || e.button !== 0) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: container.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = sliderRef.current;
    if (!container || !dragStateRef.current.active) return;

    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    container.scrollLeft = dragStateRef.current.startScrollLeft - dx;
  };

  const finishDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handleCardClick = (index: number) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    setActiveIndex(index);
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
    );
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  };

  const scrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="go-os"
      dir="rtl"
      className="relative scroll-mt-24 border-t border-white/10 bg-gradient-to-b from-[#08060e] via-[#0e081a] to-[#08060e] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        {/* Part 1: Introducing GO OS */}
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#7c3aed]/60 bg-[#1e1233] px-3 py-1 text-xs font-extrabold text-[#d8b4fe]">
            نظام الذكاء الاصطناعي المتكامل
          </span>

          <h2 className="mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-black leading-[1.25] text-white">
            <span dir="ltr" className="font-brand inline-block">
              GO OS
            </span>{' '}
            — عقلك التحليلي الذكي في الأسواق المالية
          </h2>

          <p className="mt-4 text-base leading-[1.9] text-slate-300 md:text-lg">
            ليس مجرد تطبيق، بل منظومة ذكاء اصطناعي مصممة لتمنحك الوضوح والسرعة في عالم المال.
            يجمع لك GO OS كل ما تحتاجه للانتقال من العشوائية إلى قرارات مبنية على البيانات، عبر 3
            أدوات أساسية في مكان واحد: التعليم، التداول، والاستثمار.
          </p>
        </div>

        {/* 3 Core Tools Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {GO_OS_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <article
                key={tool.id}
                className="group flex flex-col justify-between rounded-[20px] border border-white/10 bg-[#130b24] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7c3aed]/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#7c3aed]/40 bg-[#1e1233] text-[#c4b5fd] transition-colors duration-200 group-hover:border-[#22c55e]/50 group-hover:text-[#22c55e]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      dir="ltr"
                      className="font-brand text-xs font-extrabold tracking-wide text-slate-400"
                    >
                      {tool.englishLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-black text-white">{tool.title}</h3>
                  <p className="mt-1.5 text-sm font-extrabold text-[#c4b5fd]">
                    {tool.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-[1.85] text-slate-300">
                    {tool.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Part 2: Personal Real Results Gallery ("النتائج تتكلم") */}
        <div
          id="results"
          className="mt-16 scroll-mt-24 border-t border-white/10 pt-14 md:mt-20 md:pt-16"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-[#c4b5fd]">أداء موثّق من المنظومة</p>
            <h3 className="mt-2 text-[clamp(1.65rem,3.2vw,2.35rem)] font-black leading-[1.25] text-white">
              النتائج تتكلم.. تجربتي الشخصية مع{' '}
              <span dir="ltr" className="font-brand inline-block">
                GO OS
              </span>
            </h3>
            <p className="mt-3 text-base leading-[1.85] text-slate-300">
              الكلام النظري وحده لا يكفي، لذلك أشاركك هنا لقطات حقيقية من استخدامي الشخصي لمنظومة
              GO OS. هذه النتائج توضح كيف تساعدك الأداة في تنظيم قراراتك ورصد الفرص في الوقت
              المناسب ضمن بيئة تداول واضحة.
            </p>
          </div>

          {/* Quick Performance Stats Bar */}
          <div className="mt-8 grid grid-cols-2 gap-4 rounded-[20px] border border-[#7c3aed]/40 bg-[#130b24] p-5 sm:p-6 lg:grid-cols-4 lg:gap-6">
            {PERFORMANCE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col justify-center rounded-xl border border-white/8 bg-[#0c0717] p-4"
              >
                <span
                  dir="ltr"
                  className={`font-brand text-right text-2xl font-black tabular-nums sm:text-3xl ${stat.tone}`}
                >
                  {stat.value}
                </span>
                <span className="mt-1 text-xs font-bold leading-snug text-slate-300 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Swipeable Horizontal Carousel for GO OS & Results Screenshots */}
          <div
            ref={sliderRef}
            onScroll={handleSliderScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={finishDrag}
            onMouseLeave={finishDrag}
            aria-label="معرض لقطات أداء وإشارات GO OS"
            className={`mt-8 flex gap-5 overflow-x-auto pb-3 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDragging
                ? 'cursor-grabbing snap-none scroll-auto'
                : 'cursor-grab snap-x snap-mandatory scroll-smooth'
            }`}
          >
            {GALLERY_ITEMS.map((item, idx) => {
              const hasFailed = Boolean(failedImages[item.id]);

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border border-[#7c3aed]/40 bg-[#130b24] transition-colors duration-150 hover:border-[#7c3aed]/80 md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
                >
                  <button
                    type="button"
                    onClick={() => handleCardClick(idx)}
                    aria-label={`تكبير ${item.caption}`}
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-[#08060e] p-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#22c55e]"
                  >
                    {!hasFailed ? (
                      <img
                        src={item.src}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full rounded-xl object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-xl p-6 text-center">
                        {item.orientation === 'vertical' ? (
                          <TrendingUp className="h-10 w-10 text-[#22c55e]" aria-hidden="true" />
                        ) : (
                          <Cpu className="h-9 w-9 text-[#c4b5fd]" aria-hidden="true" />
                        )}
                        <p className="mt-2 text-sm font-extrabold text-white">{item.caption}</p>
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#08060e]/95 via-[#08060e]/60 to-transparent px-4 pt-10 pb-3">
                      <span className="text-xs font-bold text-slate-200">{item.zoomLabel}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#130b24]/90 text-[#22c55e] transition-transform duration-150 group-hover:scale-105">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between border-t border-white/10 p-5">
                    <div>
                      <p
                        dir="ltr"
                        className="font-brand text-right text-[11px] font-extrabold tracking-wide text-[#c4b5fd]"
                      >
                        {item.eyebrow}
                      </p>
                      <h4 className="mt-1.5 text-base font-black leading-snug text-white">
                        {item.caption}
                      </h4>
                      <p className="mt-2 text-xs leading-[1.8] text-slate-300">
                        {item.description}
                      </p>
                    </div>

                    <p
                      dir={item.orientation === 'horizontal' ? 'ltr' : 'rtl'}
                      className="mt-4 border-t border-white/10 pt-3 text-right font-brand text-xs font-bold text-slate-300 tabular-nums"
                    >
                      {item.subcaption}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Minimal Pagination Dots */}
          <div
            className="mt-5 flex items-center justify-center gap-2"
            aria-label="مؤشرات التنقل بين لقطات GO OS"
          >
            {GALLERY_ITEMS.map((item, idx) => {
              const isActive = activeSlide === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`الانتقال إلى ${item.caption}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#22c55e]'
                      : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              );
            })}
          </div>

          {/* Subtle Disclaimer */}
          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-[#130b24]/75 px-5 py-4 text-xs leading-relaxed text-slate-400 sm:items-center"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#c4b5fd] sm:mt-0" aria-hidden="true" />
            <p>
              النتائج المعروضة تعكس تجربة شخصية في السوق، ولا تُعد ضماناً لأرباح مستقبلية؛ النجاح
              في الأسواق المالية يعتمد على الالتزام بإدارة المخاطر والانضباط.
            </p>
          </div>

          {/* Section CTA */}
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={scrollToRegister}
              className="min-h-[54px] w-full rounded-full bg-[#22c55e] px-8 py-4 text-base font-black text-[#08060e] transition-opacity duration-150 hover:opacity-92 cursor-pointer sm:w-auto"
            >
              جاهز تبدأ رحلتك بنظام واضح؟ احجز استشارتك الآن
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-[22px] border border-white/15 bg-[#130b24]"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="إغلاق نافذة التكبير"
              className="absolute top-3 left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/90 text-white transition-colors hover:bg-[#1a0f2e] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex flex-1 items-center justify-center bg-[#08060e] p-4 sm:p-6">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-auto max-w-full rounded-xl object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="الصورة السابقة"
                className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/85 text-white transition-colors hover:border-[#22c55e] hover:text-[#22c55e] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="الصورة التالية"
                className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/85 text-white transition-colors hover:border-[#22c55e] hover:text-[#22c55e] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col items-start justify-between gap-2 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-extrabold text-white">{activeItem.caption}</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-400">
                  {activeItem.subcaption}
                </p>
              </div>
              <p className="text-xs font-bold text-slate-400 tabular-nums">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ShieldAlert, TrendingUp, X, ZoomIn } from 'lucide-react';

type ResultCategory =
  | 'الكل'
  | 'إشارات GO OS'
  | 'قصص وتطوير مهارة'
  | 'صفقات الذهب والناسداك';

interface CommunityResultItem {
  id: string;
  image: string;
  category: Exclude<ResultCategory, 'الكل'>;
  title: string;
  metricBadge: string;
  isDemo?: boolean;
  description: string;
}

const FILTER_TABS: ResultCategory[] = [
  'الكل',
  'إشارات GO OS',
  'قصص وتطوير مهارة',
  'صفقات الذهب والناسداك',
];

const COMMUNITY_RESULTS: CommunityResultItem[] = [
  {
    id: 'result-1',
    image: '/assets/community-results/result-1.jpg',
    category: 'صفقات الذهب والناسداك',
    title: 'صفقتان فقط.. وتركيز على الجودة',
    metricBadge: '+274$',
    description:
      'ربح من صفقتي شراء على الذهب (XAUUSD) وارتفاع الرصيد لأكثر من 1,300$ بدون تداول مفرط أو توتر.',
  },
  {
    id: 'result-2',
    image: '/assets/community-results/result-2.jpg',
    category: 'إشارات GO OS',
    title: 'عودة قوية بإشارات GO OS',
    metricBadge: '+91$',
    description:
      'بعد انقطاع طويل عن التداول، صفقة واحدة على الذهب (XAUUSD) بإدارة مخاطر واضحة عبر إشارات الذكاء الاصطناعي.',
  },
  {
    id: 'result-3',
    image: '/assets/community-results/result-3.jpg',
    category: 'قصص وتطوير مهارة',
    title: 'سمر من السودان.. أول أرباح',
    metricBadge: 'أول انطلاقة',
    description:
      'خريجة محاسبة بدأت من إيداع 48$ وحققت أول أرباحها (73.43$) وسحبت 50$ مع خطة واضحة لبناء مهارتها في الأونلاين.',
  },
  {
    id: 'result-4',
    image: '/assets/community-results/result-4.jpg',
    category: 'قصص وتطوير مهارة',
    title: 'تطبيق عملي وانضباط (حساب تجريبي)',
    metricBadge: '+9,828$ (Demo)',
    isDemo: true,
    description:
      'محاكاة تطبيقية على حساب تجريبي (إيداع 5,000$) لإتقان إدارة المخاطر وتطبيق المهارة قبل التوسع في الحساب الحقيقي.',
  },
  {
    id: 'result-5',
    image: '/assets/community-results/result-5.jpg',
    category: 'إشارات GO OS',
    title: '4 أشهر من التعلم والتطور',
    metricBadge: '+352$',
    description:
      'أكبر نتيجة فردية على الذهب (XAUUSD) بعد 4 أشهر من بناء المهارة والاستعانة بأدوات GO AI.',
  },
  {
    id: 'result-6',
    image: '/assets/community-results/result-6.jpg',
    category: 'صفقات الذهب والناسداك',
    title: 'حرية الوقت والمكان',
    metricBadge: '+1,187$',
    description:
      'صفقات متنوعة على الناسداك (NAS) والذهب (XAUUSD) نُفّذت بمرونة كاملة من الهاتف دون الارتباط بمكتب أو دوام تقليدي.',
  },
];

export function CommunityResultsSection() {
  const [activeCategory, setActiveCategory] = useState<ResultCategory>('الكل');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const filteredItems = useMemo(() => {
    if (activeCategory === 'الكل') return COMMUNITY_RESULTS;
    return COMMUNITY_RESULTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    setActiveSlide(0);
    setLightboxIndex(null);
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const scrollToSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(targetIndex, filteredItems.length - 1));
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

    for (let i = 0; i < filteredItems.length; i += 1) {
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
    setLightboxIndex(index);
  };

  const scrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="community-results"
      dir="rtl"
      className="scroll-mt-24 border-t border-white/10 bg-[#08060e] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#7c3aed]/60 bg-[#1e1233] px-3 py-1 text-xs font-extrabold text-[#d8b4fe]">
            نتائج حقيقية من داخل المنظومة
          </span>

          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.55rem)] font-black leading-[1.25] text-white">
            لما تكون الأدوات واضحة.. النتائج بتصير أسهل
          </h2>

          <p className="mt-3 text-base leading-[1.85] text-slate-300">
            لقطات وتجارب لأشخاص بدأوا من مستويات مختلفة، وطبّقوا أدوات GO OS والنظام بخطوات
            عملية — البعض عاد بعد انقطاع، والبعض حقق أول أرباحه، والآخر بنى انضباطه على الذهب
            والناسداك.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8">
          <div
            role="tablist"
            aria-label="تصفية النتائج حسب الفئة"
            className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
                  className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-extrabold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 sm:text-sm ${
                    isActive
                      ? 'bg-[#22c55e] text-[#08060e]'
                      : 'border border-white/12 bg-[#130b24] text-slate-300 hover:border-[#7c3aed]/60 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Smooth Horizontal Carousel with RTL Scroll-Snap */}
        <div
          ref={sliderRef}
          onScroll={handleSliderScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={finishDrag}
          onMouseLeave={finishDrag}
          aria-label="معرض نتائج المجتمع"
          className={`mt-6 flex gap-5 overflow-x-auto pb-3 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? 'cursor-grabbing snap-none scroll-auto'
              : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          }`}
        >
          {filteredItems.map((item, idx) => {
            const hasFailed = Boolean(failedImages[item.id]);

            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#130b24] transition-colors duration-150 hover:border-[#7c3aed]/70 sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
              >
                {/* Clickable aspect-[4/5] uncropped preview image */}
                <button
                  type="button"
                  onClick={() => handleCardClick(idx)}
                  aria-label={`تكبير ${item.title} — ${item.metricBadge}`}
                  className="group relative aspect-[4/5] w-full overflow-hidden bg-[#0a0712] p-1.5 text-right cursor-pointer focus-visible:ring-2 focus-visible:ring-[#22c55e]"
                >
                  {!hasFailed ? (
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.metricBadge}`}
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
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl bg-gradient-to-b from-[#1a0f2e] to-[#08060e] p-6 text-center">
                      <TrendingUp className="h-10 w-10 text-[#22c55e]" aria-hidden="true" />
                      <p className="mt-3 text-base font-extrabold text-white">{item.title}</p>
                      <p className="mt-1 font-brand text-sm font-black text-[#22c55e]">
                        {item.metricBadge}
                      </p>
                    </div>
                  )}

                  {/* Top-corner metric highlight badge */}
                  <span
                    dir="ltr"
                    className={`absolute top-3 right-3 rounded-lg px-3 py-1.5 font-brand text-xs font-black tracking-tight shadow-md tabular-nums ${
                      item.isDemo
                        ? 'border border-[#facc15]/60 bg-[#1a0f2e]/95 text-[#facc15]'
                        : 'bg-[#22c55e] text-[#08060e]'
                    }`}
                  >
                    {item.metricBadge}
                  </span>

                  {/* Bottom scrim with ZoomIn prompt */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#08060e]/95 via-[#08060e]/65 to-transparent px-4 pt-12 pb-3.5">
                    <span className="text-xs font-bold text-slate-200">اضغط للتكبير</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#130b24]/90 text-[#22c55e] transition-transform duration-150 group-hover:scale-105">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                {/* Short title + 2-line description */}
                <div className="flex flex-1 flex-col justify-between border-t border-white/10 p-5">
                  <div>
                    <p className="text-xs font-bold text-[#c4b5fd]">{item.category}</p>
                    <h3 className="mt-1.5 text-lg font-black leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-5 flex items-center justify-center gap-2"
          aria-label="مؤشرات التنقل بين النتائج"
        >
          {filteredItems.map((item, idx) => {
            const isActive = activeSlide === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`الانتقال إلى البطاقة ${idx + 1}: ${item.title}`}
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

        {/* Calm Risk Disclaimer Box */}
        <div
          role="note"
          className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-[#130b24]/80 px-5 py-4 text-xs leading-[1.85] text-slate-300 sm:text-sm"
        >
          <ShieldAlert
            className="mt-1 h-4 w-4 shrink-0 text-[#c4b5fd]"
            aria-hidden="true"
          />
          <p>
            إخلاء مسؤولية: النتائج واللقطات المعروضة تعكس تجارب فردية وشخصية لأعضاء داخل المنظومة
            (وبعضها نُفّذ على حسابات تجريبية لأغراض التدريب والتطبيق العملي)، ولا تُعد بأي شكل
            ضماناً أو وعداً بتحقيق أرباح مماثلة. التداول في الأسواق المالية ينطوي على مخاطر،
            والنتائج تختلف من شخص لآخر بناءً على التعلم، والالتزام بإدارة المخاطر، والانضباط
            الشخصي.
          </p>
        </div>

        {/* Light CTA Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[20px] border border-[#7c3aed]/50 bg-[#1a0f2e] px-6 py-6 text-center sm:flex-row sm:px-8 sm:text-right">
          <p className="text-lg font-black text-white">
            جاهز تبني مهارتك وتجرب النظام بنفسك؟
          </p>
          <button
            type="button"
            onClick={scrollToRegister}
            className="min-h-[50px] w-full rounded-full bg-[#22c55e] px-7 py-3.5 text-sm font-black text-[#08060e] transition-opacity duration-150 hover:opacity-92 cursor-pointer whitespace-nowrap sm:w-auto sm:text-base shrink-0"
          >
            احجز مكالمتك المجانية الآن
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[22px] border border-white/15 bg-[#130b24] lg:flex-row"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="إغلاق نافذة التكبير"
              className="absolute top-3 left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/90 text-white transition-colors hover:bg-[#1a0f2e] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Full image viewport */}
            <div className="relative flex flex-1 items-center justify-center bg-[#08060e] p-4 sm:p-6">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[64vh] w-auto max-w-full rounded-xl object-contain lg:max-h-[82vh]"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                      )
                    }
                    aria-label="الصورة السابقة"
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/85 text-white transition-colors hover:border-[#22c55e] hover:text-[#22c55e] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="الصورة التالية"
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/85 text-white transition-colors hover:border-[#22c55e] hover:text-[#22c55e] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Full details side panel */}
            <div className="flex w-full flex-col justify-between border-t border-white/10 p-6 lg:w-[320px] lg:border-t-0 lg:border-r">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#c4b5fd]">
                    {activeLightboxItem.category}
                  </span>
                  <span className="text-xs font-bold text-slate-400 tabular-nums">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>

                <span
                  dir="ltr"
                  className={`mt-3 inline-block rounded-lg px-3 py-1 font-brand text-sm font-black tabular-nums ${
                    activeLightboxItem.isDemo
                      ? 'border border-[#facc15]/60 bg-[#1a0f2e] text-[#facc15]'
                      : 'bg-[#22c55e] text-[#08060e]'
                  }`}
                >
                  {activeLightboxItem.metricBadge}
                </span>

                <h3 className="mt-3 text-xl font-black leading-snug text-white">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.85] text-slate-200">
                  {activeLightboxItem.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  scrollToRegister();
                }}
                className="mt-6 min-h-[48px] w-full rounded-full bg-[#22c55e] px-5 py-3 text-sm font-black text-[#08060e] transition-opacity hover:opacity-92 cursor-pointer"
              >
                احجز مكالمتك المجانية الآن
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

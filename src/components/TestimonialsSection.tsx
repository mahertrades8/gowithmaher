import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageSquareQuote, X } from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../data/coachingData';

interface TestimonialsSectionProps {
  onBookCall: () => void;
}

export function TestimonialsSection({ onBookCall }: TestimonialsSectionProps) {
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

  const activeItem: TestimonialItem | null =
    activeIndex !== null ? TESTIMONIALS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % TESTIMONIALS.length,
        );
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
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
    const clamped = Math.max(0, Math.min(targetIndex, TESTIMONIALS.length - 1));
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

    for (let i = 0; i < TESTIMONIALS.length; i += 1) {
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
      prev === null ? null : (prev + 1) % TESTIMONIALS.length,
    );
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  };

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-white/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#c4b5fd]">نتائج وتجارب موثّقة</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-[1.25] text-white">
            تجارب حقيقية من المتدربين
          </h2>
          <p className="mt-3 text-base text-slate-300">
            محادثات حقيقية من متدربين بدأوا بخطة واضحة ومتابعة مباشرة — اضغط على أي محادثة
            لتكبيرها وقراءة التفاصيل كاملة.
          </p>
        </div>

        {/* Swipeable Horizontal Carousel (RTL) */}
        <div
          ref={sliderRef}
          onScroll={handleSliderScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={finishDrag}
          onMouseLeave={finishDrag}
          aria-label="معرض تجارب المتدربين"
          className={`mt-10 flex gap-5 overflow-x-auto pb-3 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? 'cursor-grabbing snap-none scroll-auto'
              : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          }`}
        >
          {TESTIMONIALS.map((item, index) => {
            const hasFailed = Boolean(failedImages[item.id]);

            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#130b24] transition-colors duration-150 hover:border-[#7c3aed]/60 sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
              >
                {/* Clickable screenshot thumbnail opening Lightbox */}
                <button
                  type="button"
                  onClick={() => handleCardClick(index)}
                  aria-label={`تكبير محادثة ${item.name} — ${item.badge}`}
                  className="group relative aspect-[4/5] w-full overflow-hidden bg-[#0a0712] p-1.5 text-right cursor-pointer focus-visible:ring-2 focus-visible:ring-[#22c55e]"
                >
                  {!hasFailed ? (
                    <img
                      src={item.image}
                      alt={`شهادة وتجربة ${item.name} في التدريب مع كوتش ماهر`}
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
                      <MessageSquareQuote
                        className="h-10 w-10 text-[#c4b5fd]"
                        aria-hidden="true"
                      />
                      <p className="mt-3 text-base font-extrabold text-white">{item.name}</p>
                      <p className="mt-1 text-xs text-slate-400">{item.badge}</p>
                    </div>
                  )}

                  {/* Measured bottom scrim with clear zoom affordance */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#08060e]/95 via-[#08060e]/65 to-transparent px-4 pt-12 pb-3.5">
                    <span className="text-xs font-bold text-slate-200">
                      اضغط لقراءة المحادثة كاملة
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#130b24]/90 text-[#22c55e] transition-transform duration-150 group-hover:scale-105">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                {/* Name, experience badge, and concise summary */}
                <div className="flex flex-1 flex-col justify-between border-t border-white/10 p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-black text-white">{item.name}</h3>
                      <span className="rounded-md border border-[#7c3aed]/50 bg-[#1e1233] px-2.5 py-1 text-xs font-extrabold text-[#d8b4fe]">
                        {item.badge}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-[1.85] text-slate-300">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Minimal Pagination Dots */}
        <div
          className="mt-5 flex items-center justify-center gap-2"
          aria-label="مؤشرات التنقل بين تجارب المتدربين"
        >
          {TESTIMONIALS.map((item, idx) => {
            const isActive = activeSlide === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`الانتقال إلى تجربة ${item.name}`}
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

        {/* High-converting CTA Banner directly below testimonials */}
        <div className="mt-12 rounded-[22px] border border-[#7c3aed]/70 bg-[#1a0f2e] p-7 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-bold text-[#c4b5fd]">الخطوة التالية لك</p>
              <h3 className="mt-1.5 text-[clamp(1.4rem,2.8vw,2rem)] font-black leading-[1.3] text-white">
                جاهز تنتقل من التردد والعشوائية إلى خطة تداول واضحة تناسب وضعك؟
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                احجز مكالمتك الاستشارية الآن لنحدد مستواك ونبني لك خارطة طريق عملية خطوة بخطوة.
              </p>
            </div>

            <button
              type="button"
              onClick={onBookCall}
              className="min-h-[54px] w-full rounded-full bg-[#22c55e] px-8 py-4 text-base font-black text-[#08060e] transition-opacity duration-150 hover:opacity-92 cursor-pointer whitespace-nowrap sm:w-auto shrink-0"
            >
              احجز مكالمتك الاستشارية الآن
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox modal for full-resolution reading */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`محادثة ${activeItem.name}`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[22px] border border-white/15 bg-[#130b24] lg:flex-row"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="إغلاق نافذة التكبير"
              className="absolute top-3 left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/90 text-white transition-colors hover:bg-[#1a0f2e] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Full image viewport */}
            <div className="relative flex flex-1 items-center justify-center bg-[#08060e] p-4 sm:p-6">
              <img
                src={activeItem.image}
                alt={`المحادثة الكاملة مع ${activeItem.name}`}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto max-w-full rounded-xl object-contain lg:max-h-[82vh]"
              />

              {/* Next / Previous navigation controls inside Lightbox */}
              <button
                type="button"
                onClick={showPrev}
                aria-label="التجربة السابقة"
                className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/85 text-white transition-colors hover:border-[#22c55e] hover:text-[#22c55e] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="التجربة التالية"
                className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#08060e]/85 text-white transition-colors hover:border-[#22c55e] hover:text-[#22c55e] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            {/* Context panel */}
            <div className="flex w-full flex-col justify-between border-t border-white/10 p-6 lg:w-[320px] lg:border-t-0 lg:border-r">
              <div>
                <p className="text-xs font-bold text-slate-400 tabular-nums">
                  {activeIndex + 1} / {TESTIMONIALS.length}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <h3 className="text-2xl font-black text-white">{activeItem.name}</h3>
                  <span className="rounded-md border border-[#7c3aed]/50 bg-[#1e1233] px-2.5 py-1 text-xs font-extrabold text-[#d8b4fe]">
                    {activeItem.badge}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-[1.85] text-slate-200">
                  {activeItem.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveIndex(null);
                  onBookCall();
                }}
                className="mt-6 min-h-[48px] w-full rounded-full bg-[#22c55e] px-5 py-3 text-sm font-black text-[#08060e] transition-opacity hover:opacity-92 cursor-pointer"
              >
                احجز مكالمتك الاستشارية الآن
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

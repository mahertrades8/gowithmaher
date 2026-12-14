export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06040b] py-10">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center md:px-8">
        <div>
          <a href="#top" dir="ltr" className="font-brand text-xl font-black text-white">
            GO WITH MAHER
          </a>
          <p className="mt-1 text-xs font-semibold text-slate-400">
            نظام + مدرب · الأسواق المالية والذكاء الاصطناعي
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-400">
          <a href="#story" className="transition-colors hover:text-white">
            القصّة
          </a>
          <a href="#how-we-work" className="transition-colors hover:text-white">
            كيف نعمل معاً
          </a>
          <a href="#testimonials" className="transition-colors hover:text-white">
            تجارب المتدربين
          </a>
          <a href="#faq" className="transition-colors hover:text-white">
            الأسئلة الشائعة
          </a>
          <a href="#register" className="transition-colors hover:text-white">
            احجز مكالمتك
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[1120px] border-t border-white/8 px-5 pt-6 text-xs text-slate-500 md:px-8">
        © {new Date().getFullYear()} GO WITH MAHER. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}

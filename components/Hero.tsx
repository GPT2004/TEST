// components/Hero.tsx
export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 md:left-1/2">
        <img
          src="/images/hero.avif"
          alt="ProWatch Series 9"
          className="w-full h-full object-cover opacity-60 md:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-50 via-ink-50/80 to-transparent dark:from-ink-900 dark:via-ink-900/80" />
      </div>

      <div className="relative px-6 py-20 md:py-28 max-w-4xl mx-auto w-full">
        <div className="max-w-xl">
          <div className="flex gap-3 mb-6 flex-wrap text-sm">
            <span className="surface px-3 py-1 rounded-full border surface-border">🎓 Ưu đãi sinh viên</span>
            <span className="surface px-3 py-1 rounded-full border surface-border">⭐ 4.9/5 đánh giá</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
            ProWatch<br />Series 9
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-md">
            Smartwatch AI cao cấp — pin 14 ngày, theo dõi sức khoẻ chuẩn y tế, thiết kế Titanium sang trọng.
          </p>
          <div className="flex gap-3 flex-wrap">
            <a href="#products" className="inline-block bg-primary hover:bg-primary-hover text-white font-medium px-8 py-3 rounded-lg transition">
              Khám phá ngay
            </a>
            <a href="#specs" className="inline-block surface border surface-border font-medium px-8 py-3 rounded-lg transition hover:border-primary">
              Thông số kỹ thuật
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// components/Storytelling.tsx
'use client';

import { useEffect, useRef, useState } from 'react';

const STAGES = [
  {
    icon: '🎨',
    label: 'Thiết kế',
    title: 'Thiết kế tinh xảo',
    desc: 'Khung Titanium nguyên khối, kính Sapphire chống xước — mỗi chi tiết đều được chế tác tỉ mỉ để tôn lên phong cách của bạn.',
    gradient: 'from-orange-400/30 to-pink-500/30',
  },
  {
    icon: '🤖',
    label: 'Công nghệ',
    title: 'Sức mạnh AI on-device',
    desc: 'ProChip S9 xử lý dữ liệu sức khoẻ theo thời gian thực, học thói quen của bạn để đưa ra gợi ý cá nhân hoá mỗi ngày.',
    gradient: 'from-blue-400/30 to-indigo-500/30',
  },
  {
    icon: '❤️',
    label: 'Trải nghiệm',
    title: 'Đồng hành mọi khoảnh khắc',
    desc: 'Từ buổi chạy bộ sáng sớm đến giấc ngủ ban đêm, ProWatch Series 9 luôn ở đó — bền bỉ suốt 14 ngày không cần sạc.',
    gradient: 'from-rose-400/30 to-red-500/30',
  },
];

// Mỗi giai đoạn chiếm 80% chiều cao màn hình khi cuộn (nhẹ tay hơn 100vh/giai đoạn)
const VH_PER_STAGE = 80;

export default function Storytelling() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const sectionHeight = el.offsetHeight - window.innerHeight;
      if (sectionHeight <= 0) return;

      const scrolledIntoSection = -rect.top;
      const p = Math.min(Math.max(scrolledIntoSection / sectionHeight, 0), 1);
      setProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bấm vào thanh tiến trình -> cuộn trang thật tới đúng vị trí của giai đoạn đó
  const jumpToStage = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const sectionHeight = el.offsetHeight - window.innerHeight;
    const sectionTop = el.offsetTop;
    const targetProgress = (i + 0.5) / STAGES.length;
    window.scrollTo({ top: sectionTop + sectionHeight * targetProgress, behavior: 'smooth' });
  };

  const stageIndex = Math.min(Math.floor(progress * STAGES.length), STAGES.length - 1);
  const stage = STAGES[stageIndex];
  const stageLocalProgress = (progress * STAGES.length) % 1;

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${STAGES.length * VH_PER_STAGE}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden surface flex items-center">
        {/* Nền Parallax - di chuyển chậm hơn nội dung, đổi màu theo giai đoạn */}
        <div
          className={`absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br ${stage.gradient} blur-3xl transition-colors duration-700`}
          style={{ transform: `translateY(${progress * -100}px)` }}
        />
        <div
          className="absolute -bottom-32 -left-16 w-72 h-72 rounded-full bg-primary/10 blur-3xl"
          style={{ transform: `translateY(${progress * 80}px)` }}
        />

        <div className="relative max-w-5xl w-full mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          {/* Card icon nhỏ gọn, hơi nảy theo tiến trình cuộn trong từng giai đoạn */}
          <div className="flex justify-center order-2 md:order-1">
            <div
              className={`relative w-44 h-44 md:w-52 md:h-52 rounded-3xl bg-gradient-to-br ${stage.gradient} border surface-border flex items-center justify-center transition-colors duration-500`}
              style={{ transform: `translateY(${(stageLocalProgress - 0.5) * -16}px)` }}
            >
              <div className="absolute inset-3 rounded-2xl surface border surface-border" />
              <div className="relative text-5xl md:text-6xl">{stage.icon}</div>
              <div className="absolute -bottom-3 -right-3 surface border surface-border rounded-full w-10 h-10 flex items-center justify-center font-bold text-primary text-xs shadow-lg">
                {stageIndex + 1}/{STAGES.length}
              </div>
            </div>
          </div>

          {/* Nội dung - đổi theo đúng vị trí cuộn thật, không phải bộ đếm thời gian */}
          <div className="order-1 md:order-2">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-2">
              {stage.label}
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold mb-3 leading-tight">{stage.title}</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6 max-w-md">
              {stage.desc}
            </p>

            {/* Bấm vào thanh để cuộn nhảy thẳng tới giai đoạn đó */}
            <div className="flex gap-2 max-w-xs">
              {STAGES.map((_, i) => {
                const segmentProgress =
                  i < stageIndex ? 1 : i > stageIndex ? 0 : stageLocalProgress;
                return (
                  <button
                    key={i}
                    onClick={() => jumpToStage(i)}
                    aria-label={`Đi tới giai đoạn ${i + 1}`}
                    className="h-1.5 flex-1 rounded-full bg-gray-400/20 overflow-hidden cursor-pointer"
                  >
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${segmentProgress * 100}%` }}
                    />
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-gray-400 mt-3">Cuộn chuột hoặc bấm vào thanh để xem tiếp →</p>
          </div>
        </div>
      </div>
    </section>
  );
}

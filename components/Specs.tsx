// components/Specs.tsx
import ScrollReveal from './ScrollReveal';

const specs = [
  { icon: '🖥️', title: 'Màn hình', desc: 'AMOLED 1.9" Always-On, 2000 nits, kính Sapphire chống xước' },
  { icon: '⚙️', title: 'Chip xử lý', desc: 'ProChip S9 Dual-Core, hỗ trợ AI on-device, RAM 2GB' },
  { icon: '🔋', title: 'Pin & Sạc', desc: '410mAh, 14 ngày sử dụng thường, sạc nhanh 0-80% trong 45 phút' },
  { icon: '💧', title: 'Chống nước', desc: 'Chuẩn 5ATM, bơi/snorkeling an toàn, không lặn sâu quá 50m' },
  { icon: '❤️', title: 'Cảm biến sức khoẻ', desc: 'Nhịp tim (±2bpm), SpO2, ECG, đo nhiệt độ da, theo dõi giấc ngủ' },
  { icon: '📡', title: 'Kết nối', desc: 'Bluetooth 5.3, Wi-Fi, NFC, GPS hai băng tần, tuỳ chọn eSIM' },
  { icon: '📐', title: 'Kích thước & Trọng lượng', desc: '44mm, khung Titanium, 38g (không tính dây đeo)' },
  { icon: '📱', title: 'Tương thích', desc: 'iOS 15+ và Android 9+, qua ứng dụng ProWatch Companion' },
];

export default function Specs() {
  return (
    <section id="specs" className="px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl font-bold mb-2 text-center">Thông Số Kỹ Thuật</h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-10">
            ProWatch Series 9 — Chi tiết kỹ thuật đầy đủ
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {specs.map((s, idx) => (
            <ScrollReveal key={s.title} delay={(idx % 4) * 80}>
              <div className="card h-full">
                <div className="text-xl mb-2">{s.icon}</div>
                <div className="font-semibold mb-1">{s.title}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{s.desc}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

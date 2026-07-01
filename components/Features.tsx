// components/Features.tsx
import ScrollReveal from './ScrollReveal';

const features = [
  { icon: '⚡', title: 'Ultra-Fast Performance', desc: 'Custom AI chip delivers instant app launches and real-time data processing' },
  { icon: '🎨', title: 'Premium Design', desc: 'Titanium build with sapphire crystal glass in 10 stunning colors' },
  { icon: '🏥', title: 'Medical Grade', desc: 'FDA-approved health sensors with clinical-grade accuracy' },
  { icon: '🌙', title: 'Extended Warranty', desc: '2-year international warranty plus 30-day money-back guarantee' },
  { icon: '💪', title: 'Sports Ready', desc: '100+ workout modes with auto-detection and real-time coaching' },
  { icon: '🤖', title: 'Intelligent Assistant', desc: 'AI-powered voice commands in 50+ languages with context awareness' },
];

export default function Features() {
  return (
    <section className="px-6 py-16 surface border-t surface-border">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl font-bold mb-10 text-center">Why ProWatch Series 9?</h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => (
            <ScrollReveal key={f.title} delay={idx * 80}>
              <div className="card h-full">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

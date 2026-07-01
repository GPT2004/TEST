// components/RecentlyViewed.tsx
'use client';

import { products } from '@/data/products';
import ScrollReveal from './ScrollReveal';

interface RecentlyViewedProps {
  viewedIds: number[];
}

export default function RecentlyViewed({ viewedIds }: RecentlyViewedProps) {
  if (viewedIds.length === 0) return null;

  const items = viewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="text-xl font-bold mb-6">🕓 Sản phẩm đã xem gần đây</h2>
        </ScrollReveal>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {items.map((p) => (
            <div key={p.id} className="card min-w-[180px] flex-shrink-0 animate-fade-in-card overflow-hidden" style={{ padding: 0 }}>
              <img
                src={p.image || '/images/watch-1.avif'}
                alt={p.name}
                className="w-full h-28 object-cover"
              />
              <div className="p-3">
                <div className="font-medium text-sm mb-1">{p.name}</div>
                <div className="text-sm text-gray-500">${p.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

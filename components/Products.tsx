// components/Products.tsx
'use client';

import { useEffect, useState } from 'react';
import { products } from '@/data/products';

interface ProductsProps {
  wishlist: number[];
  onAddToCart: (productId: number) => void;
  onToggleWishlist: (productId: number) => void;
  onViewProduct: (productId: number) => void;
}

const filters = [
  { key: 'all', label: 'All Models' },
  { key: 'premium', label: 'Premium Edition' },
  { key: 'ai', label: 'AI Enhanced' },
  { key: 'fitness', label: 'Sports & Fitness' },
  { key: 'budget', label: 'Affordable' },
  { key: 'deals', label: 'Best Value' },
];

export default function Products({ wishlist, onAddToCart, onToggleWishlist, onViewProduct }: ProductsProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const filtered = products.filter((p) => p.category.includes(activeFilter));

  return (
    <section id="products" className="px-6 py-16 surface border-t surface-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Chọn phiên bản phù hợp với bạn</h2>

        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm border transition active:scale-95 ${
                activeFilter === f.key
                  ? 'bg-primary border-primary text-white'
                  : 'surface-border bg-transparent hover:border-primary hover:text-primary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card">
                  <div className="skeleton w-full h-44 rounded-lg mb-4" />
                  <div className="skeleton h-4 w-3/4 rounded mb-2" />
                  <div className="skeleton h-3 w-full rounded mb-1" />
                  <div className="skeleton h-9 w-full rounded-lg mt-4" />
                </div>
              ))
            : filtered.map((p, idx) => (
                <div
                  key={p.id}
                  onClick={() => onViewProduct(p.id)}
                  className="card flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:border-primary/50 transition-all duration-200 animate-fade-in-card overflow-hidden"
                  style={{ animationDelay: `${idx * 60}ms`, padding: 0 }}
                >
                  <div className="relative w-full h-44 overflow-hidden">
                    <img
                      src={p.image || '/images/watch-1.avif'}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); onToggleWishlist(p.id); }}
                      className={`absolute top-2 right-2 w-8 h-8 rounded-full surface flex items-center justify-center text-sm transition-transform active:scale-75 ${wishlist.includes(p.id) ? 'opacity-100' : 'opacity-60'}`}
                      aria-label="Yêu thích"
                    >
                      ❤️
                    </button>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-semibold mb-1">{p.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex-1">{p.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-lg">${p.price}</div>
                        <div className="text-xs text-gray-500 line-through">${p.oldPrice}</div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); onAddToCart(p.id); }}
                        className="bg-primary hover:bg-primary-hover text-white text-sm px-4 py-2 rounded-lg transition active:scale-90"
                      >
                        Thêm
                      </button>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

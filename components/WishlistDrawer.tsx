// components/WishlistDrawer.tsx
'use client';

import { products } from '@/data/products';

interface WishlistDrawerProps {
  open: boolean;
  wishlist: number[];
  onClose: () => void;
  onRemove: (productId: number) => void;
  onAddToCart: (productId: number) => void;
}

export default function WishlistDrawer({ open, wishlist, onClose, onRemove, onAddToCart }: WishlistDrawerProps) {
  const items = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-96 surface border-l surface-border z-[300] transition-transform duration-300 ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex items-center justify-between p-5 border-b surface-border">
        <h3 className="font-semibold">❤️ Sản phẩm yêu thích</h3>
        <button onClick={onClose} className="text-xl">✕</button>
      </div>

      <div className="p-5 flex flex-col gap-3 overflow-y-auto" style={{ maxHeight: 'calc(100% - 70px)' }}>
        {items.length === 0 ? (
          <p className="text-center text-gray-500 py-10">Chưa có sản phẩm yêu thích nào</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="card !p-3 flex items-center gap-3 overflow-hidden">
              <img
                src={item.image || '/images/watch-1.avif'}
                alt={item.name}
                className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <strong className="block text-sm truncate">{item.name}</strong>
                <span className="text-sm text-gray-500">${item.price}</span>
              </div>
              <div className="flex flex-col gap-1 items-end flex-shrink-0">
                <button
                  onClick={() => onAddToCart(item.id)}
                  className="text-xs bg-primary text-white px-2.5 py-1 rounded-lg hover:bg-primary-hover"
                >
                  Thêm giỏ
                </button>
                <button onClick={() => onRemove(item.id)} className="text-xs text-red-500">
                  Bỏ thích
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

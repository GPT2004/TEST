// components/CartDrawer.tsx
'use client';

import { CartItem } from '@/lib/types';

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  onClose: () => void;
  onRemove: (productId: number) => void;
}

export default function CartDrawer({ open, cart, onClose, onRemove }: CartDrawerProps) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-96 surface border-l surface-border z-[300] transition-transform duration-300 ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex items-center justify-between p-5 border-b surface-border">
        <h3 className="font-semibold">🛒 Giỏ hàng</h3>
        <button onClick={onClose} className="text-xl">✕</button>
      </div>

      <div className="p-5 flex flex-col gap-3 overflow-y-auto" style={{ maxHeight: 'calc(100% - 140px)' }}>
        {cart.length === 0 ? (
          <p className="text-center text-gray-500 py-10">Giỏ hàng trống</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center card !p-3">
              <div>
                <strong className="block text-sm">{item.name}</strong>
                <small className="text-gray-500">×{item.quantity}</small>
              </div>
              <div className="text-right">
                <strong className="block text-sm">${item.price * item.quantity}</strong>
                <button onClick={() => onRemove(item.id)} className="text-xs text-red-500">
                  Xoá
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t surface-border font-semibold">
          Tổng: ${total}
        </div>
      )}
    </div>
  );
}

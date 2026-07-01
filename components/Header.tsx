// components/Header.tsx
'use client';

import { User } from '@supabase/supabase-js';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  isDark: boolean;
  user: User | null;
  onToggleTheme: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAuth: () => void;
}

export default function Header({
  cartCount,
  wishlistCount,
  isDark,
  user,
  onToggleTheme,
  onOpenCart,
  onOpenWishlist,
  onOpenAuth,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/90 dark:bg-ink-900/90 border-b border-black/10 dark:border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-6 py-4">
        <a href="#" className="text-2xl font-bold text-primary tracking-tight">
          ProWatch
        </a>

        <div className="flex-1 max-w-md hidden sm:block">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm, tính năng..."
            className="w-full px-4 py-2 rounded-lg surface surface-border border text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCart}
            className="relative w-10 h-10 rounded-lg surface flex items-center justify-center hover:border-primary border border-transparent transition"
            aria-label="Giỏ hàng"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button className="relative w-10 h-10 rounded-lg surface flex items-center justify-center" aria-label="Yêu thích" onClick={onOpenWishlist}>
            ❤️
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenAuth}
            className="w-10 h-10 rounded-lg surface flex items-center justify-center"
            title={user?.email || 'Đăng nhập'}
          >
            {user ? '✅' : '👤'}
          </button>

          <button onClick={onToggleTheme} className="px-3 py-2 rounded-lg surface text-sm whitespace-nowrap">
            {isDark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </header>
  );
}

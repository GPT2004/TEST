// app/page.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabaseClient';
import { sendTrack } from '@/lib/tracking';
import { products } from '@/data/products';
import { CartItem } from '@/lib/types';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Storytelling from '@/components/Storytelling';
import Specs from '@/components/Specs';
import Products from '@/components/Products';
import RecentlyViewed from '@/components/RecentlyViewed';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import AuthModal from '@/components/AuthModal';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
import Toast from '@/components/Toast';

const VIEWED_LIMIT = 6;

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [viewed, setViewed] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const scrollMarksRef = useRef<Set<number>>(new Set());
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ----- Toast helper -----
  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2000);
  };

  // ----- Khởi tạo -----
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    setIsDark(savedTheme !== 'light');

    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
    setWishlist(JSON.parse(localStorage.getItem('wishlist') || '[]'));
    setViewed(JSON.parse(localStorage.getItem('viewed') || '[]'));

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session) {
        setUser(session.user);
        await loadCartFromServer(session.user.id);
        await loadWishlistFromServer(session.user.id);
        await loadViewedFromServer(session.user.id);
      }
    });
  }, []);

  // ----- Theo dõi scroll: bắn sự kiện ở mốc 25/50/75/100% -----
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const max = document.body.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = Math.round((scrolled / max) * 100);

      [25, 50, 75, 100].forEach((mark) => {
        if (pct >= mark && !scrollMarksRef.current.has(mark)) {
          scrollMarksRef.current.add(mark);
          sendTrack('scroll', `${mark}%`);
          showToast(`📊 Đã ghi nhận: cuộn ${mark}%`);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ----- Theme toggle -----
  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  // ----- Cart -----
  const loadCartFromServer = async (userId: string) => {
    const { data, error } = await supabase.from('cart_items').select('*').eq('user_id', userId);
    if (error) return console.error(error);
    setCart(data.map((row) => ({ id: row.product_id, name: row.product_name, price: row.price, quantity: row.quantity })));
  };

  const loadWishlistFromServer = async (userId: string) => {
    const { data, error } = await supabase.from('wishlist_items').select('*').eq('user_id', userId);
    if (error) return console.error(error);
    setWishlist(data.map((row) => row.product_id));
  };

  // ----- Recently Viewed -----
  const loadViewedFromServer = async (userId: string) => {
    const { data, error } = await supabase
      .from('viewed_items')
      .select('*')
      .eq('user_id', userId)
      .order('viewed_at', { ascending: false });
    if (error) return console.error(error);

    const uniqueIds: number[] = [];
    for (const row of data) {
      if (!uniqueIds.includes(row.product_id)) uniqueIds.push(row.product_id);
      if (uniqueIds.length >= VIEWED_LIMIT) break;
    }
    setViewed(uniqueIds);
  };

  const recordView = async (productId: number) => {
    const product = products.find((p) => p.id === productId)!;

    if (!user) {
      setViewed((prev) => {
        const updated = [productId, ...prev.filter((id) => id !== productId)].slice(0, VIEWED_LIMIT);
        localStorage.setItem('viewed', JSON.stringify(updated));
        return updated;
      });
    } else {
      await supabase.from('viewed_items').insert({
        user_id: user.id, product_id: product.id, product_name: product.name,
      });
      await loadViewedFromServer(user.id);
    }

    sendTrack('view_product', product.name);
  };

  const addToCart = async (productId: number) => {
    const product = products.find((p) => p.id === productId)!;
    sendTrack('add_to_cart', product.name);
    showToast(`🛒 Đã thêm "${product.name}" vào giỏ`);

    if (!user) {
      setCart((prev) => {
        const existing = prev.find((c) => c.id === productId);
        const updated = existing
          ? prev.map((c) => (c.id === productId ? { ...c, quantity: c.quantity + 1 } : c))
          : [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
        localStorage.setItem('cart', JSON.stringify(updated));
        return updated;
      });
      return;
    }

    const { data: existingRow } = await supabase
      .from('cart_items').select('*').eq('user_id', user.id).eq('product_id', productId).maybeSingle();

    if (existingRow) {
      await supabase.from('cart_items').update({ quantity: existingRow.quantity + 1 }).eq('id', existingRow.id);
    } else {
      await supabase.from('cart_items').insert({
        user_id: user.id, product_id: product.id, product_name: product.name, price: product.price, quantity: 1,
      });
    }
    await loadCartFromServer(user.id);
  };

  const removeFromCart = async (productId: number) => {
    if (!user) {
      setCart((prev) => {
        const updated = prev.filter((c) => c.id !== productId);
        localStorage.setItem('cart', JSON.stringify(updated));
        return updated;
      });
      return;
    }
    await supabase.from('cart_items').delete().eq('user_id', user.id).eq('product_id', productId);
    await loadCartFromServer(user.id);
  };

  const toggleWishlist = async (productId: number) => {
    const product = products.find((p) => p.id === productId)!;
    const isAdding = !wishlist.includes(productId);
    sendTrack('add_to_wishlist', `${product.name} (${isAdding ? 'add' : 'remove'})`);
    if (isAdding) showToast(`❤️ Đã thêm "${product.name}" vào yêu thích`);

    if (!user) {
      setWishlist((prev) => {
        const updated = prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId];
        localStorage.setItem('wishlist', JSON.stringify(updated));
        return updated;
      });
      return;
    }

    const { data: existingRow } = await supabase
      .from('wishlist_items').select('*').eq('user_id', user.id).eq('product_id', productId).maybeSingle();

    if (existingRow) {
      await supabase.from('wishlist_items').delete().eq('id', existingRow.id);
    } else {
      await supabase.from('wishlist_items').insert({
        user_id: user.id, product_id: product.id, product_name: product.name, price: product.price,
      });
    }
    await loadWishlistFromServer(user.id);
  };

  const mergeLocalCartToServer = async (userId: string) => {
    const localCart: CartItem[] = JSON.parse(localStorage.getItem('cart') || '[]');
    for (const item of localCart) {
      const { data: existingRow } = await supabase
        .from('cart_items').select('*').eq('user_id', userId).eq('product_id', item.id).maybeSingle();
      if (existingRow) {
        await supabase.from('cart_items').update({ quantity: existingRow.quantity + item.quantity }).eq('id', existingRow.id);
      } else {
        await supabase.from('cart_items').insert({
          user_id: userId, product_id: item.id, product_name: item.name, price: item.price, quantity: item.quantity,
        });
      }
    }
    localStorage.removeItem('cart');
  };

  // ----- Auth -----
  const handleSignUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    return error ? { ok: false, error: error.message } : { ok: true };
  };

  const handleSignIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { ok: false, error: error.message };

    setUser(data.user);
    await mergeLocalCartToServer(data.user.id);
    await loadCartFromServer(data.user.id);
    await loadWishlistFromServer(data.user.id);
    await loadViewedFromServer(data.user.id);
    return { ok: true };
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
    setWishlist(JSON.parse(localStorage.getItem('wishlist') || '[]'));
    setViewed(JSON.parse(localStorage.getItem('viewed') || '[]'));
  };

  return (
    <main>
      <Header
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        isDark={isDark}
        user={user}
        onToggleTheme={toggleTheme}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
      />
      <Hero />
      <Features />
      <Storytelling />
      <Products
        wishlist={wishlist}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        onViewProduct={recordView}
      />
      <RecentlyViewed viewedIds={viewed} />
      <Specs />
      <Newsletter />
      <Footer />

      <CartDrawer open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onRemove={removeFromCart} />
      <WishlistDrawer
        open={wishlistOpen}
        wishlist={wishlist}
        onClose={() => setWishlistOpen(false)}
        onRemove={toggleWishlist}
        onAddToCart={addToCart}
      />
      <AuthModal
        open={authOpen}
        user={user}
        onClose={() => setAuthOpen(false)}
        onSignIn={handleSignIn}
        onSignUp={handleSignUp}
        onSignOut={handleSignOut}
      />
      {(cartOpen || wishlistOpen) && (
        <div className="fixed inset-0 bg-black/40 z-[290]" onClick={() => { setCartOpen(false); setWishlistOpen(false); }} />
      )}

      <Chatbot />
      <Toast message={toast} />
    </main>
  );
}

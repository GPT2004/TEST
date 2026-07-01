// components/Newsletter.tsx
'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import ScrollReveal from './ScrollReveal';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(clean)) {
      setMsg({ text: '⚠️ Email không hợp lệ.', ok: false });
      return;
    }

    setMsg({ text: 'Đang gửi...', ok: true });

    const { error } = await supabase.from('newsletter_subscribers').insert({ email: clean });

    if (error) {
      if (error.code === '23505') {
        setMsg({ text: '✅ Email này đã đăng ký trước đó rồi!', ok: true });
      } else {
        setMsg({ text: '⚠️ Có lỗi xảy ra, vui lòng thử lại.', ok: false });
        console.error(error);
      }
      return;
    }

    setMsg({ text: '✅ Đăng ký thành công! Cảm ơn bạn đã quan tâm ProWatch.', ok: true });
    setEmail('');
  };

  return (
    <section className="px-6 py-16 surface border-t surface-border text-center">
      <div className="max-w-md mx-auto">
        <ScrollReveal>
        <h2 className="text-2xl font-bold mb-2">Đăng Ký Nhận Tin Khuyến Mãi</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Nhận thông tin ưu đãi, ra mắt sản phẩm mới và mẹo sử dụng ProWatch sớm nhất.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2 flex-wrap justify-center">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Nhập email của bạn"
            className="flex-1 min-w-[220px] px-4 py-3 rounded-lg surface-border border bg-transparent text-sm"
          />
          <button type="submit" className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg text-sm whitespace-nowrap">
            Đăng ký
          </button>
        </form>
        {msg && <p className={`mt-3 text-sm ${msg.ok ? 'text-green-500' : 'text-red-500'}`}>{msg.text}</p>}
        </ScrollReveal>
      </div>
    </section>
  );
}

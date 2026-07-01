// components/AuthModal.tsx
'use client';

import { useState } from 'react';
import { User } from '@supabase/supabase-js';

interface AuthModalProps {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onSignIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  onSignUp: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  onSignOut: () => void;
}

export default function AuthModal({ open, user, onClose, onSignIn, onSignUp, onSignOut }: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  if (!open) return null;

  const handleSignIn = async () => {
    const res = await onSignIn(email, password);
    setMsg(res.ok ? '✅ Đăng nhập thành công!' : `⚠️ ${res.error}`);
    if (res.ok) setTimeout(onClose, 600);
  };

  const handleSignUp = async () => {
    if (password.length < 6) {
      setMsg('⚠️ Mật khẩu tối thiểu 6 ký tự.');
      return;
    }
    const res = await onSignUp(email, password);
    setMsg(res.ok ? '✅ Đăng ký thành công! Bạn có thể đăng nhập ngay.' : `⚠️ ${res.error}`);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[400] flex items-center justify-center px-4">
      <div className="surface rounded-xl p-8 w-full max-w-sm flex flex-col gap-3">
        <h3 className="font-semibold text-lg">{user ? `Xin chào, ${user.email}` : 'Đăng nhập / Đăng ký'}</h3>

        {!user && (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3 py-2 rounded-lg surface-border border bg-transparent text-sm"
            />
            <input
              type="password"
              placeholder="Mật khẩu (tối thiểu 6 ký tự)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-3 py-2 rounded-lg surface-border border bg-transparent text-sm"
            />
            <div className="flex gap-2">
              <button onClick={handleSignIn} className="flex-1 bg-primary hover:bg-primary-hover text-white py-2 rounded-lg text-sm">
                Đăng nhập
              </button>
              <button onClick={handleSignUp} className="flex-1 bg-primary hover:bg-primary-hover text-white py-2 rounded-lg text-sm">
                Đăng ký
              </button>
            </div>
          </>
        )}

        {user && (
          <button
            onClick={() => { onSignOut(); onClose(); }}
            className="py-2 rounded-lg text-sm bg-red-500 text-white"
          >
            Đăng xuất
          </button>
        )}

        {msg && <p className="text-sm text-gray-500">{msg}</p>}

        <button onClick={onClose} className="text-sm text-gray-500 mt-1">
          Đóng
        </button>
      </div>
    </div>
  );
}

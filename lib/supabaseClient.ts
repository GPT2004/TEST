// lib/supabaseClient.ts
// Đọc URL + anon key từ biến môi trường (.env.local khi chạy local, hoặc
// Environment Variables trên Vercel khi deploy). KHÔNG hardcode key trực tiếp
// trong file này như bản HTML cũ — Next.js cho phép quản lý qua env sạch hơn.

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // Chỉ cảnh báo ở console, không throw để build không bị fail nếu env chưa set
  console.warn(
    '⚠️ Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc NEXT_PUBLIC_SUPABASE_ANON_KEY trong .env.local'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

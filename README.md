# ProWatch Landing Page — Next.js + Tailwind + Supabase

Bản port từ `index.html` (vanilla JS) sang Next.js (App Router, Static Export) để cải thiện SEO/Performance, vẫn deploy free trên Vercel.

## Biến môi trường cần có (.env.local khi chạy local / Vercel Environment Variables khi deploy)

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
GEMINI_API_KEY=...                    # lấy free tại https://aistudio.google.com/app/apikey
DISCORD_TRACKING_WEBHOOK_URL=...      # Discord Server > Integrations > Webhooks > New Webhook
```

## Chạy local

```bash
npm install
cp .env.local.example .env.local   # rồi điền đúng key Supabase của bạn (đã điền sẵn mẫu trong file)
npm run dev
```
Mở http://localhost:3000

## Build & deploy lên Vercel

```bash
npm run build
```
Lưu ý: dự án **không dùng `output:'export'`** (đã bỏ) vì cần API Routes (`app/api/chat`, `app/api/track`) chạy trên server để giấu `GEMINI_API_KEY` và `DISCORD_TRACKING_WEBHOOK_URL`. Next.js App Router vẫn tự động pre-render các trang tĩnh thành HTML lúc build (Static Generation mặc định), nên SEO/Performance vẫn tốt như mong muốn ban đầu — chỉ là không xuất ra thư mục `out/` tĩnh hoàn toàn như static export, mà Vercel sẽ tự host đúng theo cơ chế Next.js (vừa có HTML tĩnh, vừa có Serverless Functions cho 2 API routes).

1. Push code lên GitHub.
2. Vào vercel.com → Import repo → Vercel tự nhận diện Next.js, build mặc định không cần chỉnh gì.
3. Settings → Environment Variables → thêm đủ 4 biến ở trên.
4. Redeploy.

**Nếu vẫn muốn deploy lên Netlify/Cloudflare Pages** (không phải Vercel): 2 nền tảng này cũng hỗ trợ Next.js full-stack (kể cả API Routes) qua adapter riêng của họ, không cần `output:'export'` — chỉ cần chọn đúng framework preset "Next.js" lúc import project, không phải build thủ công.


## Cấu trúc dự án

```
app/
  layout.tsx     <- Metadata SEO (title, description, Open Graph) — render server-side, tốt cho SEO
  page.tsx       <- Trang chính, quản lý toàn bộ state (cart, wishlist, auth, theme)
  globals.css    <- Tailwind + biến theme dark/light
components/
  Header, Hero, Features, Specs, Products, CartDrawer, AuthModal, Newsletter, Footer
data/
  products.ts    <- Danh sách sản phẩm (sửa trực tiếp ở đây nếu muốn đổi/thêm sản phẩm)
lib/
  supabaseClient.ts  <- Khởi tạo Supabase client từ biến môi trường
  types.ts           <- TypeScript types (Product, CartItem)
```

## Những gì đã port + thêm mới từ bản HTML cũ

- Hero, Features ("Why ProWatch Series 9?"), Specs (Thông số kỹ thuật), Products (filter + add to cart + wishlist), Cart Drawer, Auth (đăng ký/đăng nhập/đăng xuất qua Supabase), Newsletter signup, Dark/Light mode.
- **Mới:** Recently Viewed (sản phẩm đã xem, lưu Supabase nếu đăng nhập / localStorage nếu khách vãng lai).
- **Mới:** Chatbot góc màn hình, gọi `app/api/chat` (proxy Gemini API).
- **Mới:** Theo dõi hành vi click/scroll, gọi `app/api/track` (forward Discord Webhook), kèm Toast hiển thị "Đã ghi nhận..." cho người dùng thấy trực quan.
- **Mới:** Skeleton Loading khi tải sản phẩm, Micro-interactions (hover/active scale, fade-in card khi xuất hiện, scroll reveal).

## Những phần CHƯA port (lược bớt để gọn)

Testimonials, Top Categories, Awards, Blog, FAQ, Scrollytelling/Parallax — đây đều là phần trang trí/marketing phụ hoặc điểm cộng khó, không nằm trong yêu cầu bắt buộc của đề bài.

## Vì sao chọn cách này cho SEO/Performance

Metadata (`title`, `description`, `og:*`) khai báo qua Next.js Metadata API trong `app/layout.tsx` — render thật trong HTML lúc build (Static Generation mặc định của App Router), không phải JS chèn sau, giúp Google index nhanh và cải thiện điểm Performance trên PageSpeed Insights (Mobile) so với SPA thuần (React/Vite không SSR).


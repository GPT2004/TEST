/** @type {import('next').NextConfig} */
const nextConfig = {
  // Không dùng output:'export' vì cần API Routes (app/api/chat, app/api/track)
  // để giấu API key (Gemini, Discord Webhook) phía server.
  // Khi deploy trên Vercel, các trang tĩnh (page.tsx không có dữ liệu động)
  // vẫn tự động được pre-render thành HTML tĩnh lúc build (Static Generation
  // mặc định của App Router) - vẫn đảm bảo SEO/Performance tốt như mong muốn,
  // đồng thời API Routes vẫn chạy được bình thường.
  images: { unoptimized: true },
};

module.exports = nextConfig;

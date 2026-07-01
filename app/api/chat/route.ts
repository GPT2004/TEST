// app/api/chat/route.ts
// Next.js Route Handler — chạy trên server (Vercel Function), giấu GEMINI_API_KEY.
// Gọi từ frontend bằng fetch('/api/chat', { method: 'POST', body: ... })

const SYSTEM_CONTEXT = `
Bạn là trợ lý ảo tư vấn sản phẩm cho ProWatch Series 9, một chiếc smartwatch cao cấp.
Thông số chính: pin 14 ngày, cảm biến sức khỏe chuẩn FDA, đo nhịp tim sai số ±2 bpm,
đo SpO2 chuẩn bệnh viện, chống nước 5ATM (bơi/snorkeling được, không lặn sâu quá 50m),
bảo hành quốc tế 2 năm, đổi trả miễn lý do trong 30 ngày, khung Titanium 44mm.
Trả lời ngắn gọn, thân thiện, đúng trọng tâm bằng tiếng Việt (trừ khi khách hỏi tiếng Anh).
Nếu không chắc thông tin, đừng bịa, đề nghị khách liên hệ bộ phận hỗ trợ.
`.trim();

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    if (!message || typeof message !== 'string' || !message.trim()) {
      return Response.json({ ok: false, error: 'Tin nhắn trống' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json({ ok: false, error: 'Server chưa cấu hình GEMINI_API_KEY' }, { status: 500 });
    }

    const contents = [
      { role: 'user', parts: [{ text: SYSTEM_CONTEXT }] },
      { role: 'model', parts: [{ text: 'Đã hiểu, mình sẵn sàng tư vấn về ProWatch Series 9.' }] },
      ...((Array.isArray(history) ? (history as ChatHistoryItem[]) : []).slice(-10).map((h) => ({
        role: h.role === 'model' ? 'model' : 'user',
        parts: [{ text: String(h.text || '').slice(0, 1000) }],
      }))),
      { role: 'user', parts: [{ text: message.trim().slice(0, 1000) }] },
    ];

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const geminiRes = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents }),
    });

    const data = await geminiRes.json();

    if (!geminiRes.ok) {
      console.error('Gemini API error:', data);
      return Response.json({ ok: false, error: 'Chatbot tạm thời không phản hồi được' }, { status: 502 });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Xin lỗi, mình chưa có câu trả lời phù hợp. Bạn có thể liên hệ bộ phận hỗ trợ nhé!';

    return Response.json({ ok: true, reply });
  } catch (err) {
    console.error('Chat handler error:', err);
    return Response.json({ ok: false, error: 'Internal error' }, { status: 500 });
  }
}

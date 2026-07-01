// components/Chatbot.tsx
'use client';

import { useState } from 'react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

// Gợi ý câu hỏi nhanh, khớp đúng tính năng thật của ProWatch (xem app/api/chat/route.ts)
const SUGGESTIONS = [
  'Pin dùng được bao lâu?',
  'Có chống nước không?',
  'Đo được những gì về sức khoẻ?',
  'Chế độ bảo hành ra sao?',
  'Có tương thích iPhone không?',
  'Kích thước và cân nặng?',
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);

  const sendMessage = async (text: string) => {
    if (!text.trim() || sending) return;

    const newMessages: ChatMessage[] = [...messages, { role: 'user', text }];
    setMessages(newMessages);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: messages }),
      });
      const data = await res.json();
      const reply = data.ok ? data.reply : 'Xin lỗi, mình đang gặp sự cố. Vui lòng thử lại.';
      setMessages([...newMessages, { role: 'model', text: reply }]);
    } catch {
      setMessages([...newMessages, { role: 'model', text: 'Lỗi kết nối, thử lại sau.' }]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[450]">
      {open && (
        <div className="surface surface-border border rounded-xl w-80 max-h-[460px] flex flex-col mb-3 shadow-2xl overflow-hidden animate-fade-in-up">
          <div className="px-4 py-3 border-b surface-border font-semibold text-sm">
            💬 Tư vấn ProWatch
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2" style={{ maxHeight: 280 }}>
            {messages.length === 0 && (
              <p className="text-xs text-gray-500 mb-1">Xin chào! Hỏi mình về ProWatch Series 9 nhé 👋</p>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`text-sm px-3 py-2 rounded-lg max-w-[85%] ${
                  m.role === 'user' ? 'self-end bg-primary text-white' : 'self-start surface'
                }`}
              >
                {m.text}
              </div>
            ))}
            {sending && <div className="self-start text-xs text-gray-500">Đang trả lời...</div>}
          </div>

          {/* Gợi ý câu hỏi nhanh - luôn hiện để người dùng chọn thay vì gõ tay */}
          {!sending && (
            <div className="flex flex-wrap gap-1.5 px-3 pt-2 pb-1 border-t surface-border">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs px-2.5 py-1 rounded-full surface surface-border border hover:border-primary hover:text-primary transition active:scale-95"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex border-t surface-border">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi..."
              className="flex-1 px-3 py-2 bg-transparent text-sm outline-none"
            />
            <button type="submit" className="px-4 text-sm bg-primary text-white">
              Gửi
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-primary text-white text-xl shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        aria-label="Mở chatbot"
      >
        💬
      </button>
    </div>
  );
}

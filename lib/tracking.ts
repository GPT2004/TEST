// lib/tracking.ts
export async function sendTrack(event: string, label: string) {
  try {
    await fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, label, path: window.location.pathname }),
    });
  } catch {
    // Im lặng bỏ qua lỗi tracking, không ảnh hưởng trải nghiệm chính
  }
}

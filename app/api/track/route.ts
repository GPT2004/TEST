// app/api/track/route.ts
// Next.js Route Handler — nhận sự kiện hành vi (click/scroll), validate,
// forward sang Discord Webhook. Giấu DISCORD_TRACKING_WEBHOOK_URL phía server.

const ALLOWED_EVENTS = ['click', 'scroll', 'add_to_cart', 'add_to_wishlist', 'view_product', 'page_view'];

export async function POST(req: Request) {
  try {
    const { event, label, path } = await req.json();

    if (!event || !ALLOWED_EVENTS.includes(event)) {
      return Response.json({ ok: false, error: 'Sự kiện không hợp lệ' }, { status: 400 });
    }

    const safeLabel = (label || '').toString().slice(0, 200);
    const safePath = (path || '').toString().slice(0, 200);

    const webhookUrl = process.env.DISCORD_TRACKING_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: `🖱️ \`${event}\` — ${safeLabel} (trang: ${safePath})` }),
      }).catch((e) => console.error('Tracking webhook lỗi:', e));
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error('Track handler error:', err);
    return Response.json({ ok: false, error: 'Internal error' }, { status: 500 });
  }
}

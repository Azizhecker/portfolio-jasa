import 'server-only';

export async function sendOrderEmail(orderNumber: string, message: string): Promise<boolean> {
  const token = process.env.RESEND_API_KEY?.trim();
  const target = process.env.ORDER_ADMIN_EMAIL?.trim();
  const from = process.env.ORDER_FROM_EMAIL?.trim() || 'AzizBrandEskom <onboarding@resend.dev>';
  if (!token || !target) return false;
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Idempotency-Key': `order-email/${orderNumber}` },
      body: JSON.stringify({ from, to: [target], subject: `Pesanan Baru #${orderNumber} — AzizBrandEskom`, text: message }),
      signal: AbortSignal.timeout(8000), cache: 'no-store',
    });
    if (!response.ok) { console.error('Resend request failed', response.status); return false; }
    const result = await response.json();
    return typeof result.id === 'string' && result.id.length > 0;
  } catch { console.error('Resend request failed'); return false; }
}

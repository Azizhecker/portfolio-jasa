import 'server-only';

export async function sendOrderWhatsApp(message: string): Promise<boolean> {
  const token = process.env.FONNTE_TOKEN?.trim();
  const target = process.env.WHATSAPP_ADMIN_NUMBER?.replace(/\D/g, '').replace(/^0/, '62');
  if (!token || !target || !/^62\d{8,13}$/.test(target)) return false;
  try {
    const response = await fetch('https://api.fonnte.com/send', {
      method: 'POST', headers: { Authorization: token },
      body: new URLSearchParams({ target, message, countryCode: '62' }),
      signal: AbortSignal.timeout(8000), cache: 'no-store',
    });
    const result = await response.json();
    return response.ok && result.status === true;
  } catch { return false; }
}

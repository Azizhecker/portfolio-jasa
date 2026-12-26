
import "server-only";

type OrderEmailData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  packageName: string;
  total: number;
  downPayment: number;
  deadline: string;
  description: string;
};

// Mencegah input pelanggan menyisipkan kode HTML.
function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Format mata uang Rupiah.
function rupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

// Format tanggal Indonesia.
function formatDate(value: string): string {
  if (!value || value === "Fleksibel") {
    return "Fleksibel";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export async function sendOrderEmail(
  orderNumber: string,
  data: OrderEmailData
): Promise<boolean> {

  const token = process.env.RESEND_API_KEY?.trim();
  const target = process.env.ORDER_ADMIN_EMAIL?.trim();

  const from =
    process.env.ORDER_FROM_EMAIL?.trim() ||
    "AzizBrandEskom <onboarding@resend.dev>";

  if (!token || !target) {
    console.error("Konfigurasi Resend belum lengkap.");
    return false;
  }

  const adminUrl =
    "https://portfolio-jasa.vercel.app/admin";

  const phone = data.phone
    .replace(/[^0-9]/g, "")
    .replace(/^0/, "62");

  const whatsappUrl =
    `https://wa.me/${phone}?text=${encodeURIComponent(
      `Halo ${data.name}, kami dari AzizBrandEskom ingin mengonfirmasi pesanan #${orderNumber} Anda.`
    )}`;

  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const service = escapeHtml(data.service);
  const packageName = escapeHtml(data.packageName);
  const deadline = escapeHtml(formatDate(data.deadline));
  const number = escapeHtml(orderNumber);

  const description = escapeHtml(data.description)
    .replace(/\r?\n/g, "<br>");

  const total = rupiah(data.total);
  const dp = rupiah(data.downPayment);

  const html = `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport"
        content="width=device-width, initial-scale=1.0">
  <title>Pesanan Baru #${number}</title>
</head>

<body style="margin:0;padding:0;background:#eef2f7;
font-family:Arial,Helvetica,sans-serif;color:#0f172a;">

<table role="presentation" width="100%" cellspacing="0"
cellpadding="0" style="background:#eef2f7;">
<tr>
<td align="center" style="padding:24px 10px;">

<table role="presentation" width="100%" cellspacing="0"
cellpadding="0" style="max-width:620px;background:#ffffff;
border-radius:18px;overflow:hidden;border:1px solid #e2e8f0;">

<!-- HEADER -->
<tr>
<td align="center" style="background:#0b1020;padding:35px 20px;">

  <div style="font-size:30px;font-weight:800;color:#ffffff;
  letter-spacing:-1.5px;">
    AzizBrand<span style="color:#818cf8;">Eskom.</span>
  </div>

  <div style="color:#94a3b8;font-size:10px;
  letter-spacing:2px;margin-top:10px;">
    CREATIVE &amp; TECHNOLOGY STUDIO
  </div>

</td>
</tr>

<!-- INTRO -->
<tr>
<td align="center" style="padding:32px 24px 24px;">

  <div style="background:#eef2ff;color:#4f46e5;
  width:64px;height:64px;line-height:64px;
  border-radius:50%;font-size:30px;">
    &#128722;
  </div>

  <h1 style="font-size:26px;margin:18px 0 10px;">
    Pesanan Baru Diterima!
  </h1>

  <p style="color:#64748b;font-size:14px;
  line-height:1.7;margin:0;">
    Pelanggan telah melakukan pemesanan layanan
    melalui website AzizBrandEskom.
  </p>

  <div style="display:inline-block;background:#fff7ed;
  color:#c2410c;padding:8px 15px;border-radius:30px;
  font-size:11px;font-weight:bold;margin-top:18px;">
    MENUNGGU KONFIRMASI
  </div>

</td>
</tr>

<!-- CONTENT -->
<tr>
<td style="padding:0 24px 30px;">

  <!-- ORDER NUMBER -->
  <table role="presentation" width="100%" cellspacing="0"
  cellpadding="0" style="background:#f1f5f9;
  border-radius:12px;">
    <tr>
      <td style="padding:18px;">
        <div style="color:#64748b;font-size:12px;">
          Nomor Pesanan
        </div>
        <div style="font-size:25px;font-weight:bold;
        color:#4f46e5;margin-top:6px;">
          #${number}
        </div>
      </td>

      <td align="right" style="padding:18px;">
        <div style="color:#64748b;font-size:12px;">
          Target Deadline
        </div>
        <div style="font-size:14px;font-weight:bold;
        margin-top:8px;">
          ${deadline}
        </div>
      </td>
    </tr>
  </table>

  <!-- CUSTOMER -->
  <h2 style="font-size:17px;margin:28px 0 14px;">
    Informasi Pelanggan
  </h2>

  <table role="presentation" width="100%" cellspacing="0"
  cellpadding="0" style="font-size:13px;">

    <tr>
      <td style="padding:12px 0;color:#64748b;">
        Nama Pelanggan
      </td>
      <td align="right" style="font-weight:bold;
      overflow-wrap:anywhere;">
        ${name}
      </td>
    </tr>

    <tr>
      <td style="padding:12px 0;color:#64748b;
      border-top:1px solid #e2e8f0;">
        WhatsApp
      </td>
      <td align="right" style="border-top:1px solid #e2e8f0;">
        <a href="${escapeHtml(whatsappUrl)}"
        style="color:#059669;text-decoration:none;font-weight:bold;">
          +${escapeHtml(phone)}
        </a>
      </td>
    </tr>

    <tr>
      <td style="padding:12px 0;color:#64748b;
      border-top:1px solid #e2e8f0;">
        Email
      </td>
      <td align="right" style="border-top:1px solid #e2e8f0;
      overflow-wrap:anywhere;">
        ${email}
      </td>
    </tr>

  </table>

  <!-- SERVICE -->
  <h2 style="font-size:17px;margin:28px 0 14px;">
    Detail Pesanan
  </h2>

  <table role="presentation" width="100%" cellspacing="0"
  cellpadding="0" style="background:#f8fafc;
  border:1px solid #e2e8f0;border-radius:12px;">
    <tr>
      <td style="padding:20px;">

        <div style="font-size:11px;color:#64748b;
        letter-spacing:1px;">
          LAYANAN
        </div>

        <div style="font-size:21px;font-weight:bold;
        margin-top:7px;">
          ${service}
        </div>

        <div style="font-size:11px;color:#64748b;
        letter-spacing:1px;margin-top:20px;">
          PAKET LAYANAN
        </div>

        <div style="font-size:15px;font-weight:bold;
        color:#4f46e5;margin-top:7px;">
          ${packageName}
        </div>

      </td>
    </tr>
  </table>

  <!-- PAYMENT -->
  <h2 style="font-size:17px;margin:28px 0 14px;">
    Ringkasan Pembayaran
  </h2>

  <table role="presentation" width="100%" cellspacing="0"
  cellpadding="0">

    <tr>
      <td style="padding:14px 0;color:#64748b;font-size:14px;">
        Total Harga
      </td>
      <td align="right" style="font-weight:bold;font-size:18px;">
        ${total}
      </td>
    </tr>

    <tr>
      <td style="padding:14px 0;border-top:1px solid #e2e8f0;">
        <div style="font-size:14px;font-weight:bold;">
          Estimasi DP 50%
        </div>
        <div style="font-size:11px;color:#64748b;margin-top:5px;">
          Pembayaran awal proyek
        </div>
      </td>

      <td align="right" style="border-top:1px solid #e2e8f0;
      color:#4f46e5;font-size:23px;font-weight:bold;">
        ${dp}
      </td>
    </tr>

  </table>

  <!-- DESCRIPTION -->
  <h2 style="font-size:17px;margin:28px 0 14px;">
    Deskripsi Proyek
  </h2>

  <div style="background:#f8fafc;border:1px solid #e2e8f0;
  border-radius:12px;padding:18px;color:#475569;
  font-size:14px;line-height:1.8;overflow-wrap:anywhere;">
    ${description}
  </div>

  <!-- ADMIN BUTTON -->
  <table role="presentation" width="100%" cellspacing="0"
  cellpadding="0" style="margin-top:28px;">
    <tr>
      <td align="center" bgcolor="#4f46e5"
      style="border-radius:10px;">
        <a href="${adminUrl}" style="display:block;
        padding:17px 12px;color:#ffffff;font-weight:bold;
        font-size:14px;text-decoration:none;">
          Buka Dashboard Admin &#8599;
        </a>
      </td>
    </tr>
  </table>

  <!-- WHATSAPP BUTTON -->
  <table role="presentation" width="100%" cellspacing="0"
  cellpadding="0" style="margin-top:12px;">
    <tr>
      <td align="center" bgcolor="#ecfdf5"
      style="border-radius:10px;border:1px solid #a7f3d0;">
        <a href="${escapeHtml(whatsappUrl)}"
        style="display:block;padding:16px 12px;color:#047857;
        font-weight:bold;font-size:14px;text-decoration:none;">
          Hubungi Pelanggan via WhatsApp
        </a>
      </td>
    </tr>
  </table>

</td>
</tr>

<!-- FOOTER -->
<tr>
<td align="center" style="background:#f8fafc;
border-top:1px solid #e2e8f0;padding:26px 20px;">

  <p style="font-size:12px;color:#64748b;line-height:1.7;margin:0;">
    Email ini dikirim secara otomatis oleh sistem
    pemesanan AzizBrandEskom.
  </p>

  <p style="font-size:11px;color:#94a3b8;margin:14px 0 0;">
    &copy; ${new Date().getFullYear()} AzizBrandEskom.
    All rights reserved.
  </p>

</td>
</tr>

</table>
</td>
</tr>
</table>

</body>
</html>
`;

  // Cadangan apabila aplikasi email tidak menampilkan HTML.
  const text = [
    `PESANAN BARU — AzizBrandEskom`,
    `Nomor: #${orderNumber}`,
    `Nama: ${data.name}`,
    `WhatsApp: ${data.phone}`,
    `Email: ${data.email}`,
    `Layanan: ${data.service}`,
    `Paket: ${data.packageName}`,
    `Total: ${total}`,
    `Estimasi DP 50%: ${dp}`,
    `Deadline: ${formatDate(data.deadline)}`,
    `Deskripsi: ${data.description}`,
    `Dashboard Admin: ${adminUrl}`,
  ].join("\n");

  try {
    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "Idempotency-Key": `order-email/${orderNumber}`,
        },
        body: JSON.stringify({
          from,
          to: [target],
          subject: `Pesanan Baru #${orderNumber} | AzizBrandEskom`,
          html,
          text,
        }),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("Resend request failed", response.status);
      return false;
    }

    const result = await response.json();

    return typeof result.id === "string" &&
      result.id.length > 0;

  } catch {
    console.error("Resend request failed");
    return false;
  }
}

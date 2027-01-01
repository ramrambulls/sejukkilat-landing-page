/**
 * Shared WhatsApp & Indonesian Rupiah helpers for SejukKilat landing page.
 * Replace DEMO_WA_PHONE with your business WhatsApp number (format: 628...) before production use.
 */
export const DEMO_WA_PHONE = "6281200000000"; // Nomor WA demo tersensor (placeholder)

export function sanitizePhone(raw) {
  let digits = String(raw ?? "").replace(/\D+/g, "");
  if (!digits) {
    return DEMO_WA_PHONE;
  }
  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  }
  if (digits.startsWith("620")) {
    return `62${digits.slice(3)}`;
  }
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("8")) {
    return `62${digits}`;
  }
  return digits;
}

export function clampQty(value, max = 999) {
  if (value === "" || value === null || value === undefined) {
    return 0;
  }
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) {
    return 0;
  }
  return Math.min(Math.floor(num), max);
}

export function formatIDR(amount) {
  const num = Number(amount);
  const safe = Number.isFinite(num) && num > 0 ? Math.round(num) : 0;
  const formatted = String(safe).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp${formatted}`;
}

export function buildWhatsAppUrl(phone, lines) {
  const target = sanitizePhone(phone);
  const message = (Array.isArray(lines) ? lines : [String(lines ?? "")])
    .map((line) => String(line ?? "").trim())
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

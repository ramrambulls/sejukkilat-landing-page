import {
  DEMO_WA_PHONE,
  clampQty,
  formatIDR,
  buildWhatsAppUrl,
} from "./shared/wa-utils.js";

export const SERVICES = [
  {
    id: "cuci_ac",
    name: "Cuci AC Split",
    unit: "unit",
    price: 75000,
    note: "Diskon 10% otomatis untuk minimal 3 unit",
  },
  {
    id: "isi_freon",
    name: "Isi Freon R32/R410",
    unit: "unit",
    price: 250000,
    note: "Termasuk cek tekanan & kebocoran ringan",
  },
  {
    id: "cuci_sofa",
    name: "Cuci Sofa Hydro-Vacuum",
    unit: "dudukan",
    price: 60000,
    note: "Anti tungau, wangi segar, cepat kering",
  },
  {
    id: "cuci_kasur",
    name: "Cuci Kasur / Springbed",
    unit: "unit",
    price: 150000,
    note: "Ukuran Queen / King, angkat noda & debu",
  },
];

export function calculateHomeServiceQuote(quantities = {}) {
  const source = quantities && typeof quantities === "object" ? quantities : {};
  const items = [];
  let subtotal = 0;
  let discount = 0;

  for (const service of SERVICES) {
    const qty = clampQty(source[service.id], 50);
    if (qty <= 0) continue;
    const lineSubtotal = qty * service.price;
    items.push({
      id: service.id,
      name: service.name,
      unit: service.unit,
      qty,
      price: service.price,
      subtotal: lineSubtotal,
    });
    subtotal += lineSubtotal;
    if (service.id === "cuci_ac" && qty >= 3) {
      discount += Math.round(lineSubtotal * 0.1);
    }
  }

  return {
    items,
    subtotal,
    discount,
    total: Math.max(0, subtotal - discount),
  };
}

export function buildHomeServiceWhatsAppUrl({
  phone = DEMO_WA_PHONE,
  quantities = {},
  customerName = "",
  address = "",
  scheduleDate = "",
  scheduleSlot = "",
} = {}) {
  const quote = calculateHomeServiceQuote(quantities);
  const name = String(customerName ?? "").trim();
  const addr = String(address ?? "").trim();
  const date = String(scheduleDate ?? "").trim();
  const slot = String(scheduleSlot ?? "").trim();

  if (quote.items.length === 0) {
    return buildWhatsAppUrl(phone, [
      "Halo Admin SejukKilat, saya ingin tanya jadwal & layanan servis AC / cuci sofa.",
      name ? `Nama: ${name}` : "",
      addr ? `Alamat: ${addr}` : "",
    ]);
  }

  const lines = [
    "Halo Admin SejukKilat, saya ingin pesan layanan:",
    ...quote.items.map(
      (item) => `- ${item.name} x${item.qty} (${item.unit}) = ${formatIDR(item.subtotal)}`
    ),
    quote.discount > 0 ? `Diskon Promo Cuci AC (>=3 unit): -${formatIDR(quote.discount)}` : "",
    `Estimasi Total: ${formatIDR(quote.total)}`,
    name ? `Nama: ${name}` : "",
    addr ? `Alamat: ${addr}` : "",
    date ? `Tanggal Kunjungan: ${date}` : "",
    slot ? `Jam Kunjungan: ${slot}` : "",
    "Mohon konfirmasi ketersediaan teknisinya ya kak.",
  ];

  return buildWhatsAppUrl(phone, lines);
}

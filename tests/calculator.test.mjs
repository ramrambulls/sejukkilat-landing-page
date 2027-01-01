import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DEMO_WA_PHONE } from "../shared/wa-utils.js";
import {
  calculateHomeServiceQuote,
  buildHomeServiceWhatsAppUrl,
} from "../calculator.js";

test("DEMO_WA_PHONE uses censored placeholder number", () => {
  assert.equal(DEMO_WA_PHONE, "6281200000000");
});

test("calculateHomeServiceQuote computes line totals and 10% bulk AC discount for >=3 units", () => {
  const quote = calculateHomeServiceQuote({ cuci_ac: 3, cuci_sofa: 2 });
  assert.equal(quote.subtotal, 3 * 75000 + 2 * 60000);
  assert.equal(quote.discount, Math.round(3 * 75000 * 0.1));
  assert.equal(quote.total, quote.subtotal - quote.discount);
});

test("calculateHomeServiceQuote safely ignores negative, empty, and NaN quantities", () => {
  const quote = calculateHomeServiceQuote({
    cuci_ac: "-2",
    isi_freon: "",
    cuci_sofa: Number.NaN,
    cuci_kasur: "1.9",
  });
  assert.equal(quote.items.length, 1);
  assert.equal(quote.items[0].id, "cuci_kasur");
  assert.equal(quote.items[0].qty, 1);
  assert.equal(quote.total, 150000);
});

test("buildHomeServiceWhatsAppUrl formats itemized order using censored demo number", () => {
  const url = buildHomeServiceWhatsAppUrl({
    quantities: { cuci_ac: 2 },
    customerName: "Budi",
    address: "Jl. Melati No. 5, Depok",
    scheduleDate: "2027-01-05",
    scheduleSlot: "Pagi (09.00-12.00)",
  });
  assert.ok(url.startsWith("https://wa.me/6281200000000?text="));
  const text = decodeURIComponent(url.split("?text=")[1]);
  assert.match(text, /SejukKilat/);
  assert.match(text, /Cuci AC Split x2/);
  assert.match(text, /Rp150\.000/);
  assert.ok(!text.includes("NaN"));
});

test("all local relative assets and ES imports resolve cleanly", () => {
  const html = fs.readFileSync(path.resolve("index.html"), "utf8");
  for (const m of html.matchAll(/(?:href|src)="(\.[^"]+)"/g)) {
    assert.ok(fs.existsSync(path.resolve(m[1])), `Missing asset ${m[1]}`);
  }
  for (const m of html.matchAll(/\bfrom\s+["'](\.[^"']+)["']/g)) {
    assert.ok(fs.existsSync(path.resolve(m[1])), `Missing import ${m[1]}`);
  }
});

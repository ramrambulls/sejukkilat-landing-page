# SejukKilat — Landing Page Jasa Servis AC & Home Cleaning

Landing page statis (zero-backend, Rp0 biaya hosting) untuk bisnis jasa lokal/home service dengan **kalkulator estimasi biaya real-time**, **diskon otomatis 10% untuk >=3 unit Cuci AC**, pemilihan jadwal kunjungan, dan **order langsung ke WhatsApp**.

- **Live Demo:** https://rama-digital-studio.pages.dev/demos/sejukkilat/
- **Portfolio Hub:** https://rama-digital-studio.pages.dev

## Fitur Utama
- **Kalkulator Harga Real-Time:** Hitung otomatis subtotal, diskon promo >=3 unit Cuci AC (10%), dan estimasi total.
- **Format Pesan WhatsApp Otomatis:** Rincian layanan, jadwal kunjungan, nama, dan alamat otomatis tersusun rapi saat klik tombol order.
- **Mobile-First + Sticky Bottom Bar:** Tombol stepper 40x40px nyaman di layar HP.
- **UI Modern & Motion Halus:** Tipografi `Outfit` + `Work Sans` + `JetBrains Mono`, GSAP + ScrollTrigger dengan fallback `IntersectionObserver`, dan dukungan penuh `prefers-reduced-motion`.

## Catatan Nomor WhatsApp (Mode Demo)
Untuk keamanan privasi, nomor WhatsApp di repositori ini disensor menggunakan placeholder `6281200000000` di `shared/wa-utils.js` (`DEMO_WA_PHONE`). Ganti konstanta tersebut dengan nomor WA bisnis Anda (`628...`) sebelum deploy produksi.

## Menjalankan Lokal & Testing
```bash
# Jalankan unit test
npm test

# Preview lokal
npx serve .
```

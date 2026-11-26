# Bukti untuk presentasi (diambil 26 November 2026, sekitar 06:40–06:45 WIB)

Semua tangkapan layar ini satu kali pengamatan, bukan tren. Jangan dibaca sebagai "peringkat naik". Catatan: skor PageSpeed Insights (server Google) berbeda dari Lighthouse lokal di `AUDIT.md`; jangan dicampur dalam satu tabel.

| File | Menunjukkan | Cara diambil / catatan |
|---|---|---|
| `01-google-pbbsmart-rewritten.jpg` | Google menulis ulang "PBBSmart" menjadi "PBB Smart"; hasil teratas adalah layanan pemda lain (Jogja Smart Service, SMARTPBB Tarakan, SMART-PBB Bangka Selatan, SmartGIS) | Browser bawaan Claude, tanpa login (tombol "Login" terlihat), `hl=id&gl=id&pws=0`, lokasi tampil Sleman. Resolusi rendah (800 px) |
| `02-google-pbbsmart-technosmart.jpg` | Query "PBBSmart Technosmart": halaman pbb.technosmart.id di posisi pertama (dengan judul **lama**), diikuti portal login SIM-PBB; Google juga menulis ulang query ini | Sama seperti di atas |
| `03-orig-site-desktop.png` / `03-copy-site-desktop.png` | Situs asli (`orig`) vs salinan uji (`copy`), tampilan desktop 1440×900: H1 baru, label "Ilustrasi" (asli: "LIVE"), CTA seragam "Jadwalkan Demo", klaim angka dan "Dipercaya oleh banyak kabupaten/kota" masih ada di salinan (hanya ditandai TODO untuk pemilik), bar "Versi uji" di bawah | Chrome headless, resolusi penuh |
| `04-orig-site-mobile.png` / `04-copy-site-mobile.png` | Tampilan ponsel 390×844 kedua situs | Chrome headless |
| `05-gsc-ownership-verified.png` | Search Console: kepemilikan `https://pbbsmart.netlify.app/` terverifikasi (metode HTML file) | Tangkapan layar dari Chrome pengguna, bagian tab dan dock dipotong |
| `06-gsc-sitemap-success.png` | Sitemap `/sitemap.xml` berstatus Success, 1 halaman ditemukan, dibaca 26 Nov 2026 | Sama |
| `07-gsc-url-inspection-not-indexed.png` | URL Inspection: "URL is not on Google" — **Crawled - currently not indexed**; crawl terakhir 26 Nov 2026 06:37:54 oleh Googlebot smartphone; Page fetch Successful; Crawl allowed Yes | Sama |
| `08-gsc-request-indexing-quota-exceeded.png` | Request indexing ditolak: "Quota exceeded" (batas harian properti baru); coba lagi esok hari | Sama |
| `09` (simpan sendiri) | Search Console, Live Test: "URL is available to Google", "Page can be indexed" (diuji 26 Nov 2026, 06:42) | Dikirim pengguna lewat chat; screenshot-nya perlu disimpan manual dari Chrome |
| `10-pagespeed-copy-mobile.jpg` | PageSpeed Insights (pagespeed.web.dev), salinan, mobile: Performance 99, Accessibility 100, Best Practices 100, SEO 100; data pengguna nyata (CrUX): No Data | Diambil 26 Nov 2026 06:47 |
| `11-pagespeed-orig-mobile.jpg` | PageSpeed Insights, situs asli, mobile: Performance 95, **Accessibility 88**, Best Practices 100, SEO 100 | Diambil 26 Nov 2026 06:48 |

## Yang BELUM dibuktikan
- Salinan belum terindeks Google, jadi belum punya peringkat sama sekali.
- Tidak ada bukti bahwa peringkat naik; baseline dan pengamatan ulang menunjukkan situs asli sendiri yang sudah di posisi 1 untuk dua query.
- Canonical pilihan Google (User-declared vs Google-selected) belum terlihat; periksa lagi di URL Inspection dalam 2–3 hari.

## Perbandingan teknis lengkap
Lihat `AUDIT.md`, bagian "Live comparison: official page vs test copy".

# Perangkat user test (TC11)

Uji formatif kecil untuk membandingkan Version 0 (situs live saat ini) dan Version 1.1. Ini bukan sampel yang mewakili secara statistik.

## Peserta
- Target 6–8 orang yang berpengalaman di administrasi pendapatan daerah, sistem informasi sektor publik, atau evaluasi perangkat lunak institusi.
- Jika yang tersedia bukan staf Bapenda/pemda (misalnya mahasiswa atau dosen), catat sebagai **peserta pengganti (proxy)** dan laporkan terpisah.
- Catat untuk tiap peserta: kode (P1, P2, …), latar belakang singkat, perangkat dan browser yang dipakai.

## Urutan versi (counterbalancing)
| Peserta | Versi pertama | Versi kedua |
|---|---|---|
| P1, P3, P5, P7 | Version 0 | Version 1.1 |
| P2, P4, P6, P8 | Version 1.1 | Version 0 |

- Version 0: https://pbb.technosmart.id (selama belum dideploy)
- Version 1.1: URL preview atau laptop moderator (`npm run build`, lalu jalankan server lokal)

## Persetujuan (dibacakan sebelum mulai)
"Kami sedang menguji halaman web, bukan menguji Anda. Tidak ada jawaban salah. Sesi berlangsung sekitar 15 menit. Kami mencatat jawaban dan waktu, [dan merekam layar jika Anda setuju]. Data hanya dipakai untuk tugas kuliah dan tidak mencantumkan nama Anda. Anda boleh berhenti kapan saja. Apakah Anda bersedia?"

## Skenario dan tugas
Skenario (dibacakan sama persis untuk kedua versi):
"Anda bekerja di Bapenda sebuah kabupaten yang ingin memperbaiki pendataan dan pemetaan objek PBB-P2. Anda menemukan halaman ini."

| # | Tugas (dibacakan) | Kriteria berhasil | Yang dicatat |
|---|---|---|---|
| T1 | "Lihat halaman ini selama 30 detik, lalu jelaskan dengan kata-kata Anda: produk apa ini dan untuk siapa?" | Menyebut pengelolaan PBB-P2 **dan** pengguna institusi (Bapenda/pemda) | Skor 0 (tidak keduanya), 1 (salah satu), 2 (keduanya) dan kutipan jawaban |
| T2 | "Kantor Anda ingin memperbarui peta bidang tanah. Tunjukkan bagian halaman yang membantu untuk itu." | Menemukan modul pemetaan/peta bidang yang relevan dan menjelaskan kaitannya, tanpa bantuan | Berhasil/gagal, waktu (detik), jumlah salah langkah, penjelasan |
| T3 | "Tunjukkan bagaimana Anda akan meminta demo produk ini." | Sampai ke tombol demo/WhatsApp yang benar tanpa bantuan (tidak perlu mengirim pesan) | Berhasil/gagal, waktu, bantuan, kendala |

Aturan moderator:
- Jangan memberi petunjuk. Kalau peserta bertanya, jawab: "Silakan lakukan seperti yang biasa Anda lakukan."
- Batas waktu per tugas 2 menit. Lewat dari itu dicatat **gagal (waktu habis)**.
- Bantuan hanya diberikan setelah batas waktu, dan dicatat sebagai **dibantu**.
- Mulai menghitung waktu setelah tugas selesai dibacakan.

## Lembar catatan (satu baris per peserta × versi × tugas)
| Peserta | Proxy? | Urutan | Versi | Tugas | Skor/Berhasil | Waktu (s) | Salah langkah | Dibantu? | Catatan/kutipan |
|---|---|---|---|---|---|---|---|---|---|
| P1 | | V0→V1.1 | V0 | T1 | | | | | |

## Pertanyaan penutup (opsional)
1. Versi mana yang lebih jelas menjelaskan produknya? Kenapa?
2. Ada informasi yang Anda cari tapi tidak ketemu?

## Langkah
1. Pilot dengan 1 orang. Perbaiki kata-kata tugas kalau membingungkan, lalu **bekukan** skenario dan rubrik.
2. Jalankan sesi utama. Hasil pilot tidak dimasukkan ke analisis.
3. Laporkan per peserta (berpasangan V0 dan V1.1), jumlah berhasil, skor T1, dan kendala yang berulang. Waktu dibaca bersama keberhasilan: gagal yang cepat tidak dihitung sebagai perbaikan. Sebutkan juga kemungkinan efek belajar karena tiap peserta memakai kedua versi.

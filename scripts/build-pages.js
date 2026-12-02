#!/usr/bin/env node
// Generates the two standalone content pages from one template so the head, header and footer stay identical.
// Output: istilah-pbb-p2/index.html and alur-kerja-pbb-p2/index.html (commit the output; the site stays plain static files).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const OWNER = 'https://pbb.technosmart.id';
const WA = 'https://wa.me/62818269291?text=Halo%20Bapak%20Chairul%2C%20saya%20ingin%20menjadwalkan%20demo%20PBBSmart%21.';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const L = {
  istilah: ['/istilah-pbb-p2/', 'Istilah PBB-P2'],
  alur: ['/alur-kerja-pbb-p2/', 'Alur kerja PBB-P2'],
  sismiop: ['/sismiop-adalah/', 'SISMIOP adalah'],
  nop: ['/nop-pbb-p2-adalah/', 'NOP PBB-P2 adalah'],
  njoptkp: ['/njoptkp-adalah/', 'NJOPTKP adalah'],
  piutang: ['/piutang-pbb-p2-adalah/', 'Piutang PBB-P2 adalah'],
};
const NOTE = 'Ringkasan umum untuk memahami istilah. Besaran, tarif, dan ketentuan teknis mengikuti peraturan daerah dan petunjuk instansi yang berwenang.';

const pages = [
  {
    dir: 'istilah-pbb-p2',
    glossary: true,
    title: 'Istilah PBB-P2: Arti NOP, SPPT, NJOP, ZNT & SISMIOP | PBBSmart!',
    description: 'Penjelasan singkat istilah pengelolaan PBB-P2 untuk Bapenda: PBB-P2, NOP, SPPT dan e-SPPT, NJOP, ZNT, penilaian massal, SISMIOP, dan piutang PBB.',
    h1: 'Istilah penting dalam pengelolaan PBB-P2',
    intro: 'Halaman ini menjelaskan istilah yang sering muncul saat Bapenda mengelola Pajak Bumi dan Bangunan Perdesaan dan Perkotaan (PBB-P2). Penjelasannya ringkas dan bersifat umum. Untuk ketentuan yang berlaku di daerah Anda, rujuk peraturan daerah dan petunjuk dari instansi yang berwenang.',
    sections: [
      ['PBB-P2 adalah', 'PBB-P2 adalah Pajak Bumi dan Bangunan sektor Perdesaan dan Perkotaan, yaitu pajak atas bumi dan/atau bangunan yang dipungut oleh pemerintah kabupaten/kota dan dikelola oleh Bapenda. PBBSmart! mendukung pengelolaannya dari pendataan objek pajak sampai penagihan.'],
      ['NOP (Nomor Objek Pajak) adalah', 'NOP adalah nomor identitas setiap objek pajak, yaitu satu bidang tanah dan/atau bangunan. Nomor ini terdiri dari 18 digit yang menunjukkan wilayah dan urutan objek. NOP ganda atau tidak valid membuat data pajak tidak akurat, sehingga Bapenda perlu membersihkan (cleansing) data NOP secara berkala.', L.nop],
      ['SPPT dan e-SPPT adalah', 'SPPT (Surat Pemberitahuan Pajak Terutang) memberitahukan besaran pajak yang harus dibayar Wajib Pajak untuk satu objek pajak. e-SPPT adalah versi elektroniknya, yang dapat didistribusikan secara massal dan diunduh Wajib Pajak.'],
      ['NJOP, NJOPTKP, dan NJKP adalah', 'NJOP (Nilai Jual Objek Pajak) adalah nilai objek pajak yang menjadi salah satu dasar penghitungan PBB-P2. NJOPTKP (NJOP Tidak Kena Pajak) adalah bagian nilai yang tidak dikenai pajak, dan besarnya mengikuti ketentuan daerah. NJKP (Nilai Jual Kena Pajak) adalah bagian NJOP yang menjadi dasar pengenaan pajak.', L.njoptkp],
      ['ZNT (Zona Nilai Tanah) adalah', 'ZNT adalah pengelompokan wilayah yang nilai tanahnya relatif sama. Zona ini menjadi acuan saat menilai tanah, sehingga batas zona dan datanya perlu diperbarui agar nilai objek pajak tetap wajar.'],
      ['Penilaian massal dan penilaian individual', 'Penilaian massal menilai banyak objek pajak sekaligus berdasarkan zona dan data pasar. Penilaian individual dipakai untuk objek yang memerlukan penilaian tersendiri, misalnya Obyek Pajak Karakteristik Khusus seperti jalan tol, bandar udara, dan pelabuhan.'],
      ['SISMIOP adalah', 'SISMIOP (Sistem Manajemen Informasi Objek Pajak) adalah sistem pengelolaan data objek pajak PBB yang lama dipakai di daerah. PBBSmart! memodernisasi pengelolaan data tersebut ke aplikasi berbasis web.', L.sismiop],
      ['Piutang PBB-P2 adalah', 'Piutang PBB-P2 adalah pajak yang sudah ditetapkan tetapi belum dibayar (tunggakan). Bapenda perlu memantau umur tunggakan, menerbitkan surat teguran, dan memastikan datanya bersih dari NOP ganda atau objek yang tidak valid.', L.piutang],
      ['Rekonsiliasi pembayaran dan Host-to-Host (H2H)', 'Rekonsiliasi adalah pencocokan data pembayaran dari bank dengan data ketetapan di sistem. Integrasi Host-to-Host (H2H) menghubungkan sistem pajak langsung dengan bank, sehingga pembayaran tercatat tanpa input manual.'],
    ],
    next: L.alur, crumb: 'Istilah PBB-P2',
  },
  {
    dir: 'alur-kerja-pbb-p2',
    title: 'Alur Kerja PBB-P2 di Bapenda: Pendataan sampai Penagihan | PBBSmart!',
    description: 'Lima tahap pengelolaan PBB-P2 di Bapenda: pendataan dan pemetaan, penilaian, penerbitan e-SPPT, pembayaran dan rekonsiliasi, serta penagihan piutang.',
    h1: 'Alur kerja PBB-P2 di Bapenda: dari pendataan sampai penagihan',
    intro: 'Pengelolaan PBB-P2 di Bapenda berjalan dalam beberapa tahap yang saling bergantung. Berikut lima tahap umum beserta hal yang perlu dijaga di tiap tahap dan dukungan dari PBBSmart! oleh Technosmart. Istilah yang dipakai dijelaskan di halaman istilah PBB-P2.',
    steps: [
      ['Pendataan dan pemetaan objek pajak', 'Bapenda mengumpulkan data objek pajak baru dan yang berubah, lalu memastikan setiap bidang punya NOP dan batas yang jelas.', 'Kelengkapan data, tidak ada NOP ganda, dan kesesuaian dengan kondisi lapangan.', 'Pemetaan spasial objek pajak berbasis SIG, serta identifikasi objek pajak baru di wilayah perdesaan dan perkotaan.'],
      ['Penilaian', 'Zona Nilai Tanah ditetapkan, lalu objek pajak dinilai secara massal atau individual untuk menentukan NJOP.', 'Dasar penilaian yang jelas dan perubahan zona yang terdokumentasi.', 'Pengelolaan ZNT, simulasi tarif NJOP, penilaian massal dan individual, serta perhitungan NJOPTKP dan NJKP.'],
      ['Penetapan dan penerbitan e-SPPT', 'Ketetapan pajak diterbitkan dan didistribusikan kepada Wajib Pajak dalam bentuk SPPT atau e-SPPT.', 'Ketepatan data ketetapan dan kemudahan Wajib Pajak mendapatkan SPPT.', 'Penerbitan dan distribusi e-SPPT secara massal dengan QR Code.'],
      ['Pembayaran dan rekonsiliasi', 'Wajib Pajak membayar melalui bank dan kanal pembayaran, lalu Bapenda mencocokkan pembayaran dengan data ketetapan.', 'Pembayaran tercatat tepat pada objek pajak yang benar dan selisih data segera diketahui.', 'Rekonsiliasi pembayaran dengan Bank BPD melalui integrasi Host-to-Host.'],
      ['Penagihan piutang dan pembersihan data', 'Tunggakan dipetakan berdasarkan umur, lalu ditindaklanjuti dengan penagihan dan surat teguran. Data NOP ganda atau tidak valid dibersihkan.', 'Prioritas penagihan yang jelas dan data piutang yang bersih.', 'Modul Pengelolaan Piutang dan Cleansing NOP, termasuk surat teguran terjadwal.'],
    ],
    next: L.istilah, crumb: 'Alur kerja PBB-P2',
  },
  {
    dir: 'sismiop-adalah',
    title: 'SISMIOP Adalah: Pengertian dan Fungsinya untuk Bapenda | PBBSmart!',
    description: 'SISMIOP (Sistem Manajemen Informasi Objek Pajak) adalah sistem pengelolaan data objek pajak PBB. Pelajari fungsinya dan arah modernisasinya ke aplikasi web.',
    h1: 'SISMIOP adalah sistem pengelolaan data objek pajak PBB',
    intro: 'SISMIOP adalah singkatan dari Sistem Manajemen Informasi Objek Pajak. Sistem ini dipakai untuk mengelola data objek pajak Pajak Bumi dan Bangunan (PBB): data bidang tanah dan bangunan, subjek pajaknya, nilainya, sampai pajak yang terutang. Di banyak daerah, SISMIOP lama menjadi dasar pengelolaan PBB-P2 oleh Bapenda.',
    sections: [
      ['Apa yang dikelola SISMIOP', 'Secara umum SISMIOP mencakup pendataan objek dan subjek pajak, penilaian untuk menentukan NJOP, penetapan pajak yang terutang (SPPT), dan pelayanan serta pencatatan pembayaran. Data utamanya dikenali lewat NOP, yaitu nomor identitas setiap objek pajak.'],
      ['Mengapa daerah memodernisasi SISMIOP', 'Daerah yang ingin datanya terhubung dengan peta digital, bank, dan layanan online membutuhkan sistem berbasis web. Karena itu banyak Bapenda memindahkan pengelolaan data dari SISMIOP lama ke aplikasi yang lebih modern. Proses ini biasanya mencakup migrasi basis data dan pembersihan data yang sudah lama menumpuk.'],
      ['Modernisasi SISMIOP dengan PBBSmart!', 'PBBSmart! oleh Technosmart adalah aplikasi pengelolaan PBB-P2 berbasis web untuk Bapenda. Aplikasi ini mendukung modernisasi dan migrasi basis data SISMIOP, pemetaan objek pajak berbasis SIG, penilaian massal dan individual, penerbitan e-SPPT, rekonsiliasi pembayaran dengan bank, serta pengelolaan piutang dan pembersihan data NOP.'],
    ],
    next: L.alur, related: [L.istilah, L.nop, L.piutang], faq: [["Apakah SISMIOP sama dengan PBB-P2?","Tidak. PBB-P2 adalah pajaknya, sedangkan SISMIOP adalah sistem untuk mengelola data objek pajak PBB."],["Apakah SISMIOP masih dipakai?","Kondisinya berbeda antar daerah. Sebagian daerah masih memakai SISMIOP, sebagian sudah berpindah ke aplikasi lain. Tanyakan ke Bapenda setempat untuk keadaan di daerah Anda."],["Apa yang perlu disiapkan saat memodernisasi SISMIOP?","Umumnya Bapenda menginventarisasi data yang ada, membersihkan NOP ganda atau tidak valid, merencanakan migrasi basis data, lalu menguji hasil migrasi sebelum sistem baru dipakai penuh."]], crumb: 'SISMIOP adalah',
  },
  {
    dir: 'nop-pbb-p2-adalah',
    title: 'NOP PBB-P2 Adalah: Arti, Struktur, dan NOP Ganda | PBBSmart!',
    description: 'NOP (Nomor Objek Pajak) adalah nomor identitas objek pajak PBB-P2. Pelajari struktur 18 digitnya, fungsinya, dan mengapa NOP ganda perlu dibersihkan.',
    h1: 'NOP PBB-P2 adalah nomor identitas objek pajak',
    intro: 'NOP adalah singkatan dari Nomor Objek Pajak. Nomor ini mengidentifikasi satu objek pajak PBB-P2, yaitu satu bidang tanah dan/atau bangunan, dan tercantum pada SPPT. NOP terdiri dari 18 digit.',
    sections: [
      ['Struktur NOP', 'Dengan 18 digit, NOP umumnya memuat kode wilayah (provinsi, kabupaten/kota, kecamatan, dan kelurahan/desa), kode blok, nomor urut objek, dan kode jenis. Susunan ini membuat setiap objek pajak punya identitas yang berbeda dalam satu wilayah.'],
      ['Di mana NOP dipakai', 'NOP dipakai untuk mencari data objek pajak, memeriksa tagihan, mencatat pembayaran, dan memproses perubahan data seperti mutasi atau pembetulan. Hampir semua proses pengelolaan PBB-P2 bertumpu pada NOP yang benar.'],
      ['NOP ganda dan data tidak valid', 'NOP ganda terjadi saat satu objek pajak tercatat lebih dari sekali, atau beberapa objek memakai nomor yang sama. NOP yang tidak valid atau tidak ditemukan objeknya juga menyulitkan pengelolaan. Akibatnya data pajak tidak akurat, tagihan bisa tercatat ganda, dan piutang sulit ditelusuri. Bapenda karena itu melakukan pembersihan data (cleansing) secara berkala.'],
      ['Pembersihan NOP di PBBSmart!', 'Modul Pengelolaan Piutang dan Cleansing NOP di PBBSmart! membantu mendeteksi NOP fiktif atau objek ganda, dan menyajikan dasbor prioritas penagihan, sehingga Bapenda dapat menindaklanjuti data yang bermasalah.'],
    ],
    next: L.piutang, related: [L.istilah, L.sismiop], faq: [["Di mana saya menemukan NOP?","NOP biasanya tercantum pada SPPT PBB. Jika SPPT tidak ada, tanyakan ke Bapenda setempat."],["Apakah NOP berubah jika tanah dipecah atau digabung?","Pemecahan atau penggabungan bidang umumnya diproses lewat perubahan data (mutasi) dan dapat menghasilkan NOP baru. Prosedurnya mengikuti ketentuan Bapenda setempat."],["Bagaimana memperbaiki NOP yang salah?","Perbaikan data dilakukan melalui Bapenda dengan permohonan pembetulan. Ajukan lewat kanal resmi Bapenda di daerah Anda."]], crumb: 'NOP PBB-P2 adalah',
  },
  {
    dir: 'njoptkp-adalah',
    title: 'NJOPTKP Adalah: Arti, Hubungannya dengan NJOP dan NJKP | PBBSmart!',
    description: 'NJOPTKP adalah Nilai Jual Objek Pajak Tidak Kena Pajak. Pahami hubungannya dengan NJOP dan NJKP dalam penghitungan PBB-P2, dan mengapa besarnya berbeda tiap daerah.',
    h1: 'NJOPTKP adalah bagian NJOP yang tidak dikenai pajak',
    intro: 'NJOPTKP adalah singkatan dari Nilai Jual Objek Pajak Tidak Kena Pajak, yaitu bagian nilai objek pajak yang tidak dikenai PBB-P2. Besarnya ditetapkan menurut ketentuan daerah, sehingga dapat berbeda antar daerah.',
    sections: [
      ['NJOP, NJOPTKP, dan NJKP', 'NJOP (Nilai Jual Objek Pajak) adalah nilai objek pajak yang menjadi salah satu dasar penghitungan PBB-P2. NJOPTKP adalah bagian dari nilai itu yang tidak kena pajak. NJKP (Nilai Jual Kena Pajak) adalah bagian NJOP yang menjadi dasar pengenaan pajak. Tarif dan persentasenya mengikuti peraturan daerah.'],
      ['Mengapa besarnya berbeda tiap daerah', 'Setiap daerah menetapkan ketentuan PBB-P2 sendiri melalui peraturan daerah. Karena itu angka NJOPTKP di satu daerah belum tentu sama dengan daerah lain. Untuk angka yang berlaku, periksa peraturan daerah atau informasi resmi Bapenda setempat.'],
      ['Pengaruhnya pada tagihan', 'Perubahan NJOP, misalnya karena penilaian ulang atau perubahan zona nilai tanah, dapat mengubah pajak yang terutang. NJOPTKP mengurangi bagian nilai yang dikenai pajak, sehingga ketepatan NJOP dan data objek menentukan ketepatan tagihan.'],
      ['Simulasi dan penilaian di PBBSmart!', 'PBBSmart! mendukung pengelolaan Zona Nilai Tanah, simulasi tarif NJOP, penilaian massal dan individual, serta perhitungan NJOPTKP dan NJKP, sehingga Bapenda dapat menguji dampak perubahan nilai sebelum diterapkan.'],
    ],
    next: L.alur, related: [L.istilah, L.nop], faq: [["Apakah NJOPTKP sama di semua daerah?","Tidak. Besarnya ditetapkan menurut ketentuan daerah, jadi periksa peraturan daerah atau informasi resmi Bapenda setempat."],["Di mana saya melihat NJOP objek saya?","NJOP bumi dan bangunan biasanya tercantum pada SPPT PBB."],["Apakah NJOP sama dengan harga pasar?","Tidak harus. NJOP ditetapkan melalui penilaian dan dapat berbeda dari harga jual beli di pasar."]], crumb: 'NJOPTKP adalah',
  },
  {
    dir: 'piutang-pbb-p2-adalah',
    title: 'Piutang PBB-P2 Adalah: Pengertian dan Cara Mengelolanya | PBBSmart!',
    description: 'Piutang PBB-P2 adalah pajak yang sudah ditetapkan tetapi belum dibayar. Pelajari mengapa piutang menumpuk, peran pembersihan data NOP, dan cara Bapenda menanganinya.',
    h1: 'Piutang PBB-P2 adalah pajak ditetapkan yang belum dibayar',
    intro: 'Piutang PBB-P2 adalah pajak yang sudah ditetapkan melalui SPPT tetapi belum dibayar sampai jatuh tempo atau setelahnya, atau yang biasa disebut tunggakan. Bapenda perlu memantau piutang ini karena jumlahnya dapat menumpuk dari tahun ke tahun.',
    sections: [
      ['Mengapa piutang menumpuk', 'Penyebabnya beragam. Sebagian karena Wajib Pajak belum atau tidak membayar, sebagian lagi karena data yang bermasalah, misalnya NOP ganda, objek yang tidak ditemukan, atau data pemilik yang sudah tidak sesuai. Piutang yang berasal dari data tidak valid sulit ditagih sampai datanya dibersihkan.'],
      ['Langkah umum penanganannya', 'Bapenda umumnya memetakan piutang berdasarkan umur tunggakan, menentukan prioritas penagihan, menerbitkan surat teguran, dan membersihkan data objek yang bermasalah. Penghapusan piutang, bila diperlukan, mengikuti ketentuan yang berlaku di daerah.'],
      ['Dukungan di PBBSmart!', 'Modul Pengelolaan Piutang dan Cleansing NOP di PBBSmart! memetakan piutang berdasarkan umur tunggakan, mendeteksi NOP fiktif atau objek ganda, menyajikan dasbor prioritas penagihan, dan mendukung surat teguran terjadwal.'],
    ],
    next: L.alur, related: [L.istilah, L.nop], faq: [["Apakah piutang PBB sama dengan denda?","Berbeda. Piutang adalah pajak pokok yang sudah ditetapkan tetapi belum dibayar. Sanksi administrasi, jika ada, mengikuti ketentuan yang berlaku di daerah."],["Bagaimana Wajib Pajak mengecek tunggakan?","Biasanya lewat kanal resmi Bapenda setempat, seperti portal pajak online atau loket pelayanan, dengan menyebutkan NOP."],["Mengapa pembersihan data penting untuk piutang?","Piutang yang berasal dari NOP ganda atau objek yang tidak valid tidak dapat ditagih dengan benar. Membersihkan data membuat daftar piutang lebih akurat dan penagihan lebih tepat sasaran."]], crumb: 'Piutang PBB-P2 adalah',
  },
];
fs.writeFileSync(path.join(__dirname, 'pages.json'), JSON.stringify(pages.map((p) => p.dir), null, 2) + '\n');

const head = (p) => `<!doctype html>
<html lang="id" class="scroll-smooth">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script>
    (function () {
      const theme = localStorage.getItem('theme');
      const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (theme === 'dark' || (!theme && isSystemDark)) { document.documentElement.classList.add('dark'); }
    })();
  </script>
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="author" content="Technosmart" />
  <meta name="theme-color" content="#16222f" />
  <link rel="canonical" href="${OWNER}/${p.dir}/" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${OWNER}/${p.dir}/" />
  <meta property="og:title" content="${esc(p.title)}" />
  <meta property="og:description" content="${esc(p.description)}" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:site_name" content="PBBSmart!" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${esc(p.title)}" />
  <meta name="twitter:description" content="${esc(p.description)}" />
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'PBBSmart!', item: `${OWNER}/` },
      { '@type': 'ListItem', position: 2, name: p.crumb, item: `${OWNER}/${p.dir}/` },
    ],
  }, null, 2).replace(/\n/g, '\n  ')}
  </script>
${p.glossary ? `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Istilah pengelolaan PBB-P2',
    hasDefinedTerm: p.sections.map(([t, d]) => ({ '@type': 'DefinedTerm', name: t.replace(/ adalah$/, ''), description: d })),
  }, null, 2).replace(/\n/g, '\n  ')}
  </script>
` : ''}  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;0,9..144,900;1,9..144,400;1,9..144,500;1,9..144,600&display=optional" rel="stylesheet" />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/site.min.css" />
</head>
`;

const header = `
<body>
  <header class="border-b border-line/70 bg-paper">
    <div class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
      <a href="/" class="font-display text-[1.35rem] font-700 leading-none tracking-tight text-ink">PBB<span class="text-green">Smart!</span></a>
      <nav aria-label="Navigasi utama" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-600 text-ink-soft">
        <a href="/" class="transition-colors hover:text-ink">Beranda</a>
        <a href="/istilah-pbb-p2/" class="transition-colors hover:text-ink">Istilah PBB-P2</a>
        <a href="/alur-kerja-pbb-p2/" class="transition-colors hover:text-ink">Alur kerja</a>
        <a href="${WA}" target="_blank" rel="noopener" class="rounded-lg bg-green px-3.5 py-2 text-on-green transition-colors hover:bg-green-deep">Jadwalkan Demo</a>
      </nav>
    </div>
  </header>
`;

const footer = `
  <footer class="border-t border-line/70 bg-paper-2 py-10">
    <div class="mx-auto max-w-4xl px-4 text-center text-xs text-muted sm:px-6 lg:px-8">
      <p>&copy; 2026 PBBSmart! oleh Technosmart · Aplikasi Sistem Informasi Manajemen PBB-P2 &amp; Modernisasi SISMIOP.</p>
      <p class="mt-2"><a href="/" class="underline underline-offset-4 hover:text-ink">Beranda</a> · <a href="/istilah-pbb-p2/" class="underline underline-offset-4 hover:text-ink">Istilah PBB-P2</a> · <a href="/alur-kerja-pbb-p2/" class="underline underline-offset-4 hover:text-ink">Alur kerja PBB-P2</a></p>
      <p class="mt-2"><a href="/sismiop-adalah/" class="underline underline-offset-4 hover:text-ink">SISMIOP adalah</a> · <a href="/nop-pbb-p2-adalah/" class="underline underline-offset-4 hover:text-ink">NOP PBB-P2 adalah</a> · <a href="/njoptkp-adalah/" class="underline underline-offset-4 hover:text-ink">NJOPTKP adalah</a> · <a href="/piutang-pbb-p2-adalah/" class="underline underline-offset-4 hover:text-ink">Piutang PBB-P2 adalah</a></p>
    </div>
  </footer>
</body>

</html>
`;

const cta = (p) => `
      <div class="mt-14 rounded-2xl border border-line/70 bg-card p-6 text-center">
        <p class="font-display text-lg font-700 text-ink">Ingin melihat bagaimana PBBSmart! mendukung pekerjaan Bapenda Anda?</p>
        <div class="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm font-600">
          <a href="${WA}" target="_blank" rel="noopener" class="rounded-lg bg-green px-4 py-2.5 text-on-green transition-colors hover:bg-green-deep">Jadwalkan Demo</a>
          <a href="${p.next[0]}" class="text-green-deep underline underline-offset-4 hover:text-ink">${esc(p.next[1])}</a>
          <a href="/#fitur" class="text-green-deep underline underline-offset-4 hover:text-ink">Modul inti PBBSmart!</a>
        </div>
      </div>`;

const related = (p) => `
      <section class="mt-10">
        <h2 class="font-display text-xl font-700 text-ink">Baca juga</h2>
        <ul class="mt-3 list-disc space-y-1 pl-5 text-base text-ink-soft">${p.related.map(([h, t]) => `
          <li><a href="${h}" class="text-green-deep underline underline-offset-4 hover:text-ink">${esc(t)}</a></li>`).join('')}
        </ul>
      </section>`;

const faqBlock = (p) => `
      <section class="mt-10">
        <h2 class="font-display text-2xl font-700 text-ink">Pertanyaan yang sering diajukan</h2>${p.faq.map(([q, a]) => `
        <h3 class="mt-5 font-display text-lg font-700 text-ink">${esc(q)}</h3>
        <p class="mt-2 text-base leading-relaxed text-ink-soft">${esc(a)}</p>`).join('')}
      </section>`;

const body = (p) => {
  const main = p.sections
    ? p.sections.map(([t, d, link]) => `
      <section class="mt-10">
        <h2 class="font-display text-2xl font-700 text-ink">${esc(t)}</h2>
        <p class="mt-3 text-base leading-relaxed text-ink-soft">${esc(d)}</p>${link ? `
        <p class="mt-2 text-sm"><a href="${link[0]}" class="font-600 text-green-deep underline underline-offset-4 hover:text-ink">Selengkapnya: ${esc(link[1])}</a></p>` : ''}
      </section>`).join('')
    : p.steps.map(([t, work, care, support], i) => `
      <section class="mt-10">
        <h2 class="font-display text-2xl font-700 text-ink">${i + 1}. ${esc(t)}</h2>
        <dl class="mt-4 space-y-3 text-base leading-relaxed text-ink-soft">
          <div><dt class="font-600 text-ink">Yang dikerjakan</dt><dd>${esc(work)}</dd></div>
          <div><dt class="font-600 text-ink">Yang perlu dijaga</dt><dd>${esc(care)}</dd></div>
          <div><dt class="font-600 text-ink">Dukungan di PBBSmart!</dt><dd>${esc(support)}</dd></div>
        </dl>
      </section>`).join('');
  return `
  <main>
    <article class="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <nav aria-label="Jejak halaman" class="text-xs text-muted"><a href="/" class="underline underline-offset-4 hover:text-ink">PBBSmart!</a> / ${esc(p.crumb)}</nav>
      <h1 class="mt-4 font-display text-3xl font-700 leading-tight text-balance sm:text-5xl">${esc(p.h1)}</h1>
      <p class="mt-5 text-base leading-relaxed text-ink-soft">${esc(p.intro)}</p>${main}${p.faq ? faqBlock(p) : ''}${p.related ? related(p) : ''}
      <p class="mt-10 text-xs text-muted">${esc(NOTE)}</p>${cta(p)}
    </article>
  </main>
`;
};

for (const p of pages) {
  fs.mkdirSync(path.join(root, p.dir), { recursive: true });
  fs.writeFileSync(path.join(root, p.dir, 'index.html'), head(p) + header + body(p) + footer);
  console.log('wrote', p.dir + '/index.html');
}

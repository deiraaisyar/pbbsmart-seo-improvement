#!/usr/bin/env node
// Generates the two standalone content pages from one template so the head, header and footer stay identical.
// Output: istilah-pbb-p2/index.html and alur-kerja-pbb-p2/index.html (commit the output; the site stays plain static files).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const OWNER = 'https://pbb.technosmart.id';
const WA = 'https://wa.me/62818269291?text=Halo%20Bapak%20Chairul%2C%20saya%20ingin%20menjadwalkan%20demo%20PBBSmart%21.';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const pages = [
  {
    dir: 'istilah-pbb-p2',
    title: 'Istilah PBB-P2: Arti NOP, SPPT, NJOP, ZNT & SISMIOP | PBBSmart!',
    description: 'Penjelasan singkat istilah pengelolaan PBB-P2 untuk Bapenda: PBB-P2, NOP, SPPT dan e-SPPT, NJOP, ZNT, penilaian massal, SISMIOP, dan piutang PBB.',
    h1: 'Istilah penting dalam pengelolaan PBB-P2',
    intro: 'Halaman ini menjelaskan istilah yang sering muncul saat Bapenda mengelola Pajak Bumi dan Bangunan Perdesaan dan Perkotaan (PBB-P2). Penjelasannya ringkas dan bersifat umum. Untuk ketentuan yang berlaku di daerah Anda, rujuk peraturan daerah dan petunjuk dari instansi yang berwenang.',
    sections: [
      ['PBB-P2', 'PBB-P2 adalah Pajak Bumi dan Bangunan sektor Perdesaan dan Perkotaan, yaitu pajak atas bumi dan/atau bangunan yang dipungut oleh pemerintah kabupaten/kota dan dikelola oleh Bapenda. PBBSmart! mendukung pengelolaannya dari pendataan objek pajak sampai penagihan.'],
      ['NOP (Nomor Objek Pajak)', 'NOP adalah nomor identitas setiap objek pajak, yaitu satu bidang tanah dan/atau bangunan. Nomor ini terdiri dari 18 digit yang menunjukkan wilayah dan urutan objek. NOP ganda atau tidak valid membuat data pajak tidak akurat, sehingga Bapenda perlu membersihkan (cleansing) data NOP secara berkala.'],
      ['SPPT dan e-SPPT', 'SPPT (Surat Pemberitahuan Pajak Terutang) memberitahukan besaran pajak yang harus dibayar Wajib Pajak untuk satu objek pajak. e-SPPT adalah versi elektroniknya, yang dapat didistribusikan secara massal dan diunduh Wajib Pajak.'],
      ['NJOP, NJOPTKP, dan NJKP', 'NJOP (Nilai Jual Objek Pajak) adalah nilai objek pajak yang menjadi salah satu dasar penghitungan PBB-P2. NJOPTKP (NJOP Tidak Kena Pajak) adalah bagian nilai yang tidak dikenai pajak, dan besarnya mengikuti ketentuan daerah. NJKP (Nilai Jual Kena Pajak) adalah bagian NJOP yang menjadi dasar pengenaan pajak.'],
      ['ZNT (Zona Nilai Tanah)', 'ZNT adalah pengelompokan wilayah yang nilai tanahnya relatif sama. Zona ini menjadi acuan saat menilai tanah, sehingga batas zona dan datanya perlu diperbarui agar nilai objek pajak tetap wajar.'],
      ['Penilaian massal dan penilaian individual', 'Penilaian massal menilai banyak objek pajak sekaligus berdasarkan zona dan data pasar. Penilaian individual dipakai untuk objek yang memerlukan penilaian tersendiri, misalnya Obyek Pajak Karakteristik Khusus seperti jalan tol, bandar udara, dan pelabuhan.'],
      ['SISMIOP', 'SISMIOP (Sistem Manajemen Informasi Objek Pajak) adalah sistem pengelolaan data objek pajak PBB yang lama dipakai di daerah. PBBSmart! memodernisasi pengelolaan data tersebut ke aplikasi berbasis web.'],
      ['Piutang PBB dan cleansing data', 'Piutang PBB adalah pajak yang sudah ditetapkan tetapi belum dibayar (tunggakan). Bapenda perlu memantau umur tunggakan, menerbitkan surat teguran, dan memastikan datanya bersih dari NOP ganda atau objek yang tidak valid.'],
      ['Rekonsiliasi pembayaran dan Host-to-Host (H2H)', 'Rekonsiliasi adalah pencocokan data pembayaran dari bank dengan data ketetapan di sistem. Integrasi Host-to-Host (H2H) menghubungkan sistem pajak langsung dengan bank, sehingga pembayaran tercatat tanpa input manual.'],
    ],
    next: ['/alur-kerja-pbb-p2/', 'Lihat alur kerja PBB-P2 di Bapenda'],
    crumb: 'Istilah PBB-P2',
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
    next: ['/istilah-pbb-p2/', 'Baca arti istilah PBB-P2'],
    crumb: 'Alur kerja PBB-P2',
  },
];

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
${p.sections ? `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Istilah pengelolaan PBB-P2',
    hasDefinedTerm: p.sections.map(([t, d]) => ({ '@type': 'DefinedTerm', name: t, description: d })),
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

const body = (p) => {
  const main = p.sections
    ? p.sections.map(([t, d]) => `
      <section class="mt-10">
        <h2 class="font-display text-2xl font-700 text-ink">${esc(t)}</h2>
        <p class="mt-3 text-base leading-relaxed text-ink-soft">${esc(d)}</p>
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
      <p class="mt-5 text-base leading-relaxed text-ink-soft">${esc(p.intro)}</p>${main}${cta(p)}
    </article>
  </main>
`;
};

for (const p of pages) {
  fs.mkdirSync(path.join(root, p.dir), { recursive: true });
  fs.writeFileSync(path.join(root, p.dir, 'index.html'), head(p) + header + body(p) + footer);
  console.log('wrote', p.dir + '/index.html');
}

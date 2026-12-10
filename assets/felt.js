(function () {
  var C = { ok: '#1C7A4D', no: '#B1511C', wait: '#9C7212', info: '#23408F' };
  /* position in % of the illustration, one entry per taxable object */
  var obj = [
    { x: 64, y: 49, n: '0001', a: 214, z: 'AA', paid: 1, age: 0, fresh: 0, k: 'Rumah' },
    { x: 66.5, y: 30.5, n: '0002', a: 180, z: 'AA', paid: 0, age: 1, fresh: 0, k: 'Rumah' },
    { x: 75.5, y: 25.5, n: '0003', a: 142, z: 'AA', paid: 1, age: 0, fresh: 0, k: 'Rumah' },
    { x: 82, y: 16, n: '0004', a: 126, z: 'AA', paid: 0, age: 0, fresh: 1, k: 'Rumah baru' },
    { x: 80, y: 63, n: '0005', a: 390, z: 'AA', paid: 0, age: 3, fresh: 0, k: 'Kolam' },
    { x: 20, y: 46, n: '0006', a: 1240, z: 'AC', paid: 1, age: 0, fresh: 0, k: 'Sawah' },
    { x: 33, y: 27, n: '0007', a: 980, z: 'AC', paid: 0, age: 2, fresh: 0, k: 'Sawah' },
    { x: 61, y: 86, n: '0008', a: 760, z: 'AB', paid: 1, age: 0, fresh: 0, k: 'Sawah' },
    { x: 83, y: 58, n: '0009', a: 810, z: 'AA', paid: 1, age: 0, fresh: 1, k: 'Bidang dipecah' }
  ];
  obj[8].x = 22; obj[8].y = 66; obj[8].z = 'AC';
  function n(f) { return obj.filter(f).length; }
  var stages = [
    { t: 'Pendataan', s: 'Bidang dan bangunan dipetakan; yang baru ditandai.', card: 'Pendataan objek',
      pin: function (o) { return o.fresh ? [C.wait, '+', 'Belum punya NOP'] : [C.ok, '✓', 'Sudah terdata']; },
      list: [[C.ok, 'Sudah terdata', n(function (o) { return !o.fresh; })], [C.wait, 'Perlu didata', n(function (o) { return o.fresh; })]],
      msg: [['RA', '#115A36', 'Rani', 'Ada rumah baru di ujung jalan, belum punya NOP.'], ['DW', '#23408F', 'Dewa', 'Saya ukur batasnya besok pagi.']] },
    { t: 'Penilaian', s: 'Nilai tanah dikelompokkan menjadi Zona Nilai Tanah.', card: 'Zona Nilai Tanah',
      pin: function (o) { return [o.z === 'AA' ? '#B1511C' : o.z === 'AB' ? '#9C7212' : C.info, o.z, 'Zona ' + o.z]; },
      list: [['#B1511C', 'AA, tepi jalan', n(function (o) { return o.z === 'AA'; })], ['#9C7212', 'AB', n(function (o) { return o.z === 'AB'; })], [C.info, 'AC, sawah dalam', n(function (o) { return o.z === 'AC'; })]],
      msg: [['DW', '#23408F', 'Dewa', 'Transaksi di tepi jalan naik. Zona AA perlu dinilai ulang?'], ['RA', '#115A36', 'Rani', 'Kumpulkan dulu datanya, lalu hitung NIR.']] },
    { t: 'e-SPPT', s: 'Tagihan elektronik terbit untuk setiap objek.', card: 'Penerbitan e-SPPT',
      pin: function (o) { return o.fresh ? [C.wait, '…', 'Menunggu NOP'] : [C.info, '✉', 'e-SPPT terbit']; },
      list: [[C.info, 'Terbit', n(function (o) { return !o.fresh; })], [C.wait, 'Menunggu NOP', n(function (o) { return o.fresh; })]],
      msg: [['SN', '#B1511C', 'Sinta', 'e-SPPT sudah dikirim, lengkap dengan QR Code.'], ['RA', '#115A36', 'Rani', 'Dua objek menyusul setelah NOP-nya jadi.']] },
    { t: 'Pembayaran', s: 'Setoran bank dicocokkan dengan tagihan.', card: 'Rekonsiliasi pembayaran',
      pin: function (o) { return o.fresh ? null : o.paid ? [C.ok, '✓', 'Lunas'] : [C.no, '✕', 'Belum bayar']; },
      list: [[C.ok, 'Lunas', n(function (o) { return o.paid && !o.fresh; })], [C.no, 'Belum bayar', n(function (o) { return !o.paid && !o.fresh; })]],
      msg: [['SN', '#B1511C', 'Sinta', 'Satu setoran masuk dengan NOP yang salah.'], ['DW', '#23408F', 'Dewa', 'Cocok dengan objek 0003. Sudah saya posting.']] },
    { t: 'Piutang', s: 'Tunggakan diurutkan menurut lamanya.', card: 'Tunggakan',
      pin: function (o) { return o.age ? [['#9C7212', '#B1511C', '#6E2A0C'][o.age - 1], String(o.age), 'Menunggak ' + o.age + ' tahun'] : null; },
      list: [['#9C7212', '1 tahun', n(function (o) { return o.age === 1; })], ['#B1511C', '2 tahun', n(function (o) { return o.age === 2; })], ['#6E2A0C', '3 tahun', n(function (o) { return o.age === 3; })]],
      msg: [['RA', '#115A36', 'Rani', 'Objek 0005 sudah tiga tahun. Cek dulu apakah datanya valid.'], ['SN', '#B1511C', 'Sinta', 'Valid. Surat teguran saya jadwalkan.']] }
  ];
  var current = 0, timer, steps = document.querySelector('.steps'), pins = document.getElementById('pins'), box = document.getElementById('object');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  stages.forEach(function (s, i) {
    var b = document.createElement('button');
    b.setAttribute('role', 'tab');
    b.innerHTML = '<span>' + (i + 1) + '</span><span>' + s.t + '</span><small>' + s.s + '</small>';
    b.onclick = function () { pause(); show(i); };
    steps.appendChild(b);
  });

  function pause() { clearInterval(timer); document.body.classList.add('paused'); }
  document.querySelector('.scene').addEventListener('pointerenter', pause);
  document.querySelector('.scene').addEventListener('focusin', pause);
  steps.addEventListener('focusin', pause);

  function detail(o, label) {
    box.hidden = false;
    box.innerHTML = '<h2>' + o.k + '</h2><dl><dt>Objek</dt><dd>' + o.n + '</dd><dt>Luas</dt><dd>' + o.a + ' m²</dd><dt>Zona</dt><dd>' + o.z + '</dd><dt>Status</dt><dd>' + label + '</dd></dl>';
    var art = box.parentNode, W = art.clientWidth, H = art.clientHeight, w = box.offsetWidth, h = box.offsetHeight;
    var px = o.x / 100 * W, py = o.y / 100 * H;
    box.style.left = Math.max(0, Math.min(px - w / 2, W - w)) + 'px';
    box.style.top = (py + 18 + h > H ? Math.max(0, py - 18 - h) : py + 18) + 'px';
  }
  function show(i) {
    current = i;
    var s = stages[i];
    box.hidden = true;
    document.querySelectorAll('.layer').forEach(function (l) { l.classList.toggle('on', +l.dataset.for === i); });
    [].forEach.call(steps.children, function (b, j) { b.setAttribute('aria-selected', String(i === j)); });
    pins.innerHTML = '';
    var d = 0;
    obj.forEach(function (o) {
      var p = s.pin(o);
      if (!p) return;
      var b = document.createElement('button');
      b.className = 'pin';
      b.style.cssText = 'left:' + o.x + '%;top:' + o.y + '%;background:' + p[0] + ';animation-delay:' + (d++ * .09) + 's';
      b.textContent = p[1];
      b.setAttribute('aria-label', o.k + ' ' + o.n + ': ' + p[2]);
      b.onpointerenter = b.onfocus = function () { detail(o, p[2]); };
      b.onpointerleave = b.onblur = function () { box.hidden = true; };
      pins.appendChild(b);
    });
    document.getElementById('s-title').textContent = s.card;
    document.getElementById('s-list').innerHTML = s.list.map(function (r) { return '<li><i style="background:' + r[0] + '"></i><span>' + r[1] + '</span><span>' + r[2] + '</span></li>'; }).join('');
    document.getElementById('msgs').innerHTML = s.msg.map(function (m) { return '<div class="msg"><i style="background:' + m[1] + '">' + m[0] + '</i><div><b>' + m[2] + '</b><br>' + m[3] + '</div></div>'; }).join('');
  }
  show(0);
  if (still) document.body.classList.add('paused');
  else timer = setInterval(function () { show((current + 1) % stages.length); }, 7000);
})();

(function () {
  var top = document.querySelector('.top'), menu = document.querySelector('.menu');
  function setMenu(open) { top.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.textContent = open ? 'Tutup' : 'Menu'; }
  menu.addEventListener('click', function () { setMenu(!top.classList.contains('open')); });
  top.querySelector('nav').addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .25 });
  document.querySelectorAll('.reveal').forEach(function (n) { io.observe(n); });
})();

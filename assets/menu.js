(function () {
  var top = document.querySelector('.top'), menu = document.querySelector('.menu');
  function setMenu(open) { top.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.textContent = open ? 'Tutup' : 'Menu'; }
  menu.addEventListener('click', function () { setMenu(!top.classList.contains('open')); });
  top.querySelector('nav').addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  var toc = document.querySelector('details.toc');
  if (toc && matchMedia('(max-width: 1040px)').matches) toc.open = false;
})();

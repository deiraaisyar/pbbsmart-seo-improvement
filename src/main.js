    (function () {
      // live year
      var y = document.getElementById('year');
      if (y) y.textContent = new Date().getFullYear();

      // navbar scrolled state
      var nav = document.getElementById('nav');
      var onScroll = function () {
        if (window.scrollY > 16) {
          nav.classList.add('bg-paper/85', 'backdrop-blur-md', 'border-b', 'border-line/60', 'shadow-sm');
        } else {
          nav.classList.remove('bg-paper/85', 'backdrop-blur-md', 'border-b', 'border-line/60', 'shadow-sm');
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      // mobile menu
      var btn = document.getElementById('menu-btn');
      var menu = document.getElementById('mobile-menu');
      var open = false;
      var setMenu = function (state) {
        open = state;
        menu.classList.toggle('hidden', !open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
        btn.innerHTML = open
          ? '<svg class="h-5 w-5 text-ink"><use href="#i-close"/></svg>'
          : '<svg class="h-5 w-5 text-ink"><use href="#i-menu"/></svg>';
      };
      btn.addEventListener('click', function () { setMenu(!open); });
      menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

      // scroll reveal
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      document.querySelectorAll('.reveal-on-scroll').forEach(function (el) { io.observe(el); });

      // theme toggle
      var themeToggle = document.getElementById('theme-toggle');
      if (themeToggle) {
        themeToggle.addEventListener('click', function () {
          var isDark = document.documentElement.classList.contains('dark');
          if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
          } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
          }
        });
      }

      // system theme listener
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        if (!localStorage.getItem('theme')) {
          document.documentElement.classList.toggle('dark', e.matches);
        }
      });
    })();
  

(function () {
  var btn = document.getElementById('menuBtn');
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('scrim');
  function toggle(open) {
    drawer.classList.toggle('open', open);
    btn.classList.toggle('open', open);
    scrim.classList.toggle('on', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  if (btn) {
    btn.addEventListener('click', function () { toggle(!drawer.classList.contains('open')); });
    scrim.addEventListener('click', function () { toggle(false); });
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
  }
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('play'); io.unobserve(e.target); } });
    }, { rootMargin: '40px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }
})();

// Light up the matching margin source when a marker is hovered or focused,
// and mark the section you are reading in the top bar.
(function () {
  document.querySelectorAll('a.src[data-n]').forEach(function (m) {
    var target = document.getElementById(m.dataset.n);
    if (!target) return;
    m.setAttribute('aria-label', 'Source: ' + target.textContent.trim());
    m.setAttribute('title', target.textContent.trim());
    var on = function () { target.classList.add('lit'); };
    var off = function () { target.classList.remove('lit'); };
    m.addEventListener('mouseenter', on);
    m.addEventListener('mouseleave', off);
    m.addEventListener('focus', on);
    m.addEventListener('blur', off);
  });

  var navLinks = {};
  document.querySelectorAll('.bar nav a').forEach(function (a) { navLinks[a.getAttribute('href').slice(1)] = a; });
  var groups = { bujha: 'projects', audit: 'projects', judges: 'projects', thesis: 'projects' };
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var id = groups[e.target.id] || e.target.id;
      Object.keys(navLinks).forEach(function (k) {
        navLinks[k].classList.toggle('here', k === id);
        if (k === id) navLinks[k].setAttribute('aria-current', 'true'); else navLinks[k].removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main > section[id], main > article[id]').forEach(function (s) { io.observe(s); });
})();

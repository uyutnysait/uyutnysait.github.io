// Shared behaviour for all pages: headline split, lamp glow, sticky header, copy button
(function () {
  // split headings into words for the rise animation
  document.querySelectorAll('.split').forEach(function (el) {
    var i = 0;
    function walk(node) {
      Array.from(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') { walk(n); }
      });
    }
    walk(el);
  });

  // lamp glow follows the pointer with easing
  var lamp = document.querySelector('.lamp');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lamp && !reduce && window.matchMedia('(pointer: fine)').matches) {
    var tx = innerWidth * 0.7, ty = innerHeight * 0.22, x = tx, y = ty;
    addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function tick() {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      lamp.style.setProperty('--x', x + 'px'); lamp.style.setProperty('--y', y + 'px');
      requestAnimationFrame(tick);
    })();
  }

  // header border after scroll
  var top = document.querySelector('.top');
  function onScroll() { if (top) top.classList.toggle('scrolled', scrollY > 10); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // copy Telegram nick
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      var done = function () { b.textContent = 'Скопировано'; setTimeout(function () { b.textContent = 'Копировать'; }, 1800); };
      try {
        navigator.clipboard.writeText(text).then(done, function () { selectCode(b); });
      } catch (e) { selectCode(b); }
    });
  });
  function selectCode(b) {
    var code = b.parentNode.querySelector('code');
    if (!code) return;
    var r = document.createRange(); r.selectNodeContents(code);
    var s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }

  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();

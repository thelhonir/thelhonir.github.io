// The line on the left (drawn for the right side and mirrored in style.css): solid down to where you are on the page, with a sharp bolt there that springs after the scroll and grows with its speed.
(function () {
  var svg = document.querySelector('.line'), rest = svg.querySelector('.rest'), done = svg.querySelector('.done');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var y = 0, v = 0, grown = still ? 1 : 0, last = 0, busy = false;
  function frame(t) {
    var H = innerHeight, wide = innerWidth >= 800, x = wide ? 44 : 60, pad = wide ? 36 : 24;
    var max = document.documentElement.scrollHeight - H, goal = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    var dt = Math.min(.032, (t - last) / 1000 || .016); last = t;
    if (still) { y = goal; v = 0; }
    else { v += ((goal - y) * 170 - v * 17) * dt; y += v * dt; grown = Math.min(1, grown + dt / .9); }
    var ease = 1 - Math.pow(1 - grown, 3), end = pad + (H - 2 * pad) * ease;
    var at = Math.min(end, pad + 16 + y * (H - 2 * pad - 32));
    var speed = Math.min(1, Math.abs(v) / 1.6), a = (wide ? 7 : 5) + speed * (wide ? 24 : 12), l = 9 + speed * 26, lean = Math.max(-1, Math.min(1, v / 1.6)) * 14;
    var top = Math.max(pad, at - l), low = Math.min(end, at + l);
    done.setAttribute('d', 'M' + x + ' ' + pad + 'V' + top + 'L' + (x - a) + ' ' + (at - lean) + 'L' + (x + a * .45) + ' ' + (at + lean * .3) + 'L' + x + ' ' + low);
    rest.setAttribute('d', 'M' + x + ' ' + low + 'V' + end);
    busy = grown < 1 || Math.abs(goal - y) > .0004 || Math.abs(v) > .002;
    if (busy) requestAnimationFrame(frame);
  }
  function wake() { if (!busy) { busy = true; last = 0; requestAnimationFrame(frame); } }
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  addEventListener('load', wake);
  wake();
})();

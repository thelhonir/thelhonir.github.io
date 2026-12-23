// One move of the wheel goes to the next section. Snapping alone (end of style.css) sends a short move back to where it was.
(function () {
  var low = matchMedia('(max-height: 560px)'), until = 0, last = 0, size = 0;
  function stops() {
    var H = innerHeight, max = document.documentElement.scrollHeight - H, list = [0, max];
    document.querySelectorAll('main, .game').forEach(function (el) {
      var align = getComputedStyle(el).scrollSnapAlign, r = el.getBoundingClientRect(), top = r.top + scrollY;
      if (align === 'none') return;
      list.push(Math.min(max, align.indexOf('center') < 0 ? top : top + r.height / 2 - H / 2));
    });
    return list.sort(function (a, b) { return a - b; });
  }
  addEventListener('wheel', function (e) {
    if (low.matches || e.ctrlKey || e.shiftKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    var now = performance.now(), d = Math.abs(e.deltaY);
    // the tail of a trackpad swipe keeps coming, ever weaker: it is not a new move
    var tail = now < until || (now - last < 120 && d <= size * 1.3);
    last = now; size = d;
    if (tail) { e.preventDefault(); return; }
    var y = scrollY, down = e.deltaY > 0, all = stops();
    if (!all.some(function (s) { return Math.abs(s - y) < 4; })) return;
    var next = all.filter(function (s) { return down ? s > y + 4 : s < y - 4; });
    if (!next.length) return;
    e.preventDefault(); until = now + 700;
    scrollTo(0, down ? next[0] : next[next.length - 1]);
  }, { passive: false });
})();

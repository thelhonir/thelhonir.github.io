// The face's moods. The mouth is two lips, each a curve between the same corners: together they are a line, apart an open mouth.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var body = document.body, path = document.querySelector('.mouth path');
  // left corner, upper lip's two handles, right corner, lower lip's two handles
  var MOUTH = {
    calm:  [5, 25, 55, 8, 105, 8, 155, 25, 105, 8, 55, 8],
    frown: [12, 30, 55, 4, 105, 4, 148, 30, 105, 4, 55, 4],
    smirk: [22, 14, 60, 30, 118, 34, 152, 0, 118, 34, 60, 30],
    wow:   [51, 15, 51, -30, 109, -30, 109, 15, 109, 60, 51, 60]
  };
  var now = MOUTH.calm.slice(), run = 0;
  function draw(m) { path.setAttribute('d', 'M' + m[0] + ' ' + m[1] + 'C' + m.slice(2, 8).join(' ') + 'C' + m.slice(8, 12).join(' ') + ' ' + m[0] + ' ' + m[1] + 'Z'); }
  function mood(name) {
    if (name === 'calm') delete body.dataset.mood; else body.dataset.mood = name;
    var from = now.slice(), to = MOUTH[name], id = ++run, t0 = performance.now();
    requestAnimationFrame(function step(t) {
      if (id !== run) return;
      var k = Math.max(0, Math.min(1, (t - t0) / 260)); k = 1 - Math.pow(1 - k, 3);
      now = from.map(function (a, i) { return +(a + (to[i] - a) * k).toFixed(1); });
      draw(now);
      if (k < 1) requestAnimationFrame(step);
    });
  }
  // [mood, how long], with a calm pause before each
  var acts = [['smirk', 2600], ['wow', 2400], ['frown', 1400]], n = 0;
  (function next() {
    setTimeout(function () {
      var a = acts[n++ % acts.length];
      mood(a[0]);
      setTimeout(function () { mood('calm'); next(); }, a[1]);
    }, 3500 + Math.random() * 3000);
  })();
  // the rainbow comes on its own clock, whatever the mood: first after 4 s, then every 12 to 20 s, for 3 s
  setTimeout(function rainbow() {
    body.classList.add('rainbow');
    setTimeout(function () { body.classList.remove('rainbow'); }, 3000);
    setTimeout(rainbow, 12000 + Math.random() * 8000);
  }, 4000);
})();

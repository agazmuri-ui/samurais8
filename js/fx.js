/* Sonidos (sintetizados, sin archivos) y efectos visuales. */
window.SFX = (function () {
  var ctx = null, mute = false;
  try { mute = localStorage.getItem('samurais8_mute') === '1'; } catch (e) {}
  function ac() {
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(f, t0, dur, type, vol, slideTo) {
    var c = ac(); if (!c || mute) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, c.currentTime + t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, c.currentTime + t0 + dur);
    g.gain.setValueAtTime(0.0001, c.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.15, c.currentTime + t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t0 + dur);
    o.connect(g); g.connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + 0.05);
  }
  function noise(t0, dur, vol) {
    var c = ac(); if (!c || mute) return;
    var n = c.sampleRate * dur, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = 1500; g.gain.value = vol || 0.15;
    s.buffer = b; s.connect(f); f.connect(g); g.connect(c.destination); s.start(c.currentTime + t0);
  }
  return {
    isMute: function () { return mute; },
    toggle: function () { mute = !mute; try { localStorage.setItem('samurais8_mute', mute ? '1' : '0'); } catch (e) {} return mute; },
    unlock: function () { ac(); },
    click: function () { tone(520, 0, 0.06, 'triangle', 0.08); },
    ok: function () { tone(660, 0, 0.12, 'triangle', 0.14); tone(990, 0.09, 0.22, 'triangle', 0.14); },
    bad: function () { tone(220, 0, 0.25, 'sawtooth', 0.09, 110); },
    slash: function () { noise(0, 0.18, 0.2); tone(1200, 0, 0.15, 'sawtooth', 0.05, 200); },
    combo: function (n) { var base = 520 + Math.min(n, 8) * 40; tone(base, 0, 0.1, 'square', 0.07); tone(base * 1.5, 0.08, 0.16, 'square', 0.07); },
    levelUp: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.11, 0.3, 'triangle', 0.16); }); },
    gong: function () { tone(110, 0, 1.8, 'sine', 0.3); tone(220, 0, 1.4, 'sine', 0.15); tone(331, 0, 1.2, 'sine', 0.08); noise(0, 0.25, 0.1); },
    fanfare: function () { [392, 392, 523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.14, 0.35, 'square', 0.1); tone(f / 2, i * 0.14, 0.35, 'triangle', 0.1); }); }
  };
})();

window.FX = (function () {
  var cv = null, cx = null, parts = [], running = false;
  function init() {
    if (cv) return;
    cv = document.createElement('canvas'); cv.id = 'fxcanvas';
    cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50';
    document.body.appendChild(cv); cx = cv.getContext('2d');
    function rs() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
    rs(); window.addEventListener('resize', rs);
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(function (p) { return p.life > 0 && p.y < cv.height + 30; });
    parts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.life -= 1; p.rot += p.vr;
      cx.save(); cx.globalAlpha = Math.max(0, Math.min(1, p.life / 40)); cx.translate(p.x, p.y); cx.rotate(p.rot);
      cx.fillStyle = p.c;
      if (p.kind === 'petal') { cx.beginPath(); cx.ellipse(0, 0, p.s, p.s / 2, 0, 0, 6.3); cx.fill(); }
      else cx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
      cx.restore();
    });
    if (parts.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }
  function start() { if (!running) { running = true; requestAnimationFrame(loop); } }
  var COL = ['#d62f2f', '#f5c518', '#ffffff', '#ff7a7a', '#ffd966'];
  return {
    burst: function (x, y, n, kind) {
      init(); n = n || 30;
      for (var i = 0; i < n; i++) {
        var a = Math.random() * 6.283, v = 2 + Math.random() * 6;
        parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, g: 0.18, life: 60 + Math.random() * 30, s: 5 + Math.random() * 6, c: COL[(Math.random() * COL.length) | 0], rot: 0, vr: Math.random() * 0.3, kind: kind || 'conf' });
      }
      start();
    },
    petals: function (n) {
      init(); n = n || 70;
      for (var i = 0; i < n; i++) parts.push({ x: Math.random() * cv.width, y: -20 - Math.random() * 200, vx: -1 + Math.random() * 2, vy: 1 + Math.random() * 2, g: 0.01, life: 200 + Math.random() * 100, s: 8 + Math.random() * 8, c: ['#ffb7c5', '#ff8fa3', '#ffd6e0'][(Math.random() * 3) | 0], rot: 0, vr: Math.random() * 0.1, kind: 'petal' });
      start();
    },
    fromEl: function (el, n) { var r = el.getBoundingClientRect(); this.burst(r.left + r.width / 2, r.top + r.height / 2, n); },
    shake: function (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); },
    flash: function () { var d = document.createElement('div'); d.className = 'flash'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 600); }
  };
})();

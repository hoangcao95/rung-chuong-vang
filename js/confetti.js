/* Pháo giấy (confetti) vẽ trên canvas. */
window.Confetti = (function () {
  'use strict';

  var canvas = null;
  var ctx = null;
  var parts = [];
  var running = false;
  var rainUntil = 0;
  var COLORS = ['#ffd23f', '#ff6b6b', '#4dd07a', '#4da3ff', '#ff8fd8', '#ffffff', '#ffa630'];
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setup() {
    if (canvas) return true;
    canvas = document.getElementById('confetti');
    if (!canvas || !canvas.getContext) return false;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    return true;
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  function make(x, y, spread, up) {
    var angle = rand(-Math.PI, 0) * spread + (-Math.PI / 2) * (1 - spread);
    var speed = rand(4, 11) * up;
    return {
      x: x, y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      w: rand(7, 13), h: rand(4, 8),
      rot: rand(0, Math.PI * 2), vr: rand(-0.25, 0.25),
      color: COLORS[(Math.random() * COLORS.length) | 0],
      round: Math.random() < 0.3,
      life: 0, maxLife: rand(110, 190)
    };
  }

  function loop() {
    var now = Date.now();
    if (now < rainUntil && parts.length < 260) {
      for (var i = 0; i < 4; i++) {
        var p = make(rand(0, window.innerWidth), -20, 0, 0);
        p.vx = rand(-1.5, 1.5);
        p.vy = rand(1, 3);
        p.maxLife = 400;
        parts.push(p);
      }
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (var j = parts.length - 1; j >= 0; j--) {
      var q = parts[j];
      q.life++;
      q.vy += 0.18;
      q.vx *= 0.99;
      q.vy *= 0.99;
      q.x += q.vx;
      q.y += q.vy;
      q.rot += q.vr;
      if (q.life > q.maxLife || q.y > window.innerHeight + 30) {
        parts.splice(j, 1);
        continue;
      }
      ctx.save();
      ctx.translate(q.x, q.y);
      ctx.rotate(q.rot);
      ctx.fillStyle = q.color;
      ctx.globalAlpha = Math.min(1, (q.maxLife - q.life) / 30);
      if (q.round) {
        ctx.beginPath();
        ctx.arc(0, 0, q.h / 1.6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h * Math.abs(Math.cos(q.rot * 2)) + 1);
      }
      ctx.restore();
    }
    if (parts.length || Date.now() < rainUntil) {
      requestAnimationFrame(loop);
    } else {
      running = false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function kick() {
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  }

  return {
    /* Bắn pháo giấy từ một điểm (tọa độ trên màn hình). */
    burst: function (x, y, count) {
      if (reduced || !setup()) return;
      var n = count || 70;
      for (var i = 0; i < n; i++) parts.push(make(x, y, 0.8, 1));
      kick();
    },
    /* Mưa pháo giấy trong một khoảng thời gian (ms). */
    rain: function (ms) {
      if (reduced || !setup()) return;
      rainUntil = Date.now() + (ms || 3000);
      kick();
    },
    stop: function () {
      parts = [];
      rainUntil = 0;
    }
  };
})();

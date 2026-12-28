/*
 * Âm thanh hiệu ứng, tạo trực tiếp bằng Web Audio API
 * (không cần file âm thanh, chạy được khi không có mạng).
 */
window.Sound = (function () {
  'use strict';

  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null;
  var master = null;
  var enabled = true;

  function ensure() {
    if (!AC) return null;
    if (!ctx) {
      try {
        ctx = new AC();
      } catch (e) {
        return null;
      }
      var comp = ctx.createDynamicsCompressor();
      master = ctx.createGain();
      master.gain.value = 0.7;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  /* Phát một nốt nhạc ngắn. */
  function tone(opts) {
    if (!enabled) return;
    var c = ensure();
    if (!c) return;
    var t0 = c.currentTime + (opts.delay || 0);
    var dur = opts.dur || 0.2;
    var vol = opts.vol == null ? 0.2 : opts.vol;
    var attack = opts.attack || 0.01;

    var osc = c.createOscillator();
    var gain = c.createGain();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(opts.freq, t0);
    if (opts.slideTo) osc.frequency.exponentialRampToValueAtTime(opts.slideTo, t0 + dur);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(gain);
    gain.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  var NOTE = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
    C6: 1046.5, E6: 1318.51, G6: 1567.98, C7: 2093.0
  };

  function melody(notes, step, opts) {
    notes.forEach(function (n, i) {
      if (!n) return;
      tone(Object.assign({ freq: NOTE[n] || n, delay: i * step }, opts));
    });
  }

  /* Một tiếng chuông: các họa âm không đều nhau, tắt dần như chuông thật. */
  function bellStrike(delay, base) {
    var partials = [
      [0.5, 0.22, 2.8],
      [1.0, 0.32, 2.4],
      [1.19, 0.12, 1.8],
      [1.5, 0.12, 1.6],
      [2.0, 0.16, 1.3],
      [2.74, 0.08, 1.0],
      [3.76, 0.05, 0.7],
      [5.4, 0.03, 0.5]
    ];
    partials.forEach(function (p) {
      tone({ freq: base * p[0], vol: p[1], dur: p[2], attack: 0.004, delay: delay });
    });
  }

  return {
    unlock: function () { ensure(); },
    setEnabled: function (on) { enabled = !!on; },
    isEnabled: function () { return enabled; },

    click: function () {
      tone({ freq: 620, slideTo: 940, dur: 0.09, vol: 0.12, type: 'triangle' });
    },
    start: function () {
      melody(['C5', 'E5', 'G5', 'C6'], 0.09, { dur: 0.25, vol: 0.16, type: 'triangle' });
    },
    tick: function (urgent) {
      tone({ freq: urgent ? 1320 : 990, dur: 0.07, vol: urgent ? 0.18 : 0.12, type: 'square' });
    },
    correct: function () {
      melody(['C6', 'E6', 'G6', 'C7'], 0.08, { dur: 0.3, vol: 0.14, type: 'triangle' });
      tone({ freq: NOTE.C7 * 1.5, delay: 0.34, dur: 0.6, vol: 0.05 });
    },
    wrong: function () {
      tone({ freq: NOTE.E4, dur: 0.28, vol: 0.16, type: 'triangle' });
      tone({ freq: NOTE.C4, slideTo: 230, delay: 0.26, dur: 0.5, vol: 0.16, type: 'triangle' });
    },
    timeUp: function () {
      melody(['G4', 'E4', 'C4'], 0.18, { dur: 0.3, vol: 0.15, type: 'triangle' });
    },
    bell: function (times) {
      var n = times || 3;
      for (var i = 0; i < n; i++) bellStrike(i * 0.42, 660);
    },
    fanfare: function () {
      melody(['G4', 'C5', 'E5', 'G5', null, 'E5', 'G5'], 0.13, { dur: 0.32, vol: 0.13, type: 'triangle' });
      tone({ freq: NOTE.C5, delay: 0.95, dur: 1.2, vol: 0.1, type: 'triangle' });
      tone({ freq: NOTE.E5, delay: 0.95, dur: 1.2, vol: 0.1, type: 'triangle' });
      tone({ freq: NOTE.C6, delay: 0.95, dur: 1.2, vol: 0.12, type: 'triangle' });
    }
  };
})();

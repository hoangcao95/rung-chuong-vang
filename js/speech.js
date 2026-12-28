/*
 * Đọc câu hỏi bằng giọng tiếng Việt (Web Speech API).
 * Chỉ hoạt động khi máy/trình duyệt có giọng đọc tiếng Việt,
 * ví dụ Microsoft Edge (giọng HoaiMy, NamMinh), Chrome trên Android,
 * Safari trên iPhone/iPad.
 */
window.Speech = (function () {
  'use strict';

  var synth = window.speechSynthesis;
  var supported = !!(synth && window.SpeechSynthesisUtterance);
  var voice = null;
  var current = null; // giữ tham chiếu để trình duyệt không thu hồi utterance giữa chừng
  var finishCurrent = null;
  var listeners = [];

  function score(v) {
    var s = 0;
    if (/ho[aà]i\s*my/i.test(v.name)) s += 8; // giọng nữ "Hoài My" của Edge, dễ nghe với bé
    if (/natural|online|neural/i.test(v.name)) s += 4;
    if (/google/i.test(v.name)) s += 2;
    if (/^vi[-_]vn$/i.test(v.lang)) s += 1;
    return s;
  }

  function pickVoice() {
    var vi = synth.getVoices().filter(function (v) {
      return /^vi([-_]|$)/i.test(v.lang);
    });
    vi.sort(function (a, b) { return score(b) - score(a); });
    return vi[0] || null;
  }

  function refresh() {
    var had = !!voice;
    voice = pickVoice();
    if (had !== !!voice) listeners.forEach(function (fn) { fn(!!voice); });
  }

  if (supported) {
    refresh();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', refresh);
    else synth.onvoiceschanged = refresh;
  }

  function cancel() {
    if (!supported) return;
    if (finishCurrent) finishCurrent();
    synth.cancel();
  }

  /* Đọc một đoạn văn. Promise luôn kết thúc: khi đọc xong, khi bị dừng,
     khi lỗi, hoặc sau thời gian dự phòng nếu trình duyệt không báo. */
  function speak(text) {
    return new Promise(function (resolve) {
      if (!supported || !voice || !text) { resolve(); return; }
      var wasBusy = synth.speaking || synth.pending;
      cancel();

      var done = false;
      var fallback = 0;
      function finish() {
        if (done) return;
        done = true;
        clearTimeout(fallback);
        if (finishCurrent === finish) finishCurrent = null;
        resolve();
      }
      finishCurrent = finish;

      var u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.9;
      u.pitch = 1.05;
      u.onend = finish;
      u.onerror = finish;
      current = u;
      fallback = setTimeout(finish, 2500 + text.length * 120);

      // Chrome đôi khi bỏ qua câu nói mới nếu gọi ngay sau cancel().
      setTimeout(function () {
        if (!done) synth.speak(u);
      }, wasBusy ? 120 : 0);
    });
  }

  return {
    isSupported: function () { return supported; },
    isAvailable: function () { return supported && !!voice; },
    voiceName: function () { return voice ? voice.name : ''; },
    onChange: function (fn) { listeners.push(fn); },
    speak: speak,
    cancel: cancel,
    /* Safari trên iOS chỉ cho đọc sau thao tác chạm đầu tiên. */
    unlock: function () {
      if (!supported) return;
      try {
        var u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        synth.speak(u);
      } catch (e) { /* bỏ qua */ }
    }
  };
})();

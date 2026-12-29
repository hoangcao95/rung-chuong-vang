/*
 * Linh vật báo con, vẽ bằng SVG.
 * Nét mặt (mood): "idle" (bình thường), "happy" (vui), "sad" (động viên), "think" (suy nghĩ).
 */
window.Mascot = (function () {
  'use strict';

  var SVG =
    '<svg class="mascot-svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      '<circle cx="28" cy="30" r="15" fill="#f2a01e"/><circle cx="28" cy="30" r="8" fill="#ffd9a6"/>' +
      '<circle cx="92" cy="30" r="15" fill="#f2a01e"/><circle cx="92" cy="30" r="8" fill="#ffd9a6"/>' +
      '<ellipse cx="60" cy="64" rx="46" ry="42" fill="#f9b530"/>' +
      '<g fill="#8a4b14">' +
        '<circle cx="40" cy="36" r="4"/><circle cx="52" cy="29" r="3"/><circle cx="68" cy="29" r="3"/>' +
        '<circle cx="80" cy="36" r="4"/><circle cx="24" cy="62" r="3.5"/><circle cx="96" cy="62" r="3.5"/>' +
        '<circle cx="28" cy="76" r="2.5"/><circle cx="92" cy="76" r="2.5"/>' +
      '</g>' +
      '<circle cx="34" cy="81" r="7" fill="#ff8f8f" opacity=".55"/><circle cx="86" cy="81" r="7" fill="#ff8f8f" opacity=".55"/>' +
      '<ellipse cx="60" cy="83" rx="21" ry="15" fill="#fff4de"/>' +
      '<g class="m-eyes-open"><circle cx="43" cy="60" r="7" fill="#2b1a0e"/><circle cx="77" cy="60" r="7" fill="#2b1a0e"/>' +
        '<circle cx="45.5" cy="57.5" r="2.4" fill="#fff"/><circle cx="79.5" cy="57.5" r="2.4" fill="#fff"/></g>' +
      '<g class="m-eyes-happy" fill="none" stroke="#2b1a0e" stroke-width="4" stroke-linecap="round">' +
        '<path d="M35 62 q8 -10 16 0"/><path d="M69 62 q8 -10 16 0"/></g>' +
      '<g class="m-brows" fill="none" stroke="#8a4b14" stroke-width="3.5" stroke-linecap="round">' +
        '<path d="M34 49 L48 44"/><path d="M72 44 L86 49"/></g>' +
      '<path d="M53 73 q7 -4 14 0 q-2 6 -7 7 q-5 -1 -7 -7z" fill="#5b2a0e"/>' +
      '<path class="m-mouth-smile" d="M50 86 q10 9 20 0" fill="none" stroke="#5b2a0e" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path class="m-mouth-open" d="M48 85 q12 16 24 0 z" fill="#c2412f" stroke="#5b2a0e" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="m-mouth-sad" d="M51 92 q9 -7 18 0" fill="none" stroke="#5b2a0e" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle class="m-mouth-o" cx="60" cy="90" r="4.5" fill="#c2412f" stroke="#5b2a0e" stroke-width="2.5"/>' +
    '</svg>';

  /* Vẽ linh vật vào một phần tử. */
  function create(el, mood) {
    if (!el) return;
    el.classList.add('mascot');
    el.innerHTML = SVG; // chuỗi cố định, không có dữ liệu người dùng
    set(el, mood || 'idle');
  }

  /* Đổi nét mặt. animate = true thì nhảy lên (vui) hoặc lắc đầu (buồn). */
  function set(el, mood, animate) {
    if (!el) return;
    el.dataset.mood = mood;
    if (!animate) return;
    el.classList.remove('is-bounce', 'is-shake');
    void el.offsetWidth; // chạy lại hiệu ứng
    el.classList.add(mood === 'sad' ? 'is-shake' : 'is-bounce');
  }

  return { create: create, set: set };
})();

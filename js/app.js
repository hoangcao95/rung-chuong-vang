/* Rung Chuông Vàng – điều khiển trò chơi. */
(function () {
  'use strict';

  var STORAGE_KEY = 'rung-chuong-vang.settings';
  var SEEN_KEY = 'rung-chuong-vang.seen'; // các câu hỏi đã xuất hiện, giữ đến khi bấm Reset
  var DEFAULTS = { count: 10, time: 20, read: true, sound: true };
  var COUNTS = [5, 10, 15, 20];
  var TIMES = [0, 10, 15, 20, 30];
  var RING_LENGTH = 326.73; // chu vi vòng đếm giờ: 2 * PI * 52
  var LETTERS = ['A', 'B', 'C'];
  var LEVEL_SHARE = [0.4, 0.4, 0.2]; // tỉ lệ câu dễ, vừa, khó trong một lượt chơi
  var MATH_SHARE = 0.5;              // tỉ lệ câu toán tư duy trong một lượt chơi

  // Nhận biết emoji: phóng to đáp án chỉ có hình, và bỏ emoji khi đọc to.
  var EMOJI_TEST = null;
  var EMOJI_STRIP = null;
  try {
    EMOJI_TEST = new RegExp('\\p{Extended_Pictographic}', 'u');
    EMOJI_STRIP = new RegExp('[\\p{Extended_Pictographic}\\u200d\\ufe0f\\u20e3\\u{1F3FB}-\\u{1F3FF}]', 'gu');
  } catch (e) { /* trình duyệt quá cũ: bỏ qua phần này */ }
  var READABLE = /[0-9A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/;

  var PRAISE = [
    'Hoan hô! Bé giỏi quá!',
    'Chính xác! Bé giỏi lắm!',
    'Tuyệt vời! Bé thật thông minh!',
    'Giỏi quá! Bé trả lời đúng rồi!'
  ];
  var PRAISE_ICONS = ['🎉', '🌟', '🥳', '👏'];
  var OOPS = ['Tiếc quá! Bé cố lên nhé!', 'Ôi, chưa chính xác rồi! Bé cố lên nhé!'];

  function $(id) { return document.getElementById(id); }

  var el = {
    screens: { start: $('screen-start'), game: $('screen-game'), result: $('screen-result') },
    settings: $('settings'),
    voiceHint: $('voice-hint'),
    btnStart: $('btn-start'),
    btnHome: $('btn-home'),
    btnSound: $('btn-sound'),
    btnFull: $('btn-full'),
    score: $('score'),
    scorePill: document.querySelector('.score-pill'),
    progressText: $('progress-text'),
    dots: $('dots'),
    stage: document.querySelector('.stage'),
    card: $('q-card'),
    timer: $('timer'),
    timerRing: $('timer-ring'),
    timerNum: $('timer-num'),
    qNumber: $('q-number'),
    qTopic: $('q-topic'),
    qArt: $('q-art'),
    qText: $('q-text'),
    btnListen: $('btn-listen'),
    choiceBtns: Array.prototype.slice.call(document.querySelectorAll('#answers .choice')),
    feedback: $('feedback'),
    fbIcon: $('fb-icon'),
    fbTitle: $('fb-title'),
    fbBadge: $('fb-badge'),
    fbExplain: $('fb-explain'),
    btnNext: $('btn-next'),
    btnNextLabel: $('btn-next-label'),
    bell: $('btn-bell'),
    resultTitle: $('result-title'),
    stars: $('stars'),
    resultScore: $('result-score'),
    resultMessage: $('result-message'),
    btnAgain: $('btn-again'),
    btnHome2: $('btn-home-2'),
    bankStatus: $('bank-status'),
    btnReset: $('btn-reset')
  };

  var state = {
    settings: loadSettings(),
    seen: loadSeen(),   // { mã câu hỏi: 1 } cho các câu đã xuất hiện
    questions: [],
    index: 0,
    score: 0,
    results: [],      // 'correct' | 'wrong' | 'timeout' cho từng câu
    phase: 'start',   // 'start' | 'question' | 'feedback' | 'result'
    round: 0          // tăng mỗi câu, để bỏ qua các hẹn giờ cũ
  };

  var timer = { id: 0, endAt: 0, duration: 0, lastSec: 0, pausedLeft: -1 };

  /* ---------------- Cài đặt ---------------- */

  function loadSettings() {
    var s = Object.assign({}, DEFAULTS);
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (COUNTS.indexOf(saved.count) >= 0) s.count = saved.count;
      if (TIMES.indexOf(saved.time) >= 0) s.time = saved.time;
      if (typeof saved.read === 'boolean') s.read = saved.read;
      if (typeof saved.sound === 'boolean') s.sound = saved.sound;
    } catch (e) { /* dùng mặc định */ }
    return s;
  }

  function saveSettings() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.settings)); } catch (e) { /* bỏ qua */ }
  }

  /* ---------------- Câu hỏi đã xuất hiện ---------------- */

  /* Mã ngắn cho mỗi câu hỏi, tính từ nội dung câu hỏi (băm FNV-1a).
     Sửa nội dung một câu thì câu đó được tính là câu mới. */
  function questionKey(q) {
    var s = [q.text, q.emoji || '', q.image || '', q.choices.join('|'), q.answer].join('\u241f');
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(36);
  }

  function loadSeen() {
    var seen = {};
    try {
      var list = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]');
      if (Array.isArray(list)) list.forEach(function (k) { if (typeof k === 'string') seen[k] = 1; });
    } catch (e) { /* bắt đầu lại từ đầu */ }
    return seen;
  }

  function saveSeen() {
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(Object.keys(state.seen))); } catch (e) { /* bỏ qua */ }
  }

  function markSeen(q) {
    var key = questionKey(q);
    if (state.seen[key]) return;
    state.seen[key] = 1;
    saveSeen();
  }

  function resetSeen() {
    state.seen = {};
    saveSeen();
    updateBankStatus();
  }

  var bankCache = null;
  function getBank() {
    if (!bankCache) bankCache = validQuestions();
    return bankCache;
  }

  /* Các câu hỏi chưa xuất hiện. */
  function freshQuestions() {
    return getBank().filter(function (q) { return !state.seen[questionKey(q)]; });
  }

  function updateBankStatus() {
    var total = getBank().length;
    var fresh = freshQuestions();
    var played = total - fresh.length;
    var freshMath = fresh.filter(isMath).length;
    var text;
    if (!played) {
      text = 'Có ' + total + ' câu hỏi, bé chưa chơi câu nào.';
    } else if (!fresh.length) {
      text = 'Bé đã chơi hết ' + total + ' câu. Bấm Reset để chơi lại từ đầu.';
    } else {
      text = 'Đã chơi ' + played + '/' + total + ' câu. Còn ' + fresh.length + ' câu mới (' + freshMath + ' câu toán tư duy).';
      if (fresh.length < state.settings.count) text += ' Lượt sau chỉ có ' + fresh.length + ' câu.';
    }
    el.bankStatus.textContent = text;
    el.bankStatus.classList.toggle('is-empty', !fresh.length);
    el.btnReset.disabled = !played;
  }

  function setRadio(name, value) {
    var input = el.settings.querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (input) input.checked = true;
  }

  function initSettingsForm() {
    var form = el.settings;
    setRadio('count', state.settings.count);
    setRadio('time', state.settings.time);
    form.elements.read.checked = state.settings.read;
    form.elements.sound.checked = state.settings.sound;

    form.addEventListener('change', function (e) {
      var t = e.target;
      if (t.name === 'count' || t.name === 'time') state.settings[t.name] = Number(t.value);
      if (t.name === 'read' || t.name === 'sound') state.settings[t.name] = t.checked;
      if (t.name === 'sound') applySound();
      if (t.name === 'count') updateBankStatus();
      saveSettings();
      Sound.click();
    });
  }

  function updateVoiceUI() {
    var ok = Speech.isAvailable();
    var input = el.settings.elements.read;
    input.disabled = !ok;
    input.closest('.switch').classList.toggle('is-disabled', !ok);
    el.voiceHint.hidden = ok;
    el.btnListen.hidden = !ok;
  }

  function applySound() {
    var on = state.settings.sound;
    Sound.setEnabled(on);
    el.btnSound.setAttribute('aria-pressed', String(on));
    el.btnSound.title = on ? 'Tắt âm thanh' : 'Bật âm thanh';
    el.btnSound.querySelector('use').setAttribute('href', on ? '#i-sound' : '#i-mute');
  }

  function canRead() {
    return state.settings.read && Speech.isAvailable();
  }

  /* ---------------- Câu hỏi ---------------- */

  /* Trả về lỗi của câu hỏi (chuỗi rỗng nếu câu hỏi hợp lệ). */
  function checkQuestion(q) {
    if (!q || typeof q.text !== 'string' || !q.text.trim()) return 'thiếu "text"';
    if (!Array.isArray(q.choices) || q.choices.length !== 3) return 'cần đúng 3 đáp án trong "choices"';
    var seen = Object.create(null);
    for (var i = 0; i < 3; i++) {
      var c = q.choices[i];
      if (typeof c !== 'string' || !c.trim()) return 'có đáp án bị trống';
      if (seen[c.trim()]) return 'có 2 đáp án giống nhau';
      seen[c.trim()] = true;
    }
    if (typeof q.answer !== 'string' || !seen[q.answer.trim()]) return '"answer" phải viết giống hệt một đáp án trong "choices"';
    return '';
  }

  function validQuestions() {
    var list = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
    return list.filter(function (q, i) {
      var problem = checkQuestion(q);
      if (problem) console.warn('Bỏ qua câu hỏi thứ ' + (i + 1) + ': ' + problem + '.', q);
      return !problem;
    });
  }

  function stripEmoji(s) {
    s = String(s);
    if (EMOJI_STRIP) s = s.replace(EMOJI_STRIP, '');
    return s.replace(/\s+/g, ' ').trim();
  }

  function isEmojiOnly(s) {
    return !!EMOJI_TEST && EMOJI_TEST.test(s) && stripEmoji(s) === '';
  }

  function isMath(q) {
    return /^toán/i.test(String(q.topic || '').trim());
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function sum(list) {
    return list.reduce(function (a, b) { return a + b; }, 0);
  }

  /* Chia count thành các phần theo tỉ lệ weights, tổng đúng bằng count. */
  function allocate(count, weights) {
    var total = sum(weights);
    if (!total) return weights.map(function () { return 0; });
    var exact = weights.map(function (w) { return count * w / total; });
    var result = exact.map(function (x) { return Math.floor(x); });
    var left = count - sum(result);
    exact.map(function (x, i) { return { i: i, frac: x - Math.floor(x) }; })
      .sort(function (a, b) { return b.frac - a.frac || a.i - b.i; })
      .slice(0, left)
      .forEach(function (o) { result[o.i]++; });
    return result;
  }

  /* Đảo thứ tự đáp án để đáp án đúng không luôn nằm ở một chỗ. */
  function prepareQuestion(q) {
    var options = shuffle(q.choices.map(function (c) { return c.trim(); }));
    return Object.assign({}, q, { options: options, correctIndex: options.indexOf(q.answer.trim()) });
  }

  /* Độ khó: 1 = dễ, 2 = vừa, 3 = khó. Câu không ghi độ khó tính là vừa. */
  function levelOf(q) {
    return q.level === 1 || q.level === 3 ? q.level : 2;
  }

  /* Chọn n câu cho một lượt chơi và xếp từ dễ đến khó (40% dễ, 40% vừa,
     20% khó). Một nửa số câu là toán tư duy, xen kẽ với các chủ đề khác. */
  function pickQuestions(bank, n) {
    var total = Math.min(n, bank.length);
    var groups = [1, 2, 3].map(function (lv) {
      return bank.filter(function (q) { return levelOf(q) === lv; });
    });

    // Số câu mỗi mức. Mức nào không đủ câu thì lấy bù từ mức khác, ưu tiên mức vừa.
    var take = allocate(total, LEVEL_SHARE).map(function (w, i) { return Math.min(w, groups[i].length); });
    var missing = total - sum(take);
    [1, 0, 2].forEach(function (i) {
      var extra = Math.min(missing, groups[i].length - take[i]);
      take[i] += extra;
      missing -= extra;
    });

    // Số câu toán tư duy ở mỗi mức.
    var mathTake = allocate(Math.round(total * MATH_SHARE), take);

    var picked = [];
    groups.forEach(function (group, i) {
      var math = shuffle(group.filter(isMath));
      var other = shuffle(group.filter(function (q) { return !isMath(q); }));
      var nMath = Math.min(mathTake[i], math.length);
      var nOther = Math.min(take[i] - nMath, other.length);
      nMath = Math.min(take[i] - nOther, math.length); // thiếu câu chủ đề khác thì thêm câu toán
      picked = picked.concat(shuffle(math.slice(0, nMath).concat(other.slice(0, nOther))));
    });
    return picked.map(prepareQuestion);
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  /* ---------------- Màn hình ---------------- */

  function showScreen(name) {
    Object.keys(el.screens).forEach(function (key) {
      el.screens[key].hidden = key !== name;
    });
    window.scrollTo(0, 0);
  }

  function restartAnimation(node, className) {
    node.classList.remove(className);
    void node.offsetWidth; // ép trình duyệt vẽ lại để chạy lại hiệu ứng
    node.classList.add(className);
  }

  /* ---------------- Luồng trò chơi ---------------- */

  function startGame() {
    if (state.phase === 'question' || state.phase === 'feedback') return;
    Sound.unlock();
    Speech.unlock();

    var bank = getBank();
    if (!bank.length) {
      window.alert('Chưa có câu hỏi nào. Hãy thêm câu hỏi vào file js/questions.js');
      return;
    }
    // Chỉ chọn những câu chưa xuất hiện. Hết câu mới thì hỏi có muốn Reset không.
    var fresh = freshQuestions();
    if (!fresh.length) {
      if (!window.confirm('Bé đã chơi hết ' + bank.length + ' câu hỏi rồi!\nBấm OK để reset và chơi lại từ đầu.')) return;
      resetSeen();
      fresh = bank;
    }
    state.questions = pickQuestions(fresh, state.settings.count);
    state.index = 0;
    state.score = 0;
    state.results = [];

    el.score.textContent = '0';
    el.dots.textContent = '';
    state.questions.forEach(function () {
      el.dots.appendChild(document.createElement('li'));
    });
    var timed = state.settings.time > 0;
    el.timer.hidden = !timed;
    el.stage.classList.toggle('no-timer', !timed);
    $('btn-listen-label').textContent = state.settings.read ? 'Nghe lại' : 'Nghe câu hỏi';
    el.feedback.hidden = true;
    Confetti.stop();

    showScreen('game');
    Sound.start();
    startQuestion();
  }

  function startQuestion() {
    var q = state.questions[state.index];
    var round = ++state.round;
    state.phase = 'question';
    stopTimer();
    renderQuestion(q);
    markSeen(q); // câu đã hiện ra thì không xuất hiện lại cho đến khi bấm Reset
    resetTimerUI();

    function begin() {
      if (state.round === round && state.phase === 'question') startTimer();
    }
    if (canRead()) {
      Speech.speak(questionSpeech(q)).then(function () { setTimeout(begin, 250); });
    } else {
      setTimeout(begin, 900);
    }
  }

  /* Lời đọc câu hỏi: đọc cả 3 đáp án nếu đáp án là chữ hoặc số.
     Nếu có đáp án chỉ là hình, chỉ hỏi "Bé chọn A, B hay C?". */
  function questionSpeech(q) {
    var spoken = q.options.map(stripEmoji);
    var readable = spoken.every(function (t) { return READABLE.test(t); });
    var options = readable
      ? spoken.map(function (t, i) { return LETTERS[i] + ', ' + t + '.'; }).join(' ')
      : 'Bé chọn A, B hay C?';
    return 'Câu ' + (state.index + 1) + '. ' + stripEmoji(q.text) + ' ' + options;
  }

  function fillChoice(btn, text, i, many) {
    btn.querySelector('.choice-text').textContent = text;
    btn.dataset.kind = isEmojiOnly(text) ? (many ? 'emoji-many' : 'emoji') : 'text';
    btn.setAttribute('aria-label', 'Đáp án ' + LETTERS[i] + ': ' + (stripEmoji(text) || text));
  }

  function renderQuestion(q) {
    var n = state.index + 1;
    el.qNumber.textContent = 'Câu ' + n;
    el.qTopic.textContent = q.topic || '';
    el.qTopic.hidden = !q.topic;
    el.qText.textContent = q.text;
    el.progressText.textContent = 'Câu ' + n + '/' + state.questions.length;
    renderArt(q);
    updateDots();

    // Nếu có đáp án là nhóm nhiều hình, mọi đáp án dùng cùng cỡ hình để bé so sánh cho đúng.
    var many = q.options.some(function (t) { return isEmojiOnly(t) && t.split(/\s+/).length > 2; });
    el.choiceBtns.forEach(function (b, i) {
      b.disabled = false;
      b.classList.remove('is-dim', 'is-right', 'is-chosen-wrong');
      fillChoice(b, q.options[i], i, many);
    });
    restartAnimation(el.card, 'is-entering');
  }

  function renderArt(q) {
    var box = el.qArt;
    box.textContent = '';
    if (q.image) {
      var img = document.createElement('img');
      img.className = 'q-image';
      img.alt = q.imageAlt || '';
      img.src = q.image;
      img.onerror = function () { renderEmoji(box, q.emoji || '🖼️'); };
      box.dataset.count = '1';
      box.appendChild(img);
      return;
    }
    renderEmoji(box, q.emoji || '❓');
  }

  function renderEmoji(box, text) {
    box.textContent = '';
    var parts = String(text).trim().split(/\s+/);
    box.dataset.count = String(Math.min(parts.length, 8));
    parts.forEach(function (part, i) {
      var span = document.createElement('span');
      span.className = 'q-emoji';
      span.textContent = part;
      span.style.animationDelay = (i * 0.09) + 's, ' + (0.7 + i * 0.15) + 's';
      box.appendChild(span);
    });
  }

  function updateDots() {
    var items = el.dots.children;
    for (var i = 0; i < items.length; i++) {
      var r = state.results[i];
      items[i].className = r ? 'is-' + r : (i === state.index && state.phase !== 'result' ? 'is-current' : '');
    }
  }

  function choose(value) {
    if (state.phase !== 'question') return;
    answer(value);
  }

  /* value: vị trí đáp án bé chọn (0 = A, 1 = B, 2 = C) hoặc null (hết giờ) */
  function answer(value) {
    if (state.phase !== 'question') return;
    state.phase = 'feedback';
    var round = state.round;
    stopTimer();
    Speech.cancel();

    var q = state.questions[state.index];
    var kind = value === null ? 'timeout' : (value === q.correctIndex ? 'correct' : 'wrong');
    state.results[state.index] = kind;
    if (kind === 'correct') state.score++;

    var rightBtn = el.choiceBtns[q.correctIndex];
    el.choiceBtns.forEach(function (b, i) {
      b.disabled = true;
      if (i === q.correctIndex) b.classList.add('is-right');
      else b.classList.add('is-dim');
      if (kind === 'wrong' && i === value) b.classList.add('is-chosen-wrong');
    });
    updateDots();

    if (kind === 'correct') {
      Sound.correct();
      el.score.textContent = String(state.score);
      restartAnimation(el.scorePill, 'is-bump');
      var r = rightBtn.getBoundingClientRect();
      Confetti.burst(r.left + r.width / 2, r.top + r.height / 3, 80);
    } else if (kind === 'timeout') {
      el.timer.classList.add('is-done');
      Sound.timeUp();
    } else {
      Sound.wrong();
    }

    setTimeout(function () {
      if (state.round === round && state.phase === 'feedback') showFeedback(q, kind);
    }, kind === 'correct' ? 700 : 900);
  }

  function showFeedback(q, kind) {
    var title;
    var icon;
    if (kind === 'correct') {
      title = pick(PRAISE);
      icon = pick(PRAISE_ICONS);
    } else if (kind === 'wrong') {
      title = pick(OOPS);
      icon = '💪';
    } else {
      title = 'Hết giờ rồi!';
      icon = '⏰';
    }
    var letter = LETTERS[q.correctIndex];
    var correctText = q.options[q.correctIndex];
    var spokenAnswer = stripEmoji(correctText);
    var isLast = state.index >= state.questions.length - 1;

    el.feedback.className = 'feedback is-' + kind;
    el.fbIcon.textContent = icon;
    el.fbTitle.textContent = title;
    el.fbBadge.textContent = letter + '. ' + correctText;
    el.fbBadge.className = 'badge is-' + letter.toLowerCase();
    el.fbExplain.textContent = q.explain || '';
    el.fbExplain.hidden = !q.explain;
    el.btnNextLabel.textContent = isLast ? 'Xem kết quả' : 'Câu tiếp theo';
    el.feedback.hidden = false;
    el.btnNext.focus({ preventScroll: true });

    if (canRead()) {
      var say = title + ' ';
      if (kind !== 'correct') {
        say += 'Đáp án là ' + letter + (READABLE.test(spokenAnswer) ? ', ' + spokenAnswer : '') + '. ';
      }
      Speech.speak(say + (q.explain || ''));
    }
  }

  function next() {
    if (state.phase !== 'feedback') return;
    Speech.cancel();
    Sound.click();
    el.feedback.hidden = true;
    state.index++;
    if (state.index >= state.questions.length) showResult();
    else startQuestion();
  }

  function showResult() {
    state.phase = 'result';
    state.round++;
    stopTimer();

    var total = state.questions.length;
    var score = state.score;
    var stars = score === total ? 3 : (score / total >= 0.7 ? 2 : 1);
    var title;
    var message;
    if (stars === 3) {
      title = 'Xuất sắc!';
      message = 'Bé trả lời đúng tất cả các câu hỏi và đã rung được chuông vàng!';
    } else if (stars === 2) {
      title = 'Giỏi lắm!';
      message = 'Bé đã đi đến câu hỏi cuối cùng. Lần sau mình cố gắng đúng hết nhé!';
    } else {
      title = 'Bé đã rất cố gắng!';
      message = 'Mình cùng chơi lại để giỏi hơn nữa nhé!';
    }

    el.resultTitle.textContent = title;
    var b = document.createElement('b');
    b.textContent = String(score);
    el.resultScore.textContent = '';
    el.resultScore.append('Bé trả lời đúng ', b, '/' + total + ' câu');
    el.resultMessage.textContent = message;
    el.stars.querySelectorAll('.star').forEach(function (s, i) {
      s.classList.toggle('is-on', i < stars);
    });
    el.stars.setAttribute('aria-label', stars + ' trên 3 ngôi sao');

    showScreen('result');
    el.bell.focus({ preventScroll: true });
    Sound.fanfare();
    Confetti.rain(stars === 3 ? 5000 : 3000);
    var round = state.round;
    setTimeout(function () { if (state.round === round) ringBell(); }, 900);

    if (canRead()) {
      Speech.speak(title + ' Bé trả lời đúng ' + score + ' trên ' + total + ' câu. ' + message);
    }
  }

  var ringTimeout = 0;
  function ringBell() {
    restartAnimation(el.bell, 'is-ringing');
    Sound.bell(3);
    clearTimeout(ringTimeout);
    ringTimeout = setTimeout(function () { el.bell.classList.remove('is-ringing'); }, 1400);
  }

  function goHome() {
    if (state.phase === 'question' || state.phase === 'feedback') {
      pauseTimer();
      if (!window.confirm('Dừng chơi và về trang đầu?')) {
        resumeTimer();
        return;
      }
    }
    state.phase = 'start';
    state.round++;
    stopTimer();
    Speech.cancel();
    Confetti.stop();
    el.feedback.hidden = true;
    updateBankStatus();
    showScreen('start');
    el.btnStart.focus({ preventScroll: true });
  }

  /* ---------------- Đồng hồ đếm giờ ---------------- */

  function setRing(fraction, animate) {
    el.timerRing.style.transition = animate ? '' : 'none';
    el.timerRing.style.strokeDashoffset = String(RING_LENGTH * (1 - fraction));
  }

  function resetTimerUI() {
    el.timer.classList.remove('is-urgent', 'is-done');
    setRing(1, false);
    el.timerNum.textContent = String(state.settings.time);
  }

  function startTimer() {
    var secs = state.settings.time;
    if (!secs) return;
    stopTimer();
    timer.duration = secs * 1000;
    timer.endAt = Date.now() + timer.duration;
    timer.lastSec = secs;
    timer.pausedLeft = -1;
    timer.id = setInterval(tickTimer, 200);
  }

  function tickTimer() {
    if (timer.pausedLeft >= 0) return;
    var left = Math.max(0, timer.endAt - Date.now());
    var sec = Math.ceil(left / 1000);
    setRing(left / timer.duration, true);
    el.timerNum.textContent = String(sec);
    el.timer.classList.toggle('is-urgent', sec > 0 && sec <= 5);
    if (sec !== timer.lastSec) {
      timer.lastSec = sec;
      if (sec > 0 && sec <= 5) Sound.tick(sec <= 3);
    }
    if (left <= 0) {
      stopTimer();
      answer(null);
    }
  }

  function stopTimer() {
    if (timer.id) clearInterval(timer.id);
    timer.id = 0;
    timer.pausedLeft = -1;
    el.timer.classList.remove('is-urgent');
  }

  function pauseTimer() {
    if (timer.id && timer.pausedLeft < 0) timer.pausedLeft = Math.max(0, timer.endAt - Date.now());
  }

  function resumeTimer() {
    if (timer.id && timer.pausedLeft >= 0) {
      timer.endAt = Date.now() + timer.pausedLeft;
      timer.pausedLeft = -1;
    }
  }

  /* ---------------- Toàn màn hình ---------------- */

  function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function toggleFullscreen() {
    var d = document;
    var result;
    if (isFullscreen()) {
      result = (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    } else {
      var root = d.documentElement;
      result = (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    }
    if (result && result.catch) result.catch(function () { /* trình duyệt từ chối */ });
  }

  function updateFullscreenIcon() {
    var on = isFullscreen();
    el.btnFull.title = on ? 'Thoát toàn màn hình' : 'Toàn màn hình';
    el.btnFull.setAttribute('aria-label', el.btnFull.title);
    el.btnFull.querySelector('use').setAttribute('href', on ? '#i-full-exit' : '#i-full');
  }

  /* ---------------- Sự kiện ---------------- */

  function bindEvents() {
    el.btnStart.addEventListener('click', startGame);
    el.btnAgain.addEventListener('click', startGame);
    el.choiceBtns.forEach(function (b, i) {
      b.addEventListener('click', function () { choose(i); });
    });
    el.btnNext.addEventListener('click', next);
    el.btnHome.addEventListener('click', goHome);
    el.btnHome2.addEventListener('click', goHome);
    el.btnReset.addEventListener('click', function () {
      var total = getBank().length;
      if (!window.confirm('Cho tất cả ' + total + ' câu hỏi xuất hiện lại từ đầu?')) return;
      resetSeen();
      Sound.click();
    });
    el.btnListen.addEventListener('click', function () {
      if (state.phase === 'question') Speech.speak(questionSpeech(state.questions[state.index]));
    });
    el.btnSound.addEventListener('click', function () {
      state.settings.sound = !state.settings.sound;
      el.settings.elements.sound.checked = state.settings.sound;
      applySound();
      saveSettings();
      Sound.click();
    });
    el.bell.addEventListener('click', function () {
      ringBell();
      var r = el.bell.getBoundingClientRect();
      Confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 50);
    });

    if (document.fullscreenEnabled || document.webkitFullscreenEnabled) {
      el.btnFull.addEventListener('click', toggleFullscreen);
      document.addEventListener('fullscreenchange', updateFullscreenIcon);
      document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);
    } else {
      el.btnFull.hidden = true;
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) pauseTimer();
      else resumeTimer();
    });

    // Phím tắt: A / B / C (hoặc 1 / 2 / 3) để chọn đáp án, Enter / Space = câu tiếp theo.
    document.addEventListener('keydown', function (e) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      var key = e.key || '';
      var lower = key.toLowerCase();
      if (state.phase === 'question') {
        var index = { a: 0, b: 1, c: 2, '1': 0, '2': 1, '3': 2 }[lower];
        if (index !== undefined) {
          e.preventDefault();
          choose(index);
        }
      } else if (state.phase === 'feedback') {
        if (key === 'Enter' || key === ' ' || key === 'ArrowRight' || key === 'PageDown') {
          e.preventDefault();
          next();
        }
      }
    });
  }

  /* ---------------- Khởi động ---------------- */

  function init() {
    initSettingsForm();
    applySound();
    bindEvents();
    updateBankStatus();

    // Giọng đọc có thể tải chậm: chờ một chút trước khi báo "không có giọng đọc".
    el.btnListen.hidden = !Speech.isAvailable();
    if (Speech.isAvailable()) updateVoiceUI();
    else setTimeout(updateVoiceUI, 1500);
    Speech.onChange(updateVoiceUI);
  }

  init();
})();

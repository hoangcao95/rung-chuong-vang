/* Rung Chuông Vàng – điều khiển trò chơi. */
(function () {
  'use strict';

  var STORAGE_KEY = 'rung-chuong-vang.settings';
  var DEFAULTS = { count: 10, time: 20, read: true, sound: true };
  var COUNTS = [5, 10, 15, 20];
  var TIMES = [0, 10, 15, 20, 30];
  var RING_LENGTH = 326.73; // chu vi vòng đếm giờ: 2 * PI * 52

  // Tránh mở đầu bằng "Đúng rồi" / "Sai rồi" để bé không nhầm với đáp án ĐÚNG / SAI.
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
    btnTrue: $('btn-true'),
    btnFalse: $('btn-false'),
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
    btnHome2: $('btn-home-2')
  };

  var state = {
    settings: loadSettings(),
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

  function validQuestions() {
    var list = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
    return list.filter(function (q, i) {
      var ok = q && typeof q.text === 'string' && q.text.trim() !== '' && typeof q.answer === 'boolean';
      if (!ok) console.warn('Bỏ qua câu hỏi thứ ' + (i + 1) + ': cần có "text" và "answer" (true hoặc false).', q);
      return ok;
    });
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  /* Chọn ngẫu nhiên n câu trong danh sách, số câu ĐÚNG và SAI gần bằng nhau. */
  function pickBalanced(list, n) {
    var trues = shuffle(list.filter(function (q) { return q.answer === true; }));
    var falses = shuffle(list.filter(function (q) { return q.answer === false; }));
    var total = Math.min(n, list.length);
    var nTrue = Math.floor(total / 2) + (total % 2 && Math.random() < 0.5 ? 1 : 0);
    nTrue = Math.min(nTrue, trues.length);
    var nFalse = Math.min(total - nTrue, falses.length);
    nTrue = Math.min(total - nFalse, trues.length);
    return shuffle(trues.slice(0, nTrue).concat(falses.slice(0, nFalse)));
  }

  /* Độ khó: 1 = dễ, 2 = vừa, 3 = khó. Câu không ghi độ khó tính là vừa. */
  function levelOf(q) {
    return q.level === 1 || q.level === 3 ? q.level : 2;
  }

  /* Chọn n câu cho một lượt chơi và xếp từ dễ đến khó:
     khoảng 40% câu dễ, 40% câu vừa, 20% câu khó. */
  function pickQuestions(bank, n) {
    var total = Math.min(n, bank.length);
    var groups = [1, 2, 3].map(function (lv) {
      return bank.filter(function (q) { return levelOf(q) === lv; });
    });
    var easy = Math.round(total * 0.4);
    var hard = Math.round(total * 0.2);
    var want = [easy, total - easy - hard, hard];

    // Mức nào không đủ câu thì lấy bù từ mức khác, ưu tiên mức vừa.
    var take = want.map(function (w, i) { return Math.min(w, groups[i].length); });
    var missing = total - take[0] - take[1] - take[2];
    [1, 0, 2].forEach(function (i) {
      var extra = Math.min(missing, groups[i].length - take[i]);
      take[i] += extra;
      missing -= extra;
    });

    var picked = [];
    groups.forEach(function (group, i) {
      picked = picked.concat(pickBalanced(group, take[i]));
    });
    return picked;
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

    var bank = validQuestions();
    if (!bank.length) {
      window.alert('Chưa có câu hỏi nào. Hãy thêm câu hỏi vào file js/questions.js');
      return;
    }
    state.questions = pickQuestions(bank, state.settings.count);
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

  function questionSpeech(q) {
    return 'Câu ' + (state.index + 1) + '. ' + q.text + ' Đúng hay sai?';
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

    [el.btnTrue, el.btnFalse].forEach(function (b) {
      b.disabled = false;
      b.classList.remove('is-dim', 'is-right', 'is-chosen-wrong');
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
    box.dataset.count = String(Math.min(parts.length, 6));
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

  /* value: true (ĐÚNG), false (SAI) hoặc null (hết giờ) */
  function answer(value) {
    if (state.phase !== 'question') return;
    state.phase = 'feedback';
    var round = state.round;
    stopTimer();
    Speech.cancel();

    var q = state.questions[state.index];
    var kind = value === null ? 'timeout' : (value === q.answer ? 'correct' : 'wrong');
    state.results[state.index] = kind;
    if (kind === 'correct') state.score++;

    var rightBtn = q.answer ? el.btnTrue : el.btnFalse;
    var otherBtn = q.answer ? el.btnFalse : el.btnTrue;
    el.btnTrue.disabled = true;
    el.btnFalse.disabled = true;
    rightBtn.classList.add('is-right');
    otherBtn.classList.add('is-dim');
    if (kind === 'wrong') otherBtn.classList.add('is-chosen-wrong');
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
    var answerWord = q.answer ? 'ĐÚNG' : 'SAI';
    var isLast = state.index >= state.questions.length - 1;

    el.feedback.className = 'feedback is-' + kind;
    el.fbIcon.textContent = icon;
    el.fbTitle.textContent = title;
    el.fbBadge.textContent = answerWord;
    el.fbBadge.className = 'badge ' + (q.answer ? 'is-true' : 'is-false');
    el.fbExplain.textContent = q.explain || '';
    el.fbExplain.hidden = !q.explain;
    el.btnNextLabel.textContent = isLast ? 'Xem kết quả' : 'Câu tiếp theo';
    el.feedback.hidden = false;
    el.btnNext.focus({ preventScroll: true });

    if (canRead()) {
      var say = title + ' ';
      if (kind !== 'correct') say += 'Đáp án là ' + (q.answer ? 'Đúng' : 'Sai') + '. ';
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
    el.btnTrue.addEventListener('click', function () { choose(true); });
    el.btnFalse.addEventListener('click', function () { choose(false); });
    el.btnNext.addEventListener('click', next);
    el.btnHome.addEventListener('click', goHome);
    el.btnHome2.addEventListener('click', goHome);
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

    // Phím tắt: D = ĐÚNG, S = SAI, Enter / Space = câu tiếp theo.
    document.addEventListener('keydown', function (e) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      var key = e.key || '';
      var lower = key.toLowerCase();
      if (state.phase === 'question') {
        if (lower === 'd' || lower === 'đ' || key === '1') {
          e.preventDefault();
          choose(true);
        } else if (lower === 's' || key === '2') {
          e.preventDefault();
          choose(false);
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

    // Giọng đọc có thể tải chậm: chờ một chút trước khi báo "không có giọng đọc".
    el.btnListen.hidden = !Speech.isAvailable();
    if (Speech.isAvailable()) updateVoiceUI();
    else setTimeout(updateVoiceUI, 1500);
    Speech.onChange(updateVoiceUI);
  }

  init();
})();

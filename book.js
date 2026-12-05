/* book.js: DESIGN MOCKUP stepper for book.html. Vanilla JS, no libraries.
   Nothing is submitted, sent or stored (no fetch, no form, no cookies, no localStorage).
   Without JS (or before it loads) all steps show stacked and the final link still works. */
(function () {
  'use strict';
  var PRICES = { lesson: [350, 550, 700], tour: [300, 500, 650] }; // 1 / 2 / 3 riders (real platform)
  var NAMES = { lesson: 'Private eFoil Lesson', tour: 'Rentals & tours (guided)' };
  var SPOTS = { ftl: 'Fort Lauderdale dock', miami: 'Miami Beach (+$50)', delivery: 'Deliver to me' };
  var TOTAL_STEPS = 5;

  var state = { step: 1, exp: null, riders: 1, date: null, dateLabel: '', time: null, spot: 'ftl' };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var root = $('.bk');
  if (!root) return;

  // Preselect from links like book.html?exp=tour&riders=2
  var q = new URLSearchParams(location.search);
  if (PRICES[q.get('exp')]) state.exp = q.get('exp');
  var r0 = parseInt(q.get('riders'), 10);
  if (r0 >= 1 && r0 <= 3) state.riders = r0;

  var money = function (n) { return '$' + n.toLocaleString('en-US'); };
  function total() {
    if (!state.exp) return null;
    return PRICES[state.exp][state.riders - 1] + (state.spot === 'miami' ? 50 : 0);
  }

  /* ---------- Day chips: next 14 days from today, EXAMPLE availability ---------- */
  var days = $('#days');
  var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var today = new Date(); today.setHours(0, 0, 0, 0);
  for (var i = 0; i < 14; i++) {
    var d = new Date(today); d.setDate(today.getDate() + i);
    // Like the real platform: the next 24-48 hours are "Call" (not bookable online)
    var call = i < 2;
    var long = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    var lab = document.createElement('label');
    lab.className = 'opt opt--day' + (call ? ' is-call' : '');
    lab.innerHTML =
      '<input class="sr" type="radio" name="date" value="' + d.toISOString().slice(0, 10) + '"' +
      (call ? ' disabled aria-describedby="call-hint"' : '') + ' aria-label="' + long + (call ? ', call to book' : '') + '">' +
      '<span class="opt-body"><span class="d-dow">' + DOW[d.getDay()] + '</span><b>' + d.getDate() + '</b>' +
      '<span class="d-mon">' + MON[d.getMonth()] + '</span>' + (call ? '<span class="d-call">Call</span>' : '') + '</span>';
    lab.querySelector('input').dataset.long = long;
    days.appendChild(lab);
  }
  var hint = document.createElement('p');
  hint.id = 'call-hint'; hint.className = 'sr';
  hint.textContent = 'Within 24 hours: call or text (954) 480-3725.';
  days.appendChild(hint);

  /* ---------- Bind inputs ---------- */
  $$('input[name="exp"]').forEach(function (el) {
    el.checked = el.value === state.exp;
    el.addEventListener('change', function () { state.exp = el.value; hideErr(); render(); });
  });
  $$('input[name="date"]').forEach(function (el) {
    el.addEventListener('change', function () { state.date = el.value; state.dateLabel = el.dataset.long; hideErr(); render(); });
  });
  $$('input[name="time"]').forEach(function (el) {
    el.addEventListener('change', function () { state.time = el.value; hideErr(); render(); });
  });
  $$('input[name="spot"]').forEach(function (el) {
    el.addEventListener('change', function () { state.spot = el.value; render(); });
  });
  $('#minus').addEventListener('click', function () { if (state.riders > 1) { state.riders--; render(); } });
  $('#plus').addEventListener('click', function () { if (state.riders < 3) { state.riders++; render(); } });

  /* ---------- Stepper ---------- */
  function hideErr() { $$('.bk-err').forEach(function (e) { e.hidden = true; }); }
  function valid(step) {
    if (step === 1 && !state.exp) { $('#err-1').hidden = false; return false; }
    if (step === 3 && !(state.date && state.time)) { $('#err-3').hidden = false; return false; }
    return true;
  }
  function go(n, focus) {
    // can't jump forward past an incomplete step
    for (var s = state.step; s < n; s++) { if (!valid(s)) { n = s; break; } }
    state.step = Math.max(1, Math.min(TOTAL_STEPS, n));
    render();
    if (focus !== false) {
      var h = $('#h-' + state.step);
      var top = root.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > top) window.scrollTo({ top: top });
      h.focus({ preventScroll: true });
    }
  }
  $('#next').addEventListener('click', function () { go(state.step + 1); });
  $('#back').addEventListener('click', function () { go(state.step - 1); });
  $('#bar-next').addEventListener('click', function (e) {
    if (state.step < TOTAL_STEPS) { e.preventDefault(); go(state.step + 1); }
    // on the last step the bar button is a real link to the live booking page (set in render)
  });

  // Step indicator: finished steps become buttons to jump back
  $$('.bk-steps li').forEach(function (li) {
    var n = +li.dataset.go;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'bk-stepbtn';
    while (li.firstChild) b.appendChild(li.firstChild);
    li.appendChild(b);
    b.addEventListener('click', function () { if (n <= state.step) go(n); });
  });

  function setText(key, val) { $$('[data-s="' + key + '"]').forEach(function (e) { e.textContent = val; }); }

  function render() {
    var t = total();
    var riders = state.riders + (state.riders === 1 ? ' rider' : ' riders');
    $('#riders').textContent = state.riders;
    $('#minus').disabled = state.riders <= 1;
    $('#plus').disabled = state.riders >= 3;
    $('#live-price').textContent = t === null ? 'Pick an experience' : money(PRICES[state.exp][state.riders - 1]);

    setText('exp', state.exp ? NAMES[state.exp] : 'Choose an experience');
    setText('riders', riders);
    setText('date', state.dateLabel || 'Not picked');
    setText('time', state.time || 'Not picked');
    setText('spot', SPOTS[state.spot]);
    setText('when', state.dateLabel ? '· ' + state.dateLabel + (state.time ? ', ' + state.time : '') : '');
    setText('total', t === null ? 'From $300' : money(t));
    setText('note', state.spot === 'delivery' ? 'Delivery fee shown at checkout' : (state.spot === 'miami' ? 'Includes $50 Miami Beach fee' : ''));
    setText('bar-label', state.exp ? (state.exp === 'lesson' ? 'Lesson' : 'Tour') + ' · ' + riders : 'Total');
    var tsub = $('#time-h');
    tsub.textContent = state.dateLabel ? 'Pick a time — ' + state.dateLabel : 'Pick a time';

    // steps
    $$('.bk-step').forEach(function (el) {
      var on = +el.dataset.step === state.step;
      el.hidden = !on;
    });
    $$('.bk-steps li').forEach(function (li) {
      var n = +li.dataset.go, b = li.querySelector('button');
      li.classList.toggle('is-done', n < state.step);
      li.classList.toggle('is-current', n === state.step);
      if (n === state.step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.disabled = n > state.step;
    });
    $('#back').hidden = state.step === 1;
    $('#next').hidden = state.step === TOTAL_STEPS;

    var bar = $('#bar-next');
    if (state.step === TOTAL_STEPS) {
      bar.href = 'https://book.efoil-florida.com/book';
      bar.textContent = 'Checkout';
    } else {
      bar.href = '#step-' + (state.step + 1);
      bar.textContent = 'Continue';
    }
  }

  // Switch from "all steps stacked" to stepper mode
  root.classList.add('is-js');
  $('#bk-nav').hidden = false;
  render();
})();

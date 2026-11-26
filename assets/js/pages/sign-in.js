document.addEventListener('DOMContentLoaded', function () {
  var $ = function (id) { return document.getElementById(id); };
  var PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var views = { signin: $('view-signin'), signup: $('view-signup'), forgot: $('view-forgot'), done: $('view-done') };
  var tabs = { signin: $('tab-signin'), signup: $('tab-signup') };
  var order = ['signin', 'signup'];
  var ACTIVE = ['bg-navy', 'text-white', 'shadow-sm'];
  var IDLE = ['text-navy', 'hover:bg-white'];

  function current() {
    var h = location.hash.replace('#', '');
    return h === 'signup' || h === 'forgot' ? h : 'signin';
  }
  function show(name, focus) {
    Object.keys(views).forEach(function (k) { views[k].classList.toggle('hidden', k !== name); });
    order.forEach(function (k) {
      var on = k === name;
      tabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
      tabs[k].tabIndex = on || (name === 'forgot' && k === 'signin') ? 0 : -1;
      ACTIVE.forEach(function (c) { tabs[k].classList.toggle(c, on); });
      IDLE.forEach(function (c) { tabs[k].classList.toggle(c, !on); });
    });
    document.title = (name === 'signup' ? 'Sign up' : name === 'forgot' ? 'Reset password' : 'Sign in') + ' | Dr. Anika Tabassum, Ophthalmologist';
    if (focus) { var f = views[name].querySelector('input'); if (f) f.focus(); }
  }
  function go(name) {
    var h = name === 'signin' ? '' : '#' + name;
    if (name === 'signin' && location.hash) history.pushState(null, '', location.pathname + location.search);
    else if (name !== 'signin') location.hash = name;
    show(name, true);
  }
  window.addEventListener('hashchange', function () { show(current(), true); });
  show(current(), false);

  order.forEach(function (k, i) {
    tabs[k].addEventListener('click', function () { go(k); });
    tabs[k].addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') n = order[(i + 1) % 2];
      else if (e.key === 'Home') n = order[0];
      else if (e.key === 'End') n = order[1];
      if (n) { e.preventDefault(); go(n); tabs[n].focus(); }
    });
  });
  // "#signin" links from inside the page
  document.querySelectorAll('a[href="#signin"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); go('signin'); });
  });

  // Show/hide password
  document.querySelectorAll('[data-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var inp = $(b.getAttribute('data-toggle'));
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      b.setAttribute('aria-pressed', show ? 'true' : 'false');
      b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      b.innerHTML = UI.icon(show ? 'lock' : 'eye', 'h-5 w-5');
    });
  });

  // Validation helpers
  function err(id, msg) {
    var f = $(id), e = $('e-' + id);
    if (e) { e.textContent = msg; e.classList.toggle('hidden', !msg); }
    if (f && f.type !== 'checkbox') {
      f.setAttribute('aria-invalid', msg ? 'true' : 'false');
      f.classList.toggle('!border-rose-500', !!msg);
    }
    return msg;
  }
  function idRule(v) {
    var t = v.trim(), p = t.replace(/[\s-]/g, '');
    if (!t) return 'Enter your email or mobile number.';
    return EMAIL.test(t) || PHONE.test(p) ? '' : 'Enter a valid email or Bangladesh mobile number.';
  }
  function score(p) {
    var s = 0;
    if (p.length >= 8) s++;
    if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
    if (/\d/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p) && p.length >= 8) s++;
    if (p.length < 6) s = Math.min(s, 1);
    return p ? Math.max(1, s) : 0;
  }
  var LABELS = ['Use 8+ characters with letters, numbers and symbols.', 'Weak', 'Fair', 'Good', 'Strong'];
  var COLORS = ['', 'bg-rose-500', 'bg-amber-500', 'bg-sky-500', 'bg-emerald-600'];
  var segs = document.querySelectorAll('.seg');
  $('su-pw').addEventListener('input', function () {
    var s = score(this.value);
    segs.forEach(function (el, i) {
      Object.keys(COLORS).forEach(function (k) { if (COLORS[k]) el.classList.remove(COLORS[k]); });
      el.classList.toggle('bg-line', i >= s);
      if (i < s) el.classList.add(COLORS[s]);
    });
    $('meter-label').textContent = s ? 'Password strength: ' + LABELS[s] : LABELS[0];
  });

  // Submit animation
  function run(form, after) {
    var btn = form.querySelector('.submit'), lab = btn.querySelector('.label'), old = lab.textContent;
    btn.disabled = true; btn.classList.add('opacity-90');
    lab.innerHTML = '<span class="inline-flex items-center gap-2"><span class="h-4 w-4 rounded-full border-2 border-navy-900/30 border-t-navy-900 motion-safe:animate-spin"></span>Please wait…</span>';
    setTimeout(function () {
      lab.innerHTML = '<span class="inline-flex items-center gap-2">' + UI.icon('check', 'h-5 w-5') + 'Done</span>';
      setTimeout(function () {
        btn.disabled = false; btn.classList.remove('opacity-90'); lab.textContent = old;
        after();
      }, 600);
    }, 900);
  }
  function finish(title) {
    $('done-title').textContent = title;
    Object.keys(views).forEach(function (k) { views[k].classList.toggle('hidden', k !== 'done'); });
    views.done.focus();
    UI.toast(title, 'success');
  }
  function focusFirst(ids) {
    for (var i = 0; i < ids.length; i++) if ($('e-' + ids[i]).textContent) { $(ids[i]).focus(); return true; }
    return false;
  }
  function live(id, rule) {
    $(id).addEventListener('input', function () { if (this.getAttribute('aria-invalid') === 'true') err(id, rule(this.value)); });
    $(id).addEventListener('blur', function () { if (this.value) err(id, rule(this.value)); });
  }

  // Sign in
  var rSi = { 'si-id': idRule, 'si-pw': function (v) { return v ? '' : 'Enter your password.'; } };
  Object.keys(rSi).forEach(function (k) { live(k, rSi[k]); });
  $('form-signin').addEventListener('submit', function (e) {
    e.preventDefault();
    Object.keys(rSi).forEach(function (k) { err(k, rSi[k]($(k).value)); });
    if (focusFirst(Object.keys(rSi))) return;
    run(this, function () { finish('Signed in successfully'); });
  });

  // Sign up
  var rSu = {
    'su-name': function (v) { return v.trim().length < 2 ? 'Please enter your full name.' : ''; },
    'su-phone': function (v) { return PHONE.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid Bangladesh mobile number, e.g. 01712-345678.'; },
    'su-email': function (v) { return EMAIL.test(v.trim()) ? '' : 'Enter a valid email address.'; },
    'su-pw': function (v) { return v.length >= 8 && score(v) >= 2 ? '' : 'Use at least 8 characters with letters and numbers.'; },
    'su-pw2': function (v) { return v && v === $('su-pw').value ? '' : 'Passwords do not match.'; }
  };
  Object.keys(rSu).forEach(function (k) { live(k, rSu[k]); });
  $('su-terms').addEventListener('change', function () { err('su-terms', this.checked ? '' : 'Please accept the terms to continue.'); });
  $('form-signup').addEventListener('submit', function (e) {
    e.preventDefault();
    Object.keys(rSu).forEach(function (k) { err(k, rSu[k]($(k).value)); });
    err('su-terms', $('su-terms').checked ? '' : 'Please accept the terms to continue.');
    if (focusFirst(Object.keys(rSu).concat(['su-terms']))) return;
    run(this, function () { finish('Account created. Welcome to Nayan'); });
  });

  // Forgot
  live('fp-id', idRule);
  $('form-forgot').addEventListener('submit', function (e) {
    e.preventDefault();
    $('fp-ok').classList.add('hidden');
    if (err('fp-id', idRule($('fp-id').value))) { $('fp-id').focus(); return; }
    run(this, function () { var ok = $('fp-ok'); ok.classList.remove('hidden'); ok.focus(); UI.toast('Reset link sent', 'success'); });
  });
});

/* accounts.js - create account + login check (demo, saved in this browser with localStorage).
   Load it on: login.html (BEFORE session.js), register.html, register-admin.html */
(function () {
  var AK = 'sp_accounts', UK = 'sp_users';
  function readJ(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function writeJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function msgBox(form, before) {
    var m = form.querySelector('.acc-msg');
    if (!m) {
      m = document.createElement('p'); m.className = 'acc-msg';
      m.style.cssText = 'color:#C0201F;font-size:.85rem;font-weight:600;margin:8px 0;';
      var ref = before || form.querySelector('button[type="submit"]');
      ref.parentNode.insertBefore(m, ref);
    }
    return m;
  }
  // بتدور ع حساب
  function find(role, who) {
    var list = readJ(AK)[role] || [];
    who = who.trim().toLowerCase();
    return list.filter(function (a) { return a.id.toLowerCase() === who || a.email.toLowerCase() === who; })[0];
  }

  // ---- Create account pages (role comes from the form's data-role) ----
  var reg = document.getElementById('registerForm');
  if (reg) {
    reg.addEventListener('submit', function (e) {
      e.preventDefault();
      var role = reg.getAttribute('data-role');
      var v = function (n) { return reg.elements[n].value.trim(); };
      var m = msgBox(reg);
      if (v('password') !== reg.elements.confirm.value) { m.textContent = 'Passwords do not match.'; return; }
      if (find(role, v('id')) || find(role, v('email'))) { m.textContent = 'This account already exists. Please sign in.'; return; }
      var all = readJ(AK); all[role] = all[role] || [];
      all[role].push({ name: v('full_name'), id: v('id'), email: v('email'), department: (reg.elements.dept ? reg.elements.dept.value : ''), password: reg.elements.password.value });
      writeJ(AK, all);
      location.href = 'login.html?created=' + role;
    });
  }

  // ---- Login page ----
  var forms = document.querySelectorAll('.login-form');
  [].forEach.call(forms, function (form) {
    var role = (form.classList.contains('form-admin') || form.querySelector('#admin-email')) ? 'admin' : 'student';
    form.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopImmediatePropagation();
      var typed = form.querySelector('input[type="text"]').value;
      var pass = form.querySelector('input[type="password"]').value;
      var m = msgBox(form);
      var acc = find(role, typed);
      if (!acc) {
        m.innerHTML = 'No ' + role + ' account found. <a href="' + (role === 'admin' ? 'register-admin.html' : 'register.html') + '">Create Account</a>';
        return;
      }
      if (acc.password !== pass) { m.textContent = 'Wrong password.'; return; }
      var users = readJ(UK);
      users[role] = { name: acc.name, first: acc.name.split(' ')[0] };
      users.last = role;
      writeJ(UK, users);
      try { localStorage.removeItem('sp_user'); } catch (err) {}
      location.href = role === 'admin' ? 'admin.html' : 'student-dashboard.html';
    }, true);
  });
  if (forms.length && /created=/.test(location.search)) {
    var role2 = /created=admin/.test(location.search) ? 'admin' : 'student';
    var f = document.querySelector(role2 === 'admin' ? '.form-admin' : '.form-student');
    if (role2 === 'admin') { var r = document.getElementById('role-admin'); if (r) r.checked = true; }
    var ok = msgBox(f); ok.style.color = '#1a7f37'; ok.textContent = 'Account created. Please sign in.';
  }
})();

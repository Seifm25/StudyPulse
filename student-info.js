/* student-info.js - small profile icon next to the StudyPulse logo; click it to see the student's data */
(function () {
  function readJ(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  var brand = document.querySelector('.brand'); if (!brand) return;
  var users = readJ('sp_users'), name = (users.student && users.student.name) || '';
  var acc = (readJ('sp_accounts').student || []).filter(function (a) { return a.name === name; })[0] || {};
  var btn = document.createElement('button');
  btn.type = 'button'; btn.title = 'Student info'; btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
  btn.style.cssText = 'margin-left:10px;width:36px;height:36px;min-width:36px;flex:none;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid #ccc;background:#fff;cursor:pointer;font-size:1rem;';
  btn.style.transition = 'transform .2s ease, box-shadow .2s ease, border-color .2s ease';
  btn.addEventListener('mouseenter', function () { btn.style.transform = 'translateY(-3px)'; btn.style.boxShadow = '0 6px 14px rgba(14,165,233,.55)'; btn.style.borderColor = '#0ea5e9'; });
  btn.addEventListener('mouseleave', function () { btn.style.transform = ''; btn.style.boxShadow = ''; btn.style.borderColor = '#ccc'; });
  var box = document.createElement('div');
  box.style.cssText = 'display:none;position:fixed;top:75px;left:20px;z-index:2147483647;background:#fff;border:1px solid #ccc;border-radius:8px;padding:14px 18px;box-shadow:0 4px 14px rgba(0,0,0,.2);min-width:240px;font-size:.9rem;line-height:1.7;';
  function row(l, v) { return '<div><b>' + l + ':</b> ' + (v || '-') + '</div>'; }
  box.innerHTML = '<div style="font-weight:700;margin-bottom:4px;">Student Information</div>' +
    row('Name', name) + row('Student ID', acc.id) + row('Email', acc.email) +
    row('Department', acc.department);
  brand.parentNode.insertBefore(btn, brand.nextSibling);
  document.body.appendChild(box);
  btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); box.style.display = (box.style.display === 'block') ? 'none' : 'block'; });
  document.addEventListener('click', function (e) { if (e.target !== btn && !btn.contains(e.target) && !box.contains(e.target)) box.style.display = 'none'; });
  box.addEventListener('click', function (e) { e.stopPropagation(); });
})();

/* Logout button (moved out of the HTML) */
(function () {
  var l = document.getElementById('logout-btn'); if (!l) return;
  l.addEventListener('click', function () {
    try { var u = JSON.parse(localStorage.getItem('sp_users')) || {}; delete u.student; if (u.last === 'student') delete u.last; localStorage.setItem('sp_users', JSON.stringify(u)); } catch (e) {}
  });
})();

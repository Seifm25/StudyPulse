//  course list , my schedule , student dashboardالملف دع بتاع 3 صفحات هما 
(function () {
  var KEY = 'studypulse_registered';
  var BASE = [
    { code: 'MATH201', cr: 3, time: 'Mon/Wed 10:30 - 12:00' },
    { code: 'IS210', cr: 3, time: 'Thu 09:00 - 12:00' },
    { code: 'ENG101', cr: 2, time: 'Wed 13:00 - 15:00' }
  ];
  var MAX_CREDITS = 18;
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
  function daysOf(t) { return t.split(' ')[0].split('/'); }
  // بتحول المعاد لدقايق
  function rangeOf(t) { var m = t.match(/(\d+):(\d+)\s*-\s*(\d+):(\d+)/); return [m[1] * 60 + +m[2], m[3] * 60 + +m[4]]; }
  function clash(a, b) {
    var d = daysOf(a).filter(function (x) { return daysOf(b).indexOf(x) > -1; });
    if (!d.length) return false;
    var r1 = rangeOf(a), r2 = rangeOf(b);
    return r1[0] < r2[1] && r2[0] < r1[1];
  }

  // Course List page: Register buttons
  document.querySelectorAll('.reg-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var c = { code: btn.dataset.code, name: btn.dataset.name, cr: +btn.dataset.cr, time: btn.dataset.time };
      var mine = BASE.concat(load());
      if (mine.some(function (x) { return x.code === c.code; })) { alert('You are already registered in ' + c.code + '.'); return; }
      if (btn.dataset.seats === '0') { alert(c.code + ' is full. Open Course Details to join the waitlist.'); return; }
      var clashWith = mine.filter(function (x) { return clash(x.time, c.time); })[0];
      if (clashWith) { alert('Schedule conflict with ' + clashWith.code + '.'); return; }
      var total = mine.reduce(function (s, x) { return s + x.cr; }, 0) + c.cr;
      if (total > MAX_CREDITS) { alert('Credit hours limit exceeded (' + total + ' / ' + MAX_CREDITS + ').'); return; }
      var list = load(); list.push(c); save(list);
      btn.textContent = 'Registered'; btn.disabled = true;
      alert(c.code + ' registered successfully.');
    });
  });
  var mineNow = load().map(function (x) { return x.code; });
  document.querySelectorAll('.reg-btn').forEach(function (b) {
    if (mineNow.indexOf(b.dataset.code) > -1) { b.textContent = 'Registered'; b.disabled = true; }
  });

  // My Schedule page: show registered courses and allow drop
  var table = document.getElementById('registeredTable');
  if (table) {
    var tb = table.querySelector('tbody');
    function render() {
      tb.querySelectorAll('tr.added').forEach(function (r) { r.remove(); });
      load().forEach(function (c) {
        var tr = document.createElement('tr'); tr.className = 'added';
        tr.innerHTML = '<td>' + c.code + '</td><td>' + c.name + '</td><td>' + c.cr + '</td><td>' + c.time +
          '</td><td class="good">Registered</td><td><button type="button" data-drop="' + c.code + '">Drop</button></td>';
        tb.appendChild(tr);
      });
      tb.querySelectorAll('[data-drop]').forEach(function (b) {
        b.addEventListener('click', function () {
          save(load().filter(function (x) { return x.code !== b.dataset.drop; }));
          render();
        });
      });
    }
    render();
  }

  // Student Dashboard: credits and notifications
  var alerts = document.getElementById('alertsTable');
  if (alerts) {
    var added = load();
    var total = BASE.reduce(function (s, x) { return s + x.cr; }, 0) + added.reduce(function (s, x) { return s + x.cr; }, 0);
    document.getElementById('dashReg').textContent = total + ' hours';
    document.getElementById('dashRem').textContent = (MAX_CREDITS - total) + ' hours';
    document.getElementById('dashStat').textContent = total <= MAX_CREDITS ? 'Within the limit' : 'Limit exceeded';
    var head = alerts.querySelector('tr');
    var d = new Date(), months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var today = d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
    added.forEach(function (c) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td>' + today + '</td><td>' + c.code + '</td><td><span class="pill ok">Confirmed</span></td><td>Your registration in ' + c.name + ' was confirmed.</td>';
      head.parentNode.insertBefore(tr, head.nextSibling);
    });
  }
})();

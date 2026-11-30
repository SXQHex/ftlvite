/* ---------- Seans detayı (kurgusal veri) ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var people = [
    ['Cem D.', 'CD', 'Erkek', 'Aylık sınırsız', 'active'],
    ['Selin A.', 'SA', 'Kadın', '8 derslik paket, 5 hak kaldı', 'active'],
    ['Burak K.', 'BK', 'Erkek', '12 derslik paket, 9 hak kaldı', 'active'],
    ['Merve T.', 'MT', 'Kadın', 'Aylık sınırsız', 'active'],
    ['Onur Ç.', 'OÇ', 'Erkek', '8 derslik paket, 2 hak kaldı', 'active'],
    ['Derya S.', 'DS', 'Kadın', '12 derslik paket, 7 hak kaldı', 'active'],
    ['Ece M.', 'EM', 'Kadın', 'Aylık sınırsız', 'active'],
    ['Nehir G.', 'NG', 'Kadın', '12 derslik paket, 10 hak kaldı', 'active'],
    ['Tolga Y.', 'TY', 'Erkek', '8 derslik paket, 6 hak kaldı', 'cancelled']
  ];
  var mark = {}, started = false, closed = false;
  function attBadge(name) {
    if (!started) return '<span class="badge soft">Başlamadı</span>';
    var s = mark[name];
    if (s === 'attended') return '<span class="badge ok">' + ic('check') + 'Geldi</span>';
    if (s === 'no_show') return '<span class="badge bad">Gelmedi</span>';
    return '<span class="badge soft">İşaretlenmedi</span>';
  }
  function renderPeople() {
    var q = $('p-search').value.trim().toLocaleLowerCase('tr');
    $('p-body').innerHTML = people.filter(function (p) { return p[0].toLocaleLowerCase('tr').indexOf(q) > -1; }).map(function (p) {
      var off = p[4] === 'cancelled';
      return '<tr' + (off ? ' class="off"' : '') + '><td><span class="who"><span class="avatar sm">' + p[1] + '</span>' + p[0] + '</span></td><td>' + p[2] + '</td><td class="muted">' + p[3] + '</td><td>' +
        (off ? '<span class="badge soft">İptal edildi</span>' : '<span class="badge">Kesin</span>' + (p[5] === 'over' ? ' <span class="badge soft">Kontenjan aşımı</span>' : '')) + '</td><td>' + (off ? '<span class="muted">-</span>' : attBadge(p[0])) + '</td></tr>';
    }).join('') || '<tr><td colspan="5" class="muted" style="padding:24px 0">Aramana uygun üye yok.</td></tr>';
  }
  function renderAtt() {
    var act = people.filter(function (p) { return p[4] === 'active'; });
    $('att-list').innerHTML = act.map(function (p) {
      var s = mark[p[0]], dis = (!started || (closed && !fixing)) ? ' disabled' : '';
      return '<li><span class="who"><span class="avatar sm">' + p[1] + '</span>' + p[0] + '</span><div class="seg sm" role="group" aria-label="' + p[0] + ' yoklama">' +
        '<button type="button" class="ok" data-m="attended" data-n="' + p[0] + '" aria-pressed="' + (s === 'attended') + '"' + dis + '>Geldi</button>' +
        '<button type="button" class="no" data-m="no_show" data-n="' + p[0] + '" aria-pressed="' + (s === 'no_show') + '"' + dis + '>Gelmedi</button></div></li>';
    }).join('');
    var a = 0, n = 0;
    act.forEach(function (p) { if (mark[p[0]] === 'attended') a++; else if (mark[p[0]] === 'no_show') n++; });
    $('att-sum').textContent = 'Geldi ' + a + ', gelmedi ' + n + ', işaretlenmemiş ' + (act.length - a - n);
    $('att-close').disabled = !(started && !closed && a + n === act.length);
    $('att-close').hidden = closed;
    $('att-edit').hidden = !closed || fixing;
    $('att-cancel').hidden = $('att-save').hidden = !fixing;
    $('att-fix').hidden = !fixing;
    if (fixing) {
      var ch = act.filter(function (q) { return mark[q[0]] !== snap[q[0]]; }).length;
      $('att-eff').textContent = ch ? ch + ' işaret değişecek. Hak kullanımı yeniden hesaplanır, önceki kayıt geçmişte kalır.' : 'Değişiklik yok.';
      $('att-save').disabled = !(ch && $('att-why').value.trim());
      $('att-hint').textContent = 'Kapalı yoklamayı yalnızca yönetici düzeltebilir.';
    } else if (closed) $('att-hint').textContent = fixed ? 'Yoklama düzeltildi, kayıt geçmişe işlendi.' : 'Hatalı ya da eksik yoklamayı yönetici düzeltebilir.';
  }
  var fixing = false, fixed = false, snap = {};
  function refresh() { renderPeople(); renderAtt(); syncSeats(); }
  $('att-edit').addEventListener('click', function () { fixing = true; snap = JSON.parse(JSON.stringify(mark)); $('att-why').value = ''; refresh(); });
  $('att-cancel').addEventListener('click', function () { mark = snap; fixing = false; refresh(); });
  $('att-why').addEventListener('input', renderAtt);
  $('att-save').addEventListener('click', function () {
    if ($('att-save').disabled) return;
    fixing = false; fixed = true; $('att-badge').textContent = 'Yoklama düzeltildi';
    $('att-note').textContent = 'Yoklama 14:52\'de düzeltildi. Gerekçe: ' + $('att-why').value.trim();
    refresh(); toast('Yoklama düzeltildi'); if (SHARED.audit) SHARED.audit('Yoklama', 'Yoklama düzeltildi', SV.querySelector('h1').textContent, 'ok', 'Gerekçe: ' + $('att-why').value.trim());
  });
  $('p-search').addEventListener('input', renderPeople);
  $('att-list').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-m]'); if (!b || b.disabled) return;
    mark[b.getAttribute('data-n')] = b.getAttribute('data-m'); refresh();
  });
  var SV = document.querySelector('[data-view="seans"]');
  function pick(name) {
    SV.querySelectorAll('[data-stab]').forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-stab') === name)); });
    SV.querySelectorAll('[data-spanel]').forEach(function (p) { p.hidden = p.getAttribute('data-spanel') !== name; });
  }
  SV.querySelectorAll('[data-stab]').forEach(function (t) { t.addEventListener('click', function () { pick(t.getAttribute('data-stab')); }); });
  $('att-start').addEventListener('click', function () {
    started = true; $('att-start').disabled = true;
    $('att-note').textContent = 'Yoklama 14:31\'de başladı.';
    $('att-badge').textContent = 'Yoklama başladı';
    pick('yoklama'); refresh();
  });
  $('att-close').addEventListener('click', function () {
    closed = true; $('att-badge').textContent = 'Yoklama kapandı'; $('att-note').textContent = 'Yoklama kapatıldı.'; refresh(); if (SHARED.hkClose) SHARED.hkClose(); toast('Yoklama kapatıldı'); if (SHARED.audit) SHARED.audit('Yoklama', 'Yoklama kapatıldı', SV.querySelector('h1').textContent, 'ok', 'Hakediş satırı oluştu');
  });

  var SHARED = {};
  SHARED.attApi = {
    names: function () { return people.filter(function (p) { return p[4] === 'active'; }).map(function (p) { return p[0]; }); },
    getMark: function (n) { return mark[n]; },
    setMark: function (n, v) { if (!started || closed) return; mark[n] = v; refresh(); },
    started: function () { return started; }, closed: function () { return closed; },
    start: function (t) { started = true; $('att-start').disabled = true; $('att-note').textContent = 'Yoklama ' + t + '\'de başladı (eğitmen).'; $('att-badge').textContent = 'Yoklama başladı'; refresh(); },
    close: function () { closed = true; $('att-badge').textContent = 'Yoklama kapandı'; $('att-note').textContent = 'Yoklama eğitmen tarafından kapatıldı.'; refresh(); if (SHARED.hkClose) SHARED.hkClose(); }
  };
  var toastTimer;
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }


  
import { $, SHARED, ic, toast } from './kabuk.js';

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
  SHARED.attApi = {
    names: function () { return people.filter(function (p) { return p[4] === 'active'; }).map(function (p) { return p[0]; }); },
    getMark: function (n) { return mark[n]; },
    setMark: function (n, v) { if (!started || closed) return; mark[n] = v; refresh(); },
    started: function () { return started; }, closed: function () { return closed; },
    start: function (t) { started = true; $('att-start').disabled = true; $('att-note').textContent = 'Yoklama ' + t + '\'de başladı (eğitmen).'; $('att-badge').textContent = 'Yoklama başladı'; refresh(); },
    close: function () { closed = true; $('att-badge').textContent = 'Yoklama kapandı'; $('att-note').textContent = 'Yoklama eğitmen tarafından kapatıldı.'; refresh(); if (SHARED.hkClose) SHARED.hkClose(); }
  };


  /* ---------- Yönetici rezervasyonu: katılımcı ekle, kontenjan aşımı ---------- */
  var CAP = { 'Erkek': 3, 'Kadın': 9 }, TOTAL = 12, HOLD = { 'Erkek': 0, 'Kadın': 0 };
  var CAND = [
    { n: 'Tolga Yıldız', s: 'Tolga Y.', a: 'TY', cat: 'Erkek', hak: '8 derslik paket, 6 hak kaldı', block: [] },
    { n: 'Kerem Zorlu', s: 'Kerem Z.', a: 'KZ', cat: 'Erkek', hak: '8 derslik paket, 4 hak kaldı', block: ['Açık borç ₺450. Tahsilat al ya da negatif limit tanımla.'] },
    { n: 'Aylin Polat', s: 'Aylin P.', a: 'AP', cat: 'Kadın', hak: '8 derslik paket, hak yok', block: ['Üye pasif.'] },
    { n: 'Emre Vural', s: 'Emre V.', a: 'EV', cat: 'Erkek', hak: 'Aylık sınırsız, süresi doldu', block: ['Hak süresi 30 Eki\'de doldu.'] }
  ];
  function actives() { return people.filter(function (q) { return q[4] === 'active'; }); }
  function catN(c) { return actives().filter(function (q) { return q[2] === c; }).length + (HOLD[c] || 0); }
  function syncSeats() {
    var A = actives().length, held = Math.min(A, TOTAL), box = document.querySelector('.seats'); if (!box) return;
    box.innerHTML = ''; for (var k = 0; k < TOTAL; k++) { var el = document.createElement('i'); el.className = k < held ? 'held' : 'free'; box.appendChild(el); }
    box.setAttribute('aria-label', TOTAL + ' yerden ' + held + '\'i ayrılmış');
    $('seat-big').innerHTML = A + '<span class="muted"> / ' + TOTAL + '</span>';
    $('seat-free').textContent = (A > TOTAL ? (A - TOTAL) + ' kişi kontenjan üstünde' : A === TOTAL ? 'Dolu' : (TOTAL - A) + ' yer boş') + ((HOLD.Erkek || HOLD['Kadın']) ? ', 1 yer teklif için tutuluyor' : '');
    $('seat-lg').innerHTML = '<span><i class="sw held"></i>Ayrılan ' + A + '</span><span><i class="sw free"></i>Boş ' + Math.max(0, TOTAL - A) + '</span>';
    [['Erkek', 'ce'], ['Kadın', 'cf']].forEach(function (c) {
      var n = catN(c[0]), cap = CAP[c[0]];
      $(c[1] + '-t').textContent = n + ' / ' + cap; $(c[1] + '-t').style.color = n > cap ? 'var(--destructive)' : '';
      $(c[1] + '-b').style.width = Math.min(100, Math.round(n / cap * 100)) + '%';
    });
    $('n-active').textContent = A; $('p-count').textContent = A + ' kesin, ' + people.filter(function (q) { return q[4] === 'cancelled'; }).length + ' iptal';
  }
  var apSheet = $('ap-sheet'), apScrim = $('ap-scrim'), apOp = null;
  function apSel() { var r = $('ap-list').querySelector('input:checked'); return r ? CAND.filter(function (c) { return c.n === r.value; })[0] : null; }
  function apOver(c) {
    var o = []; if (actives().length + 1 > TOTAL) o.push('Toplam kontenjan ' + (actives().length + 1) + ' / ' + TOTAL + ' olur');
    if (catN(c.cat) + 1 > CAP[c.cat]) o.push(c.cat + ' kategorisi ' + (catN(c.cat) + 1) + ' / ' + CAP[c.cat] + ' olur'); return o;
  }
  function apBlocks(c) { var b = c.block.slice(), fzn = SHARED.frozen ? SHARED.frozen(c.n) : null; if (fzn) { var MM = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'], fx = function (x) { return +x.slice(8) + ' ' + MM[+x.slice(5, 7) - 1]; }; b.push('Hak donduruldu (' + fx(fzn.from) + ' - ' + fx(fzn.to) + '). Dondurmayı bitirmeden rezervasyon yapılamaz.'); } d = SHARED.pendingDocs ? SHARED.pendingDocs(c.n, 'Rezervasyon') : []; if (d.length) b.push('Belge kabul bekliyor: ' + d.join(', ') + '. Üye kendisi kabul eder.'); return b; }
  function apDraw() {
    $('ap-list').innerHTML = '<legend class="label">Üye</legend>' + CAND.filter(function (c) { return !actives().some(function (q) { return q[0] === c.s; }); }).map(function (c) {
      var b = apBlocks(c);
      return '<label class="opt' + (b.length ? ' ap-off' : '') + '"><input type="radio" name="ap" value="' + c.n + '"' + (b.length ? ' disabled' : '') + '><span><b>' + c.n + '</b><small>' + c.cat + ' · ' + c.hak + '</small>' + (b.length ? '<small style="color:var(--destructive)">' + b[0] + '</small>' : '') + '</span></label>';
    }).join('');
  }
  function apUpd() {
    var c = apSel(), ok = false, eff = $('ap-eff'), ov = $('ap-ov');
    if (!c) { eff.hidden = true; ov.hidden = true; $('ap-ok').disabled = true; return; }
    var o = apOver(c), A = actives().length + 1;
    eff.hidden = false; eff.querySelector('ul').innerHTML =
      '<li><span class="row-l"><span>Hak</span><b class="tnum">1 ders ayrılır</b></span><span class="ch">Yoklama kapanınca tüketilir.</span></li>' +
      '<li><span class="row-l"><span>Toplam</span><b class="tnum' + (A > TOTAL ? ' debt' : '') + '">' + A + ' / ' + TOTAL + '</b></span></li>' +
      '<li><span class="row-l"><span>' + c.cat + '</span><b class="tnum' + (catN(c.cat) + 1 > CAP[c.cat] ? ' debt' : '') + '">' + (catN(c.cat) + 1) + ' / ' + CAP[c.cat] + '</b></span>' + (o.length ? '<span class="ch">Kontenjan aşılıyor. Yalnızca yönetici yetkisiyle ve açık onayla eklenebilir.</span>' : '') + '</li>';
    ov.hidden = !o.length;
    ok = !o.length || ($('ap-ovc').checked && !!$('ap-why').value.trim());
    $('ap-ok').disabled = !ok;
  }
  function apOpen() { apOp = document.activeElement; apDraw(); $('ap-ovc').checked = false; $('ap-why').value = ''; apUpd(); apSheet.hidden = false; apScrim.hidden = false; $('ap-x').focus(); }
  function apClose() { apSheet.hidden = true; apScrim.hidden = true; if (apOp) apOp.focus(); }
  $('ap-open').addEventListener('click', apOpen);
  $('ap-x').addEventListener('click', apClose); $('ap-cancel').addEventListener('click', apClose); apScrim.addEventListener('click', apClose);
  $('ap-form').addEventListener('input', apUpd); $('ap-form').addEventListener('change', apUpd); $('ap-form').addEventListener('submit', function (e) { e.preventDefault(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !apSheet.hidden) apClose(); });
  $('ap-ok').addEventListener('click', function () {
    var c = apSel(); if (!c || $('ap-ok').disabled) return; var over = apOver(c).length > 0;
    var row = people.filter(function (q) { return q[0] === c.s; })[0], hk = c.hak.replace(/(\d+) hak kaldı/, function (m, n) { return (+n - 1) + ' hak kaldı'; });
    if (row) { row[4] = 'active'; row[3] = hk; row[5] = over ? 'over' : ''; } else people.push([c.s, c.a, c.cat, hk, 'active', over ? 'over' : '']);
    apClose(); refresh(); toast(over ? 'Kontenjan aşılarak eklendi' : 'Rezervasyon oluşturuldu');
  });
  refresh();

export { CAP, HOLD, actives, catN, people, refresh };

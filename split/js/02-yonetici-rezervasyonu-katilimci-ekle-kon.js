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

  
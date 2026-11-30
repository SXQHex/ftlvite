import { $, SHARED, toast } from './kabuk.js';
import { CAP, HOLD, actives, catN, people, refresh } from './seans.js';


  /* ---------- Bekleme listesi ve süreli yer teklifi (kurgusal veri; Erkek kategorisi dolu) ---------- */
  var WL = [
    { id: 1, n: 'Kerem Zorlu', s: 'Kerem Z.', a: 'KZ', cat: 'Erkek', hak: '8 derslik paket, 4 hak kaldı', bad: 'Açık borç ₺450', at: '3 Kas 12:05', st: 'wait' },
    { id: 2, n: 'Baran Yücel', s: 'Baran Y.', a: 'BY', cat: 'Erkek', hak: '12 derslik paket, 11 hak kaldı', bad: '', at: '3 Kas 14:18', st: 'wait' },
    { id: 3, n: 'Yiğit Arslan', s: 'Yiğit A.', a: 'YA', cat: 'Erkek', hak: 'Aylık sınırsız', bad: '', at: '3 Kas 18:42', st: 'wait' },
    { id: 4, n: 'Emre Vural', s: 'Emre V.', a: 'EV', cat: 'Erkek', hak: 'Aylık sınırsız', bad: '', at: '2 Kas 20:10', st: 'exp', rt: 1, res: '3 Kas 10:31', note: 'Teklif 30 dk içinde yanıtlanmadı' },
    { id: 5, n: 'Alp Demir', s: 'Alp D.', a: 'AD', cat: 'Erkek', hak: '8 derslik paket, 3 hak kaldı', bad: '', at: '2 Kas 21:35', st: 'rej', rt: 2, res: '3 Kas 10:44', note: 'Üye teklifi reddetti' },
    { id: 6, n: 'Cem Demir', s: 'Cem D.', a: 'CD', cat: 'Erkek', hak: 'Aylık sınırsız', bad: '', at: '3 Kas 08:15', st: 'acc', rt: 3, res: '3 Kas 10:52', note: 'Rezervasyon oluştu' }
  ];
  var wlSeq = 7, rtSeq = 4, nowMin = 21, wlMsg = '', wlTimer = null, wlRm = 0;
  var WLC = [
    { n: 'Tolga Yıldız', s: 'Tolga Y.', a: 'TY', cat: 'Erkek', hak: '8 derslik paket, 6 hak kaldı', bad: '', hard: '' },
    { n: 'Emre Vural', s: 'Emre V.', a: 'EV', cat: 'Erkek', hak: 'Aylık sınırsız, süresi doldu', bad: 'Hak süresi doldu', hard: '' },
    { n: 'Seda Kurt', s: 'Seda K.', a: 'SK', cat: 'Kadın', hak: '12 derslik paket, 8 hak kaldı', bad: '', hard: 'Kadın kategorisinde 4 yer var. Doğrudan rezervasyon oluştur.' },
    { n: 'Aylin Polat', s: 'Aylin P.', a: 'AP', cat: 'Kadın', hak: '8 derslik paket, hak yok', bad: '', hard: 'Üye pasif.' }
  ];
  function wlOn() { var c = $('ay-bekleme'); return c ? c.checked : true; }
  function wlDur() { var s = $('ay-teklif'); return s ? +s.value : 30; }
  function clk(m) { return '14:' + ('0' + m).slice(-2); }
  function wlOfferE() { return WL.filter(function (e) { return e.st === 'offer'; })[0] || null; }
  function wlQ() { return WL.filter(function (e) { return e.st === 'wait' || e.st === 'offer'; }); }
  function mmss(s) { return ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + (s % 60)).slice(-2); }
  function wlFinish(e, st, note) { e.st = st; e.rt = rtSeq++; e.res = '4 Kas ' + clk(Math.min(nowMin, 59)); e.note = note; }
  function wlIssue() {
    var rem = Math.min(wlDur(), 30 - nowMin), skipped = [];
    if (rem <= 0) { HOLD.Erkek = 0; return 'Seans başladı, yeni teklif verilmez. Boşalan yer açık kaldı.'; }
    var q = WL.filter(function (e) { return e.st === 'wait'; });
    for (var i = 0; i < q.length; i++) {
      if (q[i].bad) { skipped.push(q[i].s + ' atlandı (' + q[i].bad.toLocaleLowerCase('tr') + ')'); continue; }
      var e = q[i]; e.st = 'offer'; e.left = rem * 60; e.offAt = clk(nowMin); e.untilM = nowMin + rem; e.until = clk(nowMin + rem); HOLD.Erkek = 1;
      return 'Teklif ' + e.s + ' için gönderildi (' + e.offAt + '). ' + (rem < wlDur() ? 'Seans ' + clk(30) + ' başlıyor, bu yüzden süre ' + rem + ' dk ile sınırlı. ' : '') + 'Son yanıt ' + e.until + ', gelmezse sıradakine geçer.' + (skipped.length ? ' ' + skipped.join(', ') + '.' : '');
    }
    HOLD.Erkek = 0; return 'Sırada teklif verilebilecek uygun üye yok.' + (skipped.length ? ' ' + skipped.join(', ') + '.' : '') + ' Yer açık kaldı.';
  }
  function wlRow(e, i) {
    var st = e.st === 'offer'
      ? '<span class="badge">Teklif verildi</span><small class="tnum" style="display:block;margin-top:2px;color:var(--muted-foreground)">Kalan <b data-cd="' + e.id + '" style="font-weight:500;color:var(--foreground)">' + mmss(e.left) + '</b> · son yanıt ' + e.until + '</small>'
      : '<span class="badge soft">Bekliyor</span>' + (e.bad ? '<small style="display:block;margin-top:2px;color:var(--destructive)">Teklif verilmez: ' + e.bad + '</small>' : '');
    return '<tr><td class="tnum">' + (i + 1) + '</td><td><span class="who"><span class="avatar sm">' + e.a + '</span><span class="nm"><span>' + e.n + '</span><small>' + e.cat + ' · ' + e.hak + '</small></span></span></td><td class="muted tnum">' + e.at + '</td><td>' + st + '</td><td class="act"><button type="button" class="btn ghost sm" data-wlrm="' + e.id + '">Çıkar</button></td></tr>';
  }
  var WLB = { acc: ['ok', 'Kabul etti'], rej: ['bad', 'Reddetti'], exp: ['soft', 'Süresi doldu'], out: ['soft', 'Çıkarıldı'] };
  function wlRender() {
    var on = wlOn(), q = wlQ(), o = wlOfferE();
    $('wl-off').hidden = on; $('wl-on').hidden = !on; $('wl-add').disabled = !on;
    $('n-wl').textContent = q.length;
    $('wl-s').textContent = on ? q.length + ' kişi sırada' + (o ? ', 1 açık teklif' : '') : 'Kapalı';
    $('wl-q').innerHTML = q.map(wlRow).join('') || '<tr><td colspan="5" class="muted" style="padding:24px 0">Sırada kimse yok.</td></tr>';
    var h = WL.filter(function (e) { return e.st !== 'wait' && e.st !== 'offer'; }).sort(function (a, b) { return b.rt - a.rt; });
    $('wl-h').innerHTML = h.map(function (e) { var b = WLB[e.st]; return '<tr><td><span class="who"><span class="avatar sm">' + e.a + '</span>' + e.s + '</span></td><td><span class="badge ' + b[0] + '">' + b[1] + '</span></td><td class="muted tnum">' + e.res + '</td><td class="muted">' + e.note + '</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted" style="padding:16px 0">Henüz sonuçlanan teklif yok.</td></tr>';
    $('wl-banner').textContent = wlMsg || (o ? 'Teklif ' + o.s + ' için açık. Son yanıt ' + o.until + ', yanıt gelmezse sıradakine geçer.' : 'Şu an açık teklif yok. Erkek kategorisi ' + catN('Erkek') + ' / ' + CAP.Erkek + ' dolu. Yer açılınca sıradaki uygun üyeye süreli teklif gider.');
    var can = !o && HOLD.Erkek === 0 && nowMin < 30 && people.some(function (p) { return p[4] === 'active' && p[2] === 'Erkek'; });
    $('wl-d-open').disabled = !can; ['acc', 'rej', 'exp'].forEach(function (k) { $('wl-d-' + k).disabled = !o; });
    $('wl-hint').textContent = 'Teklif süresi ' + wlDur() + ' dk, seans başlayınca biter. Ayarlar > Rezervasyon\'dan değiştirilir.';
    refresh();
  }
  function wlTick() {
    var o = wlOfferE(); if (!o) return;
    o.left = Math.max(0, o.left - 1); var el = document.querySelector('[data-cd="' + o.id + '"]'); if (el) el.textContent = mmss(o.left);
    if (o.left === 0) { wlFinish(o, 'exp', 'Teklif süresi doldu'); nowMin = o.untilM; wlMsg = wlIssue(); wlRender(); }
  }
  wlTimer = setInterval(wlTick, 1000);
  $('wl-d-open').addEventListener('click', function () {
    var p = people.filter(function (q) { return q[4] === 'active' && q[2] === 'Erkek'; })[0]; if (!p) return;
    p[4] = 'cancelled'; wlMsg = p[0] + ' rezervasyonunu iptal etti, Erkek kategorisinde bir yer açıldı. ' + wlIssue(); wlRender(); toast('Yer açıldı, teklif gönderildi');
  });
  $('wl-d-acc').addEventListener('click', function () {
    var o = wlOfferE(); if (!o) return;
    var hk = o.hak.replace(/(\d+) hak kaldı/, function (m, n) { return (+n - 1) + ' hak kaldı'; });
    var ex = people.filter(function (q) { return q[0] === o.s; })[0]; if (ex) { ex[4] = 'active'; ex[3] = hk; } else people.push([o.s, o.a, o.cat, hk, 'active', '']);
    HOLD.Erkek = 0; wlFinish(o, 'acc', 'Rezervasyon oluştu, 1 ders ayrıldı'); wlMsg = o.s + ' teklifi kabul etti. Rezervasyon oluştu, kategori yeniden dolu.'; wlRender(); toast(o.s + ' yeri kabul etti');
  });
  $('wl-d-rej').addEventListener('click', function () {
    var o = wlOfferE(); if (!o) return; nowMin += 3; wlFinish(o, 'rej', 'Üye teklifi reddetti'); wlMsg = o.s + ' teklifi reddetti. ' + wlIssue(); wlRender();
  });
  $('wl-d-exp').addEventListener('click', function () {
    var o = wlOfferE(); if (!o) return; nowMin = o.untilM; wlFinish(o, 'exp', 'Teklif süresi doldu'); wlMsg = o.s + ' için süre doldu. ' + wlIssue(); wlRender();
  });
  /* Elle ekle */
  var wlSh = $('wl-sheet'), wlSc = $('wl-scrim'), wlOp = null;
  function wlCand() { return WLC.filter(function (c) { return !wlQ().some(function (e) { return e.n === c.n; }) && !actives().some(function (q) { return q[0] === c.s; }); }); }
  function wlSel() { var r = $('wl-list').querySelector('input:checked'); return r ? WLC.filter(function (c) { return c.n === r.value; })[0] : null; }
  function wlUpd() {
    var c = wlSel(), eff = $('wl-eff'); if (!c) { eff.hidden = true; $('wl-ok').disabled = true; return; }
    eff.hidden = false;
    eff.querySelector('ul').innerHTML = '<li><span class="row-l"><span>Sıra</span><b class="tnum">' + (wlQ().length + 1) + '. sıra</b></span><span class="ch">Sıra giriş zamanına göre belirlenir, öne alınamaz.</span></li>' +
      '<li><span class="row-l"><span>Hak</span><b>Ayrılmaz</b></span><span class="ch">Teklif kabul edilince 1 ders ayrılır, yoklama kapanınca tüketilir.</span></li>' +
      (c.bad ? '<li><span class="row-l"><span>Uyarı</span><b style="color:var(--destructive)">' + c.bad + '</b></span><span class="ch">Sıraya girer ama çözülene kadar teklif verilmez, sistem sıradakine geçer.</span></li>' : '');
    $('wl-ok').disabled = false;
  }
  function wlOpen() {
    wlOp = document.activeElement;
    $('wl-list').innerHTML = '<legend class="label">Üye</legend>' + wlCand().map(function (c) {
      return '<label class="opt' + (c.hard ? ' ap-off' : '') + '"><input type="radio" name="wlc" value="' + c.n + '"' + (c.hard ? ' disabled' : '') + '><span><b>' + c.n + '</b><small>' + c.cat + ' · ' + c.hak + '</small>' + (c.hard ? '<small style="color:var(--destructive)">' + c.hard + '</small>' : '') + '</span></label>';
    }).join('');
    wlUpd(); wlSh.hidden = false; wlSc.hidden = false; $('wl-x').focus();
  }
  function wlClose() { wlSh.hidden = true; wlSc.hidden = true; if (wlOp) wlOp.focus(); }
  $('wl-add').addEventListener('click', wlOpen); $('wl-x').addEventListener('click', wlClose); $('wl-cancel').addEventListener('click', wlClose); wlSc.addEventListener('click', wlClose);
  $('wl-form').addEventListener('change', wlUpd); $('wl-form').addEventListener('submit', function (e) { e.preventDefault(); });
  $('wl-ok').addEventListener('click', function () {
    var c = wlSel(); if (!c || $('wl-ok').disabled) return;
    WL.push({ id: wlSeq++, n: c.n, s: c.s, a: c.a, cat: c.cat, hak: c.hak, bad: c.bad, at: '4 Kas 14:20', st: 'wait' });
    wlClose(); wlMsg = ''; wlRender(); toast(c.s + ' bekleme listesine eklendi');
  });
  /* Çıkar */
  var wlDl = $('wl-dlg'), wlDs = $('wl-dscrim');
  function wlDClose() { wlDl.hidden = true; wlDs.hidden = true; wlRm = 0; }
  $('wl-q').addEventListener('click', function (e) {
    var b = e.target.closest('[data-wlrm]'); if (!b) return; wlRm = +b.getAttribute('data-wlrm');
    var x = WL.filter(function (q) { return q.id === wlRm; })[0], q = wlQ(), idx = q.indexOf(x);
    $('wl-db').innerHTML = '<b style="font-weight:500;color:var(--foreground)">' + x.n + '</b> bekleme listesinden çıkar. ' + (x.st === 'offer' ? 'Açık yer teklifi iptal olur, yer sıradaki uygun üyeye geçer.' : (q.length - 1 - idx > 0 ? 'Arkasındaki ' + (q.length - 1 - idx) + ' üye bir sıra yukarı çıkar.' : 'Arkasında bekleyen yok.')) + ' Üyenin rezervasyonu ve hakları değişmez.';
    wlDl.hidden = false; wlDs.hidden = false; $('wl-dok').focus();
  });
  $('wl-dcancel').addEventListener('click', wlDClose); wlDs.addEventListener('click', wlDClose);
  $('wl-dok').addEventListener('click', function () {
    var x = WL.filter(function (q) { return q.id === wlRm; })[0]; if (!x) return; var was = x.st === 'offer';
    wlFinish(x, 'out', 'Yönetici çıkardı'); wlDClose(); wlMsg = x.s + ' listeden çıkarıldı.'; if (was) { HOLD.Erkek = 0; wlMsg += ' ' + wlIssue(); } wlRender(); toast(x.s + ' sıradan çıkarıldı');
  });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (!wlDl.hidden) wlDClose(); else if (!wlSh.hidden) wlClose(); });
  ['ay-bekleme', 'ay-teklif'].forEach(function (id) { var el = $(id); if (el) el.addEventListener('change', wlRender); });
  SHARED.wl = { render: wlRender, queue: wlQ };
  wlRender();

  /* Düzenleme çekmecesi: form, önizleme, uygula */
  var sheet = $('sheet'), sscrim = $('sheet-scrim'), opener = null;
  function step(n) {
    $('step1').hidden = n !== 1; $('foot1').hidden = n !== 1; $('step2').hidden = n !== 2; $('foot2').hidden = n !== 2;
    $('sheet-title').textContent = n === 1 ? 'Seansı düzenle' : 'Değişiklik önizlemesi';
  }
  function openSheet() { opener = document.activeElement; step(1); sheet.hidden = false; sscrim.hidden = false; $('e-bas').focus(); }
  function closeSheet() { sheet.hidden = true; sscrim.hidden = true; if (opener) opener.focus(); }
  $('edit-open').addEventListener('click', openSheet);
  $('sheet-x').addEventListener('click', closeSheet);
  $('e-cancel').addEventListener('click', closeSheet);
  sscrim.addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
  $('e-cat').addEventListener('change', function () { $('e-cats').hidden = !$('e-cat').checked; });
  function sumCats() { $('e-top').value = (+$('e-m').value || 0) + (+$('e-f').value || 0); }
  $('e-m').addEventListener('input', sumCats); $('e-f').addEventListener('input', sumCats);
  $('e-preview').addEventListener('click', function () {
    var future = document.querySelector('input[name="scope"]:checked').value === 'future';
    var days = future ? ['4 Kasım, Çarşamba', '11 Kasım, Çarşamba', '18 Kasım, Çarşamba'] : ['4 Kasım, Çarşamba'];
    var lines = [];
    if ($('e-bas').value !== '14:30' || $('e-bit').value !== '15:30') lines.push('Saat: 14:30 - 15:30 → ' + $('e-bas').value + ' - ' + $('e-bit').value);
    if ($('e-top').value !== '12') lines.push('Kontenjan: 12 → ' + $('e-top').value);
    if (!lines.length) lines.push('Değişiklik yok');
    $('aff-title').textContent = 'Değişecek seanslar (' + days.length + ')';
    $('aff-list').innerHTML = days.map(function (d) { return '<li><b style="font-weight:500">' + d + '</b>' + lines.map(function (l) { return '<span class="ch tnum">' + l + '</span>'; }).join('') + '</li>'; }).join('');
    step(2);
  });
  $('e-back').addEventListener('click', function () { step(1); });
  $('e-apply').addEventListener('click', function () { closeSheet(); toast('Değişiklikler kaydedildi'); });

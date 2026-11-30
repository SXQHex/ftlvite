/* ---------- Özel ders talepleri (kurgusal veri; üyeler, belgeler ve Stüdyo ile tutarlı) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="talepler"]');
    var R = [
      { id: 1, n: 'Selin Aksoy', a: 'SA', day: 'Cum 6 Kas', t: '16:00 - 17:00', coach: 'Deniz Y.', asked: '3 Kas', st: 'pend', note: 'Tango figürleri için bire bir ders almak istiyorum.', hak: '8 derslik paket, 5 hak kaldı', debt: 0, cok: true },
      { id: 2, n: 'Derya Sönmez', a: 'DS', day: 'Cum 6 Kas', t: '19:30 - 20:30', coach: 'Deniz Y.', asked: '3 Kas', st: 'pend', note: 'İş çıkışı ancak bu saate gelebiliyorum.', hak: '12 derslik paket, 7 hak kaldı', debt: 0, cok: false, cwhy: 'Deniz Y. bu saatte uygun değil (uygunluk 10:00 - 18:00).' },
      { id: 3, n: 'Kerem Zorlu', a: 'KZ', day: 'Pzt 9 Kas', t: '17:00 - 18:00', coach: 'Deniz Y.', asked: '2 Kas', st: 'pend', note: '', hak: '8 derslik paket, 4 hak kaldı', debt: 450, cok: true },
      { id: 4, n: 'Merve Tan', a: 'MT', day: 'Cmt 7 Kas', t: '11:00 - 12:00', coach: 'Deniz Y.', asked: '2 Kas', st: 'alt', alt: 'Cmt 7 Kas, 12:00 - 13:00', until: '6 Kas 18:00', note: 'Cumartesi sabahı olabilir mi?', hak: 'Aylık sınırsız', debt: 0, cok: true },
      { id: 5, n: 'Cem Demir', a: 'CD', day: 'Pzt 9 Kas', t: '10:00 - 11:00', coach: 'Deniz Y.', asked: '31 Eki', st: 'ok', res: 'Özel ders seansı oluşturuldu: Pzt 9 Kas, 10:00 - 11:00, Stüdyo C.', note: 'Sahne öncesi çalışma.', hak: 'Aylık sınırsız', debt: 0, cok: true },
      { id: 6, n: 'Nehir Gür', a: 'NG', day: 'Per 5 Kas', t: '15:00 - 16:00', coach: 'Deniz Y.', asked: '30 Eki', st: 'no', res: 'Reddedildi: Eğitmen o gün izinli.', note: '', hak: '12 derslik paket, 10 hak kaldı', debt: 0, cok: true },
      { id: 8, n: 'Selin Aksoy', a: 'SA', day: 'Sal 10 Kas', t: '17:00 - 18:00', coach: 'Deniz Y.', asked: '2 Kas', st: 'alt', alt: 'Sal 10 Kas, 17:30 - 18:30', until: '6 Kas 18:00', note: '', hak: '8 derslik paket, 5 hak kaldı', debt: 0, cok: true },
      { id: 9, n: 'Selin Aksoy', a: 'SA', day: 'Çar 21 Eki', t: '12:30 - 13:15', coach: 'Deniz Y.', asked: '18 Eki', st: 'ok', res: 'Özel ders seansı oluşturuldu: Çar 21 Eki, 12:30 - 13:15, Stüdyo C.', note: '', hak: '8 derslik paket, 5 hak kaldı', debt: 0, cok: true },
      { id: 7, n: 'Tolga Yıldız', a: 'TY', day: 'Sal 3 Kas', t: '18:00 - 19:00', coach: 'Deniz Y.', asked: '29 Eki', st: 'wd', res: 'Üye talebi geri çekti.', note: '', hak: '8 derslik paket, 6 hak kaldı', debt: 0, cok: true }
    ];
    (SHARED.renamers = SHARED.renamers || []).push(function (o, n) { R.forEach(function (r) { if (r.n === o) { r.n = n; r.a = n.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase(); } }); if (typeof render === 'function') render(); });
    var BD = { pend: '<span class="badge">Bekliyor</span>', alt: '<span class="badge soft">Üyenin yanıtı bekleniyor</span>', ok: '<span class="badge ok"><i data-i="check"></i>Onaylandı</span>', no: '<span class="badge bad">Reddedildi</span>', wd: '<span class="badge soft">Geri çekildi</span>' };
    var fil = 'pend', cur = null, step = 'view', opener = null, rSeq = 10;
    var DS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], MS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    function dlab(iso) { var p = iso.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]); return DS[(d.getDay() + 6) % 7] + ' ' + d.getDate() + ' ' + MS[d.getMonth()]; }
    function hh(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
    SHARED.lrFromMember = function (o) {
      var id = rSeq++, ini = o.n.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2);
      R.unshift({ id: id, n: o.n, a: ini, day: dlab(o.d), t: hh(o.s) + ' - ' + hh(o.s + o.l), coach: o.c, asked: '4 Kas', st: 'pend', note: o.note, hak: 'Hak bilgisi üye kaydından', debt: 0, cok: true });
      render(); return id;
    };
    SHARED.lrMemberAct = function (id, act, o) {
      var r = R.filter(function (x) { return x.id === id; })[0]; if (!r) return;
      if (act === 'wd') { r.st = 'wd'; r.res = 'Üye talebi geri çekti.'; }
      else if (act === 'rej') { r.st = 'wd'; r.res = 'Üye alternatifi reddetti, talep kapandı.'; }
      else if (act === 'ok') { r.st = 'ok'; r.day = dlab(o.d); r.t = hh(o.s) + ' - ' + hh(o.s + o.l); r.alt = ''; r.res = 'Özel ders seansı oluşturuldu: ' + r.day + ', ' + r.t + ', Stüdyo C.'; }
      render();
    };
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function n(st) { return R.filter(function (x) { return x.st === st; }).length; }
    function elig(r) {
      var miss = SHARED.pendingDocs ? SHARED.pendingDocs(r.n, 'Rezervasyon') : [], rows = [];
      rows.push(r.cok ? ['Eğitmen', 'Uygun', r.coach + ' bu saatte boş.', true] : ['Eğitmen', 'Uygun değil', r.cwhy, false]);
      rows.push(['Salon', 'Stüdyo C boş', 'Özel ders odası, 2 kişi.', true]);
      rows.push(r.debt ? ['Borç', TLs(r.debt) + ' açık', 'Tahsilat alınana kadar onaylanamaz. Negatif limit tanımlanırsa devam edilebilir.', false] : ['Hak', r.hak, 'Özel ders için geçerli.', true]);
      rows.push(miss.length ? ['Belge', 'Kabul bekliyor', miss.join(', ') + '. Üye kendisi kabul eder.', false] : ['Belge', 'Tamam', 'Gerekli belgeler kabul edilmiş.', true]);
      return rows;
    }
    function TLs(v) { return '₺' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function render() {
      var rows = R.filter(function (r) { return fil === 'all' || (fil === 'done' ? (r.st === 'ok' || r.st === 'no' || r.st === 'wd') : r.st === fil); });
      $$('tl-body').innerHTML = rows.map(function (r) {
        return '<tr tabindex="0" data-id="' + r.id + '"><td><span class="who"><span class="avatar sm">' + r.a + '</span><span class="nm"><span>' + r.n + '</span><small>' + r.hak + '</small></span></span></td><td class="tnum">' + r.day + '<span class="pk-sub-p">' + r.t + '</span></td><td class="muted">' + r.coach + '</td><td class="muted tnum">' + r.asked + '</td><td>' + BD[r.st] + '</td></tr>';
      }).join('') || '<tr><td colspan="5" class="muted" style="padding:32px 0;text-align:center">Bu süzgece uygun talep yok.</td></tr>';
      $$('tl-count').textContent = rows.length + ' talep gösteriliyor';
      $$('tl-kpi').innerHTML = [['Bekleyen', n('pend'), 'karar bekliyor'], ['Alternatif önerildi', n('alt'), 'üyenin yanıtı bekleniyor'], ['Onaylanan', n('ok'), 'seans oluşturuldu'], ['Reddedilen', n('no'), 'gerekçeyle bildirildi']].map(function (k) {
        return '<div class="card kpi"><span class="l">' + k[0] + '</span><b class="tnum">' + k[1] + '</b><span class="sub">' + k[2] + '</span></div>';
      }).join('');
      var c = document.querySelector('[data-route="talepler"] .count'); if (c) { c.textContent = n('pend'); c.hidden = !n('pend'); }
      swap(view);
    }
    var sheet = $$('tl-sheet'), scrim = $$('tl-scrim');
    function blockers(r) { return elig(r).filter(function (x) { return !x[3]; }); }
    function paint() {
      var r = cur, pend = r.st === 'pend';
      ['view', 'reject', 'alt', 'ok'].forEach(function (p) { $$('tl-p-' + p).hidden = p !== step; });
      var f = '', t = { view: r.n + ' özel ders talebi', reject: 'Talebi reddet', alt: 'Alternatif öner', ok: 'Talebi onayla' }[step];
      $$('tl-title').textContent = t; $$('tl-sub').textContent = r.day + ', ' + r.t + ' · ' + r.coach;
      if (step === 'view') {
        $$('tl-state').innerHTML = BD[r.st] + (r.st === 'alt' ? '<p class="muted" style="margin-top:8px">Önerdiğin saat: ' + r.alt + '. Üye ' + r.until + '\'e kadar yanıtlamazsa talep sona erer.</p>' : r.res ? '<p class="muted" style="margin-top:8px">' + esc(r.res) + '</p>' : '<p class="muted" style="margin-top:8px">Bu bir talep, kesin rezervasyon değil. Onaylayınca seans oluşur.</p>');
        $$('tl-note').textContent = r.note || 'Üye not bırakmadı.'; $$('tl-note').hidden = false;
        $$('tl-elig').innerHTML = elig(r).map(function (x) { return '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum ' + (x[3] ? '' : 'debt') + '">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>'; }).join('');
        var b = blockers(r);
        f = pend ? '<button type="button" class="btn ghost" id="tl-reject" style="margin-right:auto;color:var(--destructive)">Reddet</button><button type="button" class="btn outline" id="tl-alt">Alternatif öner</button><button type="button" class="btn" id="tl-ok"' + (b.length ? ' disabled title="' + esc(b[0][2]) + '"' : '') + '>Onayla</button>' : '<button type="button" class="btn outline" id="tl-close">Kapat</button>';
        if (pend && b.length) $$('tl-state').innerHTML += '<p class="note" style="color:var(--destructive)">Onaylanamıyor: ' + esc(b[0][0].toLocaleLowerCase('tr')) + ' engeli var. Alternatif öner ya da reddet.</p>';
      } else if (step === 'reject') {
        $$('tl-why').value = ''; f = '<button type="button" class="btn outline" id="tl-back">Geri</button><button type="button" class="btn" id="tl-send" disabled>Reddi gönder</button>';
      } else if (step === 'alt') {
        var o = ''; for (var h = 10; h <= 17; h++) o += '<option' + (h === 12 ? ' selected' : '') + '>' + h + ':00</option>'; $$('tl-at').innerHTML = o; $$('tl-an').value = '';
        f = '<button type="button" class="btn outline" id="tl-back">Geri</button><button type="button" class="btn" id="tl-send">Alternatifi gönder</button>'; altEff();
      } else {
        var rows = [['Seans', 'Özel ders', r.day + ', ' + r.t + ', Stüdyo C, ' + r.coach], ['Hak', r.hak.indexOf('sınırsız') > -1 ? 'Sınırsız' : '1 ders ayrılır', 'Yoklama kapanınca tüketilir.'], ['Üye', 'Bildirim gider', 'Kesin rezervasyon oluşur.']];
        $$('tl-ok-l').innerHTML = rows.map(function (x) { return '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + x[1] + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>'; }).join('');
        f = '<button type="button" class="btn outline" id="tl-back">Geri</button><button type="button" class="btn" id="tl-send">Onayla ve seans oluştur</button>';
      }
      $$('tl-foot').innerHTML = f;
    }
    function altEff() {
      var h = +$$('tl-at').value.split(':')[0], d = $$('tl-ad').value, ok = !!d && d >= '2026-11-05';
      $$('tl-alt-eff').textContent = ok ? 'Üye ' + d.split('-')[2] + '.' + d.split('-')[1] + '.2026 ' + h + ':00 - ' + (h + 1) + ':00 önerisini görür. Kabul ederse seans oluşur.' : 'Geçmiş bir gün seçilemez.';
      var s = $$('tl-send'); if (s) s.disabled = !ok;
    }
    function open(r) { opener = document.activeElement; cur = r; step = 'view'; paint(); sheet.hidden = false; scrim.hidden = false; $$('tl-x').focus(); }
    function close() { sheet.hidden = true; scrim.hidden = true; if (opener) opener.focus(); }
    $$('tl-foot').addEventListener('click', function (e) {
      var id = e.target.id; if (!id || e.target.disabled) return;
      if (id === 'tl-reject') { step = 'reject'; paint(); $$('tl-why').focus(); }
      else if (id === 'tl-alt') { step = 'alt'; paint(); }
      else if (id === 'tl-ok') { step = 'ok'; paint(); }
      else if (id === 'tl-back') { step = 'view'; paint(); }
      else if (id === 'tl-close') close();
      else if (id === 'tl-send') {
        var r = cur;
        if (step === 'reject') { r.st = 'no'; r.res = 'Reddedildi: ' + $$('tl-why').value.trim(); if (SHARED.lrFromAdmin && r.id) SHARED.lrFromAdmin(r.id, 'no', { why: $$('tl-why').value.trim() }); close(); render(); toast('Talep reddedildi, üyeye iletildi'); }
        else if (step === 'alt') { var d = $$('tl-ad').value.split('-'), h = +$$('tl-at').value.split(':')[0]; r.st = 'alt'; r.alt = d[2] + '.' + d[1] + ' ' + h + ':00 - ' + (h + 1) + ':00'; r.until = '2 gün içinde'; if (SHARED.lrFromAdmin) SHARED.lrFromAdmin(r.id, 'alt', { d: $$('tl-ad').value, s: h * 60 }); close(); render(); toast('Alternatif üyeye gönderildi'); }
        else { r.st = 'ok'; r.res = 'Özel ders seansı oluşturuldu: ' + r.day + ', ' + r.t + ', Stüdyo C.'; if (SHARED.lrFromAdmin) SHARED.lrFromAdmin(r.id, 'ok'); close(); render(); toast('Talep onaylandı, seans oluşturuldu'); }
      }
    });
    sheet.addEventListener('input', function (e) {
      if (e.target.id === 'tl-why') $$('tl-send').disabled = !e.target.value.trim();
      if (e.target.id === 'tl-ad' || e.target.id === 'tl-at') altEff();
    });
    $$('tl-x').addEventListener('click', close); scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });
    function rowOpen(e) { var tr = e.target.closest('tr[data-id]'); if (tr) open(R.filter(function (x) { return x.id === +tr.getAttribute('data-id'); })[0]); }
    $$('tl-body').addEventListener('click', rowOpen);
    $$('tl-body').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rowOpen(e); } });
    $$('tl-filter').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return; fil = b.getAttribute('data-f');
      $$('tl-filter').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render();
    });
    SHARED.requestCount = function () { return n('pend'); };
    render(); swap(sheet);
  })();

  
/* ---------- Etkinlikler: atölye ve paketli Pratik (kurgusal veri; kapasite ders modelinden ayrı) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var vL = document.querySelector('[data-view="etkinlikler"]'), vD = document.querySelector('[data-view="etkinlik"]');
    var DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var TODAY = '2026-11-04', ROOMS = { 'Salon A': 16, 'Salon B': 12 }, PRODS = ['Aylık sınırsız', '12 derslik paket', '8 derslik paket'];
    function money(n) { return '₺' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function pd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    function fd(s) { var d = pd(s); return d.getDate() + ' ' + MON[d.getMonth()]; }
    function wdi(s) { return (pd(s).getDay() + 6) % 7; }
    function fdw(s) { return DAYS[wdi(s)] + ' ' + fd(s); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function tm(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
    var MEM = {
      'Cem Demir': { a: 'CD', pk: 'Aylık sınırsız', doc: true }, 'Selin Aksoy': { a: 'SA', pk: '8 derslik paket', doc: true }, 'Burak Kaya': { a: 'BK', pk: '12 derslik paket', doc: true },
      'Merve Tan': { a: 'MT', pk: 'Aylık sınırsız', doc: true }, 'Onur Çelik': { a: 'OÇ', pk: '8 derslik paket', doc: true }, 'Derya Sönmez': { a: 'DS', pk: '12 derslik paket', doc: true },
      'Ece Mutlu': { a: 'EM', pk: 'Aylık sınırsız', doc: true }, 'Kerem Zorlu': { a: 'KZ', pk: '8 derslik paket', doc: true, bad: 'Açık borç ₺450. Tahsilat al ya da negatif limit tanımla.' },
      'Nehir Gür': { a: 'NG', pk: '12 derslik paket', doc: true }, 'Tolga Yıldız': { a: 'TY', pk: '8 derslik paket', doc: true }, 'Aylin Polat': { a: 'AP', pk: '8 derslik paket', doc: true, bad: 'Üye pasif.' },
      'Seda Kurt': { a: 'SK', pk: '12 derslik paket', doc: false }, 'Baran Yücel': { a: 'BY', pk: '12 derslik paket', doc: true }, 'Yiğit Arslan': { a: 'YA', pk: 'Aylık sınırsız', doc: true }
    };
    function R(n, pay, amt, extra) { var r = { n: n, st: 'ok', pay: pay, amt: amt || 0, warn: '', m: '' }; for (var k in extra) r[k] = extra[k]; return r; }
    var E = [
      { id: 1, t: 'Çarşamba Salsa Pratiği', type: 'pratik', st: 'pub', d: '2026-11-04', s: '20:00', e: '22:00', loc: 'in', room: 'Salon B', cap: 12, fee: 0, prods: ['Aylık sınırsız', '12 derslik paket'], duty: ['Mert A.'], doc: '',
        reg: [R('Cem Demir', 'free'), R('Merve Tan', 'free'), R('Ece Mutlu', 'free'), R('Burak Kaya', 'free'), R('Derya Sönmez', 'free'), R('Nehir Gür', 'free', 0, { warn: 'Uygunluk kaybı: 12 derslik paket 4 Kas\'tan itibaren donduruldu. Yoklamada yeniden kontrol edilir.' })],
        att: { on: false, act: '', why: '', marks: {}, closed: false, fix: false }, dv: { 'Mert A.': 'wait' } },
      { id: 2, t: 'Tango Milonga Atölyesi', type: 'atolye', st: 'pub', d: '2026-11-21', s: '14:00', e: '17:00', loc: 'in', room: 'Salon A', cap: 16, fee: 450, prods: [], duty: ['Elif K.'], doc: 'Atölye katılım şartları',
        reg: [R('Selin Aksoy', 'paid', 450, { m: 'Havale' }), R('Onur Çelik', 'paid', 450, { m: 'Nakit' }), R('Derya Sönmez', 'due', 450), R('Tolga Yıldız', 'paid', 450, { m: 'Havale' }), R('Nehir Gür', 'due', 450), R('Cem Demir', 'paid', 450, { m: 'Havale' }), R('Merve Tan', 'paid', 450, { m: 'Havale' }), R('Burak Kaya', 'paid', 450, { m: 'Nakit' }), R('Ece Mutlu', 'paid', 450, { m: 'Havale' })],
        att: { on: false, act: '', why: '', marks: {}, closed: false, fix: false }, dv: { 'Elif K.': 'wait' } },
      { id: 3, t: 'Açık Hava Dans Pikniği', type: 'atolye', st: 'draft', d: '2026-11-29', s: '12:00', e: '16:00', loc: 'out', room: '', cap: null, fee: 150, prods: [], duty: ['Kaan S.'], doc: '', reg: [],
        att: { on: false, act: '', why: '', marks: {}, closed: false, fix: false }, dv: { 'Kaan S.': 'wait' } },
      { id: 4, t: 'Cadılar Bayramı Pratik Gecesi', type: 'pratik', st: 'done', d: '2026-10-31', s: '21:00', e: '23:00', loc: 'in', room: 'Salon A', cap: 16, fee: 0, prods: ['Aylık sınırsız', '12 derslik paket'], duty: ['Elif K.'], doc: '',
        reg: [R('Cem Demir', 'free', 0, { mk: 'attended' }), R('Merve Tan', 'free', 0, { mk: 'attended' }), R('Ece Mutlu', 'free', 0, { mk: 'no_show' }), R('Burak Kaya', 'free', 0, { mk: 'attended' }), R('Derya Sönmez', 'free', 0, { mk: 'attended' })],
        att: { on: true, act: '21:10', why: 'Müzik sistemi geç kuruldu', marks: {}, closed: true, fix: false }, dv: { 'Elif K.': 'ok' } },
      { id: 5, t: 'Kış Salsa Kampı', type: 'atolye', st: 'cancel', d: '2026-12-12', s: '10:00', e: '18:00', loc: 'in', room: 'Salon A', cap: 14, fee: 900, prods: [], duty: ['Elif K.'], doc: 'Atölye katılım şartları', why: 'Eğitmen müsait değil',
        reg: [R('Selin Aksoy', 'paid', 900, { st: 'cancel' }), R('Derya Sönmez', 'paid', 900, { st: 'cancel' }), R('Tolga Yıldız', 'due', 900, { st: 'cancel' })],
        att: { on: false, act: '', why: '', marks: {}, closed: false, fix: false }, dv: { 'Elif K.': 'wait' } }
    ];
    E[3].reg.forEach(function (r) { E[3].att.marks[r.n] = r.mk; });
    (SHARED.renamers = SHARED.renamers || []).push(function (o, n) { if (MEM[o]) { MEM[n] = MEM[o]; delete MEM[o]; } E.forEach(function (e) { e.reg.forEach(function (r) { if (r.n === o) r.n = n; }); if (e.att && e.att.marks && o in e.att.marks) { e.att.marks[n] = e.att.marks[o]; delete e.att.marks[o]; } }); });
    var cur = 1, eid = 6, flt = 'all', tab = 'kat';
    var ST = { draft: ['soft', 'Taslak'], pub: ['', 'Yayında'], done: ['ok', 'Tamamlandı'], cancel: ['bad', 'İptal edildi'] };
    function ev(id) { return E.filter(function (x) { return x.id === id; })[0]; }
    function act(e) { return e.reg.filter(function (r) { return r.st === 'ok'; }); }
    function due(e) { return act(e).filter(function (r) { return r.pay === 'due'; }); }
    function sum(list, f) { return list.reduce(function (a, r) { return a + f(r); }, 0); }
    function capT(e) { return e.cap == null ? 'Sınırsız' : e.cap; }
    function feeT(e) { return e.type === 'pratik' ? 'Ücretsiz' : money(e.fee); }
    function where(e) { return e.loc === 'out' ? 'Dış mekan' : e.room; }

    /* Liste */
    function kpi(l, v, s) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum">' + v + '</b><span class="sub">' + s + '</span></div>'; }
    function renderL() {
      var pub = E.filter(function (e) { return e.st === 'pub'; }), dr = E.filter(function (e) { return e.st === 'draft'; });
      var regs = sum(pub, function (e) { return act(e).length; }), dueN = sum(pub, function (e) { return due(e).length; }), dueT = sum(pub, function (e) { return sum(due(e), function (r) { return r.amt; }); });
      $$('ev-kpi').innerHTML = kpi('Yayında', pub.length, 'Kayıt alıyor') + kpi('Taslak', dr.length, 'Henüz yayınlanmadı') + kpi('Kayıtlı üye', regs, 'Yayındaki etkinliklerde') + kpi('Bekleyen ödeme', money(dueT), dueN + ' kayıt');
      var q = $$('ev-q').value.trim().toLocaleLowerCase('tr');
      var rows = E.filter(function (e) { return (flt === 'all' || e.st === flt) && e.t.toLocaleLowerCase('tr').indexOf(q) > -1; }).sort(function (a, b) { return a.d < b.d ? -1 : 1; });
      $$('ev-body').innerHTML = rows.map(function (e) {
        var n = act(e).length, b = ST[e.st];
        return '<tr tabindex="0" data-id="' + e.id + '"><td><span class="nm"><span>' + esc(e.t) + '</span><small>' + (e.type === 'pratik' ? 'Paketli Pratik' : 'Atölye') + '</small></span></td><td class="tnum">' + fdw(e.d) + '<span class="pk-sub-p">' + e.s + ' - ' + e.e + '</span></td><td>' + where(e) + '</td><td class="r tnum">' + n + ' / ' + capT(e) + '</td><td class="tnum">' + feeT(e) + '</td><td><span class="badge ' + b[0] + '">' + b[1] + '</span></td></tr>';
      }).join('') || emptyRow(6, 'etkinlik');
      $$('ev-cnt').textContent = rows.length + ' etkinlik';
    }
    $$('ev-q').addEventListener('input', renderL);
    $$('ev-f').addEventListener('click', function (e) { var b = e.target.closest('button[data-f]'); if (!b) return; flt = b.getAttribute('data-f'); $$('ev-f').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); renderL(); });
    function openE(id) { cur = id; tab = 'kat'; location.hash = '#etkinlik'; renderD(); }
    $$('ev-body').addEventListener('click', function (e) { var tr = e.target.closest('tr[data-id]'); if (tr) openE(+tr.getAttribute('data-id')); });
    $$('ev-body').addEventListener('keydown', function (e) { var tr = e.target.closest('tr[data-id]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openE(+tr.getAttribute('data-id')); } });

    /* Detay */
    function mkBadge(m) { return m === 'attended' ? '<span class="badge ok">Geldi</span>' : m === 'no_show' ? '<span class="badge bad">Gelmedi</span>' : '<span class="badge soft">' + 'Başlamadı' + '</span>'; }
    function attB(e, r) { var a = e.att, m = a.marks[r.n]; if (r.st !== 'ok') return '<span class="muted">-</span>'; if (!a.on) return '<span class="badge soft">Başlamadı</span>'; return m ? mkBadge(m) : '<span class="badge soft">İşaretlenmedi</span>'; }
    function payB(r) { return r.pay === 'free' ? '<span class="badge soft">Ücretsiz</span>' : r.pay === 'paid' ? '<span class="badge ok">Ödendi ' + money(r.amt) + '</span>' : '<span class="badge">Ödeme bekliyor ' + money(r.amt) + '</span>'; }
    function renderD() {
      var e = ev(cur), b = ST[e.st], n = act(e).length, a = e.att;
      $$('ed-t').textContent = e.t;
      $$('ed-b').innerHTML = '<span class="badge ' + b[0] + '">' + b[1] + '</span><span class="badge soft">' + (e.type === 'pratik' ? 'Paketli Pratik' : 'Atölye') + '</span>';
      var ac = '';
      if (e.st === 'draft') ac = '<button type="button" class="btn outline" id="ed-edit"><i data-i="pencil"></i>Düzenle</button><button type="button" class="btn" id="ed-pub">Yayınla</button>';
      else if (e.st === 'pub') ac = '<button type="button" class="btn danger" id="ed-cx"><i data-i="ban"></i>Etkinliği iptal et</button><button type="button" class="btn outline" id="ed-edit"><i data-i="pencil"></i>Düzenle</button><button type="button" class="btn" id="ed-done"' + (e.d > TODAY ? ' disabled title="Etkinlik günü gelince tamamlanır"' : '') + '>Etkinliği tamamla</button>';
      $$('ed-acts').innerHTML = ac;
      $$('ed-note').innerHTML = e.st === 'cancel' ? '<div class="card" style="margin-bottom:16px"><div class="card-c"><div class="ib-sent" style="border:0;padding:0"><i data-i="ban" style="color:var(--destructive)"></i><div><b style="font-weight:500">Etkinlik iptal edildi: ' + esc(e.why) + '</b><p class="muted" style="font-size:13px">Kayıtlar iptal oldu, ödenenler alacak olarak yazıldı. Etkinlik yeniden açılmaz.</p></div></div></div></div>' : e.st === 'draft' ? '<p class="note" style="margin-bottom:16px">Taslak. Üyeler yayınlanana kadar etkinliği göremez ve kayıt olamaz.</p>' : '';
      $$('ed-facts').innerHTML = [['Tarih', fdw(e.d) + ', ' + pd(e.d).getFullYear()], ['Saat', '<span class="tnum">' + e.s + ' - ' + e.e + '</span>'], ['Mekân', where(e)], ['Ücret', feeT(e) + (e.type === 'pratik' ? ', paketli' : '')]].map(function (f) { return '<div><span class="k">' + f[0] + '</span><b>' + f[1] + '</b></div>'; }).join('');
      $$('ed-n').textContent = n;
      $$('ed-ks').textContent = n + ' kayıtlı' + (e.reg.length - n ? ', ' + (e.reg.length - n) + ' iptal' : '');
      var can = e.st === 'pub', full = e.cap != null && n >= e.cap;
      $$('ed-radd').disabled = !can || full; $$('ed-radd').title = e.st === 'draft' ? 'Yayınlanınca kayıt alınır' : full ? 'Kontenjan dolu' : '';
      $$('ed-kb').innerHTML = e.reg.map(function (r) {
        var m = MEM[r.n] || { a: '?', pk: '-' }, off = r.st !== 'ok';
        return '<tr' + (off ? ' class="off"' : '') + '><td><span class="who"><span class="avatar sm">' + m.a + '</span><span class="nm"><span>' + r.n + '</span>' + (r.warn && !off ? '<small style="color:var(--destructive)">' + esc(r.warn) + '</small>' : '') + '</span></span></td><td class="muted">' + m.pk + '</td><td>' + (off ? '<span class="badge soft">İptal edildi</span>' : payB(r) + (r.m ? '<span class="pk-sub-p">' + r.m + '</span>' : '')) + '</td><td>' + attB(e, r) + '</td><td class="act">' + (!off && can && r.pay === 'due' ? '<button type="button" class="btn outline sm" data-rpay="' + esc(r.n) + '">Ödemeyi al</button> ' : '') + (!off && can ? '<button type="button" class="btn ghost sm" data-rc="' + esc(r.n) + '">Kaydı iptal et</button>' : '') + '</td></tr>';
      }).join('') || '<tr><td colspan="5" class="muted" style="padding:24px 0">' + (e.st === 'draft' ? 'Yayınlanınca kayıtlar burada görünür.' : 'Henüz kayıt yok.') + '</td></tr>';
      $$('ed-tabs').querySelectorAll('[role=tab]').forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-et') === tab)); });
      vD.querySelectorAll('[data-edp]').forEach(function (p) { p.hidden = p.getAttribute('data-edp') !== tab; });
      renderAside(e); renderA(e); swap(vD);
    }
    function renderAside(e) {
      var n = act(e).length, seats = '';
      if (e.cap != null) { seats = '<div class="seats" role="img" aria-label="' + e.cap + ' yerden ' + n + '\'i dolu">'; for (var k = 0; k < e.cap; k++) seats += '<i class="' + (k < n ? 'held' : 'free') + '"></i>'; seats += '</div><div class="legend"><span><i class="sw held"></i>Kayıtlı ' + n + '</span><span><i class="sw free"></i>Boş ' + Math.max(0, e.cap - n) + '</span></div>'; }
      var h = '<div class="card"><div class="card-h"><h2>Kontenjan</h2></div><div class="card-c"><p class="big tnum">' + n + '<span class="muted"> / ' + capT(e) + '</span></p><p class="muted" style="margin-bottom:12px">' + (e.cap == null ? 'Dış mekan, sınırsız kontenjan' : e.cap - n > 0 ? (e.cap - n) + ' yer boş' : 'Dolu') + '</p>' + seats + '<p class="hint" style="margin-top:12px">' + (e.loc === 'out' ? 'Dış mekanda oda sınırı yoktur.' : 'Etkinlik kontenjanı ' + e.room + ' oda sınırı (' + ROOMS[e.room] + ') ile sınırlıdır, ders kontenjanından ayrıdır.') + '</p></div></div>';
      h += '<div class="card"><div class="card-h"><h2>Görevliler</h2></div><div class="card-c" style="display:grid;gap:12px">' + e.duty.map(function (c) {
        var ok = e.dv[c] === 'ok', ready = e.att.closed && e.st === 'pub';
        return '<div style="display:flex;align-items:center;gap:12px"><span class="avatar sm">' + c.slice(0, 2).toUpperCase() + '</span><div style="flex:1;min-width:0"><b style="font-weight:500">' + esc(SHARED.coachFull ? SHARED.coachFull(c) : c) + '</b><p class="muted" style="font-size:13px">' + (ok ? 'Görev doğrulandı' : ready ? 'Doğrulama bekliyor' : 'Yoklama kapanınca doğrulanır') + '</p></div>' + (ok ? '<span class="badge ok">Doğrulandı</span>' : e.st === 'pub' ? '<button type="button" class="btn outline sm" data-dv="' + esc(c) + '"' + (ready ? '' : ' disabled') + '>Doğrula</button>' : '') + '</div>';
      }).join('') + '<p class="hint" style="margin:0">Etkinlik tamamlanınca, görevi doğrulanan eğitmenin hakedişi anlaşmasına göre Hakediş sayfasına yazılır.</p></div></div>';
      h += '<div class="card"><div class="card-h"><h2>Koşullar</h2></div><div class="card-c" style="display:grid;gap:8px">' + (e.type === 'pratik'
        ? '<p class="muted" style="font-size:13px">İzinli ürünler</p><div style="display:flex;gap:6px;flex-wrap:wrap">' + e.prods.map(function (p) { return '<span class="badge soft">' + p + '</span>'; }).join('') + '</div><p class="hint">Ücretsiz. Pratik ders hakkı tüketmez. Üyenin ürünü uygunluğunu kaybederse kayıt uyarı alır.</p>'
        : '<p class="muted" style="font-size:13px">Ücret</p><b class="tnum" style="font-weight:500">' + money(e.fee) + '</b><p class="muted" style="font-size:13px;margin-top:4px">Belge</p><b style="font-weight:500">' + (e.doc || 'Belge istenmez') + '</b>') + '</div></div>';
      $$('ed-aside').innerHTML = h;
    }
    $$('ed-tabs').addEventListener('click', function (x) { var b = x.target.closest('[data-et]'); if (b) { tab = b.getAttribute('data-et'); renderD(); } });
    window.addEventListener('hashchange', function () { if (location.hash === '#etkinlikler') renderL(); if (location.hash === '#etkinlik') renderD(); });

    /* Yoklama, fiilî başlangıç */
    function renderA(e) {
      var a = e.att, n = act(e), done = 0, miss = 0;
      $$('ed-plan').value = e.s;
      n.forEach(function (r) { var m = a.marks[r.n]; if (m === 'attended' || m === 'no_show') done++; else miss++; });
      var live = e.st === 'pub', today = e.d <= TODAY, locked = !live || a.closed && !a.fix;
      $$('ed-act').value = a._act != null ? a._act : (a.act || e.s); $$('ed-act').disabled = a.on && !a.fix || !live || !today; $$('ed-why').disabled = $$('ed-act').disabled; $$('ed-why').value = a._why != null ? a._why : a.why;
      var diff = $$('ed-act').value && $$('ed-act').value !== e.s;
      $$('ed-why-w').hidden = !(diff || a.why || a.fix);
      $$('ed-an').textContent = e.st === 'draft' ? 'Yayınlanınca yoklama açılır.' : e.st === 'cancel' ? 'Etkinlik iptal edildi.' : !today ? 'Yoklama etkinlik gününde (' + fd(e.d) + ') başlar.' : !a.on ? 'Fiilî başlangıcı yaz, sonra yoklamayı başlat.' : a.closed ? (a.fix ? 'Düzeltme açık, gerekçe zorunlu.' : 'Yoklama kapandı.') : 'Yoklama ' + a.act + '\'te başladı.';
      $$('ed-as').textContent = a.on ? 'Geldi ' + n.filter(function (r) { return a.marks[r.n] === 'attended'; }).length + ', gelmedi ' + n.filter(function (r) { return a.marks[r.n] === 'no_show'; }).length + ', işaretlenmemiş ' + miss : '';
      $$('ed-al').innerHTML = n.map(function (r) {
        var m = MEM[r.n] || { a: '?' }, s = a.marks[r.n], dis = !a.on || (a.closed && !a.fix) ? ' disabled' : '';
        return '<li><span class="who"><span class="avatar sm">' + m.a + '</span><span class="nm"><span>' + r.n + '</span>' + (r.warn ? '<small style="color:var(--destructive)">Uygunluk kaybı uyarısı</small>' : '') + '</span></span><div class="seg sm" role="group" aria-label="' + r.n + ' yoklama"><button type="button" class="ok" data-m="attended" data-n="' + esc(r.n) + '" aria-pressed="' + (s === 'attended') + '"' + dis + '>Geldi</button><button type="button" class="no" data-m="no_show" data-n="' + esc(r.n) + '" aria-pressed="' + (s === 'no_show') + '"' + dis + '>Gelmedi</button></div></li>';
      }).join('');
      var warnMark = n.filter(function (r) { return r.warn && a.marks[r.n] === 'attended'; })[0];
      $$('ed-ae').hidden = !warnMark; if (warnMark) $$('ed-ae').textContent = warnMark.n + ' için uygunluk uyarısı var. Geldi işaretlenebilir, ürün durumunu Üye profilinden kontrol et.';
      var needWhy = diff && !$$('ed-why').value.trim();
      $$('ed-astart').hidden = a.on || !live; $$('ed-astart').disabled = !today || !$$('ed-act').value || needWhy;
      $$('ed-aclose').hidden = !a.on || a.closed || !live; $$('ed-aclose').disabled = miss > 0 || n.length === 0;
      $$('ed-aedit').hidden = !(a.closed && !a.fix && live); $$('ed-acancel').hidden = $$('ed-asave').hidden = !a.fix;
      $$('ed-asave').disabled = !(a.fix && $$('ed-why').value.trim());
      $$('ed-ah').textContent = e.type === 'pratik' ? 'Pratik ders hakkı tüketmez. Yoklama yalnızca katılımı kaydeder.' : 'Atölye ücreti kayıtta alınır, yoklama ücreti değiştirmez.';
    }
    $$('ed-act').addEventListener('input', function () { var e = ev(cur); e.att._act = $$('ed-act').value; renderA(e); });
    $$('ed-why').addEventListener('input', function () { var e = ev(cur); e.att._why = $$('ed-why').value; renderA(e); });
    $$('ed-al').addEventListener('click', function (x) { var b = x.target.closest('button[data-m]'); if (!b || b.disabled) return; var e = ev(cur); e.att.marks[b.getAttribute('data-n')] = b.getAttribute('data-m'); renderD(); });
    $$('ed-astart').addEventListener('click', function () { var e = ev(cur); if ($$('ed-astart').disabled) return; e.att.on = true; e.att.act = $$('ed-act').value; e.att.why = $$('ed-why').value.trim(); e.att._act = e.att._why = null; renderD(); toast('Yoklama başladı, fiilî başlangıç ' + e.att.act + ' kaydedildi'); });
    $$('ed-aclose').addEventListener('click', function () { var e = ev(cur); e.att.closed = true; renderD(); toast('Yoklama kapatıldı'); if (SHARED.audit) SHARED.audit('Yoklama', 'Etkinlik yoklaması kapatıldı', e.t, 'ok', ''); });
    $$('ed-aedit').addEventListener('click', function () { var e = ev(cur); e.att.fix = true; e.att._snap = JSON.stringify([e.att.marks, e.att.act]); e.att._why = ''; e.att._act = e.att.act; renderD(); $$('ed-why').placeholder = 'Düzeltme gerekçesi'; });
    $$('ed-acancel').addEventListener('click', function () { var e = ev(cur), s = JSON.parse(e.att._snap); e.att.marks = s[0]; e.att.act = s[1]; e.att.fix = false; e.att._act = e.att._why = null; renderD(); });
    $$('ed-asave').addEventListener('click', function () { var e = ev(cur); if ($$('ed-asave').disabled) return; e.att.fix = false; e.att.act = $$('ed-act').value || e.att.act; e.att.why = $$('ed-why').value.trim(); e.att._act = e.att._why = null; renderD(); toast('Yoklama düzeltildi, gerekçe geçmişe yazıldı'); });

    /* Ortak onay penceresi */
    var D = null, dl = $$('ed-dlg'), dsc = $$('ed-dscrim'), dOp = null;
    function dChk() { var bad = D.block || (D.why && !$$('ed-dwhy').value.trim()) || (D.conf && !$$('ed-dconf').checked); $$('ed-dok').disabled = !!bad; }
    function dlg(o) {
      D = o; dOp = document.activeElement; $$('ed-dt').textContent = o.t; $$('ed-db').innerHTML = o.body; $$('ed-dwhy').value = ''; $$('ed-dconf').checked = false;
      $$('ed-dwhy-w').hidden = !o.why; $$('ed-dconf-w').hidden = !o.conf; if (o.conf) $$('ed-dconf-t').textContent = o.conf;
      $$('ed-dok').textContent = o.ok; $$('ed-dok').className = 'btn' + (o.danger ? ' danger' : ''); dChk(); dl.hidden = false; dsc.hidden = false; (o.why ? $$('ed-dwhy') : $$('ed-dok')).focus(); swap(dl);
    }
    function dClose() { dl.hidden = true; dsc.hidden = true; D = null; if (dOp) dOp.focus(); }
    $$('ed-dcancel').addEventListener('click', dClose); dsc.addEventListener('click', dClose);
    $$('ed-dwhy').addEventListener('input', dChk); $$('ed-dconf').addEventListener('change', dChk);
    $$('ed-dok').addEventListener('click', function () { if ($$('ed-dok').disabled || !D) return; var f = D.go, w = $$('ed-dwhy').value.trim(); dClose(); f(w); });
    function aff(rows) { return '<ul class="aff">' + rows.map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + r[1] + '</b></span>' + (r[2] ? '<span class="ch">' + r[2] + '</span>' : '') + '</li>'; }).join('') + '</ul>'; }

    vD.addEventListener('click', function (x) {
      var e = ev(cur), t;
      if ((t = x.target.closest('[data-rpay]'))) {
        var rp = e.reg.filter(function (q) { return q.n === t.getAttribute('data-rpay'); })[0];
        dlg({ t: 'Ödemeyi al', body: '<p class="muted" style="margin-bottom:12px"><b style="font-weight:500;color:var(--foreground)">' + esc(rp.n) + '</b> için ' + esc(e.t) + ' ücreti tahsil edilir.</p>' +
          '<div class="field" style="margin-bottom:12px"><label class="label" for="ed-pm">Ödeme yöntemi</label><select class="input" id="ed-pm"><option>Havale</option><option>Nakit</option><option>Kart</option></select></div>' +
          aff([['Tahsilat', money(rp.amt), 'Finans tahsilatlarına yazılır.'], ['Üye borcu', '−' + money(rp.amt), 'Üye kaydında açık borç düşer.'], ['Kayıt durumu', 'Ödeme bekliyor → Ödendi']]), ok: 'Ödemeyi al',
          go: function () { var m = $$('ed-pm') ? $$('ed-pm').value : 'Havale'; rp.pay = 'paid'; rp.m = m; SHARED.finEvent({ n: rp.n, title: e.t, a: rp.amt, how: 'collect', m: m }); renderD(); toast(rp.n + ' ödemesi alındı, ' + money(rp.amt)); } });
        return;
      }
      if ((t = x.target.closest('[data-rc]'))) {
        var r = e.reg.filter(function (q) { return q.n === t.getAttribute('data-rc'); })[0], n = act(e).length;
        dlg({ t: 'Kaydı iptal et', body: '<p class="muted" style="margin-bottom:12px"><b style="font-weight:500;color:var(--foreground)">' + r.n + '</b> için ' + esc(e.t) + ' kaydı iptal edilir.</p>' + aff([['Kontenjan', n + ' → ' + (n - 1), e.cap == null ? 'Sınırsız etkinlik.' : 'Boşalan yer yeni kayıta açılır.'], r.pay === 'paid' ? ['Ödeme', money(r.amt) + ' ödenmişti', 'Alacak olarak üyenin hesabına yazılır. İade Finans üzerinden yapılır.'] : r.pay === 'due' ? ['Ödeme', money(r.amt) + ' bekliyordu', 'Borç kaydı silinir.'] : ['Hak', 'Değişmez', 'Pratik ders hakkı tüketmez.']]), why: true, ok: 'Kaydı iptal et', danger: true,
          go: function (w) { if (r.pay === 'paid' || r.pay === 'due') SHARED.finEvent({ n: r.n, title: e.t, a: r.amt, how: 'cancel-' + r.pay }); r.st = 'cancel'; r.why = w; renderD(); toast(r.n + ' kaydı iptal edildi'); } });
      } else if ((t = x.target.closest('[data-dv]'))) { var c = t.getAttribute('data-dv'); e.dv[c] = 'ok'; if (SHARED.audit) SHARED.audit('Etkinlikler', 'Görev doğrulandı', e.t, 'ok', c); renderD(); toast(c + ' görevi doğrulandı'); }
      else if (x.target.closest('#ed-edit')) openEd(e);
      else if (x.target.closest('#ed-pub')) {
        var v = val(e, true), ok = !v.err;
        dlg({ t: 'Etkinliği yayınla', body: '<p class="muted" style="margin-bottom:12px">Yayınlanınca üyeler ' + (e.type === 'pratik' ? 'izinli ürünüyle' : 'üye panelinden') + ' kayıt olabilir.</p>' + aff([['Mekân ve saat', fdw(e.d) + ' ' + e.s, v.err ? v.err : 'Çakışma yok'], ['Kontenjan', capT(e), e.loc === 'out' ? 'Dış mekan, oda sınırı yok.' : ''], ['Ücret', feeT(e), e.type === 'pratik' ? 'Sıfır ücret, izinli ürün: ' + e.prods.join(', ') : '']]), ok: 'Yayınla', block: !ok,
          go: function () { e.st = 'pub'; if (SHARED.audit) SHARED.audit('Etkinlikler', 'Etkinlik yayınlandı', e.t, 'ok', ''); renderD(); toast('Etkinlik yayınlandı'); } });
      } else if (x.target.closest('#ed-cx')) {
        var A = act(e), paid = sum(A.filter(function (r) { return r.pay === 'paid'; }), function (r) { return r.amt; }), dd = sum(due(e), function (r) { return r.amt; });
        dlg({ t: 'Etkinliği iptal et', body: '<p class="muted" style="margin-bottom:12px">İptal geri alınamaz. Etki aşağıdadır.</p>' + aff([['Kayıtlar', A.length + ' kayıt iptal olur', 'Üyelere bildirim gider.'], e.type === 'pratik' ? ['Hak', 'Değişmez', 'Pratik ders hakkı tüketmez.'] : ['Ödenen', money(paid), paid ? 'Alacak olarak üye hesaplarına yazılır, iade Finans üzerinden yapılır.' : 'Ödenen tutar yok.'], ['Bekleyen ödeme', money(dd), dd ? 'Borç kayıtları silinir.' : 'Yok']]), why: true, conf: 'Etkinliği iptal etmek istiyorum', ok: 'Etkinliği iptal et', danger: true,
          go: function (w) { e.st = 'cancel'; e.why = w; A.forEach(function (r) { if (r.pay === 'paid' || r.pay === 'due') SHARED.finEvent({ n: r.n, title: e.t, a: r.amt, how: 'cancel-' + r.pay }); r.st = 'cancel'; }); if (SHARED.audit) SHARED.audit('Etkinlikler', 'Etkinlik iptal edildi', e.t, 'ok', w || ''); renderD(); toast('Etkinlik iptal edildi'); } });
      } else if (x.target.closest('#ed-done')) {
        var dn = due(e).length, dvOk = e.duty.every(function (c) { return e.dv[c] === 'ok'; }), ck = [['Yoklama kapandı', e.att.closed], ['Görevler doğrulandı', dvOk], ['Bekleyen ödeme yok', dn === 0]];
        dlg({ t: 'Etkinliği tamamla', body: '<p class="muted" style="margin-bottom:12px">Tamamlanan etkinlik düzenlenemez.</p><ul class="aff">' + ck.map(function (k) { return '<li><span class="row-l"><span>' + k[0] + '</span><b>' + (k[1] ? 'Tamam' : (k[0] === 'Bekleyen ödeme yok' ? dn + ' kayıtta ödeme bekliyor' : 'Eksik')) + '</b></span></li>'; }).join('') + '</ul>', ok: 'Etkinliği tamamla', block: ck.some(function (k) { return !k[1]; }),
          go: function () { e.st = 'done'; if (SHARED.audit) SHARED.audit('Etkinlikler', 'Etkinlik tamamlandı', e.t, 'ok', ''); renderD(); toast('Etkinlik tamamlandı'); } });
      }
    });

    /* Kayıt çekmecesi: seç → ödeme hazırla → kesin onay */
    var rSh = $$('er-sheet'), rSc = $$('er-scrim'), rOp = null, rs = { step: 1, who: null, how: 'paid', m: 'Havale', ref: '' };
    function eligible(e, n) {
      var m = MEM[n]; if (m.bad) return m.bad;
      if (e.type === 'pratik' && e.prods.indexOf(m.pk) < 0) return 'Bu Pratik için izinli ürün yok. Üyenin hakkı: ' + m.pk + '.';
      var eds = e.doc && SHARED.evDocState ? SHARED.evDocState(n, e.doc) : null;
      if (e.doc && (eds === null ? !m.doc : !eds)) return 'Belge onayı yok: ' + e.doc + '. Üye kabul etmeli.';
      return '';
    }
    function rSteps(e) { return e.type === 'pratik' || e.fee === 0 ? [1, 3] : [1, 2, 3]; }
    function rDraw() {
      var e = ev(cur), st = rSteps(e), i = st.indexOf(rs.step) + 1;
      $$('er-step').textContent = 'Adım ' + i + ' / ' + st.length + ' · ' + (rs.step === 1 ? 'Üye seç' : rs.step === 2 ? 'Ödeme hazırlığı' : 'Kesin onay');
      $$('er-p1').hidden = rs.step !== 1; $$('er-p2').hidden = rs.step !== 2; $$('er-p3').hidden = rs.step !== 3; $$('er-p2').style.display = rs.step === 2 ? 'grid' : 'none'; $$('er-p3').style.display = rs.step === 3 ? 'grid' : 'none';
      var last = rs.step === st[st.length - 1];
      $$('er-next').textContent = rs.step === 1 ? 'Devam' : rs.step === 2 ? 'Ödemeyi hazırla' : 'Kaydı oluştur'; $$('er-back').textContent = rs.step === 1 ? 'Vazgeç' : 'Geri';
      if (rs.step === 1) {
        var c = $$('er-list').querySelector('input:checked'); rs.who = c ? c.value : null; var eff = $$('er-eff');
        $$('er-next').disabled = !rs.who; eff.hidden = !rs.who;
        if (rs.who) { var n = act(e).length, m = MEM[rs.who]; eff.querySelector('ul').innerHTML = [['Kontenjan', (n + 1) + ' / ' + capT(e), e.cap != null && n + 1 === e.cap ? 'Son yer. Kayıttan sonra etkinlik dolar.' : ''], e.type === 'pratik' ? ['Uygunluk', m.pk, 'İzinli ürün. Ders hakkı tüketilmez.'] : ['Ücret', money(e.fee), 'Sonraki adımda ödeme hazırlanır.'], e.doc ? ['Belge', 'Kabul edilmiş', e.doc] : null].filter(Boolean).map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + r[1] + '</b></span>' + (r[2] ? '<span class="ch">' + r[2] + '</span>' : '') + '</li>'; }).join(''); }
      } else if (rs.step === 2) {
        $$('er-items').innerHTML = '<li><span class="row-l"><span>Etkinlik ücreti</span><b class="tnum">' + money(e.fee) + '</b></span></li><li><span class="row-l"><span>İndirim</span><b>Yok</b></span><span class="ch">Etkinlik kaydında indirim uygulanmaz.</span></li><li><span class="row-l"><span>Toplam</span><b class="tnum">' + money(e.fee) + '</b></span></li>';
        $$('er-m-w').hidden = rs.how !== 'paid'; $$('er-how-h').textContent = rs.how === 'paid' ? 'Tutar tahsilat kaydı olarak yazılır.' : 'Üyenin hesabına ' + money(e.fee) + ' borç yazılır. Etkinlik tamamlanmadan tahsil edilmeli.'; $$('er-next').disabled = false;
      } else {
        $$('er-sum').innerHTML = [['Üye', rs.who, MEM[rs.who].pk], ['Etkinlik', esc(e.t), fdw(e.d) + ' · ' + e.s], ['Kontenjan', (act(e).length + 1) + ' / ' + capT(e), ''], e.type === 'pratik' ? ['Hak', 'Tüketilmez', 'Paketli Pratik, sıfır ücret.'] : ['Ödeme', money(e.fee) + (rs.how === 'paid' ? ' · ' + rs.m : ' · sonra'), rs.how === 'paid' ? 'Hazırlandı: ' + rs.ref : 'Borç olarak yazılır.']].map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + r[1] + '</b></span>' + (r[2] ? '<span class="ch">' + r[2] + '</span>' : '') + '</li>'; }).join('');
        $$('er-next').disabled = !$$('er-conf').checked;
      }
    }
    function rOpen() {
      var e = ev(cur); rOp = document.activeElement; rs = { step: 1, who: null, how: 'paid', m: 'Havale', ref: '' };
      $$('er-sub').textContent = e.t + ', ' + fdw(e.d) + '. Kayıt önce önizlenir, sonra ayrıca onaylanır.'; $$('er-conf').checked = false;
      $$('er-list').innerHTML = '<legend class="label">Üye</legend>' + Object.keys(MEM).filter(function (n) { return !act(e).some(function (r) { return r.n === n; }); }).map(function (n) {
        var b = eligible(e, n), m = MEM[n]; return '<label class="opt' + (b ? ' ap-off' : '') + '"><input type="radio" name="er" value="' + n + '"' + (b ? ' disabled' : '') + '><span><b>' + n + '</b><small>' + m.pk + '</small>' + (b ? '<small style="color:var(--destructive)">' + b + '</small>' : '') + '</span></label>';
      }).join('');
      $$('er-how').querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === 0)); }); $$('er-m').querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === 0)); });
      rDraw(); rSh.hidden = false; rSc.hidden = false; $$('er-x').focus();
    }
    function rClose() { rSh.hidden = true; rSc.hidden = true; if (rOp) rOp.focus(); }
    $$('er-list').addEventListener('change', rDraw); $$('er-conf').addEventListener('change', rDraw);
    $$('er-how').addEventListener('click', function (x) { var b = x.target.closest('button'); if (!b) return; rs.how = b.getAttribute('data-v'); $$('er-how').querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', String(y === b)); }); rDraw(); });
    $$('er-m').addEventListener('click', function (x) { var b = x.target.closest('button'); if (!b) return; rs.m = b.getAttribute('data-v'); $$('er-m').querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', String(y === b)); }); });
    $$('er-back').addEventListener('click', function () { var st = rSteps(ev(cur)), i = st.indexOf(rs.step); if (i === 0) rClose(); else { rs.step = st[i - 1]; rDraw(); } });
    $$('er-next').addEventListener('click', function () {
      if ($$('er-next').disabled) return; var e = ev(cur), st = rSteps(e), i = st.indexOf(rs.step);
      if (rs.step === 2) rs.ref = 'ETK-' + e.id + '-' + (400 + e.reg.length + 12);
      if (rs.step !== 3) { rs.step = st[i + 1]; rDraw(); return; }
      e.reg.push(R(rs.who, e.type === 'pratik' || e.fee === 0 ? 'free' : rs.how, e.fee, { m: rs.how === 'paid' && e.type !== 'pratik' ? rs.m : '' }));
      if (e.type !== 'pratik' && e.fee > 0) SHARED.finEvent({ n: rs.who, title: e.t, a: e.fee, how: rs.how, m: rs.m });
      rClose(); renderD(); toast(rs.who + ' kaydedildi' + (e.type === 'pratik' ? '' : rs.how === 'paid' ? ', ödeme alındı' : ', ödeme bekliyor'));
    });
    $$('er-x').addEventListener('click', rClose); rSc.addEventListener('click', rClose); $$('ed-radd').addEventListener('click', rOpen);

    /* Ekle / düzenle çekmecesi */
    var eSh = $$('ev-sheet'), eSc = $$('ev-scrim'), eOp = null, edit = null, typ = 'atolye', loc = 'in';
    function segSet(id, v) { $$(id).querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === v)); }); }
    function numv(id) { return Math.round(+$$(id).value.replace(/\D/g, '')) || 0; }
    function draft() {
      return { t: $$('ev-t').value.trim(), type: typ, d: $$('ev-d').value, s: $$('ev-s').value, e: $$('ev-e').value, loc: loc, room: loc === 'in' ? $$('ev-room').value : '', cap: loc === 'out' && $$('ev-unl').checked ? null : numv('ev-cap'), fee: typ === 'pratik' ? 0 : numv('ev-fee'), prods: Array.prototype.map.call($$('ev-prods-w').querySelectorAll('input:checked'), function (i) { return i.value; }), duty: Array.prototype.map.call($$('ev-duty').querySelectorAll('input:checked'), function (i) { return i.value; }), doc: typ === 'atolye' ? $$('ev-doc').value : '' };
    }
    function conflict(d, id) {
      if (d.loc === 'out' || !d.d || !d.s || !d.e) return '';
      var i = wdi(d.d), a = tm(d.s), b = tm(d.e), hit = '';
      (SHARED.cal || []).forEach(function (c) { if (!c.once && !c.from && c.d === i && c.r === d.room && a < c.s + c.l && c.s < b) hit = c.t + ' dersi ' + d.room + ' salonunda ' + ('0' + Math.floor(c.s / 60)).slice(-2) + ':' + ('0' + c.s % 60).slice(-2) + ' - ' + ('0' + Math.floor((c.s + c.l) / 60)).slice(-2) + ':' + ('0' + (c.s + c.l) % 60).slice(-2) + ' arasında var.'; });
      E.forEach(function (o) { if (o.id !== id && o.st !== 'cancel' && o.d === d.d && o.room === d.room && a < tm(o.e) && tm(o.s) < b) hit = o.t + ' etkinliği aynı salonda aynı saatte.'; });
      return hit;
    }
    function val(d, pub) {
      if (pub) { var o = d; d = { t: o.t, type: o.type, d: o.d, s: o.s, e: o.e, loc: o.loc, room: o.room, cap: o.cap, fee: o.fee, prods: o.prods, duty: o.duty, doc: o.doc }; edit = o; var r = chk(d); edit = null; return r; }
      return chk(d);
    }
    function chk(d) {
      var err = '', reg = edit ? act(edit).length : 0, cf = conflict(d, edit ? edit.id : 0);
      if (!d.t) err = 'Başlık yaz.'; else if (!d.d || d.d < TODAY) err = 'Tarih bugünden önce olamaz.'; else if (!d.s || !d.e || tm(d.e) <= tm(d.s)) err = 'Bitiş saati başlangıçtan sonra olmalı.';
      else if (cf) err = 'Çakışma: ' + cf;
      else if (d.cap != null && !(d.cap > 0)) err = 'Kontenjan yaz.'; else if (d.loc === 'in' && d.cap > ROOMS[d.room]) err = d.room + ' oda sınırı ' + ROOMS[d.room] + '. Daha çok kişi için dış mekan seç.'; else if (d.cap != null && d.cap < reg) err = 'Kayıtlı ' + reg + ' üye var, kontenjan bunun altına inemez.';
      else if (d.type === 'atolye' && !(d.fee > 0)) err = 'Atölye ücreti yaz. Ücretsiz etkinlik için Paketli Pratik seç.'; else if (d.type === 'pratik' && !d.prods.length) err = 'Pratik için en az bir izinli ürün seç.'; else if (!d.duty.length) err = 'En az bir görevli eğitmen seç.';
      return { err: err, cf: cf };
    }
    function eCheck() {
      var d = draft(), v = chk(d), rows = [];
      $$('ev-type-h').textContent = typ === 'pratik' ? 'Ücretsiz. Ürünü uygun üyeler kayıt olur, ders hakkı tüketilmez.' : 'Ücretli. Kayıtta ödeme hazırlanır ve ayrıca onaylanır.';
      $$('ev-room-w').hidden = loc === 'out'; $$('ev-unl-w').hidden = loc !== 'out'; $$('ev-cap').disabled = loc === 'out' && $$('ev-unl').checked;
      $$('ev-cap-h').textContent = loc === 'in' ? 'Oda sınırı ' + ROOMS[$$('ev-room').value] : $$('ev-unl').checked ? 'Sınırsız' : 'Dış mekanda oda sınırı yok';
      $$('ev-fee-w').hidden = typ === 'pratik'; $$('ev-doc-w').hidden = typ === 'pratik'; $$('ev-prods-w').hidden = typ !== 'pratik';
      rows.push(['Kapasite', d.cap == null ? 'Sınırsız' : d.cap + (d.loc === 'in' && ROOMS[d.room] ? ' / oda ' + ROOMS[d.room] : ''), 'Ders kontenjanından ayrıdır.']);
      rows.push(['Çakışma', v.cf ? 'Var' : 'Yok', v.cf ? v.cf : d.loc === 'out' ? 'Dış mekanda salon çakışması aranmaz.' : 'Ders programı ve diğer etkinliklerle kontrol edildi.']);
      rows.push(['Ücret', typ === 'pratik' ? 'Sıfır' : d.fee ? money(d.fee) : '-', typ === 'pratik' ? 'Hak uygunluğuna bakılır.' : 'Yalnız yeni kayıtlara uygulanır.']);
      if (edit && edit.st === 'pub' && act(edit).length) { var ch = edit.d !== d.d || edit.s !== d.s || edit.room !== d.room; rows.push(['Kayıtlı üyeler', act(edit).length + ' üye', ch ? 'Tarih, saat veya salon değişti. Üyelere bildirim gider.' : 'Değişiklik üyeleri etkilemez.']); }
      $$('ev-eff').innerHTML = rows.map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + esc(r[1]) + '</b></span><span class="ch">' + esc(r[2]) + '</span></li>'; }).join('');
      var er = $$('ev-err'); er.hidden = !v.err; er.querySelector('span').textContent = v.err; $$('ev-save').disabled = !!v.err;
    }
    function eFill(d) {
      $$('ev-t').value = d.t; typ = d.type; loc = d.loc; segSet('ev-type', typ); segSet('ev-loc', loc); $$('ev-d').value = d.d; $$('ev-s').value = d.s; $$('ev-e').value = d.e; $$('ev-room').value = d.room || 'Salon A';
      $$('ev-unl').checked = d.cap == null && d.loc === 'out'; $$('ev-cap').value = d.cap == null ? '' : d.cap; $$('ev-fee').value = d.fee || ''; $$('ev-doc').value = d.doc || '';
      $$('ev-prods-w').innerHTML = '<legend class="label">Katılabilen ürünler</legend>' + PRODS.map(function (p) { return '<label class="opt"><input type="checkbox" value="' + p + '"' + (d.prods.indexOf(p) > -1 ? ' checked' : '') + '><span><b>' + p + '</b></span></label>'; }).join('');
      $$('ev-duty').innerHTML = '<legend class="label">Görevli eğitmenler</legend>' + ['Elif K.', 'Mert A.', 'Kaan S.', 'Ceren B.', 'Deniz Y.'].map(function (c) { return '<label class="opt"><input type="checkbox" value="' + c + '"' + (d.duty.indexOf(c) > -1 ? ' checked' : '') + '><span><b>' + (SHARED.coachFull ? SHARED.coachFull(c) : c) + '</b></span></label>'; }).join('');
    }
    function eOpen(e) {
      eOp = document.activeElement; edit = e || null;
      $$('ev-title').textContent = e ? 'Etkinliği düzenle' : 'Etkinlik ekle'; $$('ev-sub').textContent = e ? e.t : 'Taslak olarak kaydedilir. Yayın ayrı bir adımdır.'; $$('ev-save').textContent = e && e.st === 'pub' ? 'Değişiklikleri kaydet' : 'Taslak kaydet';
      eFill(e || { t: '', type: 'atolye', loc: 'in', d: '2026-11-28', s: '14:00', e: '17:00', room: 'Salon A', cap: 16, fee: 450, prods: [], duty: [], doc: '' });
      eCheck(); eSh.hidden = false; eSc.hidden = false; $$('ev-t').focus(); swap(eSh);
    }
    function openEd(e) { eOpen(e); }
    function eClose() { eSh.hidden = true; eSc.hidden = true; if (eOp) eOp.focus(); }
    $$('ev-add').addEventListener('click', function () { eOpen(null); });
    $$('ev-x').addEventListener('click', eClose); $$('ev-cancel').addEventListener('click', eClose); eSc.addEventListener('click', eClose);
    $$('ev-form').addEventListener('input', eCheck); $$('ev-form').addEventListener('change', eCheck); $$('ev-form').addEventListener('submit', function (x) { x.preventDefault(); });
    $$('ev-type').addEventListener('click', function (x) { var b = x.target.closest('button'); if (!b) return; typ = b.getAttribute('data-v'); segSet('ev-type', typ); if (typ === 'pratik' && !$$('ev-prods-w').querySelector('input:checked')) { var f = $$('ev-prods-w').querySelector('input'); if (f) f.checked = true; } eCheck(); });
    $$('ev-loc').addEventListener('click', function (x) { var b = x.target.closest('button'); if (!b) return; loc = b.getAttribute('data-v'); segSet('ev-loc', loc); eCheck(); });
    $$('ev-save').addEventListener('click', function () {
      if ($$('ev-save').disabled) return; var d = draft();
      if (edit) { for (var k in d) edit[k] = d[k]; cur = edit.id; eClose(); renderL(); renderD(); toast('Etkinlik güncellendi'); }
      else { var n = { id: eid++, st: 'draft', reg: [], att: { on: false, act: '', why: '', marks: {}, closed: false, fix: false }, dv: {} }; for (var k2 in d) n[k2] = d[k2]; n.duty.forEach(function (c) { n.dv[c] = 'wait'; }); E.push(n); cur = n.id; eClose(); renderL(); toast('Taslak kaydedildi'); openE(n.id); }
    });
    document.addEventListener('keydown', function (x) { if (x.key !== 'Escape') return; if (!dl.hidden) dClose(); else if (!rSh.hidden) rClose(); else if (!eSh.hidden) eClose(); });
    SHARED.ev = { E: E, open: openE, unpay: function (title, who, amt) {
      var e = E.filter(function (x) { return x.t === title; })[0], r = e && e.reg.filter(function (x) { return x.n === who && x.pay === 'paid' && x.st !== 'cancel'; })[0]; if (!r) return false;
      r.pay = 'due'; r.m = ''; var m = SHARED.stu().filter(function (x) { return x.n === who; })[0]; if (m) m.debt = (m.debt || 0) + (amt || r.amt);
      if (cur === e.id && !vD.hidden) renderD(); return true;
    } };
    /* Mevcut ücretli etkinlik kayıtlarını Finans ve üye kayıtlarına bir kez işle */
    E.forEach(function (e) { if (e.type === 'pratik' || e.st === 'cancel' || !e.fee) return; e.reg.forEach(function (r) { if ((r.pay === 'paid' || r.pay === 'due') && r.st !== 'cancel') SHARED.finEvent({ n: r.n, title: e.t, a: r.amt, how: r.pay, m: r.m, day: 33 }); }); });
    renderL(); renderD(); swap(vL); swap(eSh); swap(rSh);
  })();

  
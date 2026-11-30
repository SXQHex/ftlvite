/* ---------- Platform operatörü (C6): SaaS operatörü konsolu. Müşteri ekranı değildir. Kurgusal veri ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var root = $$('op-root'); if (!root) return;
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function tl(n) { return '₺' + Math.abs(n).toLocaleString('tr-TR'); }
    function aud(a, o, d) { if (SHARED.audit) SHARED.audit('Platform', a, o, 'ok', d || '', '', WHO === 'd' ? 'Destek: Burak S.' : 'Platform: Selma O.'); LOG.unshift({ t: '4 Kas 14:20', who: WHO === 'x' ? 'Müşteri Sahibi' : WHO === 'd' ? 'Destek: Burak S.' : 'Platform: Selma O.', a: a, o: o, d: d || '' }); if (LOG.length > 30) LOG.pop(); }
    var WHO = 'p', VAL = null, FRESH = false, tab = 'org', LOG = [], seq = 5, det = 0;
    var ORGS = [
      { id: 1, n: 'Ritim Dans Stüdyosu', plan: 'İşletme', st: 'Aktif', own: 'Ayşe Yılmaz', mem: 154, end: '1 Ara', gr: 0 },
      { id: 2, n: 'Mavi Salsa', plan: 'Stüdyo', st: 'Süre aşımı', own: 'Deniz Tunç', mem: 82, end: '30 Eki', gr: 0 },
      { id: 3, n: 'Nefes Pilates', plan: 'Başlangıç', st: 'Aktif', own: 'Gül Aydın', mem: 41, end: '12 Ara', gr: 0 },
      { id: 4, n: 'Kuzey Tango', plan: 'Stüdyo', st: 'Süre aşımı', own: 'Emre Sönmez', mem: 63, end: '2 Kas', gr: 0 }
    ];
    var PAY = [
      { id: 1, o: 2, amt: 2400, ref: 'HV-88231', per: 'Kasım 2026', st: 'wait', note: '' },
      { id: 2, o: 3, amt: 900, ref: 'HV-88190', per: 'Kasım 2026', st: 'ok', note: 'Banka kaydıyla eşleşti' },
      { id: 3, o: 4, amt: 2400, ref: 'HV-88305', per: 'Kasım 2026', st: 'wait', note: '' }
    ];
    var PO = [{ n: 'Selma Oral', e: 'selma@platform.test' }, { n: 'Kaan Demir', e: 'kaan@platform.test' }];
    var INVS = [{ id: 1, o: 1, no: 'RD-2026-0114', d: '1 Kas 2026', ext: 'pdf', kb: 84, st: 'pub' }, { id: 2, o: 1, no: 'RD-2026-0098', d: '1 Eki 2026', ext: 'pdf', kb: 82, st: 'pub' }, { id: 3, o: 1, no: 'RD-2026-0081', d: '1 Eyl 2026', ext: 'pdf', kb: 82, st: 'pub' }], ivSeq = 4, PRE = 0;
    var SETUPS = [{ id: 1, n: 'Kaya Dans Atölyesi', e: 'deniz@ornek.test', c: 'Kadıköy', st: 'open' }, { id: 2, n: 'Pera Latin Dans', e: 'gizem@ornek.test', c: 'Beyoğlu', st: 'open' }], suSeq = 3;
    var VERIFIED = { 'selma@platform.test': 'Selma Oral', 'kaan@platform.test': 'Kaan Demir', 'burak@platform.test': 'Burak Sönmez', 'deniz@ornek.test': 'Deniz Kaya', 'gizem@ornek.test': 'Gizem Aras', 'ayse@ornek.test': 'Ayşe Yılmaz' };
    SHARED.invOf = function (oid) { return INVS.filter(function (i) { return i.o === oid && i.st === 'pub'; }); };
    SHARED.setupAdd = function (n, e, c) { if (SETUPS.some(function (x) { return x.e === e && x.n === n; })) return; SETUPS.push({ id: suSeq++, n: n, e: e, c: c || '', st: 'open' }); VERIFIED[e] = VERIFIED[e] || n; };
    function sum8(t) { var h = 7; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return ('00000000' + h.toString(16)).slice(-8); }
    function trD(iso) { var q = iso.split('-'); return (+q[2]) + ' ' + ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'][+q[1] - 1] + ' ' + q[0]; }
    SHARED.saasSubmit = function (amt, ref) { PAY.unshift({ id: seq++, o: 1, amt: amt, ref: ref, per: 'Aralık 2026', st: 'wait', note: '', mine: true }); if (tab === 'pay' || true) { } };
    function oOf(id) { return ORGS.filter(function (o) { return o.id === id; })[0]; }
    function pOf(id) { return PAY.filter(function (p) { return p.id === id; })[0]; }
    function can(lv) { return WHO === 'p' || (WHO === 'd' && lv === 'd'); }
    function form(t, body, val, ok, fn, danger) { VAL = val; SHARED.dlg({ t: t, b: body, ok: ok, dis: true, danger: danger, fn: function () { VAL = null; fn(); } }); }
    function chk() { if (VAL && $$('tm-dok') && $$('op-q')) $$('tm-dok').disabled = !VAL(); }
    $$('tm-dlg').addEventListener('input', chk); $$('tm-dlg').addEventListener('change', chk);
    function deny(t, b) { SHARED.dlg({ t: t, b: '<p class="muted">' + b + '</p>' }); }
    function fresh(ok) { if (FRESH) { ok(); return; } form('Parolanı doğrula', '<input type="hidden" id="op-q"><p class="muted">Platform sahibi işlemleri için yakın zamanda doğrulama gerekir.</p><div class="field"><label class="label" for="op-pw">Parola</label><input class="input" id="op-pw" type="password" autocomplete="off"></div>', function () { return $$('op-pw').value.length >= 6; }, 'Doğrula', function () { FRESH = true; ok(); }); }
    function addDays(n) { var d = new Date(2026, 10, 4 + n); return d.getDate() + ' ' + ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'][d.getMonth()]; }
    var STB = { 'Aktif': 'soft', 'Süre aşımı': 'bad', 'Ek süre': '', 'Davet bekliyor': '', 'Askıda': 'bad' };
    function R(name) {
      if (name) tab = { 'o-organizasyonlar': 'org', 'o-odemeler': 'pay', 'o-sahipler': 'own' }[name] || 'org';
      var h = '<div class="pvbar" role="note"><span>Önizleme: platform operatörü konsolu. Müşteri değil SaaS operatörü içindir. Veriler kurgusal.</span><span style="display:flex;gap:8px;align-items:center"><select class="select" id="op-w" aria-label="Operatör kimliği" style="width:14rem;height:32px"><option value="p"' + (WHO === 'p' ? ' selected' : '') + '>Platform sahibi: Selma O.</option><option value="d"' + (WHO === 'd' ? ' selected' : '') + '>Destek: Burak S.</option><option value="x"' + (WHO === 'x' ? ' selected' : '') + '>Müşteri Sahibi (yetkisiz)</option></select><button type="button" class="btn outline sm" id="op-back">Yönetime dön</button></span></div>';
      if (WHO === 'x') { root.innerHTML = h + '<div class="op-w" style="padding:48px 16px;max-width:36rem;margin:0 auto"><h1 style="font-size:20px;font-weight:500">Bu sayfaya erişimin yok</h1><p class="muted">Platform konsolu yalnızca SaaS operatör ekibine açıktır. Organizasyon Sahibi veya yöneticisi olmak bu erişimi vermez.</p></div>'; wire(); return; }
      h += '<div class="op-w" style="max-width:72rem;margin:0 auto;padding:20px 16px;display:grid;gap:16px;grid-template-columns:minmax(0,1fr)"><div><h1 style="font-size:20px;font-weight:500;margin:0">Platform konsolu</h1><p class="muted" style="margin:2px 0 0;font-size:13px">Organizasyonlar, SaaS ödemeleri ve platform sahipleri.</p></div>';
      h += '<div class="tabs" role="tablist" aria-label="Platform bölümleri" style="max-width:100%;overflow-x:auto;justify-self:start">' + [['org', 'Organizasyonlar'], ['pay', 'Ödemeler'], ['own', 'Platform sahipleri']].map(function (t) { return '<button type="button" role="tab" data-ot="' + t[0] + '" aria-selected="' + (tab === t[0]) + '">' + t[1] + (t[0] === 'pay' ? '<span class="pill-n tnum">' + PAY.filter(function (p) { return p.st === 'wait'; }).length + '</span>' : '') + '</button>'; }).join('') + '</div>';
      if (tab === 'org') h += det ? detR() : orgR(); else if (tab === 'pay') h += payR(); else h += ownR();
      h += '<div class="card"><div class="card-h"><h2>Operatör işlem kaydı</h2><p>Bu oturumdaki platform işlemleri.</p></div><div class="card-c"><ul class="aff" id="op-log">' + (LOG.map(function (l) { return '<li><span class="row-l"><span>' + esc(l.a) + ' · ' + esc(l.o) + '</span><b class="tnum">' + l.t + '</b></span><span class="ch">' + esc(l.who) + (l.d ? ': ' + esc(l.d) : '') + '</span></li>'; }).join('') || '<li><span class="ch">Henüz işlem yok.</span></li>') + '</ul></div></div></div>';
      root.innerHTML = h; if (typeof swap === 'function') swap(root); wire();
    }
    function queueCard() {
      var q = SETUPS.filter(function (x) { return x.st === 'open'; });
      return '<div class="card"><div class="card-h"><h2>Kurulum kuyruğu</h2><p>Kayıt olup stüdyo kurulumunu açan hesaplar. Kaydı seçip organizasyonu oluştur.</p></div><div class="card-c"><ul class="aff" id="op-queue">' + (q.map(function (x) { return '<li><span class="row-l"><span>' + esc(x.n) + (x.c ? ' · ' + esc(x.c) : '') + '</span><b>' + esc(x.e) + '</b></span><button type="button" class="btn outline sm" data-su="' + x.id + '">Organizasyon oluştur</button></li>'; }).join('') || '<li><span class="ch">Bekleyen kurulum kaydı yok.</span></li>') + '</ul></div></div>';
    }
    function invCard(o) {
      var L = INVS.filter(function (i) { return i.o === o.id; });
      return '<div class="card"><div class="toolbar"><div style="margin-right:auto"><h2>Faturalar</h2><p class="muted" style="font-size:13px">Elle yüklenen platform faturaları. Yayınlanınca organizasyon Sahibi Plan sayfasında görür.</p></div><button type="button" class="btn" id="op-ivu"><i data-i="plus"></i>Fatura yükle</button></div><div class="card-c"><ul class="aff" id="op-ivl">' +
        (L.map(function (i) { return '<li><span class="row-l"><span>' + i.no + ' · ' + i.d + '</span><b class="tnum">' + i.ext.toUpperCase() + ', ' + i.kb + ' KB</b></span><span class="ch">Sağlama özeti ' + sum8(i.no + i.kb) + '</span><span style="display:flex;gap:8px;align-items:center"><span class="badge ' + (i.st === 'pub' ? 'soft' : '') + '">' + (i.st === 'pub' ? 'Yayında' : 'Yüklendi, yayınlanmadı') + '</span>' + (i.st === 'pub' ? '' : '<button type="button" class="btn outline sm" data-ip="' + i.id + '">Yayınla</button>') + '</span></li>'; }).join('') || '<li><span class="ch">Bu organizasyon için fatura yok.</span></li>') + '</ul></div></div>';
    }
    function orgR() { return queueCard() + orgR0(); }
    function orgR0() {
      return '<div class="card"><div class="toolbar"><div style="margin-right:auto"><h2>Organizasyonlar</h2><p class="muted" style="font-size:13px">' + ORGS.length + ' organizasyon</p></div><button type="button" class="btn" id="op-new"><i data-i="plus"></i>Organizasyon oluştur</button></div><div class="table-wrap" style="padding:0 20px 8px"><table class="list static" style="min-width:46rem"><thead><tr><th>Organizasyon</th><th>Plan</th><th>Durum</th><th>Sahip</th><th class="r">Aktif üye</th><th>Dönem sonu</th><th class="r">Eylem</th></tr></thead><tbody>' +
        ORGS.map(function (o) { return '<tr><td><button type="button" class="btn ghost sm" style="padding:0 4px;font-weight:500" data-od="' + o.id + '">' + esc(o.n) + '</button></td><td>' + o.plan + '</td><td><span class="badge ' + (STB[o.st] || '') + '">' + o.st + (o.gr ? ' · ' + o.gr + ' gün' : '') + '</span></td><td>' + esc(o.own) + '</td><td class="r tnum">' + o.mem + '</td><td class="tnum">' + o.end + '</td><td class="r">' + (o.st === 'Süre aşımı' || o.st === 'Ek süre' ? '<button type="button" class="btn outline sm" data-gr="' + o.id + '">Ek süre ver</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
    }
    function detR() { return detR0() + invCard(oOf(det)); }
    function detR0() {
      var o = oOf(det), ps = PAY.filter(function (p) { return p.o === o.id; }), S = { wait: 'Doğrulama bekliyor', ok: 'Doğrulandı', no: 'Reddedildi' };
      var act = '';
      if (o.st === 'Askıda') act += '<button type="button" class="btn outline sm" id="op-un">Askıyı kaldır</button>'; else if (o.st !== 'Davet bekliyor') act += '<button type="button" class="btn danger sm" id="op-su">Askıya al</button>';
      if (o.st === 'Süre aşımı' || o.st === 'Ek süre') act += ' <button type="button" class="btn outline sm" data-gr="' + o.id + '">Ek süre ver</button>';
      if (o.st === 'Davet bekliyor') act += '<button type="button" class="btn outline sm" id="op-inv">Daveti yeniden gönder</button>';
      return '<div><button type="button" class="btn ghost sm" id="op-dback">← Organizasyonlar</button></div><div class="card"><div class="card-h"><h2>' + esc(o.n) + '</h2><p><span class="badge ' + (STB[o.st] || '') + '">' + o.st + (o.gr ? ' · ' + o.gr + ' gün ek süre' : '') + '</span></p></div><div class="card-c"><ul class="aff"><li><span class="row-l"><span>Plan</span><b>' + o.plan + '</b></span></li><li><span class="row-l"><span>Sahip</span><b>' + esc(o.own) + '</b></span>' + (o.st === 'Davet bekliyor' ? '<span class="ch">Davet kabul edilmedi.</span>' : '') + '</li><li><span class="row-l"><span>Aktif üye</span><b class="tnum">' + o.mem + '</b></span></li><li><span class="row-l"><span>Dönem sonu</span><b class="tnum">' + o.end + '</b></span></li>' + (o.susp ? '<li><span class="row-l"><span>Askı</span><b class="tnum">' + o.susp.at + '</b></span><span class="ch">' + esc(o.susp.by) + ': ' + esc(o.susp.why) + '. Veri silinmez, organizasyon yeni işlem kabul etmez.</span></li>' : '') + '</ul>' + (act ? '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' + act + '</div>' : '') + '</div></div><div class="card"><div class="card-h"><h2>Ödemeler</h2></div><div class="card-c"><ul class="aff">' + (ps.map(function (p) { return '<li><span class="row-l"><span>' + p.per + ' · ' + p.ref + '</span><b class="tnum">' + tl(p.amt) + '</b></span><span class="ch">' + S[p.st] + (p.note ? ': ' + esc(p.note) : '') + '</span></li>'; }).join('') || '<li><span class="ch">Ödeme bildirimi yok.</span></li>') + '</ul></div></div>';
    }
    function payR() {
      var S = { wait: ['', 'Doğrulama bekliyor'], ok: ['soft', 'Doğrulandı'], no: ['bad', 'Reddedildi'] };
      return '<div class="card"><div class="card-h"><h2>SaaS ödeme bildirimleri</h2><p>Organizasyonların havale bildirimi. Banka kaydıyla eşleşince doğrula. Aynı bildirim iki kez dönem uzatmaz.</p></div><div class="table-wrap" style="padding:0 20px 8px"><table class="list static" style="min-width:46rem"><thead><tr><th>Organizasyon</th><th>Dönem</th><th>Referans</th><th class="r">Tutar</th><th>Durum</th><th class="r">Eylem</th></tr></thead><tbody>' +
        PAY.map(function (p) { var s = S[p.st]; return '<tr><td>' + esc(oOf(p.o).n) + '</td><td>' + p.per + '</td><td class="tnum">' + p.ref + '</td><td class="r tnum">' + tl(p.amt) + '</td><td><span class="badge ' + s[0] + '">' + s[1] + '</span>' + (p.note ? '<br><span class="muted" style="font-size:12px">' + esc(p.note) + '</span>' : '') + '</td><td class="r">' + (p.st === 'wait' ? '<button type="button" class="btn outline sm" data-pv="' + p.id + '">Doğrula</button> <button type="button" class="btn ghost sm" data-pr="' + p.id + '">Reddet</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
    }
    function ownR() {
      return '<div class="card"><div class="toolbar"><div style="margin-right:auto"><h2>Platform sahipleri</h2><p class="muted" style="font-size:13px">Bu konsolun tam yetkili kişileri. En az bir sahip kalmalı.</p></div><button type="button" class="btn" id="op-po-add"><i data-i="plus"></i>Sahip ekle</button></div><div class="card-c"><ul class="aff">' +
        PO.map(function (p, i) { return '<li><span class="row-l"><span>' + esc(p.n) + '</span><b>' + esc(p.e) + '</b></span><button type="button" class="btn ghost sm" data-px="' + i + '">Kaldır</button></li>'; }).join('') + '</ul></div></div>';
    }
    function acHint() { var e = $$('op-e'), h = $$('op-ah'); if (!e || !h) return; var v = e.value.trim().toLowerCase(); h.textContent = !/^\S+@\S+\.\S+$/.test(v) ? '' : VERIFIED[v] ? 'Doğrulanmış hesap bulundu: ' + VERIFIED[v] + '. Sahip olarak bağlanır.' : 'Doğrulanmış hesap yok. Sahip davet bağlantısıyla hesap açar.'; }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var v;
      if (b.id === 'op-new' && PRE) { var pre = PRE; PRE = 0; setTimeout(function () { var se = $$('op-su-s'); if (se) { se.value = String(pre); se.dispatchEvent(new Event('change', { bubbles: true })); } }, 0); return; }
      if ((v = b.getAttribute('data-su'))) { PRE = +v; var nb = $$('op-new'); if (nb) nb.click(); return; }
      if (b.id === 'op-ivu') {
        if (!can('p')) { deny('Yetkin yok', 'Faturayı yalnızca Platform sahibi yükler.'); return; }
        var o = oOf(det);
        form('Fatura yükle', '<input type="hidden" id="op-q"><p class="muted">' + esc(o.n) + '</p><div class="field"><label class="label" for="op-in">Fatura numarası</label><input class="input" id="op-in" autocomplete="off"></div><div class="field"><label class="label" for="op-id">Düzenleme tarihi</label><input class="input" id="op-id" type="date" value="2026-11-04"></div><div class="field"><label class="label" for="op-if">Dosya<span class="hint">PDF ya da ZIP. Sağlama özeti dosyadan hesaplanır</span></label><input class="input" id="op-if" type="file" accept=".pdf,.zip,application/pdf,application/zip"></div><p class="mg-warn" id="op-ier" hidden><i data-i="ban"></i><span></span></p>', function () {
          var n = $$('op-in').value.trim(), f = $$('op-if').files && $$('op-if').files[0], msg = '';
          if (n && INVS.some(function (i) { return i.o === o.id && i.no.toLowerCase() === n.toLowerCase(); })) msg = 'Bu fatura numarası bu organizasyonda zaten var.';
          else if (f && !/\.(pdf|zip)$/i.test(f.name)) msg = 'Yalnızca PDF ya da ZIP yüklenebilir.';
          $$('op-ier').hidden = !msg; if (msg) $$('op-ier').querySelector('span').textContent = msg;
          return !msg && n.length > 2 && !!$$('op-id').value && !!f;
        }, 'Yükle', function () {
          var f = $$('op-if').files[0], n = $$('op-in').value.trim();
          INVS.unshift({ id: ivSeq++, o: o.id, no: n, d: trD($$('op-id').value), ext: /\.zip$/i.test(f.name) ? 'zip' : 'pdf', kb: Math.max(1, Math.round(f.size / 1024)), st: 'draft' });
          aud('Fatura yüklendi', o.n, n + ', yayınlanmadı'); toast('Fatura yüklendi, yayınlayınca organizasyon görür'); R();
        }); return;
      }
      if ((v = b.getAttribute('data-ip'))) {
        if (!can('p')) { deny('Yetkin yok', 'Faturayı yalnızca Platform sahibi yayınlar.'); return; }
        var iv = INVS.filter(function (i) { return i.id === +v; })[0], og = oOf(iv.o);
        SHARED.dlg({ t: 'Fatura yayınlansın mı?', b: '<ul class="aff"><li><span class="row-l"><span>' + esc(og.n) + '</span><b class="tnum">' + iv.no + '</b></span><span class="ch">Yayınlayınca organizasyon Sahibi faturayı Plan sayfasında görür ve indirir. Yayın tek sefer sonuç verir.</span></li></ul>', ok: 'Yayınla', fn: function () { if (iv.st === 'pub') return; iv.st = 'pub'; aud('Fatura yayınlandı', og.n, iv.no); toast('Fatura yayınlandı'); if (SHARED.plRender) SHARED.plRender(); R(); } });
      }
    });
    root.addEventListener('change', function (e) {
      if (e.target.id === 'op-su-s') { var x = SETUPS.filter(function (q) { return String(q.id) === e.target.value; })[0], n = $$('op-n'), m = $$('op-e'); n.value = x ? x.n : ''; m.value = x ? x.e : ''; n.readOnly = m.readOnly = !!x; acHint(); chk(); }
    });
    $$('tm-dlg').addEventListener('change', function (e) {
      if (e.target.id === 'op-su-s') { var x = SETUPS.filter(function (q) { return String(q.id) === e.target.value; })[0], n = $$('op-n'), m = $$('op-e'); n.value = x ? x.n : ''; m.value = x ? x.e : ''; n.readOnly = m.readOnly = !!x; acHint(); chk(); }
    });
    $$('tm-dlg').addEventListener('input', function (e) { if (e.target.id === 'op-e') acHint(); });
    SHARED.plRender && SHARED.plRender();
    function wire() {
      var w = $$('op-w'); if (w) w.addEventListener('change', function () { WHO = w.value; FRESH = false; R(); });
      $$('op-back').addEventListener('click', function () { SHARED.roleTo('admin'); });
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var id = b.id, v;
      if ((v = b.getAttribute('data-ot'))) { tab = v; det = 0; R(); return; }
      if ((v = b.getAttribute('data-od'))) { det = +v; R(); return; }
      if (id === 'op-dback') { det = 0; R(); return; }
      if (id === 'op-new') { if (!can('p')) { deny('Yetkin yok', 'Organizasyonu yalnızca Platform sahibi oluşturur.'); return; }
        form('Organizasyon oluştur', '<input type="hidden" id="op-q"><div class="field"><label class="label" for="op-su-s">Kurulum kaydı<span class="hint">Kuyruktaki kaydı seçersen ad ve Sahip e-postası ondan gelir</span></label><select class="select" id="op-su-s"><option value="">Kurulum kaydı yok, elle gir</option>' + SETUPS.filter(function (x) { return x.st === 'open'; }).map(function (x) { return '<option value="' + x.id + '">' + esc(x.n) + ' · ' + esc(x.e) + '</option>'; }).join('') + '</select></div><div class="field"><label class="label" for="op-n">Organizasyon adı</label><input class="input" id="op-n" autocomplete="off"></div><div class="field"><label class="label" for="op-e">İlk Sahibin e-postası</label><input class="input" id="op-e" type="email" autocomplete="off"><span class="hint" id="op-ah"></span></div><div class="field"><label class="label" for="op-p">Plan</label><select class="select" id="op-p"><option>Başlangıç</option><option selected>Stüdyo</option><option>İşletme</option></select></div><p class="mg-warn" id="op-er" hidden><i data-i="ban"></i><span></span></p><p class="muted" style="font-size:13px">Sahip, davet bağlantısıyla hesabını kabul edene kadar organizasyon "Davet bekliyor" durumunda kalır.</p>', function () { var n = $$('op-n').value.trim(), m = $$('op-e').value.trim(), er = $$('op-er'), msg = ''; if (n && ORGS.some(function (o) { return o.n.toLowerCase() === n.toLowerCase(); })) msg = 'Bu adla bir organizasyon zaten var. İkinci kayıt oluşmaz.'; er.hidden = !msg; if (msg) er.querySelector('span').textContent = msg; return !msg && n.length > 1 && /^\S+@\S+\.\S+$/.test(m); }, 'Oluştur', function () { var o = { id: seq++, n: $$('op-n').value.trim(), plan: $$('op-p').value, st: 'Davet bekliyor', own: $$('op-e').value.trim(), mem: 0, end: '-', gr: 0 }; ORGS.push(o); var su = SETUPS.filter(function (x) { return String(x.id) === $$('op-su-s').value; })[0]; if (su) su.st = 'used'; aud('Organizasyon oluşturuldu', o.n, o.plan + ', Sahip daveti ' + o.own); toast('Organizasyon oluşturuldu, davet gönderildi'); R(); }); }
      else if ((v = b.getAttribute('data-pv'))) { var p = pOf(+v); if (!can('d')) { deny('Yetkin yok', 'Ödeme doğrulama operatör ekibine açıktır.'); return; } if (p.st !== 'wait') { toast('Bu bildirim zaten sonuçlandı, dönem ikinci kez uzatılmadı'); return; }
        SHARED.dlg({ t: 'Ödeme doğrulansın mı?', b: '<ul class="aff"><li><span class="row-l"><span>' + esc(oOf(p.o).n) + '</span><b class="tnum">' + tl(p.amt) + '</b></span><span class="ch">Referans ' + p.ref + '. Doğrulayınca dönem uzar, Süre aşımı kalkar. Bu işlem tek sefer sonuç verir.</span></li></ul>', ok: 'Doğrula', fn: function () { if (p.st !== 'wait') return; p.st = 'ok'; p.note = 'Doğrulandı, banka kaydıyla eşleşti'; var o = oOf(p.o); o.st = 'Aktif'; o.gr = 0; o.end = p.mine ? '1 Oca' : '30 Kas'; if (p.mine && SHARED.saasState) SHARED.saasState('ok'); aud('Ödeme doğrulandı', o.n, p.ref + ' · ' + tl(p.amt)); toast(o.n + ' dönemi uzatıldı'); R(); } }); }
      else if ((v = b.getAttribute('data-pr'))) { var q = pOf(+v); if (!can('d')) { deny('Yetkin yok', 'Ödeme reddetme operatör ekibine açıktır.'); return; }
        form('Ödeme bildirimi reddedilsin mi?', '<input type="hidden" id="op-q"><p class="muted">' + esc(oOf(q.o).n) + ', ' + q.ref + ', ' + tl(q.amt) + '</p><div class="field"><label class="label" for="op-w2">Gerekçe<span class="hint">Zorunlu, organizasyona gösterilir</span></label><input class="input" id="op-w2" autocomplete="off"></div>', function () { return !!$$('op-w2').value.trim(); }, 'Reddet', function () { q.st = 'no'; q.note = $$('op-w2').value.trim(); if (q.mine && SHARED.saasState) SHARED.saasState('no', q.note); aud('Ödeme reddedildi', oOf(q.o).n, q.ref + ' · ' + q.note); toast('Bildirim reddedildi'); R(); }); }
      else if ((v = b.getAttribute('data-gr'))) { var o2 = oOf(+v); if (!can('d')) { deny('Yetkin yok', 'Ek süre vermek operatör ekibine açıktır.'); return; }
        var left = 30 - o2.gr; if (left <= 0) { deny('Üst sınıra ulaşıldı', esc(o2.n) + ' için toplam ek süre 30 günü doldu. Daha fazlası için ödeme gerekir.'); return; }
        form('Ek süre ver', '<input type="hidden" id="op-q"><p class="muted">' + esc(o2.n) + ', verilen ek süre ' + o2.gr + ' / 30 gün. Ek süre boyunca organizasyon çalışır, yenileme ödemesi beklenir.</p><div class="field"><label class="label" for="op-d">Gün</label><select class="select" id="op-d">' + [3, 7, 14].filter(function (d) { return d <= left; }).map(function (d) { return '<option value="' + d + '">' + d + ' gün</option>'; }).join('') + '</select></div><div class="field"><label class="label" for="op-gw">Gerekçe<span class="hint">Zorunlu</span></label><input class="input" id="op-gw" autocomplete="off"></div>', function () { return !!$$('op-gw').value.trim(); }, 'Ek süre ver', function () { var d = +$$('op-d').value; o2.gr += d; o2.st = 'Ek süre'; o2.end = addDays(o2.gr); aud('Ek süre verildi', o2.n, d + ' gün · ' + $$('op-gw').value.trim()); toast(o2.n + ': ' + d + ' gün ek süre'); R(); }); }
      else if (id === 'op-su') { var os = oOf(det); if (!can('p')) { deny('Yetkin yok', 'Organizasyonu askıya almak yalnızca Platform sahibinin yetkisindedir. Destek ekibi bu işlemi yapamaz.'); return; }
        fresh(function () { form('Organizasyon askıya alınsın mı?', '<input type="hidden" id="op-q"><p class="muted">' + esc(os.n) + ' yeni rezervasyon, satış ve davet alamaz, üyeler ve yönetici veriyi görüntüler. Veri silinmez. Askı kaldırılana kadar süren devam eder.</p><div class="field"><label class="label" for="op-sw">Gerekçe<span class="hint">Zorunlu, organizasyona gösterilir</span></label><input class="input" id="op-sw" autocomplete="off"></div>', function () { return !!$$('op-sw').value.trim(); }, 'Askıya al', function () { os.prev = os.st; os.st = 'Askıda'; os.susp = { at: '4 Kas', by: 'Platform: Selma O.', why: $$('op-sw').value.trim() }; if (os.id === 1 && SHARED.orgSusp) SHARED.orgSusp(os.susp); aud('Organizasyon askıya alındı', os.n, os.susp.why); toast(os.n + ' askıya alındı'); R(); }, true); }); }
      else if (id === 'op-un') { var ou = oOf(det); if (!can('p')) { deny('Yetkin yok', 'Askıyı yalnızca Platform sahibi kaldırır.'); return; }
        SHARED.dlg({ t: 'Askı kaldırılsın mı?', b: '<p class="muted">' + esc(ou.n) + ' yeniden işlem alabilir. Önceki durum: ' + (ou.prev || 'Aktif') + '.</p>', ok: 'Askıyı kaldır', fn: function () { ou.st = ou.prev || 'Aktif'; ou.susp = null; if (ou.id === 1 && SHARED.orgSusp) SHARED.orgSusp(null); aud('Askı kaldırıldı', ou.n, ''); toast('Askı kaldırıldı'); R(); } }); }
      else if (id === 'op-inv') { var oi = oOf(det); aud('Davet yeniden gönderildi', oi.n, oi.own); toast('Davet yeniden gönderildi: ' + oi.own); }
      else if (id === 'op-po-add') { if (!can('p')) { deny('Yetkin yok', 'Platform sahibi yalnızca mevcut Platform sahibi tarafından atanır.'); return; }
        fresh(function () { var av = Object.keys(VERIFIED).filter(function (m) { return !PO.some(function (x) { return x.e === m; }); });
          form('Platform sahibi ekle', '<input type="hidden" id="op-q"><div class="field"><label class="label" for="op-pa">Doğrulanmış hesap<span class="hint">Yalnız e-postası doğrulanmış hesaplar seçilir</span></label><select class="select" id="op-pa"><option value="">Hesap seç</option>' + av.map(function (m) { return '<option value="' + m + '">' + esc(VERIFIED[m]) + ' · ' + m + '</option>'; }).join('') + '</select></div>' + (av.length ? '' : '<p class="muted" style="font-size:13px">Seçilecek doğrulanmış hesap yok. Kişi önce kayıt olup e-postasını doğrulamalı.</p>') + '<div class="field"><label class="label" for="op-pr">Gerekçe<span class="hint">Zorunlu, kayda yazılır</span></label><input class="input" id="op-pr" autocomplete="off"></div>', function () { return !!$$('op-pa').value && $$('op-pr').value.trim().length > 3; }, 'Ekle', function () { var m = $$('op-pa').value; PO.push({ n: VERIFIED[m], e: m }); aud('Platform sahibi eklendi', VERIFIED[m], $$('op-pr').value.trim()); toast('Platform sahibi eklendi'); R(); }); }); }
      else if ((v = b.getAttribute('data-px'))) { if (!can('p')) { deny('Yetkin yok', 'Platform sahibini yalnızca Platform sahibi kaldırır.'); return; } if (PO.length < 2) { deny('Son Platform sahibi kaldırılamaz', 'Konsolun yönetimsiz kalmaması için en az bir Platform sahibi olmalı. Önce başka bir sahip ekle.'); return; }
        fresh(function () { var x = PO[+v]; form('Platform sahibi kaldırılsın mı?', '<input type="hidden" id="op-q"><p class="muted">' + esc(x.n) + ' konsola erişemez. Bu kişinin geçmiş işlemleri kayıtta kalır.</p><div class="field"><label class="label" for="op-pr">Gerekçe<span class="hint">Zorunlu, kayda yazılır</span></label><input class="input" id="op-pr" autocomplete="off"></div>', function () { return $$('op-pr').value.trim().length > 3; }, 'Kaldır', function () { PO.splice(+v, 1); aud('Platform sahibi kaldırıldı', x.n, $$('op-pr').value.trim()); toast('Platform sahibi kaldırıldı'); R(); }, true); }); }
    });
    SHARED.opRender = R; R('o-organizasyonlar');
    var ent = $$('org-op'); if (ent) ent.addEventListener('click', function () { location.hash = '#o-organizasyonlar'; });
  })();

  
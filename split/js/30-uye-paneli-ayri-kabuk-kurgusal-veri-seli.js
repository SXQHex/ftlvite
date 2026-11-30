/* ---------- Üye paneli: ayrı kabuk (kurgusal veri; Selin Aksoy olarak giriş). Hak, rezervasyon ve borç yönetim verisiyle aynı kayıt ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var ME = 'Selin Aksoy', TODAY = new Date(2026, 10, 4), NOW = 14 * 60 + 20;
    var DN = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], DL = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'], MN = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function pad(n) { return ('0' + n).slice(-2); }
    function hm(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
    function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
    function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
    function mon(d) { var x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); x.setHours(0, 0, 0, 0); return x; }
    function fd(d) { return d.getDate() + ' ' + MN[d.getMonth()]; }
    function dow(d) { return (d.getDay() + 6) % 7; }
    function pd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    function money(n) { return '₺' + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function me() { return SHARED.stu().filter(function (x) { return x.n === ME; })[0]; }
    function pol() { return { open: +$$('ay-acilis').value, free: +$$('ay-iptal').value, gec: $$('ay-gec').checked, wl: $$('ay-bekleme').checked, offer: +$$('ay-teklif').value }; }
    var nowTs = TODAY.getTime() + NOW * 60000;
    function startTs(s, d) { return d.getTime() + s.s * 60000; }
    function minsTo(s, d) { return Math.round((startTs(s, d) - nowTs) / 60000); }
    function when(s, d) { return (iso(d) === iso(TODAY) ? 'Bugün' : DL[dow(d)] + ', ' + fd(d)) + ' ' + hm(s.s); }
    function rezD(s, d) { return DN[dow(d)] + ', ' + fd(d) + ' ' + hm(s.s); }

    /* Seanslar ve kayıtlar */
    function sess() { return SHARED.cal.filter(function (x) { return !x.once && !x.from && !x.p; }); }
    /* Yönetici programında kaydedilen tek seans taşımaları (saat/gün) üye görünümüne yansır */
    function sessOn(d) {
      var i = dow(d), out = [];
      sess().forEach(function (x) { var m = SHARED.calEff ? SHARED.calEff(x.id, d) : null, y = m ? Object.assign({}, x, { d: m.d, s: m.s, l: m.l, moved: true }) : x; if (y.d === i) out.push(y); });
      return out.sort(function (a, b) { return a.s - b.s; });
    }
    function byId(id) { return sess().filter(function (x) { return x.id === id; })[0]; }
    function key(s, d) { return s.id + '|' + iso(d); }
    function isGrp(s) { return !!s.grp && s.grp.indexOf(ME) > -1; }
    var BK = {}, GX = {}, DEL = {}, WL = {}, BASEQ = { l: 2 };
    BK[key(byId('f'), TODAY)] = { ent: '8 derslik paket', via: 'seed' };
    function booked(s, d) { var k = key(s, d); return !!BK[k] || (isGrp(s) && !GX[k] && d >= TODAY); }
    function taken(s, d) { return s.h + (DEL[key(s, d)] || 0); }
    function left(s, d) { return s.c - taken(s, d); }
    function nowOffer() { var o = null; Object.keys(WL).forEach(function (k) { if (WL[k].offer) o = k; }); return o; }
    function parseKey(k) { var p = k.split('|'); return { s: byId(p[0]), d: pd(p[1]) }; }

    /* Hak ve kapılar */
    function ents() {
      var s = me(), fz = SHARED.frozen ? SHARED.frozen(ME) : null, out = [], why = '';
      if (!s.on) why = 'Hesabın pasif.'; else if (fz) why = 'Hakkın donduruldu.'; else if (s.term || s.ended) why = 'Hak sonlandırıldı.'; else if (s.k === 'c' && s.av <= 0) why = 'Kullanılabilir hakkın kalmadı.'; else if (s.debt > 0) why = 'Açık borcun var (' + money(s.debt) + ').';
      out.push({ id: 'cur', n: s.pkg, sub: s.k === 'c' ? s.av + ' hak kaldı' : 'Süreli, ' + s.until + '\'e kadar', ok: !why, why: why });
      (s.past || []).forEach(function (p, i) { out.push({ id: 'p' + i, n: p.n, sub: p.per, ok: false, why: p.note || 'Süresi doldu' }); });
      return out;
    }
    function docsPend() { return SHARED.pendingDocs ? SHARED.pendingDocs(ME, 'Rezervasyon') : []; }
    function gate() {
      var e = ents()[0], dp = docsPend();
      if (dp.length) return { code: 'doc', msg: 'Rezervasyon için belge kabulü gerekiyor: ' + dp.join(', ') + '.' };
      if (!e.ok) return { code: 'ent', msg: e.why };
      return null;
    }
    function status(s, d) {
      var k = key(s, d), ms = minsTo(s, d), p = pol();
      if (s.x) return 'cancelled';
      if (ms <= 0) return booked(s, d) && iso(d) === iso(TODAY) ? 'started' : 'past';
      if (booked(s, d)) return 'booked';
      if (WL[k]) return WL[k].offer ? 'offer' : 'wait';
      if ((d - TODAY) / 864e5 > p.open) return 'closed';
      if (left(s, d) <= 0) return p.wl ? 'full' : 'fullno';
      return gate() ? 'blocked' : 'open';
    }
    function freeCancel(s, d) { return minsTo(s, d) >= pol().free * 60; }
    function freeUntil(s, d) { var t = new Date(startTs(s, d) - pol().free * 3600000); return (iso(t) === iso(TODAY) ? 'bugün ' : fd(t) + ' ') + pad(t.getHours()) + ':' + pad(t.getMinutes()); }

    /* Kartlar */
    var sel = iso(TODAY), wkOff = 0, nav = false;
    function badge(st, s, d) {
      var m = { booked: ['badge solid', 'Kayıtlısın'], started: ['badge solid', 'Ders başladı'], wait: ['badge', 'Bekleme listesi #' + (WL[key(s, d)] || {}).pos], offer: ['badge solid', 'Yer teklifi'], full: ['badge soft', 'Dolu'], fullno: ['badge soft', 'Dolu'], cancelled: ['badge soft', 'İptal edildi'], past: ['badge soft', 'Geçti'], closed: ['badge soft', 'Henüz açılmadı'], blocked: ['badge soft', 'Kapalı'], open: null }[st];
      return m ? '<span class="' + m[0] + '">' + m[1] + '</span>' : '';
    }
    function btn(st, s, d) {
      var a = 'data-s="' + s.id + '" data-d="' + iso(d) + '"';
      if (st === 'open') return '<button type="button" class="btn sm" data-a="book" ' + a + '>Kayıt ol</button>';
      if (st === 'booked') return '<button type="button" class="btn outline sm" data-a="cancel" ' + a + '>İptal et</button>';
      if (st === 'full') return '<button type="button" class="btn outline sm" data-a="wjoin" ' + a + '>Sıraya gir</button>';
      if (st === 'wait') return '<button type="button" class="btn outline sm" data-a="wleave" ' + a + '>Sıradan çık</button>';
      if (st === 'offer') return '<button type="button" class="btn sm" data-a="offer" ' + a + '>Teklifi gör</button>';
      if (st === 'blocked') { var g = gate(); return '<button type="button" class="btn outline sm" ' + (g.code === 'doc' ? 'data-a="docs"' : 'disabled') + '>' + (g.code === 'doc' ? 'Belgeyi kabul et' : 'Kayıt ol') + '</button>'; }
      return '';
    }
    function card(s, d, mini) {
      var st = status(s, d), l = left(s, d), g = st === 'blocked' ? gate() : null;
      var seat = st === 'cancelled' || st === 'past' || st === 'started' ? '' : l <= 0 ? '<span class="mseat full">Dolu</span>' : '<span class="mseat">' + l + ' yer kaldı</span>';
      return '<li class="slot' + (st === 'past' || st === 'cancelled' ? ' done' : '') + (st === 'booked' || st === 'offer' ? ' next' : '') + '"><div class="time"><b class="tnum">' + hm(s.s) + '</b><span class="tnum">' + s.l + ' dk</span></div><div><h3>' + esc(s.t) + (isGrp(s) ? ' <span class="badge soft" style="margin-left:4px">Sabit grup</span>' : '') + '</h3><p class="meta">' + (mini ? DL[dow(d)] + ', ' + fd(d) + ' · ' : '') + esc(SHARED.coachOf(s)) + ' · ' + esc(s.r) + (seat ? ' · ' : '') + seat + '</p>' + (g ? '<span class="hint-s">' + esc(g.msg) + '</span>' : '') + (st === 'closed' ? '<span class="hint-s">Rezervasyon ' + pol().open + ' gün önce açılır.</span>' : '') + '</div><div class="slot-end">' + badge(st, s, d) + btn(st, s, d) + '</div></li>';
    }

    /* Dersler */
    function notes() {
      var s = me(), h = '', o = nowOffer(), g = gate(), up = upcoming()[0];
      if (o) { var q = parseKey(o); h += '<div class="mnote hi"><p><b>Yer açıldı:</b> ' + esc(q.s.t) + ', ' + when(q.s, q.d) + '. <span class="tnum" data-offt>' + mmss(WL[o].offer.left) + '</span> içinde yanıtla.</p><button type="button" class="btn sm" data-a="offer" data-s="' + q.s.id + '" data-d="' + iso(q.d) + '">Teklifi gör</button></div>'; }
      if (up) h += '<div class="mnote"><p><b>Sıradaki dersin:</b> ' + esc(up.s.t) + ', ' + when(up.s, up.d) + (minsTo(up.s, up.d) > 0 && minsTo(up.s, up.d) < 180 ? ' (' + minsTo(up.s, up.d) + ' dk sonra)' : '') + '.</p><a class="btn outline sm" href="#m-rez">Rezervasyonlarım</a></div>';
      if (g) h += '<div class="mnote warn"><p><b>Kayıt kapalı:</b> ' + esc(g.msg) + '</p>' + (g.code === 'doc' ? '<a class="btn outline sm" href="#m-hesap">Belgeler</a>' : g.code === 'ent' && s.debt > 0 ? '' : '') + '</div>';
      else if (s.k === 'c' && s.av <= 2) h += '<div class="mnote"><p><b>Hakkın azalıyor:</b> ' + s.av + ' ders kaldı. Yeni paket için stüdyoya yaz.</p><a class="btn outline sm" href="#m-haklarim">Haklarım</a></div>';
      $$('md-notes').innerHTML = h;
    }
    function renderDers() {
      var wk = addD(mon(TODAY), wkOff * 7), p = pol(), days = '';
      if (!nav) { sel = iso(wkOff === 0 ? TODAY : wk); }
      if (iso(pd(sel)) < iso(wk) || pd(sel) > addD(wk, 6)) sel = iso(wk);
      $$('md-range').textContent = fd(wk) + ' - ' + fd(addD(wk, 6)) + ' ' + addD(wk, 6).getFullYear();
      $$('md-sub').textContent = 'Kayıt olmak için hak seç, iptal süresini gör.';
      for (var i = 0; i < 7; i++) { var d = addD(wk, i), n = sessOn(d).length; days += '<button type="button" class="mday' + (iso(d) === iso(TODAY) ? ' is-today' : '') + '" data-day="' + iso(d) + '" aria-pressed="' + (iso(d) === sel) + '" aria-label="' + DL[i] + ' ' + fd(d) + ', ' + n + ' ders"><small>' + DN[i] + '</small><b class="tnum">' + d.getDate() + '</b>' + (n ? '<i></i>' : '<i style="opacity:0"></i>') + '</button>'; }
      $$('md-days').innerHTML = days;
      var cd = pd(sel), ss = sessOn(cd);
      $$('md-list').innerHTML = ss.map(function (s) { return card(s, cd, false); }).join('') || '<li class="slot empty"><span class="muted">Bu gün ders yok.</span></li>';
      $$('md-pol').textContent = 'Ücretsiz iptal: dersten ' + p.free + ' saat öncesine kadar. ' + (p.gec ? 'Sonrasında iptalde hak düşer.' : 'Sonrasında da hak iade edilir.') + ' Rezervasyon ' + p.open + ' gün önce açılır.';
      notes(); swap($$('md-days')); swap($$('md-notes'));
    }
    $$('md-days').addEventListener('click', function (e) { var b = e.target.closest('[data-day]'); if (b) { sel = b.getAttribute('data-day'); nav = true; renderDers(); } });
    $$('md-prev').addEventListener('click', function () { wkOff--; nav = false; renderDers(); });
    $$('md-next').addEventListener('click', function () { wkOff++; nav = false; renderDers(); });
    $$('md-today').addEventListener('click', function () { wkOff = 0; nav = false; renderDers(); });

    /* Rezervasyonlarım */
    function upcoming() {
      var out = [];
      for (var i = 0; i < 21; i++) { var d = addD(TODAY, i); sessOn(d).forEach(function (s) { if (booked(s, d) && minsTo(s, d) > -s.l) out.push({ s: s, d: d, t: startTs(s, d) }); }); }
      return out.sort(function (a, b) { return a.t - b.t; });
    }
    function renderRez() {
      var up = upcoming();
      $$('mr-up').innerHTML = up.map(function (x) {
        var fc = freeCancel(x.s, x.d), ms = minsTo(x.s, x.d), started = ms <= 0, b = BK[key(x.s, x.d)];
        return '<li class="slot"><div class="time"><b class="tnum">' + hm(x.s.s) + '</b><span class="tnum">' + x.s.l + ' dk</span></div><div><h3>' + esc(x.s.t) + '</h3><p class="meta">' + (iso(x.d) === iso(TODAY) ? 'Bugün' : DL[dow(x.d)] + ', ' + fd(x.d)) + ' · ' + esc(SHARED.coachOf(x.s)) + ' · ' + esc(x.s.r) + '</p><span class="hint-s">' + (isGrp(x.s) && !b ? 'Sabit grup, hak ayrılmaz' : (b ? b.ent + ' · ' : '') + (started ? 'Ders başladı' : fc ? 'Ücretsiz iptal: ' + freeUntil(x.s, x.d) + '\'e kadar' : 'Ücretsiz iptal süresi geçti' + (pol().gec ? ', iptalde hak düşer' : ''))) + '</span></div><div class="slot-end">' + (started ? '<span class="badge solid">Başladı</span>' : '<button type="button" class="btn outline sm" data-a="cancel" data-s="' + x.s.id + '" data-d="' + iso(x.d) + '">İptal et</button>') + '</div></li>';
      }).join('') || '<li class="slot empty"><span class="muted">Yaklaşan rezervasyonun yok. <a href="#m-dersler" style="text-decoration:underline">Derslere göz at</a></span></li>';
      var w = Object.keys(WL).sort();
      $$('mr-wl').innerHTML = w.map(function (k) {
        var q = parseKey(k), e = WL[k];
        return '<li class="slot' + (e.offer ? ' next' : '') + '"><div class="time"><b class="tnum">' + hm(q.s.s) + '</b><span class="tnum">' + q.s.l + ' dk</span></div><div><h3>' + esc(q.s.t) + '</h3><p class="meta">' + DL[dow(q.d)] + ', ' + fd(q.d) + ' · ' + esc(q.s.r) + '</p><span class="hint-s">' + (e.offer ? 'Yer açıldı, <span class="tnum" data-offt>' + mmss(e.offer.left) + '</span> içinde yanıtla.' : 'Sıran: #' + e.pos + '. Yer açılınca ' + pol().offer + ' dk içinde yanıtlaman gerekir.') + '</span></div><div class="slot-end">' + (e.offer ? '<button type="button" class="btn sm" data-a="offer" data-s="' + q.s.id + '" data-d="' + iso(q.d) + '">Teklifi gör</button>' : '<button type="button" class="btn outline sm" data-a="wdemo" data-s="' + q.s.id + '" data-d="' + iso(q.d) + '" title="Tasarım önizlemesi: sıra sana gelsin">Yer açıldı (önizleme)</button><button type="button" class="btn ghost sm" data-a="wleave" data-s="' + q.s.id + '" data-d="' + iso(q.d) + '">Sıradan çık</button>') + '</div></li>';
      }).join('') || '<li class="slot empty"><span class="muted">Bekleme listesinde değilsin. Dolu derslerde "Sıraya gir" görünür.</span></li>';
      var s = me(), rows = s.rez.filter(function (r) { return r.r !== 'up'; });
      $$('mr-past').innerHTML = '<table class="list static"><thead><tr><th>Tarih</th><th>Ders</th><th>Durum</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td class="tnum">' + esc(r.d) + '</td><td>' + esc(r.c) + '</td><td>' + (r.r === 'cancelled' ? '<span class="badge soft">İptal edildi</span>' : r.y === 'no' ? '<span class="badge bad">Gelmedi</span>' : '<span class="badge ok">Katıldın</span>') + '</td></tr>'; }).join('') + '</tbody></table>';
      var c = $$('m-cnt'), n = Object.keys(WL).filter(function (k) { return WL[k].offer; }).length; c.textContent = n; c.hidden = !n;
      swap($$('mr-up'));
    }

    /* Haklarım */
    function renderHak() {
      var s = me(), e = ents()[0], fz = SHARED.frozen ? SHARED.frozen(ME) : null, tot = s.k === 'c' ? s.tot : 0, h = '';
      var led = s.led ? s.led : [{ d: (s.per || '').split(' - ')[0], t: 'Paket tahsisi: ' + s.pkg, n: '+' + s.tot }].concat(s.cn > 0 ? [{ d: 'Toplam', t: 'Yoklaması kapanan dersler', n: '-' + s.cn }] : []);
      h += '<div class="card"><div class="card-h"><h2>' + esc(s.pkg) + '</h2><p>' + esc(s.per) + (fz ? ' · <span class="badge">Donduruldu</span>' : '') + '</p></div><div class="card-c">' + (s.k === 'c' ?
        '<div class="mkpi"><div class="kpi card"><span class="l">Kullanılabilir</span><b class="tnum">' + s.av + '<small> / ' + s.tot + '</small></b><span class="sub">Yeni rezervasyon için</span></div><div class="kpi card"><span class="l">Ayrılmış</span><b class="tnum">' + s.rs + '</b><span class="sub">Yaklaşan derslerin</span></div><div class="kpi card"><span class="l">Kullanılan</span><b class="tnum">' + s.cn + '</b><span class="sub">Yoklaması kapanan</span></div></div><div class="split-bar" style="margin-top:16px" aria-hidden="true"><i class="cn" style="width:' + (s.cn / s.tot * 100) + '%"></i><i class="rs" style="width:' + (s.rs / s.tot * 100) + '%"></i><i class="av" style="width:' + (s.av / s.tot * 100) + '%"></i></div>' :
        '<p>Süreli hak, <b>' + esc(s.until) + '</b> tarihine kadar sınırsız rezervasyon.</p>') + (e.ok ? '' : '<p class="note" style="margin-top:12px">' + esc(e.why) + ' Yeni rezervasyon yapamazsın.</p>') + '</div></div>';
      if (s.k === 'c') h += '<div class="card"><div class="card-h"><h2>Hak hareketleri</h2></div><ul class="lines" style="padding-top:8px">' + led.map(function (x) { return '<li><div><b style="font-weight:500">' + esc(x.t) + '</b><p class="s tnum">' + esc(x.d) + '</p></div><span class="tnum">' + esc(x.n) + '</span></li>'; }).join('') + '</ul></div>';
      var bal = s.debt > 0 ? '<span class="debt">' + money(s.debt) + ' borç</span>' : s.cr > 0 ? '<b style="color:var(--success)">' + money(s.cr) + ' alacak</b>' : '<b>Borcun yok</b>';
      h += '<div class="card"><div class="card-h"><h2>Ödemelerim</h2><p>Ödemeyi stüdyoda yaparsın, kayıt burada görünür.</p></div><div class="card-c"><div class="sumrow" style="border-top:0;padding-top:0"><span>Bakiye</span>' + bal + '</div><div class="table-wrap"><table class="list static" style="margin-top:8px"><thead><tr><th>Tarih</th><th>İşlem</th><th class="r">Tutar</th></tr></thead><tbody>' + s.pay.map(function (p) { return '<tr><td class="tnum">' + esc(p.d) + '</td><td>' + esc(p.t) + '<span class="muted"> · ' + esc(p.m) + '</span></td><td class="r tnum' + (p.a < 0 ? ' pos' : '') + '">' + (p.a < 0 ? '-' : '') + money(p.a) + '</td></tr>'; }).join('') + '</tbody></table></div></div></div>';
      var pv = (s.past || []);
      if (pv.length) h += '<div class="card"><div class="card-h"><h2>Önceki paketler</h2></div><ul class="lines" style="padding-top:8px">' + pv.map(function (p) { return '<li><div><b style="font-weight:500">' + esc(p.n) + '</b><p class="s tnum">' + esc(p.per) + '</p></div><span class="muted">' + esc(p.note) + '</span></li>'; }).join('') + '</ul></div>';
      $$('mh-body').innerHTML = h;
    }

    /* Özel ders */
    var REQ = [
      { id: 1, lr: 1, d: '2026-11-06', s: 16 * 60, l: 60, c: 'Deniz Y.', st: 'wait', at: '3 Kas 19:40', note: '' },
      { id: 2, lr: 8, d: '2026-11-10', s: 17 * 60, l: 60, c: 'Deniz Y.', st: 'alt', at: '2 Kas 11:10', note: '', alt: { d: '2026-11-10', s: 17 * 60 + 30 } },
      { id: 3, lr: 9, d: '2026-10-21', s: 12 * 60 + 30, l: 45, c: 'Deniz Y.', st: 'ok', at: '18 Eki 10:05', note: '' }
    ], rid = 4;
    var RS = { wait: ['badge', 'Yanıt bekliyor'], alt: ['badge solid', 'Alternatif önerildi'], ok: ['badge ok', 'Onaylandı'], no: ['badge soft', 'Reddedildi'], wd: ['badge soft', 'Geri çekildi'] };
    function reqRow(r) {
      var d = pd(r.d), ad = r.alt ? pd(r.alt.d) : null, acts = '';
      if (r.st === 'wait') acts = '<button type="button" class="btn outline sm" data-a="rwd" data-r="' + r.id + '">Geri çek</button>';
      if (r.st === 'alt') acts = '<button type="button" class="btn sm" data-a="racc" data-r="' + r.id + '">Alternatifi kabul et</button><button type="button" class="btn outline sm" data-a="rrej" data-r="' + r.id + '">Reddet</button>';
      return '<li class="slot"><div class="time"><b class="tnum">' + hm(r.s) + '</b><span class="tnum">' + r.l + ' dk</span></div><div><h3>Özel ders · ' + esc(r.c) + '</h3><p class="meta">' + DL[dow(d)] + ', ' + fd(d) + ' · Stüdyo C' + (r.note ? ' · ' + esc(r.note) : '') + '</p>' + (r.st === 'alt' ? '<span class="hint-s">Stüdyo öneriyor: <b>' + DL[dow(ad)] + ', ' + fd(ad) + ' ' + hm(r.alt.s) + '</b>. Eski saatin serbest kalır.</span>' : '<span class="hint-s">Gönderildi: ' + esc(r.at) + '</span>') + '</div><div class="slot-end"><span class="' + RS[r.st][0] + '">' + RS[r.st][1] + '</span>' + acts + '</div></li>';
    }
    function renderOzel() { $$('mo-list').innerHTML = REQ.slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; }).map(reqRow).join('') || '<li class="slot empty"><span class="muted">Henüz talebin yok.</span></li>'; }

    /* Hesabım */
    var prof = { tel: '', mail: '', pend: '' }, NP = { r1: true, r2: true, low: true, ann: false };
    function renderHesap() {
      var s = me(); if (!prof.base) { prof.base = { tel: s.tel, mail: s.mail }; prof.tel = s.tel; prof.mail = s.mail; }
      if (document.activeElement !== $$('mk-ad')) $$('mk-ad').value = s.n; if (document.activeElement !== $$('mk-tel')) $$('mk-tel').value = prof.tel; if (document.activeElement !== $$('mk-mail')) $$('mk-mail').value = prof.mail;
      $$('mk-mail-b').innerHTML = prof.pend ? '<span class="badge">Doğrulama bekliyor</span>' : s.verified ? '<span class="badge ok">Doğrulandı</span>' : '<span class="badge soft">Doğrulanmadı</span>';
      $$('mk-mail-h').textContent = prof.pend ? prof.pend + ' adresine doğrulama bağlantısı gönderildi. Doğrulayana kadar ' + s.mail + ' kullanılır.' : '';
      mkCheck();
      var dl = SHARED.docsOf ? SHARED.docsOf(ME) : [];
      $$('mk-docs').innerHTML = '<ul class="lines" style="padding:0">' + dl.map(function (d) {
        var ok = d.s === 'ok';
        return '<li><div><b style="font-weight:500">' + esc(d.n) + ' v' + d.v + '</b><p class="s">' + esc(d.need.join(' ve ')) + ' için gerekli</p></div><span style="display:flex;align-items:center;gap:8px">' + (ok ? '<span class="badge ok">' + ic('check') + 'Kabul edildi</span>' : '<span class="badge">' + (d.s === 'old' ? 'Yeniden kabul gerekli' : 'Kabul bekliyor') + '</span><button type="button" class="btn sm" data-a="doc" data-doc="' + d.id + '">Oku ve kabul et</button>') + '</span></li>';
      }).join('') + '</ul>';
      var T = [['r1', 'Ders hatırlatması, e-posta', 'Rezervasyonlu dersten önce.'], ['r2', 'Ders hatırlatması, uygulama', 'Rezervasyonlu dersten önce.'], ['low', 'Hakkın azalınca uyar', 'Kalan ders 2 veya daha az olunca.'], ['ann', 'Stüdyo duyuruları', 'Yeni dönem, etkinlik, tatil.']];
      $$('mk-notif').innerHTML = T.map(function (t) { return '<div class="row"><div><p class="t"><label for="mn-' + t[0] + '">' + t[1] + '</label></p><p class="d">' + t[2] + '</p></div><input type="checkbox" class="switch" id="mn-' + t[0] + '" role="switch" data-np="' + t[0] + '"' + (NP[t[0]] ? ' checked' : '') + '></div>'; }).join('') + '<div class="row"><div><p class="t">Yer teklifi ve iptal bildirimleri</p><p class="d">Zorunlu işlem bildirimleridir, kapatılamaz.</p></div><input type="checkbox" class="switch" role="switch" checked disabled aria-label="Zorunlu bildirimler"></div>';
      renderIcs(); swap($$('mk-docs'));
    }
    function mkCheck() {
      var nm0 = $$('mk-ad').value.trim(), okN = /^\S+(\s+\S+)+$/.test(nm0) && nm0.length <= 60, dirty = $$('mk-tel').value.trim() !== prof.tel || $$('mk-mail').value.trim() !== prof.mail || nm0 !== me().n;
      $$('mk-ad-h').textContent = nm0 !== me().n && !okN ? 'Ad ve soyadını yaz.' : '';
      var okT = /^[+0-9 ()-]{10,}$/.test($$('mk-tel').value.trim()), okM = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($$('mk-mail').value.trim());
      $$('mk-tel-h').textContent = dirty && !okT ? 'Geçerli bir telefon yaz.' : ''; $$('mk-mail-h').textContent = dirty && !okM ? 'Geçerli bir e-posta yaz.' : $$('mk-mail-h').textContent;
      $$('mk-st').textContent = dirty ? 'Kaydedilmemiş değişiklik var.' : 'Değişiklik yok.'; $$('mk-st').className = 'status' + (dirty ? ' dirty' : '');
      $$('mk-undo').disabled = !dirty; $$('mk-save').disabled = !(dirty && okT && okM && okN);
    }
    $$('mk-form').addEventListener('input', mkCheck); $$('mk-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('mk-undo').addEventListener('click', function () { $$('mk-ad').value = me().n; $$('mk-tel').value = prof.tel; $$('mk-mail').value = prof.mail; renderHesap(); });
    $$('mk-save').addEventListener('click', function () {
      if ($$('mk-save').disabled) return; var s = me(), nm = $$('mk-mail').value.trim(), nt = $$('mk-tel').value.trim();
      var na = $$('mk-ad').value.trim().replace(/\s+/g, ' ');
      if (na !== s.n) { var old = s.n; (SHARED.renamers || []).forEach(function (f) { f(old, na); }); s.n = na; s.a = na.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase(); SHARED.cal.forEach(function (x) { if (x.t && x.t.indexOf(old) > -1) x.t = x.t.split(old).join(na); if (x.grp) x.grp = x.grp.map(function (g) { return g === old ? na : g; }); }); ME = na; if (SHARED.audit) SHARED.audit('Üye', 'Ad değişti', na, 'ok', old + ' → ' + na, '', na); if (SHARED.ibAdd) SHARED.ibAdd({ kind: 'Bilgi', title: old + ' adını değiştirdi', body: 'Üye kendi kişi bilgisini düzenledi. Yeni ad tüm kayıtlarda görünür, geçmiş kayıtlar üye numarasıyla izlenir.', ctx: [['Üye', na], ['Önceki ad', old]] }); if (SHARED.refreshMembers) SHARED.refreshMembers(); }
      if (nt !== prof.tel) { s.tel = nt; prof.tel = nt; }
      if (nm !== prof.mail) { prof.pend = nm; prof.mail = nm; }
      SHARED.refreshMembers(); renderHesap(); toast(prof.pend ? 'Kaydedildi, e-postanı doğrula' : 'Bilgilerin kaydedildi');
    });
    /* Takvim bağlantısı (ICS): oluştur / yenile / iptal */
    var ICS = { on: false, tok: '', at: '', n: 0 };
    function icsTok() { ICS.n++; var a = 'k7m2xq9ta4vh8rzc3wnj5bpd6ygf'; var t = ''; for (var i = 0; i < 24; i++) t += a[(i * 7 + ICS.n * 13 + i * i * 3) % a.length]; return t; }
    function icsUrl() { return 'https://ftksaas.example/takvim/' + ICS.tok + '.ics'; }
    function renderIcs() {
      var n = upcoming().length, h;
      if (!ICS.on) h = '<p class="muted" style="margin:0 0 12px">Bağlantı yok. Oluşturunca takvim uygulaman yaklaşan rezervasyonlarını kendisi günceller.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" id="ics-new">Bağlantı oluştur</button></div>';
      else h = '<div class="mnote" style="margin:0 0 12px"><span><b>Bağlantı etkin</b><br><span class="muted">' + esc(ICS.at) + ' tarihinde oluşturuldu · …' + ICS.tok.slice(-4) + ' · Şu an ' + n + ' yaklaşan rezervasyon</span></span><span class="badge ok">Etkin</span></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn outline" id="ics-rot">Bağlantıyı yenile</button><button type="button" class="btn outline" id="ics-off">Bağlantıyı kapat</button></div>';
      $$('mk-ics').innerHTML = h + '<p class="hint" style="margin:12px 0 0">Bağlantıyı bilen herkes rezervasyon saatlerini görür, kimseyle paylaşma. Takvim uygulamaları genelde birkaç saatte bir yeniler, değişiklikler anında görünmeyebilir.</p>';
      if ($$('ics-new')) $$('ics-new').onclick = function () { icsMake(false); };
      if ($$('ics-rot')) $$('ics-rot').onclick = icsRotate;
      if ($$('ics-off')) $$('ics-off').onclick = icsOff;
    }
    function icsShow(ttl) {
      var u = icsUrl();
      openSheet({ t: ttl, sub: 'Bu bağlantıyı yalnızca şimdi tam görürsün', okTxt: 'Kopyala', noTxt: 'Kapat',
        body: '<div class="field"><label class="label" for="ics-u">Takvim bağlantısı</label><input class="input" id="ics-u" readonly value="' + esc(u) + '"></div><ul class="aff"><li><span class="row-l"><span>Google Takvim</span></span><span class="ch">Diğer takvimler > URL ile ekle</span></li><li><span class="row-l"><span>Apple Takvim</span></span><span class="ch">Dosya > Yeni takvim aboneliği</span></li><li><span class="row-l"><span>Outlook</span></span><span class="ch">Takvim ekle > İnternetten abone ol</span></li></ul>',
        onOk: function () { var done = function () { toast('Bağlantı kopyalandı'); }, sel = function () { $$('ics-u').select(); toast('Bağlantıyı seçtim, kopyala'); }; try { navigator.clipboard.writeText(u).then(done, sel); } catch (e) { sel(); } } });
    }
    SHARED.icsOf = function (name) { return name === ME ? { on: ICS.on, at: ICS.at } : { on: false, at: '' }; };
    function icsMake(rot) { ICS.on = true; ICS.tok = icsTok(); ICS.at = fd(TODAY); if (SHARED.audit) SHARED.audit('Takvim', rot ? 'Takvim bağlantısı yenilendi' : 'Takvim bağlantısı oluşturuldu', ME, 'ok', 'Üye: yaklaşan rezervasyonlar', '', ME); renderIcs(); icsShow(rot ? 'Yeni takvim bağlantın hazır' : 'Takvim bağlantın hazır'); }
    function icsRotate() { openSheet({ t: 'Bağlantıyı yenile', sub: 'Eski bağlantı hemen çalışmaz olur', okTxt: 'Yenile', danger: true, body: aff([['Eski bağlantı', 'Kapanır', 'Takvimlerin güncellenmeyi bırakır.'], ['Yeni bağlantı', 'Oluşur', 'Takvim uygulamalarına yeniden eklemen gerekir.']]), onOk: function () { icsMake(true); } }); }
    function icsOff() { openSheet({ t: 'Bağlantıyı kapat', sub: 'Takvimlerin güncellenmeyi bırakır', okTxt: 'Kapat', danger: true, body: aff([['Bağlantı', 'Silinir', 'Daha sonra yenisini oluşturabilirsin.'], ['Takvimdeki dersler', 'Kalır', 'Uygulamandan elle silebilirsin.']]), onOk: function () { ICS.on = false; ICS.tok = ''; if (SHARED.audit) SHARED.audit('Takvim', 'Takvim bağlantısı iptal edildi', ME, 'ok', 'Üye', '', ME); closeSheet(); renderIcs(); toast('Takvim bağlantısı kapatıldı'); } }); }
    $$('mk-notif').addEventListener('change', function (e) { var c = e.target.closest('[data-np]'); if (!c) return; NP[c.getAttribute('data-np')] = c.checked; toast('Tercih kaydedildi'); });

    /* Çekmece */
    var sh = $$('m-sheet'), sc = $$('m-scrim'), cur = null, op = null;
    function mmss(s) { return pad(Math.floor(s / 60)) + ':' + pad(s % 60); }
    function aff(rows) { return '<ul class="aff">' + rows.map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + r[1] + '</b></span>' + (r[2] ? '<span class="ch">' + r[2] + '</span>' : '') + '</li>'; }).join('') + '</ul>'; }
    function openSheet(o) { cur = o; op = document.activeElement; $$('m-sh-t').textContent = o.t; $$('m-sh-sub').textContent = o.sub || ''; $$('m-sh-b').innerHTML = o.body; $$('m-sh-ok').textContent = o.okTxt; $$('m-sh-ok').className = 'btn' + (o.danger ? ' danger' : ''); $$('m-sh-cancel').textContent = o.noTxt || 'Vazgeç'; $$('m-sh-cancel').hidden = false; sh.hidden = sc.hidden = false; swap(sh); if (o.chk) o.chk(); else $$('m-sh-ok').disabled = false; (sh.querySelector('input,textarea,select') || $$('m-sh-ok')).focus(); }
    function closeSheet() { sh.hidden = sc.hidden = true; cur = null; if (op && op.focus && document.contains(op)) op.focus(); }
    $$('m-sh-x').addEventListener('click', closeSheet); $$('m-sh-cancel').addEventListener('click', function () { if (cur && cur.onNo) cur.onNo(); closeSheet(); }); sc.addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) closeSheet(); });
    sh.addEventListener('input', function () { if (cur && cur.chk) cur.chk(); }); sh.addEventListener('change', function () { if (cur && cur.chk) cur.chk(); });
    $$('m-sh-ok').addEventListener('click', function () { if ($$('m-sh-ok').disabled || !cur) return; var f = cur.onOk; f(); });

    /* Rezervasyon oluştur / iptal et */
    function syncAdmin() { var s = me(), u = upcoming().filter(function (x) { return BK[key(x.s, x.d)] || true; })[0]; s.next = u ? DN[dow(u.d)] + ' ' + hm(u.s.s) : ''; if (SHARED.refreshMembers) SHARED.refreshMembers(); }
    function doBook(s, d, ent) {
      var m = me(), k = key(s, d); BK[k] = { ent: ent, via: 'self' }; DEL[k] = (DEL[k] || 0) + 1; delete WL[k];
      if (m.k === 'c') { m.av--; m.rs++; }
      m.rez.unshift({ d: rezD(s, d), c: s.t, r: 'up', y: 'wait' }); syncAdmin();
    }
    function doCancel(s, d) {
      var m = me(), k = key(s, d), free = freeCancel(s, d), p = pol(), self = !!BK[k], hakIade = free || !p.gec;
      delete BK[k]; if (isGrp(s) && !self) GX[k] = 1; DEL[k] = (DEL[k] || 0) - 1;
      var r = m.rez.filter(function (x) { return x.r === 'up' && x.c === s.t && x.d === rezD(s, d); })[0]; if (r) r.r = 'cancelled';
      if (self && m.k === 'c') { m.rs--; if (hakIade) m.av++; else { m.cn++; if (m.led) m.led.unshift({ d: fd(TODAY), t: 'Geç iptal: ' + s.t, n: '-1' }); } }
      syncAdmin(); return hakIade;
    }
    function bookSheet(s, d) {
      var E = ents(), fc = freeCancel(s, d), p = pol(), ms = minsTo(s, d);
      var body = '<div class="field"><span class="label">Hangi hakkınla?</span><div class="scope" role="radiogroup" aria-label="Hak seç">' + E.map(function (e, i) { return '<label class="opt' + (e.ok ? '' : ' ap-off') + '"><input type="radio" name="mb-e" value="' + e.id + '"' + (e.ok ? (i === 0 ? ' checked' : '') : ' disabled') + '><span><b>' + esc(e.n) + '</b><small>' + esc(e.ok ? e.sub : e.why) + '</small></span></label>'; }).join('') + '</div></div>' +
        aff([['Ders', esc(s.t), when(s, d) + ' · ' + esc(SHARED.coachOf(s)) + ' · ' + esc(s.r)], ['Hak', me().k === 'c' ? '1 ders ayrılır' : 'Sınırsız', me().k === 'c' ? 'Yoklama kapanınca kullanılır. Kalan: ' + (me().av - 1) + ' ders.' : ''], ['Ücretsiz iptal', fc ? freeUntil(s, d) + '\'e kadar' : 'Süre geçti', fc ? '' : 'Bu derste iptal edersen ' + (p.gec ? 'hakkın düşer.' : 'hak iade edilir.')]]);
      openSheet({ t: 'Rezervasyon oluştur', sub: s.t + ', ' + when(s, d), body: body, okTxt: 'Kayıt ol', onOk: function () { var e = $$('m-sh-b').querySelector('input[name="mb-e"]:checked'); if (!e) return; doBook(s, d, ents()[0].n); closeSheet(); render(); toast('Rezervasyonun oluşturuldu'); } });
    }
    function cancelSheet(s, d) {
      var fc = freeCancel(s, d), p = pol(), k = key(s, d), self = !!BK[k], iade = fc || !p.gec, grp = isGrp(s) && !self, wq = BASEQ[s.id] || 0;
      var rows = grp ? [['Katılım', 'Bu hafta iptal', 'Sabit grup üyeliğin sürer, yalnızca ' + fd(d) + ' dersine katılmayacaksın.']] : [['Hak', iade ? '1 ders iade' : '1 ders düşer', fc ? 'Ücretsiz iptal süresi içindesin.' : 'Ücretsiz iptal süresi geçti (' + p.free + ' saat). ' + (p.gec ? 'Stüdyo politikası gereği hak kullanılmış sayılır.' : 'Politika gereği hak yine de iade edilir.')]];
      rows.push(['Yer', '1 yer boşalır', wq || WL[k] ? 'Bekleme listesindeki ilk üyeye süreli teklif gider.' : 'Başka üyeler kayıt olabilir.']);
      openSheet({ t: 'Rezervasyonu iptal et', sub: s.t + ', ' + when(s, d), body: aff(rows) + (fc ? '' : '<p class="note" role="alert">Bu iptal hakkını etkiler. Emin değilsen vazgeç.</p>'), okTxt: 'Rezervasyonu iptal et', danger: true, noTxt: 'Vazgeç', onOk: function () { var r = doCancel(s, d); closeSheet(); render(); toast(grp ? 'Bu haftaki katılımın iptal edildi' : r ? 'İptal edildi, hakkın iade edildi' : 'İptal edildi, hakkın düştü'); } });
    }
    function joinSheet(s, d) {
      var k = key(s, d), pos = (BASEQ[s.id] || 0) + 1;
      openSheet({ t: 'Bekleme listesine gir', sub: s.t + ', ' + when(s, d), body: aff([['Sıran', '#' + pos, 'Yer açılırsa sırayla teklif gider.'], ['Teklif süresi', pol().offer + ' dk', 'Süre içinde yanıtlamazsan sıra bir sonrakine geçer. Seans başlayınca teklif biter.'], ['Hak', 'Şimdilik ayrılmaz', 'Teklifi kabul edince 1 ders ayrılır.']]), okTxt: 'Sıraya gir', onOk: function () { WL[k] = { pos: pos, offer: null }; closeSheet(); render(); toast('Sıradasın: #' + pos); } });
    }
    var tick = null;
    function startTick() { if (tick) return; tick = setInterval(function () { var k = nowOffer(); if (!k) { clearInterval(tick); tick = null; return; } var e = WL[k]; e.offer.left--; document.querySelectorAll('[data-offt]').forEach(function (n) { n.textContent = mmss(Math.max(0, e.offer.left)); }); if (e.offer.left <= 0) { var q = parseKey(k); delete WL[k]; if (cur && cur.offerKey === k) closeSheet(); render(); toast('Teklif süresi doldu, sıran bir sonrakine geçti'); } }, 1000); }
    function offerSheet(s, d) {
      var k = key(s, d), e = WL[k]; if (!e || !e.offer) return;
      openSheet({ t: 'Yer teklifi', sub: s.t + ', ' + when(s, d), offerKey: k, body: '<p class="note" style="margin:0" role="status">Kalan süre: <b class="tnum" data-offt>' + mmss(e.offer.left) + '</b>. Süre dolarsa teklif sıradakine geçer.</p>' + aff([['Ders', esc(s.t), when(s, d) + ' · ' + esc(s.r)], ['Hak', me().k === 'c' ? '1 ders ayrılır' : 'Sınırsız', 'Kabul edersen rezervasyonun hemen oluşur.']]), okTxt: 'Yeri kabul et', noTxt: 'Reddet', onNo: function () { delete WL[k]; render(); toast('Teklifi reddettin, sıran silindi'); }, onOk: function () { doBook(s, d, ents()[0].n); closeSheet(); render(); toast('Yer senin, rezervasyonun oluştu'); } });
      $$('m-sh-x').focus();
    }
    function leaveSheet(s, d) { var k = key(s, d); openSheet({ t: 'Sıradan çık', sub: s.t + ', ' + when(s, d), body: aff([['Sıran', '#' + WL[k].pos, 'Çıkarsan sırayı kaybedersin, tekrar girersen en sona düşersin.']]), okTxt: 'Sıradan çık', danger: true, onOk: function () { delete WL[k]; closeSheet(); render(); toast('Sıradan çıktın'); } }); }

    /* Özel ders talebi */
    function coachesP() { return (SHARED.sd ? SHARED.sd.IN : []).filter(function (e) { return e.on && e.d.indexOf('Özel ders') > -1; }); }
    function reqSheet() {
      var cs = coachesP(), max = pol().open, mn = iso(TODAY), mx = iso(addD(TODAY, max));
      var body = '<div class="form-grid two-col"><div class="field wide"><label class="label" for="mq-c">Eğitmen</label><select class="select" id="mq-c">' + cs.map(function (e) { return '<option value="' + esc(e.n) + '">' + esc(e.n) + '</option>'; }).join('') + '</select></div><div class="field"><label class="label" for="mq-d">Tarih</label><input class="input" id="mq-d" type="date" min="' + mn + '" max="' + mx + '"></div><div class="field"><label class="label" for="mq-t">Başlangıç</label><input class="input tnum" id="mq-t" type="time" step="900" value="16:00"></div><div class="field wide"><span class="label">Süre</span><div class="seg" id="mq-l" role="group" aria-label="Süre"><button type="button" data-l="45" aria-pressed="true">45 dk</button><button type="button" data-l="60" aria-pressed="false">60 dk</button></div></div><div class="field wide"><label class="label" for="mq-n">Not<span class="hint">İsteğe bağlı</span></label><textarea class="input" id="mq-n" rows="2" placeholder="Örn. düğün dansı için hazırlık"></textarea></div></div><p class="note" id="mq-e" role="alert" hidden style="color:var(--destructive)"></p>' + aff([['Hak', 'Onaylanınca 1 ders', 'Paketine göre kullanılır. Talep göndermek hakkını ayırmaz.']]);
      openSheet({ t: 'Özel ders talebi', sub: 'Stüdyo C. Uygun değilse alternatif öneririz.', body: body, okTxt: 'Talebi gönder', chk: reqChk, onOk: function () {
        var d = $$('mq-d').value, l = +$$('mq-l').querySelector('[aria-pressed="true"]').getAttribute('data-l'), c = $$('mq-c').value;
        var nr = { id: rid++, d: d, s: pm($$('mq-t').value), l: l, c: c.split(' ')[0] + ' ' + c.split(' ')[1][0] + '.', st: 'wait', at: fd(TODAY) + ' ' + hm(NOW), note: $$('mq-n').value.trim() }; REQ.unshift(nr); if (SHARED.lrFromMember) nr.lr = SHARED.lrFromMember({ n: me().n, d: d, s: nr.s, l: l, c: nr.c, note: nr.note }); closeSheet(); renderOzel(); toast('Talebin gönderildi');
      } });
      $$('mq-l').addEventListener('click', function (e) { var b = e.target.closest('button[data-l]'); if (!b) return; $$('mq-l').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); reqChk(); });
    }
    function pm(t) { var p = (t || '').split(':'); return p.length === 2 && p[0] !== '' ? +p[0] * 60 + +p[1] : NaN; }
    function reqChk() {
      var dv = $$('mq-d').value, t = pm($$('mq-t').value), l = +$$('mq-l').querySelector('[aria-pressed="true"]').getAttribute('data-l'), c = $$('mq-c').value, err = '';
      if (dv && !isNaN(t)) {
        var d = pd(dv), w = SHARED.sdWin ? SHARED.sdWin(c, dow(d)) : undefined, ts = d.getTime() + t * 60000;
        if (ts <= nowTs) err = 'Geçmiş bir saat seçtin.';
        else if (w === null) err = c.split(' ')[0] + ' ' + DL[dow(d)] + ' günü çalışmıyor.';
        else if (w && (t < w[0] || t + l > w[1])) err = c.split(' ')[0] + ' bu gün yalnızca ' + hm(w[0]) + ' - ' + hm(w[1]) + ' arası uygun.';
        else { var cl = sessOn(d).filter(function (s) { return booked(s, d) && t < s.s + s.l && t + l > s.s; })[0]; if (cl) err = 'Bu saatte "' + cl.t + '" dersin var.'; else if (REQ.some(function (r) { return r.d === dv && (r.st === 'wait' || r.st === 'alt') && t < r.s + r.l && t + l > r.s; })) err = 'Bu saatte bekleyen bir talebin var.'; }
      }
      $$('mq-e').hidden = !err; $$('mq-e').textContent = err; $$('m-sh-ok').disabled = !(dv && !isNaN(t) && !err);
    }
    $$('mo-new').addEventListener('click', reqSheet);
    function docSheet(id) {
      var d = (SHARED.docsOf ? SHARED.docsOf(ME) : []).filter(function (x) { return x.id === id; })[0]; if (!d) return;
      openSheet({ t: d.n, sub: 'Sürüm ' + d.v + (d.date ? ', yayın ' + d.date : ''), body: '<div class="card-c" style="border:1px solid var(--border);border-radius:10px;max-height:14rem;overflow:auto"><p class="muted">' + (d.kind === 'txt' && d.txt ? esc(d.txt) : 'Bu belge ' + esc(d.need.join(' ve ').toLocaleLowerCase('tr')) + ' için gereklidir. Tam metin stüdyo tarafından yayınlanan sürümdür; tasarım önizlemesinde özet gösterilir.') + '</p></div><label class="opt"><input type="checkbox" id="md-ok"><span><b>Okudum ve kabul ediyorum</b><small>Kabulün sürüm ve zaman bilgisiyle kaydedilir.</small></span></label>', okTxt: 'Kabul et', chk: function () { $$('m-sh-ok').disabled = !$$('md-ok').checked; }, onOk: function () { SHARED.docAccept(ME, id); closeSheet(); render(); toast('Belge kabul edildi'); } });
    }

    /* Tıklama yönlendirme */
    document.addEventListener('click', function (e) {
      var b = e.target.closest('#mshell [data-a]'); if (!b) return; var a = b.getAttribute('data-a');
      var s = b.getAttribute('data-s') ? byId(b.getAttribute('data-s')) : null, d = b.getAttribute('data-d') ? pd(b.getAttribute('data-d')) : null;
      if (a === 'book') bookSheet(s, d); else if (a === 'cancel') cancelSheet(s, d); else if (a === 'wjoin') joinSheet(s, d); else if (a === 'wleave') leaveSheet(s, d); else if (a === 'offer') offerSheet(s, d);
      else if (a === 'docs') location.hash = '#m-hesap';
      else if (a === 'doc') docSheet(+b.getAttribute('data-doc'));
      else if (a === 'wdemo') { var k = key(s, d), ms = minsTo(s, d), mins = Math.min(pol().offer, ms); if (mins <= 0) { toast('Ders başladı, teklif verilmez'); return; } WL[k].offer = { left: mins * 60 }; startTick(); render(); toast('Yer açıldı, ' + mins + ' dk içinde yanıtla'); }
      else if (a === 'rwd' || a === 'racc' || a === 'rrej') reqAct(a, +b.getAttribute('data-r'));
    });
    function reqAct(a, id) {
      var r = REQ.filter(function (x) { return x.id === id; })[0]; if (!r) return; var d = pd(r.d);
      if (a === 'rwd') openSheet({ t: 'Talebi geri çek', sub: DL[dow(d)] + ', ' + fd(d) + ' ' + hm(r.s), body: aff([['Talep', 'Geri çekilir', 'Stüdyo yanıtlamadan önce geri çekebilirsin. Hakkın etkilenmez.']]), okTxt: 'Geri çek', danger: true, onOk: function () { r.st = 'wd'; if (SHARED.lrMemberAct) SHARED.lrMemberAct(r.lr, 'wd'); closeSheet(); renderOzel(); toast('Talebin geri çekildi'); } });
      else if (a === 'racc') { var ad = pd(r.alt.d); openSheet({ t: 'Alternatifi kabul et', sub: DL[dow(ad)] + ', ' + fd(ad) + ' ' + hm(r.alt.s), body: aff([['Yeni saat', hm(r.alt.s) + ' - ' + hm(r.alt.s + r.l), 'Önceki isteğin (' + hm(r.s) + ') iptal olur.'], ['Hak', 'Onayla ayrılır', 'Kabul ettiğinde 1 ders ayrılır.']]), okTxt: 'Kabul et', onOk: function () { r.d = r.alt.d; r.s = r.alt.s; r.alt = null; r.st = 'ok'; if (SHARED.lrMemberAct) SHARED.lrMemberAct(r.lr, 'ok', { d: r.d, s: r.s, l: r.l }); closeSheet(); renderOzel(); toast('Özel dersin onaylandı'); } }); }
      else openSheet({ t: 'Alternatifi reddet', sub: DL[dow(d)] + ', ' + fd(d) + ' ' + hm(r.s), body: aff([['Talep', 'Kapanır', 'Alternatifi reddedince bu talep kapanır, yeni talep açabilirsin.']]), okTxt: 'Reddet', danger: true, onOk: function () { r.st = 'no'; r.alt = null; r.note = 'Alternatifi reddettin'; if (SHARED.lrMemberAct) SHARED.lrMemberAct(r.lr, 'rej'); closeSheet(); renderOzel(); toast('Alternatif reddedildi'); } });
    }

    /* Render ve rota */
    function render() {
      var name = (location.hash || '').slice(1);
      if (name === 'm-dersler') renderDers(); else if (name === 'm-rez') renderRez(); else if (name === 'm-haklarim') renderHak(); else if (name === 'm-ozel') renderOzel(); else if (name === 'm-hesap') renderHesap(); else if (name === 'm-bildirim') renderBil();
      renderCnt();
    }
    function renderCnt() { var c = $$('m-cnt'), n = Object.keys(WL).filter(function (k) { return WL[k].offer; }).length; if (c) { c.textContent = n; c.hidden = !n; } var b = $$('m-bell-n'), u = notifs().filter(function (x) { return !NR[x.id]; }).length; if (b) { b.textContent = u; b.hidden = !u; } }
    /* Bildirim merkezi: teklif, talep yanıtı ve hatırlatmalar aynı kaynaklardan türer; okundu durumu burada tutulur */
    var NR = {};
    function notifs() {
      var L = [];
      Object.keys(WL).forEach(function (k) { if (WL[k].offer) { var q = parseKey(k); L.push({ id: 'o' + k, t: 'Yer teklifi: ' + q.s.t, d: when(q.s, q.d) + '. Süre dolmadan yanıtla.', tm: 'Şimdi', h: '#m-rez', hot: true }); } });
      REQ.forEach(function (r) {
        var dd = fd(pd(r.d));
        if (r.st === 'alt') L.push({ id: 'q' + r.id + 'alt', t: 'Özel ders için alternatif saat önerildi', d: dd + ' için stüdyo yeni saat önerdi.', tm: '2 Kas', h: '#m-ozel', hot: true });
        else if (r.st === 'ok' && r.id !== 3) L.push({ id: 'q' + r.id + 'ok', t: 'Özel ders talebin onaylandı', d: dd + ', ' + hm(r.s) + '. Seans oluşturuldu.', tm: '4 Kas', h: '#m-rez' });
        else if (r.st === 'no') L.push({ id: 'q' + r.id + 'no', t: 'Özel ders talebin reddedildi', d: dd + ', ' + hm(r.s) + '. ' + (r.note || ''), tm: '4 Kas', h: '#m-ozel' });
      });
      L.push({ id: 'h1', t: 'Ders hatırlatması', d: 'Çar 4 Kas 19:00, Salsa. Dersten 2 saat önce.', tm: '4 Kas 17:00', h: '#m-rez', em: NP.r1 ? 'sent' : 'off' });
      L.push({ id: 'h2', t: 'Hakkın azalıyor', d: '8 derslik paketinde 2 ders kaldı.', tm: '3 Kas', h: '#m-haklarim', em: NP.low ? 'queued' : 'off' });
      L.forEach(function (n) { if (!n.em) n.em = /reddedildi/.test(n.t) ? 'fail' : 'sent'; });
      return L;
    }
    function renderBil() {
      var L = notifs(); $$('mb-list').innerHTML = L.map(function (n) { var u = !NR[n.id]; return '<li class="slot"><div class="time"><span class="tnum">' + esc(n.tm) + '</span></div><div><h3>' + (u ? '<span class="badge solid" style="margin-right:6px">Yeni</span>' : '') + esc(n.t) + '</h3><p class="meta">' + esc(n.d) + ' <span class="badge soft" style="margin-left:4px">E-posta: ' + ({ sent: 'gönderildi', queued: 'kuyrukta', fail: 'gönderilemedi, yeniden denenecek', off: 'kapalı' })[n.em] + '</span></p></div><a class="btn outline sm" href="' + n.h + '" data-nr="' + n.id + '">Aç</a></li>'; }).join('') || '<li class="slot empty"><span class="muted">Bildirimin yok.</span></li>';
      renderCnt();
    }
    $$('mb-list').addEventListener('click', function (e) { var a = e.target.closest('[data-nr]'); if (a) { NR[a.getAttribute('data-nr')] = 1; renderCnt(); } });
    $$('mb-all').addEventListener('click', function () { notifs().forEach(function (n) { NR[n.id] = 1; }); renderBil(); toast('Tümü okundu'); });
    SHARED.lrFromAdmin = function (lr, st, o) {
      var r = REQ.filter(function (x) { return x.lr === lr; })[0]; if (!r) return; r.st = st; o = o || {};
      if (st === 'alt') r.alt = { d: o.d, s: o.s }; else r.alt = null;
      if (st === 'no') r.note = 'Stüdyo reddetti: ' + (o.why || '');
      if (st === 'ok' && o.d) { r.d = o.d; r.s = o.s; }
      renderCnt();
    };
    SHARED.memberRender = render;
    $$('m-theme').addEventListener('click', function () { $$('theme-btn').click(); $$('m-theme').innerHTML = ic(document.documentElement.getAttribute('data-theme') === 'dark' ? 'sun' : 'moon'); });
    $$('m-role').addEventListener('click', function (e) { var b = e.target.closest('button[data-role]'); if (b && SHARED.roleTo) SHARED.roleTo(b.getAttribute('data-role')); });
    var ex = $$('role-sw'); if (ex) { var ub = document.createElement('button'); ub.type = 'button'; ub.setAttribute('data-role', 'uye'); ub.setAttribute('aria-pressed', 'false'); ub.textContent = 'Üye'; ex.appendChild(ub); }
    swap($$('mshell')); swap($$('m-sheet'));
  })();

  
/* ---------- Merkezler arası hesaplaşma (C3) ve birleşik rapor (C4). Kurgusal veri ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="merkezler"]');
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function CE() { return SHARED.centers(); }
    function cn(id) { var c = CE().filter(function (x) { return x.id === id; })[0]; return c ? c.n : '-'; }
    function tl(n) { return SHARED.tl ? SHARED.tl(n) : '₺' + Math.abs(n).toLocaleString('tr-TR'); }
    function aud(a, o, d) { if (SHARED.audit) SHARED.audit('Hesaplaşma', a, o, 'ok', d || ''); }
    var sub = 'mov', ACT = 'Ayşe Y.', mfil = 'all', VAL = null, seq = { r: 3, m: 10 }, rep = { who: 'org' };
    var AUTH = { 1: ['Ayşe Y.'], 2: ['Mehmet K.'], 3: [] }, DEL = [{ c: 2, who: 'Zeynep A.', until: '30 Kas' }];
    var PROD = [{ n: '12 derslik paket', use: [1, 2, 3], val: 150, sold: 'Sınırsız merkez satışı' }, { n: '8 derslik paket', use: [1], val: 150 }, { n: 'Aylık sınırsız', use: [1, 2], val: 125 }, { n: 'Deneme dersi', use: [1, 2, 3], val: 200 }];
    var MOV = [
      { id: 1, d: '1 Kas', m: 'Deniz Yalçın', no: 'AB-10043', pr: '12 derslik paket', sold: 2, used: 3, ls: 'Salsa 19:00', v: 150, st: 'open', k: 'r-101' },
      { id: 2, d: '2 Kas', m: 'Deniz Yalçın', no: 'AB-10043', pr: '12 derslik paket', sold: 3, used: 2, ls: 'Bachata 18:30', v: 150, st: 'open', k: 'r-102' },
      { id: 3, d: '2 Kas', m: 'Selin Aksoy', no: 'AB-10041', pr: '12 derslik paket', sold: 1, used: 2, ls: 'Bachata 20:00', v: 150, st: 'requested', k: 'r-103', rq: 2 },
      { id: 4, d: '3 Kas', m: 'Ece Mutlu', no: 'AB-10044', pr: 'Aylık sınırsız', sold: 1, used: 2, ls: 'Salsa 19:00', v: 125, st: 'open', k: 'r-104' },
      { id: 5, d: '3 Kas', m: 'Kerem Zorlu', no: 'AB-10042', pr: 'Aylık sınırsız', sold: 1, used: 2, ls: 'Salsa 19:00', v: 125, st: 'open', k: 'r-105' },
      { id: 6, d: '28 Eki', m: 'Onur Çelik', no: 'AB-10047', pr: '12 derslik paket', sold: 2, used: 1, ls: 'Tango 18:00', v: 150, st: 'settled', k: 'r-090', rq: 1 }
    ];
    var REQ = [
      { id: 1, cr: 1, db: 2, mv: [6], amt: 150, st: 'accepted', by: 'Ayşe Y.', at: '29 Eki', dec: 'Mehmet K.', why: '', note: 'Ekim hesaplaşması' },
      { id: 2, cr: 2, db: 1, mv: [3], amt: 150, st: 'pending', by: 'Mehmet K.', at: '4 Kas', dec: '', why: '', note: 'Kasım ilk hafta' }
    ];
    function can(who, c) { return AUTH[c].indexOf(who) > -1 || DEL.some(function (d) { return d.c === c && d.who === who; }); }
    function team() { return SHARED.teamNames ? SHARED.teamNames() : ['Ayşe Y.', 'Mehmet K.']; }
    function mOf(id) { return MOV.filter(function (m) { return m.id === id; })[0]; }
    function rOf(id) { return REQ.filter(function (r) { return r.id === id; })[0]; }
    (SHARED.renamers = SHARED.renamers || []).push(function (o, n) { MOV.forEach(function (m) { if (m.no === 'AB-10041' && m.m === o) m.m = n; }); });
    SHARED.settleOpen = function () { return MOV.filter(function (m) { return m.st !== 'settled'; }).length + REQ.filter(function (r) { return r.st === 'pending'; }).length; };
    SHARED.orgExtra = function () { var t = CE().filter(function (c) { return c.on && c.id !== 1; }).reduce(function (s, c) { return s + c.mem; }, 0); return t - (SHARED.pplShared ? SHARED.pplShared() : 0); };
    function deny(t, b) { SHARED.dlg({ t: t, b: '<p class="muted">' + b + '</p>' }); }
    function actSel() { return '<select class="select" id="mc-sa" aria-label="İşlemi yapan kişi" style="width:12rem;height:32px">' + team().map(function (n) { return '<option' + (n === ACT ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select>'; }
    function form(t, body, val, ok, fn) { VAL = val; SHARED.dlg({ t: t, b: body, ok: ok, dis: true, fn: function () { VAL = null; fn(); } }); }
    $$('tm-dlg').addEventListener('input', function () { if (VAL && $$('tm-dok') && $$('mc-sq')) $$('tm-dok').disabled = !VAL(); }); $$('tm-dlg').addEventListener('change', function () { if (VAL && $$('tm-dok') && $$('mc-sq')) $$('tm-dok').disabled = !VAL(); });
    var ST = { open: ['soft', 'Açık'], requested: ['', 'Talepte'], settled: ['soft', 'Kapandı'] };
    
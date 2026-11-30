import { SHARED, swap, toast } from './kabuk.js';
import { dock, renderList, stu } from './uyeler.js';
import { profile } from './uye-islemleri.js';
(function () {
    var H0 = 8, H1 = 22, PX = 56 / 60, SNAP = 15;
    var TODAY = new Date(2026, 10, 4), NOW = 14 * 60 + 20;
    var DN = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], MN = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    var ROOMS = { 'Salon A': 16, 'Salon B': 12, 'Stüdyo C': 2 };
    var S = [
      { id: 'a', d: 0, s: 14 * 60 + 30, l: 60, t: 'Arjantin tango teknik', r: 'Salon A', h: 7, c: 12 },
      { id: 'b', d: 0, s: 18 * 60 + 30, l: 60, t: 'Bachata başlangıç', r: 'Salon B', h: 9, c: 12 },
      { id: 'c', d: 1, s: 10 * 60, l: 60, t: 'Pilates mat', r: 'Salon B', h: 6, c: 10 },
      { id: 'd', d: 1, s: 19 * 60, l: 60, t: 'Salsa orta', r: 'Salon A', h: 10, c: 12, grp: ['Merve Tan', 'Nehir Gür'] },
      { id: 'e', d: 2, s: 12 * 60 + 30, l: 45, t: 'Özel ders · Selin Aksoy', r: 'Stüdyo C', h: 1, c: 1, p: 1 },
      { id: 'f', d: 2, s: 14 * 60 + 30, l: 60, t: 'Arjantin tango teknik', r: 'Salon A', h: 8, c: 12 },
      { id: 'g', d: 2, s: 18 * 60 + 30, l: 60, t: 'Bachata başlangıç', r: 'Salon B', h: 9, c: 12 },
      { id: 'h', d: 2, s: 19 * 60, l: 90, t: 'Salsa başlangıç', r: 'Salon A', h: 5, c: 14 },
      { id: 'i', d: 3, s: 10 * 60, l: 60, t: 'Pilates mat', r: 'Salon B', h: 4, c: 10 },
      { id: 'j', d: 3, s: 18 * 60, l: 60, t: 'Salsa başlangıç', r: 'Salon A', h: 8, c: 14, grp: ['Selin Aksoy', 'Burak Kaya'] },
      { id: 'k', d: 4, s: 18 * 60, l: 60, t: 'Salsa orta', r: 'Salon A', h: 0, c: 12, x: 1 },
      { id: 'l', d: 4, s: 19 * 60, l: 60, t: 'Bachata orta', r: 'Salon B', h: 12, c: 12, grp: ['Derya Sönmez'] },
      { id: 'm', d: 5, s: 11 * 60, l: 120, t: 'Hafta sonu atölyesi', r: 'Salon A', h: 14, c: 16 },
      { id: 'n', d: 5, s: 15 * 60, l: 45, t: 'Özel ders · Burak Kaya', r: 'Stüdyo C', h: 1, c: 1, p: 1 }
    ];
    SHARED.cal = S;
    SHARED.calEff = function (id, date) { var x = S.filter(function (q) { return q.id === id; })[0]; if (!x) return null; var k = key(x, mon(date)); return saved[k] || null; };
    SHARED.calAll = function () { var wk = mon(TODAY); return S.filter(function (x) { return live(x, wk); }).map(function (x) { return { s: ovrS(x, wk), x: isX(x, wk) }; }); };
    function isoD(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    var coachF = '', view = 'week', anchor = new Date(TODAY), room = '', pending = {}, saved = {}, ovr = {};
    var $c = document.getElementById('cal'), $sc = document.getElementById('cal-scroll'), first = true;
    function mon(d) { var x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); x.setHours(0, 0, 0, 0); return x; }
    function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
    function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
    function same(a, b) { return a.toDateString() === b.toDateString(); }
    function key(s, wk) { return s.id + '@' + wk.getTime(); }
    /* Pazar-ilk görünümde ilk sütun önceki haftanın Pazar'ıdır: o sütundaki seanslar önceki haftanın kaydıdır ve düzenlenebilir. */
    function wkOf(el) { return el && el.closest && el.closest('.cal-col[data-pw]') ? addD(mon(anchor), -7) : mon(anchor); }
    function eff(s, wk) { var k = key(s, wk); return pending[k] || saved[k] || { d: s.d, s: s.s, l: s.l }; }
    function isPast(day, e) { return day < TODAY && !same(day, TODAY) || (same(day, TODAY) && e.s + e.l <= NOW); }
    function ovrS(s, wk) { var o = ovr[key(s, wk)]; return o ? Object.assign({}, s, o) : s; }
    function live(s, wk) { var t = wk.getTime(); return (!s.from || t >= s.from) && (!s.until || t <= s.until) && (!s.once || t === s.once); }
    function isX(s, wk) { return !!(s.x || (s.xs && s.xs[wk.getTime()])); }
    function items(wk) {
      return S.filter(function (s) { return live(s, wk); }).map(function (s) { var e = eff(s, wk), day = addD(wk, e.d); return { s: ovrS(s, wk), x: isX(s, wk), e: e, day: day, k: key(s, wk), past: isPast(addD(wk, s.d), { s: s.s, l: s.l }), draft: !!pending[key(s, wk)] }; })
        .filter(function (o) { return !room || o.s.r === room; })
        .filter(function (o) { return !coachF || SHARED.coachOf(o.s) === coachF; });
    }
    function conflicts(wk) {
      var all = S.filter(function (s) { return live(s, wk); }).map(function (s) { var e = eff(s, wk); return { k: key(s, wk), d: e.d, a: e.s, b: e.s + e.l, r: ovrS(s, wk).r, x: isX(s, wk), t: s.t }; }).filter(function (o) { return !o.x; }), bad = {}, msgs = [];
      for (var i = 0; i < all.length; i++) for (var j = i + 1; j < all.length; j++) {
        var p = all[i], q = all[j];
        if (p.d === q.d && p.r === q.r && p.a < q.b && q.a < p.b) { bad[p.k] = bad[q.k] = 1; msgs.push(p.r + ', ' + DN[p.d] + ' ' + hm(Math.max(p.a, q.a)) + ': ' + p.t + ' ile ' + q.t + ' çakışıyor'); }
      }
      return { bad: bad, msgs: msgs };
    }
    function tmin(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
    function evItems(wk) {
      if (coachF || !SHARED.ev) return [];
      var out = [];
      SHARED.ev.E.forEach(function (x) {
        if (x.st !== 'pub' && x.st !== 'done' && x.st !== 'cancel') return;
        var p = x.d.split('-'), dt = new Date(+p[0], +p[1] - 1, +p[2]), dd = Math.round((dt - wk) / 864e5);
        if (dd < 0 || dd > 6) return;
        if (room && !(x.loc === 'in' && x.room === room)) return;
        var a = tmin(x.s), b = tmin(x.e); a = Math.max(a, H0 * 60); b = Math.min(b, H1 * 60); if (b <= a) return;
        out.push({ ev: x, e: { d: dd, s: a, l: b - a }, day: dt, k: 'ev' + x.id, x: x.st === 'cancel', past: x.st === 'done' || isPast(dt, { s: a, l: b - a }) });
      });
      return out;
    }
    function evoHtml(o, mine) {
      var x = o.ev, top = (o.e.s - H0 * 60) * PX, h = o.e.l * PX - 2, w = 100 / o.n, bad = false;
      if (x.loc === 'in' && !o.x) S.forEach(function (s) { if (!live(s, mon(o.day))) return; var q = eff(s, mon(o.day)), os = ovrS(s, mon(o.day)); if (!isX(s, mon(o.day)) && q.d === o.e.d && os.r === x.room && q.s < o.e.s + o.e.l && o.e.s < q.s + q.l) bad = true; });
      var cls = 'ev eve' + (o.past ? ' past' : '') + (o.x ? ' cx' : '') + (bad ? ' bad' : '');
      return '<div class="' + cls + '" tabindex="0" role="button" data-eid="' + x.id + '" style="top:' + top + 'px;height:' + h + 'px;left:calc(' + (o.lane * w) + '% + 2px);width:calc(' + w + '% - 4px)" aria-label="Etkinlik: ' + x.t + '">' +
        '<span class="tm">' + hm(o.e.s) + ' - ' + hm(o.e.s + o.e.l) + (o.x ? ' · İptal' : '') + '</span><span class="tt">' + x.t + '</span>' +
        (o.e.l < 45 ? '' : '<span class="mt"><span class="badge" style="padding:0 6px">Etkinlik</span> ' + (x.loc === 'in' ? x.room : 'Dışarıda') + (bad ? ' · Salon çakışması' : '') + '</span>') + '</div>';
    }
    function lanes(list) {
      list.sort(function (a, b) { return a.e.s - b.e.s; });
      var cols = [], out = [];
      list.forEach(function (o) {
        var c = 0; while (cols[c] && cols[c] > o.e.s) c++; cols[c] = o.e.s + o.e.l; o.lane = c;
      });
      list.forEach(function (o) {
        var n = 1; list.forEach(function (p) { if (p !== o && p.e.s < o.e.s + o.e.l && o.e.s < p.e.s + p.e.l) n = Math.max(n, p.lane + 1, o.lane + 1); });
        o.n = n;
      });
      return list;
    }
    function evHtml(o, bad) {
      var s = o.s, top = (o.e.s - H0 * 60) * PX, h = o.e.l * PX - 2, w = 100 / o.n;
      var cls = 'ev' + (o.past ? ' past' : '') + (o.x ? ' cx' : '') + (s.p ? ' priv' : '') + (!s.once ? ' ser' : '') + (o.draft ? ' draft' : '') + (bad[o.k] ? ' bad' : '');
      var full = s.h >= s.c, short = o.e.l < 45;
      var cs = SHARED.coachOf ? SHARED.coachOf(s) : '', na = cs && SHARED.sdIssue && !o.x && !o.past ? SHARED.sdIssue(SHARED.coachFull(cs), isoD(o.day), o.e.s, o.e.l, s.r) : '';
      if (na) cls += ' na';
      return '<div class="' + cls + '" tabindex="0" role="button" data-k="' + o.k + '" data-id="' + s.id + '" style="top:' + top + 'px;height:' + h + 'px;left:calc(' + (o.lane * w) + '% + 2px);width:calc(' + w + '% - 4px)" aria-label="' + s.t + ', ' + DN[o.e.d] + ' ' + hm(o.e.s) + ' - ' + hm(o.e.s + o.e.l) + ', ' + s.r + (o.draft ? ', taslak' : '') + '">' +
        '<span class="tm">' + hm(o.e.s) + ' - ' + hm(o.e.s + o.e.l) + (o.x ? ' · İptal' : '') + '</span><span class="tt">' + s.t + '</span>' +
        (short ? '' : '<span class="mt">' + s.r + (o.x ? '' : ' · <span class="bar"><i style="width:' + Math.round(s.h / s.c * 100) + '%"></i></span>' + s.h + '/' + s.c) + (full && !o.x ? ' <span class="badge" style="padding:0 6px">Dolu</span>' : '') + '</span>') +
        '<span class="co" title="' + (cs ? cs + (na ? ': ' + na : '') : '') + '">' + (cs && cs !== '-' ? cs.split(' ').map(function (w) { return w[0]; }).join('') : '') + '</span><span class="rz" data-rz="1"></span></div>';
    }
    function naHtml(d, day) {
      var nm = SHARED.coachFull ? SHARED.coachFull(coachF) : '', iso = isoD(day), lv = SHARED.sdLeave ? SHARED.sdLeave(nm, iso) : '', w = SHARED.sdWin ? SHARED.sdWin(nm, d) : undefined, H = (H1 - H0) * 56;
      if (lv) return '<div class="cal-na" style="top:0;height:' + H + 'px"><span>İzinli: ' + lv + '</span></div>';
      if (w === undefined) return '';
      if (w === null) return '<div class="cal-na" style="top:0;height:' + H + 'px"><span>Uygun değil</span></div>';
      var a = Math.max(0, (w[0] - H0 * 60) * PX), b = Math.min(H, (w[1] - H0 * 60) * PX);
      return (a > 0 ? '<div class="cal-na" style="top:0;height:' + a + 'px"></div>' : '') + (b < H ? '<div class="cal-na" style="top:' + b + 'px;height:' + (H - b) + 'px"></div>' : '');
    }
    function csHtml(list, wk) {
      var el = document.getElementById('cal-cs'); if (!coachF) { el.hidden = true; return; }
      var nm = SHARED.coachFull(coachF), live2 = list.filter(function (o) { return !o.x; }), mins = live2.reduce(function (a, o) { return a + o.e.l; }, 0);
      var bad = live2.filter(function (o) { return SHARED.sdIssue && !o.past && SHARED.sdIssue(nm, isoD(o.day), o.e.s, o.e.l, o.s.r); }).length;
      el.hidden = false; el.innerHTML = '<span><b>' + nm + '</b></span><span class="tnum">Bu hafta <b>' + live2.length + '</b> seans, <b>' + Math.floor(mins / 60) + ' sa' + (mins % 60 ? ' ' + (mins % 60) + ' dk' : '') + '</b></span>' + (bad ? '<span class="bad tnum">' + bad + ' seans uygunluk, izin ya da kapanış dışında</span>' : '<span>Uygunluk ve izinlerle çakışma yok</span>');
    }
    SHARED.calCoaches = function () {
      var sel = document.getElementById('cal-coach'), keep = sel.value;
      sel.innerHTML = '<option value="">Tüm eğitmenler</option>' + SHARED.sd.IN.filter(function (e) { return e.on; }).map(function (e) { var p = e.n.split(' '), sh = p[0] + ' ' + p[1][0] + '.'; return '<option value="' + sh + '"' + (sh === keep ? ' selected' : '') + '>' + sh + '</option>'; }).join('');
    };
    function render() {
      var wk = mon(anchor), sf = view === 'week' && document.getElementById('f-hb').value === '0', days = view === 'week' ? (sf ? [6, 0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6]) : [(anchor.getDay() + 6) % 7], hrs = H1 - H0;
      function dayOf(d) { return sf && d === 6 ? addD(wk, -1) : addD(wk, d); }
      var list = items(wk), evs = evItems(wk), cf = conflicts(wk), html = '', pw = sf ? items(addD(wk, -7)).filter(function (o) { return o.e.d === 6; }) : [];
      if (sf) { var cfp = conflicts(addD(wk, -7)); cf = { bad: Object.assign({}, cf.bad, cfp.bad), msgs: cf.msgs.concat(cfp.msgs.filter(function (m) { return m.indexOf(', Paz ') > -1; })) }; }
      $c.style.setProperty('--n', days.length); $c.style.setProperty('--hrs', hrs);
      html += '<div class="cal-h"></div>' + days.map(function (d) { var dd = dayOf(d); return '<div class="cal-h' + (same(dd, TODAY) ? ' is-today' : '') + '">' + DN[d] + '<br><b>' + dd.getDate() + '</b></div>'; }).join('');
      var ax = ''; for (var h = H0 + 1; h < H1; h++) ax += '<span style="top:' + ((h - H0) * 56) + 'px">' + ('0' + h).slice(-2) + ':00</span>';
      html += '<div class="cal-axis" aria-hidden="true">' + ax + '</div>';
      days.forEach(function (d) {
        var dd = dayOf(d), prev = sf && d === 6, mine = lanes((prev ? pw : list.concat(evs)).filter(function (o) { return o.e.d === d; }));
        html += '<div class="cal-col' + (d > 4 ? ' off' : '') + '" data-d="' + d + '"' + (prev ? ' data-pw="1"' : '') + '>' + (coachF ? naHtml(d, dd) : '') + mine.map(function (o) { return o.ev ? evoHtml(o) : evHtml(o, cf.bad); }).join('') + (same(dd, TODAY) ? '<div class="cal-now" style="top:' + ((NOW - H0 * 60) * PX) + 'px"></div>' : '') + '</div>';
      });
      $c.innerHTML = html; csHtml(list, wk);
      var a = dayOf(days[6] === undefined ? 6 : days[days.length - 1]), e = dayOf(days[0]), dl = anchor;
      document.getElementById('cal-range').textContent = view === 'week' ? (e.getMonth() === a.getMonth() ? e.getDate() + ' - ' + a.getDate() + ' ' + MN[a.getMonth()] : e.getDate() + ' ' + MN[e.getMonth()] + ' - ' + a.getDate() + ' ' + MN[a.getMonth()]) + ' ' + a.getFullYear() : dl.getDate() + ' ' + MN[dl.getMonth()] + ' ' + dl.getFullYear() + ', ' + DN[(dl.getDay() + 6) % 7];
      /* kaydet çubuğu */
      var n = Object.keys(pending).length, sb = document.getElementById('savebar'), bad = cf.msgs.length;
      sb.hidden = !n; sb.classList.toggle('err', !!bad);
      var aff = 0; Object.keys(pending).forEach(function (k) { var s = S.filter(function (x) { return x.id === k.split('@')[0]; })[0]; aff += s.h; });
      document.getElementById('sb-msg').textContent = bad ? cf.msgs[0] : n + ' seans değişti, ' + aff + ' üye etkilenecek';
      document.getElementById('sb-save').disabled = !!bad;
      if (first) { $sc.scrollTop = (9 - H0) * 56 - 8; first = false; }
    }
    /* sürükle / yeniden boyutlandır */
    var drag = null;
    function colAt(x) {
      var cols = [].slice.call($c.querySelectorAll('.cal-col' + (drag && drag.pw ? '[data-pw]' : ':not([data-pw])'))), best = cols[0];
      cols.forEach(function (c) { var r = c.getBoundingClientRect(); if (x >= r.left) best = c; }); return best;
    }
    function snap(m) { return Math.round(m / SNAP) * SNAP; }
    $c.addEventListener('pointerdown', function (e) {
      var el = e.target.closest('.ev'); if (!el || e.button) return;
      if (el.classList.contains('eve')) return;
      if (el.classList.contains('past') || el.classList.contains('cx')) { return; }
      var pwx = !!el.closest('.cal-col[data-pw]'), wk = wkOf(el), id = el.getAttribute('data-id'), s = S.filter(function (x) { return x.id === id; })[0], ef = eff(s, wk), r = el.getBoundingClientRect();
      drag = { pw: pwx, el: el, s: s, wk: wk, ef: ef, x0: e.clientX, y0: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top, on: false, rz: !!e.target.closest('.rz'), target: null, lastY: e.clientY };
      e.preventDefault();
    });
    $c.addEventListener('click', function (e) {
      var ee = e.target.closest('.ev.eve'); if (ee) { SHARED.ev.open(+ee.getAttribute('data-eid')); return; }
      var el = e.target.closest('.ev.past, .ev.cx'); if (el) SHARED.openOcc(el);
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!drag.on) { if (Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) < 5) return; drag.on = true; document.body.style.cursor = drag.rz ? 'ns-resize' : 'grabbing'; if (!drag.rz) { var g = drag.el.cloneNode(true); g.className += ' ev-ghost'; g.style.cssText = 'width:' + drag.el.offsetWidth + 'px;height:' + drag.el.offsetHeight + 'px'; document.body.appendChild(g); drag.g = g; drag.el.classList.add('lift'); } }
      drag.lastY = e.clientY; drag.lx = e.clientX; place();
    });
    function place() {
      var e = { clientX: drag.lx, clientY: drag.lastY };
      if (drag.rz) {
        var col = drag.el.parentNode, top = col.getBoundingClientRect().top;
        var end = snap((e.clientY - top) / PX + H0 * 60), l = Math.max(30, Math.min(end - drag.ef.s, H1 * 60 - drag.ef.s));
        drag.target = { d: drag.ef.d, s: drag.ef.s, l: l }; drag.el.style.height = (l * PX - 2) + 'px'; drag.el.firstChild.textContent = hm(drag.ef.s) + ' - ' + hm(drag.ef.s + l); return;
      }
      drag.g.style.left = (e.clientX - drag.ox) + 'px'; drag.g.style.top = (e.clientY - drag.oy) + 'px';
      var c = view === 'week' ? colAt(e.clientX) : $c.querySelector('.cal-col'), r = c.getBoundingClientRect(), d = +c.getAttribute('data-d');
      var s0 = Math.max(H0 * 60, Math.min(snap((e.clientY - drag.oy - r.top) / PX + H0 * 60), H1 * 60 - drag.ef.l));
      var ok = !isPast(addD(drag.wk, d), { s: s0, l: drag.ef.l }) && !isPast(addD(drag.wk, d), { s: s0, l: 0 }) && !(same(addD(drag.wk, d), TODAY) && s0 < NOW);
      drag.target = { d: d, s: s0, l: drag.ef.l, ok: ok };
      var dp = $c.querySelector('.drop'); if (!dp) { dp = document.createElement('div'); dp.className = 'drop'; dp.innerHTML = '<span></span>'; }
      c.appendChild(dp); dp.style.top = ((s0 - H0 * 60) * PX) + 'px'; dp.style.height = (drag.ef.l * PX - 2) + 'px'; dp.classList.toggle('no', !ok);
      dp.firstChild.textContent = ok ? DN[d] + ' ' + hm(s0) + ' - ' + hm(s0 + drag.ef.l) : 'Geçmişe taşınamaz';
    }
    var tick = setInterval(function () {
      if (!drag || !drag.on) return; var r = $sc.getBoundingClientRect();
      if (drag.lastY < r.top + 48) { $sc.scrollTop -= 14; place(); } else if (drag.lastY > r.bottom - 32) { $sc.scrollTop += 14; place(); }
    }, 30);
    function commit(t) {
      var k = key(drag.s, drag.wk), o = { d: drag.s.d, s: drag.s.s, l: drag.s.l }, b = saved[k] || o;
      if (t.d === b.d && t.s === b.s && t.l === b.l) delete pending[k]; else pending[k] = { d: t.d, s: t.s, l: t.l };
    }
    window.addEventListener('pointerup', function () {
      if (!drag) return; var d = drag; drag = null; document.body.style.cursor = '';
      if (d.g) d.g.remove();
      if (!d.on) { SHARED.openOcc(d.el); return; }
      var t = d.target; drag = d; if (t && (d.rz || t.ok)) commit(t); drag = null;
      if (t && !d.rz && !t.ok) toast('Geçmiş bir zamana taşınamaz');
      render();
    });
    document.getElementById('f-hb').addEventListener('change', function () { render(); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drag) { if (drag.g) drag.g.remove(); drag = null; document.body.style.cursor = ''; render(); } });
    /* klavye ile taşıma */
    $c.addEventListener('keydown', function (e) {
      var el = e.target.closest('.ev'); if (!el) return;
      if (el.classList.contains('eve')) { if (e.key === 'Enter') SHARED.ev.open(+el.getAttribute('data-eid')); return; }
      if (e.key === 'Enter' && !e.shiftKey) { SHARED.openOcc(el); return; }
      if (!e.shiftKey || el.classList.contains('past') || el.classList.contains('cx') || e.key.indexOf('Arrow') !== 0) return;
      e.preventDefault();
      var wk = wkOf(el), s = S.filter(function (x) { return x.id === el.getAttribute('data-id'); })[0], ef = eff(s, wk), t = { d: ef.d, s: ef.s, l: ef.l };
      if (e.key === 'ArrowUp') t.s -= SNAP; if (e.key === 'ArrowDown') t.s += SNAP; if (view === 'week') { if (e.key === 'ArrowLeft') t.d--; if (e.key === 'ArrowRight') t.d++; }
      if (t.d < 0 || t.d > 6 || t.s < H0 * 60 || t.s + t.l > H1 * 60 || isPast(addD(wk, t.d), { s: t.s, l: t.l })) { toast('Buraya taşınamaz'); return; }
      drag = { s: s, wk: wk }; commit(t); drag = null; render();
      var n = $c.querySelector('[data-k="' + key(s, wk) + '"]'); if (n) n.focus();
    });
    /* araç çubuğu */
    function shift(n) { anchor = addD(anchor, view === 'week' ? 7 * n : n); render(); }
    document.getElementById('cal-prev').addEventListener('click', function () { shift(-1); });
    document.getElementById('cal-next').addEventListener('click', function () { shift(1); });
    document.getElementById('cal-today').addEventListener('click', function () { anchor = new Date(TODAY); render(); });
    document.getElementById('cal-room').addEventListener('change', function (e) { room = e.target.value; render(); });
    document.getElementById('cal-coach').addEventListener('change', function (e) { coachF = e.target.value; render(); });
    document.getElementById('cal-view').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]'); if (!b) return; view = b.getAttribute('data-v');
      this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render();
    });
    /* ---------- Seans ekle (tek seans, haftalık seri) ve seans iptali + telafi ---------- */
    (function () {
      const g = (id) => document.getElementById(id);
      const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const TY = [
        { n: 'Salsa başlangıç', r: 'Salon A', c: 'Elif K.', l: 90, cap: 14 }, { n: 'Salsa orta', r: 'Salon A', c: 'Kaan S.', l: 60, cap: 12 },
        { n: 'Bachata başlangıç', r: 'Salon B', c: 'Mert A.', l: 60, cap: 12 }, { n: 'Bachata orta', r: 'Salon B', c: 'Kaan S.', l: 60, cap: 12 },
        { n: 'Arjantin tango teknik', r: 'Salon A', c: 'Elif K.', l: 60, cap: 12 }, { n: 'Pilates mat', r: 'Salon B', c: 'Ceren B.', l: 60, cap: 10 },
        { n: 'Özel ders', r: 'Stüdyo C', c: 'Deniz Y.', l: 45, cap: 1 }
      ];
      const DAY = 864e5;
      const dOf = (v) => new Date(v + 'T00:00:00');
      const idx = (d) => (d.getDay() + 6) % 7;
      const lab = (d) => DN[idx(d)] + ' ' + d.getDate() + ' ' + MN[d.getMonth()].slice(0, 3);
      const mins = (v) => { const p = (v || '').split(':'); return p.length === 2 ? +p[0] * 60 + +p[1] : NaN; };
      let seq = 0, mode = 'series', opener = null;
      function live2(s, wk) { return live(s, wk) && !isX(s, wk); }
      /* Bir gün, saat ve salon için çakışma ve kural denetimi; hata metni döner */
      function check(date, st, len, room, coach, type) {
        if (isNaN(st) || isNaN(date)) return 'Tarih ve saati gir.';
        if (st < H0 * 60 || st + len > H1 * 60) return 'Seans 08:00 - 22:00 arasında olmalı.';
        if (date < TODAY || (same(date, TODAY) && st <= NOW)) return lab(date) + ' geçmişte kaldı.';
        if (type === 'Özel ders' && (st < 600 || st + len > 1080)) return coach + ' bu saatte uygun değil (uygunluk 10:00 - 18:00).';
        const wk = mon(date), d = idx(date);
        const rOf = (o) => (ovr[key(o, wk)] || {}).r || o.r;
        const hit = S.filter((o) => { if (!live2(o, wk)) return false; const e = eff(o, wk); return e.d === d && rOf(o) === room && e.s < st + len && st < e.s + e.l; })[0];
        if (hit) return room + ', ' + lab(date) + ' ' + hm(eff(hit, wk).s) + ': ' + hit.t + ' ile çakışıyor.';
        return '';
      }
      function ty() { return TY.filter((t) => t.n === g('sa-type').value)[0]; }
      function gen() {
        const t = ty(), st = mins(g('sa-time').value), len = +g('sa-len').value, room = g('sa-room').value, start = dOf(g('sa-date').value), out = [];
        if (isNaN(start)) return { list: [], err: 'İlk seans tarihini seç.' };
        if (mode === 'one') out.push({ date: start, d: idx(start) });
        else {
          const n = +g('sa-weeks').value, days = Array.prototype.slice.call(g('sa-days').querySelectorAll('[aria-pressed="true"]')).map((b) => +b.getAttribute('data-d'));
          if (!days.length) return { list: [], err: 'En az bir gün seç.' };
          days.forEach((d) => { const first = addD(start, (d - idx(start) + 7) % 7); for (let k = 0; k < n; k++) out.push({ date: addD(first, 7 * k), d: d }); });
          out.sort((a, b) => a.date - b.date);
        }
        let err = '';
        out.forEach((o) => { o.err = check(o.date, st, len, room, t.c, t.n); if (o.err && !err) err = o.err; });
        const cap = +g('sa-cap').value, max = ROOMS[room];
        if (!err && (!cap || cap < 1)) err = 'Kontenjan en az 1 olmalı.';
        if (!err && cap > max) err = room + ' oda sınırı ' + max + '. Kontenjan bunu aşamaz.';
        return { list: out, err: err, st: st, len: len, room: room, cap: cap, t: t };
      }
      function paint() {
        const t = ty(), r = gen(), st = r.st, len = +g('sa-len').value;
        g('sa-coach').innerHTML = '<option>' + t.c + '</option>';
        g('sa-cap-h').textContent = 'Oda sınırı ' + ROOMS[g('sa-room').value];
        g('sa-weeks-w').hidden = mode === 'one'; g('sa-days-w').hidden = mode === 'one';
        g('sa-date-l').textContent = mode === 'one' ? 'Tarih' : 'İlk seans';
        g('sa-mode-h').textContent = mode === 'one' ? 'Programda yalnız bir kez görünür.' : 'Her hafta aynı gün ve saatte açılan sabit grup.';
        g('sa-title').textContent = mode === 'one' ? 'Tek seans ekle' : 'Seri oluştur';
        const n = r.list.length;
        g('sa-prev-t').textContent = 'Oluşacak seanslar (' + n + ')';
        const show = r.list.slice(0, 5).map((o) => '<li><span class="row-l"><span class="tnum">' + lab(o.date) + ', ' + hm(st) + ' - ' + hm(st + len) + '</span><b class="' + (o.err ? 'debt' : 'muted') + '" style="font-weight:500">' + (o.err ? 'Çakışıyor' : g('sa-room').value) + '</b></span></li>').join('');
        g('sa-prev').innerHTML = (show || '<li class="muted">Henüz seans yok.</li>') + (n > 5 ? '<li class="muted">ve ' + (n - 5) + ' seans daha</li>' : '');
        const bad = r.list.filter((o) => o.err).length;
        const eb = g('sa-err'); eb.hidden = !r.err; eb.querySelector('span').textContent = r.err + (bad > 1 ? ' Toplam ' + bad + ' seansta sorun var.' : '');
        g('sa-ok').disabled = !!r.err || !n; g('sa-ok').textContent = mode === 'one' ? 'Seansı oluştur' : 'Seriyi oluştur (' + n + ' seans)';
      }
      function openA() {
        opener = document.activeElement; mode = 'series';
        g('sa-type').innerHTML = TY.map((t) => '<option>' + t.n + '</option>').join(''); g('sa-type').value = 'Pilates mat';
        g('sa-days').innerHTML = DN.map((d, i) => '<button type="button" data-d="' + i + '" aria-pressed="' + (i === 3) + '">' + d + '</button>').join('');
        g('sa-mode').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === mode)));
        fillType(); g('sa-sheet').hidden = false; g('sa-scrim').hidden = false; g('sa-type').focus();
      }
      function fillType() { const t = ty(); g('sa-room').value = t.r; g('sa-len').value = String(t.l); g('sa-cap').value = t.cap; paint(); }
      function closeA() { g('sa-sheet').hidden = true; g('sa-scrim').hidden = true; if (opener && document.contains(opener)) opener.focus(); }
      g('sa-type').addEventListener('change', fillType);
      g('sa-form').addEventListener('input', paint); g('sa-form').addEventListener('change', paint);
      g('sa-mode').addEventListener('click', (e) => { const b = e.target.closest('button[data-m]'); if (!b) return; mode = b.getAttribute('data-m'); g('sa-mode').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); paint(); });
      g('sa-days').addEventListener('click', (e) => { const b = e.target.closest('button[data-d]'); if (!b) return; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); paint(); });
      g('sa-ok').addEventListener('click', () => {
        const r = gen(); if (r.err || !r.list.length) return;
        const t = r.t, n = mode === 'one' ? 1 : +g('sa-weeks').value, byDay = {};
        r.list.forEach((o) => { (byDay[o.d] = byDay[o.d] || []).push(o); });
        Object.keys(byDay).forEach((d) => {
          const first = byDay[d][0].date, base = { id: 'n' + (++seq), d: +d, s: r.st, l: r.len, t: t.n, r: r.room, h: 0, c: r.cap, p: t.n === 'Özel ders' ? 1 : 0, coach: t.c };
          if (mode === 'one') base.once = mon(first).getTime(); else { base.first = mon(first).getTime(); base.total = n; base.from = mon(first).getTime(); base.until = addD(mon(first), 7 * (n - 1)).getTime(); }
          S.push(base);
        });
        anchor = new Date(r.list[0].date); closeA(); render();
        toast(mode === 'one' ? 'Seans oluşturuldu: ' + lab(r.list[0].date) + ' ' + hm(r.st) : 'Seri oluşturuldu: ' + r.list.length + ' seans, ' + t.n);
      });
      g('sa-x').addEventListener('click', closeA); g('sa-cancel').addEventListener('click', closeA); g('sa-scrim').addEventListener('click', closeA);
      g('cal-add').addEventListener('click', openA);

      /* ----- Seans iptali ve telafi (Seans detayı) ----- */
      let done = false;
      const sess = () => S.filter((x) => x.id === 'f')[0];
      const WK = mon(new Date(2026, 10, 4));
      function members() { return stu.filter((s) => s.on && s.next === 'Çar 14:30'); }
      function effect() {
        const tel = g('sc-tel').checked, mv = tel && g('sc-move').querySelector('input:checked').value === 'move';
        const d = dOf(g('sc-date').value), st = mins(g('sc-time').value);
        let err = '';
        if (tel) err = check(d, st, 60, g('sc-room').value, 'Elif K.', 'Arjantin tango teknik');
        const closed = /kapandı/i.test(g('att-badge').textContent);
        g('sc-tel-w').hidden = !tel; g('sc-block').hidden = !closed;
        const rows = [
          ['Seans', 'İptal edildi', 'Programda üstü çizili görünür, kaydı silinmez.'],
          ['Rezervasyonlar', mv ? '8 kayıt telafiye taşınır' : '8 kayıt iptal edilir', mv ? 'Hak ayrılmış kalır, üye isterse iptal eder.' : 'Ayrılmış haklar iade edilir (süreli haklarda değişiklik yok).'],
          ['Telafi', tel && !err ? lab(d) + ', ' + hm(st) + ' - ' + hm(st + 60) : tel ? 'Planlanamıyor' : 'Yok', tel ? (err || 'Aynı ders, ' + g('sc-room').value + ', Elif K.') : 'Üyeler yeni bir seansa kendisi kayıt olur.'],
          ['Bildirim', g('sc-notify').checked ? '8 üyeye e-posta' : 'Gönderilmez', g('sc-notify').checked ? 'Neden ve telafi bilgisi yazılır.' : 'Üyeler seansın iptalini kendisi görür.']
        ];
        g('sc-eff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        const eb = g('sc-err'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('sc-ok').disabled = !!err || closed || !g('sc-why').value || done;
      }
      let scOpener = null;
      function openC() { scOpener = document.activeElement; g('sc-why').value = ''; g('sc-note').value = ''; effect(); g('sc-sheet').hidden = false; g('sc-scrim').hidden = false; g('sc-why').focus(); }
      function closeC() { g('sc-sheet').hidden = true; g('sc-scrim').hidden = true; if (scOpener && document.contains(scOpener)) scOpener.focus(); }
      g('sc-open').addEventListener('click', openC);
      g('sc-form').addEventListener('input', effect); g('sc-form').addEventListener('change', effect);
      g('sc-x').addEventListener('click', closeC); g('sc-cancel').addEventListener('click', closeC); g('sc-scrim').addEventListener('click', closeC);
      g('sc-ok').addEventListener('click', () => {
        if (g('sc-ok').disabled) return;
        const tel = g('sc-tel').checked, mv = tel && g('sc-move').querySelector('input:checked').value === 'move', d = dOf(g('sc-date').value), st = mins(g('sc-time').value), why = g('sc-why').value;
        const f = sess(); f.xs = f.xs || {}; f.xs[WK.getTime()] = 1;
        if (tel) S.push({ id: 'n' + (++seq), once: mon(d).getTime(), d: idx(d), s: st, l: 60, t: 'Arjantin tango teknik · Telafi', r: g('sc-room').value, h: mv ? 8 : 0, c: 12, coach: 'Elif K.' });
        members().forEach((s) => {
          const r = s.rez.filter((x) => x.r === 'up' && x.c === 'Arjantin tango teknik')[0]; if (!r) return;
          if (mv) { r.d = DN[idx(d)] + ', ' + d.getDate() + ' ' + MN[d.getMonth()].slice(0, 3) + ' ' + hm(st); s.next = DN[idx(d)] + ' ' + hm(st); }
          else { r.r = 'cancelled'; r.y = ''; s.next = ''; if (s.k === 'c') { s.rs = Math.max(0, s.rs - 1); s.av += 1; } }
        });
        done = true; closeC();
        /* Seans detayı */
        const v = document.querySelector('[data-view="seans"]');
        const b = v.querySelector('.badges .badge'); b.textContent = 'İptal edildi'; b.className = 'badge bad';
        ['att-start', 'edit-open', 'ap-open', 'sc-open', 'att-badge', 'wl-add', 'wl-demo'].forEach((id) => { const el = g(id); if (el) el.hidden = true; });
        const note = document.createElement('div'); note.className = 'card'; note.setAttribute('data-sc-note', '1'); note.style.marginBottom = '16px';
        note.innerHTML = '<div class="card-c"><div class="ib-sent" style="border:0;padding:0"><i data-i="ban" style="color:var(--destructive)"></i><div><b style="font-weight:500">Seans iptal edildi: ' + esc(why) + '</b><p class="muted">' + (mv ? '8 rezervasyon ' + lab(d) + ' ' + hm(st) + ' telafi seansına taşındı.' : tel ? '8 rezervasyon iptal edildi, haklar iade edildi. Telafi: ' + lab(d) + ' ' + hm(st) + '.' : '8 rezervasyon iptal edildi, haklar iade edildi.') + (g('sc-notify').checked ? ' Üyelere bildirim gönderildi.' : '') + '</p><p style="margin-top:8px"><a class="btn outline sm" href="#program" data-goto="' + d.getTime() + '">Programda gör</a></p></div></div></div>';
        v.querySelector('.page-head').after(note); swap(note);
        const sl = document.querySelector('[data-view="genel-bakis"] .slot.next');
        if (sl) { sl.querySelector('h3').style.textDecoration = 'line-through'; const bd = sl.querySelector('.badge'); bd.textContent = 'İptal edildi'; bd.className = 'badge soft'; }
        anchor = new Date(TODAY); render(); renderList(); dock(); if (location.hash === '#uye') profile();
        toast('Seans iptal edildi' + (tel ? ', telafi planlandı' : ''));
      });
      document.addEventListener('click', (e) => { const a = e.target.closest('[data-goto]'); if (a) { anchor = new Date(+a.getAttribute('data-goto')); setTimeout(render, 0); } });
      document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!g('sc-sheet').hidden) closeC(); else if (!g('sa-sheet').hidden) closeA(); });
    })();
    /* kaydet / geri al */
    var mvd = document.getElementById('mv-dlg'), mvs = document.getElementById('mv-scrim');
    function closeMv() { mvd.hidden = true; mvs.hidden = true; }
    document.getElementById('sb-undo').addEventListener('click', function () { pending = {}; render(); toast('Değişiklikler geri alındı'); });
    document.getElementById('sb-save').addEventListener('click', function (ev) {
      var k0 = Object.keys(pending)[0];
      if (SHARED.next409 && k0 && SHARED.conflict && !ev.__go) {
        SHARED.next409 = false; var p0 = pending[k0], s0 = S.filter(function (x) { return x.id === k0.split('@')[0]; })[0];
        SHARED.conflict({ who: 'Mehmet K.', at: '14:18', mine: DN[p0.d] + ' ' + hm(p0.s), theirs: DN[p0.d] + ' ' + hm(p0.s + 60), load: function () { pending = {}; render(); toast('Son sürüm yüklendi, değişikliğin atıldı'); }, over: function () { var e2 = new Event('click'); e2.__go = true; document.getElementById('sb-save').dispatchEvent(e2); } });
        return;
      }
      var wk = mon(anchor), aff = 0;
      document.getElementById('mv-list').innerHTML = Object.keys(pending).map(function (k) {
        var s = S.filter(function (x) { return x.id === k.split('@')[0]; })[0], p = pending[k], o = saved[k] || { d: s.d, s: s.s, l: s.l }; aff += s.h;
        return '<li><div><b style="font-weight:500">' + s.t + '</b><p class="s">' + s.r + ' · ' + s.h + ' üye</p></div><span class="tnum" style="text-align:right">' + DN[o.d] + ' ' + hm(o.s) + '<span class="arrow"> → </span>' + DN[p.d] + ' ' + hm(p.s) + (p.l !== o.l ? '<br><span class="muted">Süre ' + o.l + ' → ' + p.l + ' dk</span>' : '') + '</span></li>';
      }).join('');
      document.getElementById('mv-aff').textContent = aff + ' üyenin rezervasyonu etkilenir';
      mvd.hidden = false; mvs.hidden = false; document.getElementById('mv-ok').focus();
    });
    document.getElementById('mv-cancel').addEventListener('click', closeMv); mvs.addEventListener('click', closeMv);
    document.getElementById('mv-ok').addEventListener('click', function () {
      var n = Object.keys(pending).length, nt = document.getElementById('mv-notify').checked;
      Object.keys(pending).forEach(function (k) { saved[k] = pending[k]; }); pending = {}; closeMv(); render();
      if (SHARED.audit) SHARED.audit('Program', 'Seans değişikliği kaydedildi', n + ' seans', 'ok', nt ? 'Üyelere bildirildi' : ''); toast(n + ' seans kaydedildi' + (nt ? ', üyelere bildirim gönderildi' : ''));
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mvd.hidden) closeMv(); });
    /* ---------- Seans özeti: seri içinde tek seans değiştirme, kapsam seçimi, seri iptali ---------- */
    (function () {
      const g = (id) => document.getElementById(id);
      const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const DMS = 864e5, WK0 = mon(new Date(2026, 10, 4));
      const dOf = (v) => new Date(v + 'T00:00:00');
      const idx = (d) => (d.getDay() + 6) % 7;
      const lab = (d) => DN[idx(d)] + ' ' + d.getDate() + ' ' + MN[d.getMonth()].slice(0, 3);
      const mins = (v) => { const p = (v || '').split(':'); return p.length === 2 ? +p[0] * 60 + +p[1] : NaN; };
      const rOf = (s, wk) => (ovr[key(s, wk)] || {}).r || s.r;
      const cOf = (s, wk) => (ovr[key(s, wk)] || {}).c || s.c;
      const COACH = { 'Salsa başlangıç': 'Elif K.', 'Salsa orta': 'Kaan S.', 'Bachata başlangıç': 'Mert A.', 'Bachata orta': 'Kaan S.', 'Arjantin tango teknik': 'Elif K.', 'Pilates mat': 'Ceren B.', 'Hafta sonu atölyesi': 'Mert A.' };
      const coachOf = (s) => s.coach || COACH[s.t.replace(/ · Telafi$/, '')] || (s.p ? 'Deniz Y.' : '-');
      SHARED.coachOf = coachOf;
      const SH = (n) => { const p = n.split(' '); return p[0] + ' ' + p[1][0] + '.'; };
      const coAt = (s, wk) => coachOf(ovrS(s, wk));
      const isoOf = (d) => d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      const typeBase = (t) => t.replace(/ · Telafi$/, '');
      const grpOf = (s) => s.grp || (s.grp = []);
      const stuOf = (n) => stu.filter((x) => x.n === n)[0];
      const RO_N = 4;
      let cur = null, step = 'view', opener = null, seq2 = 0;

      /* ----- Ortak: etkilenen haftalar ve çakışma denetimi ----- */
      function weeksOf(s, wk, scope) {
        if (scope === 'one' || s.once) return [wk];
        const end = s.until != null ? s.until : wk.getTime() + 11 * 7 * DMS, out = [];
        for (let t = wk.getTime(); t <= end; t += 7 * DMS) out.push(new Date(t));
        return out;
      }
      function clash(s, wk, scope, ch) {
        for (const w of weeksOf(s, wk, scope)) {
          const day = addD(w, ch.d);
          if (isPast(day, { s: ch.s, l: ch.l })) return lab(day) + ' geçmişte kaldı.';
          for (const o of S) {
            if (o === s || !live(o, w) || isX(o, w)) continue;
            const e = eff(o, w);
            if (e.d === ch.d && rOf(o, w) === ch.r && e.s < ch.s + ch.l && ch.s < e.s + e.l) return ch.r + ', ' + lab(day) + ' ' + hm(Math.max(e.s, ch.s)) + ': ' + o.t + ' ile çakışıyor.';
          }
        }
        return '';
      }
      function rekey(obj, oldId, newId, t) {
        Object.keys(obj).forEach((k) => { const p = k.split('@'); if (p[0] === oldId && +p[1] >= t) { obj[newId + '@' + p[1]] = obj[k]; delete obj[k]; } });
      }
      /* Değişikliği uygula: yalnız bu seans ya da bu ve sonraki seanslar (seri bölünür) */
      function applyChange(s, wk, ch, scope) {
        const t = wk.getTime(), k = key(s, wk);
        if (s.once) { s.d = ch.d; s.s = ch.s; s.l = ch.l; s.r = ch.r; s.c = ch.c; if (ch.coach) s.coach = ch.coach; delete pending[k]; delete saved[k]; return; }
        if (scope === 'one') { saved[k] = { d: ch.d, s: ch.s, l: ch.l }; delete pending[k]; ovr[k] = Object.assign({}, ovr[k], { r: ch.r, c: ch.c }); return; }
        if (s.from != null && t <= s.from) { s.d = ch.d; s.s = ch.s; s.l = ch.l; s.r = ch.r; s.c = ch.c; if (ch.coach) s.coach = ch.coach; delete pending[k]; delete saved[k]; delete ovr[k]; return; }
        const nid = 'o' + (++seq2), clone = Object.assign({}, s, { id: nid, from: t, d: ch.d, s: ch.s, l: ch.l, r: ch.r, c: ch.c, coach: ch.coach || s.coach, grp: (s.grp || []).slice(), xs: {} });
        Object.keys(s.xs || {}).forEach((x) => { if (+x >= t) { clone.xs[x] = 1; delete s.xs[x]; } });
        [saved, pending, ovr].forEach((o) => rekey(o, s.id, nid, t));
        delete saved[nid + '@' + t]; delete pending[nid + '@' + t]; delete ovr[nid + '@' + t];
        s.until = t - 7 * DMS; S.push(clone);
      }
      function endSeries(s, wk) {
        const t = wk.getTime(); s.until = t - 7 * DMS;
        if (s.total && s.first != null) s.total = Math.max(0, Math.round((t - s.first) / (7 * DMS)));
        if (s.from != null && s.until < s.from) S.splice(S.indexOf(s), 1);
      }
      function seriesText(s, wk) {
        if (s.once) return 'Tek seans';
        if (s.total && s.first != null) return 'Haftalık seri · ' + (Math.round((wk.getTime() - s.first) / (7 * DMS)) + 1) + ' / ' + (s.total);
        return 'Haftalık seri · süresiz';
      }

      /* ----- Seans özeti çekmecesi ----- */
      const sheet = g('oc-sheet'), scrim = g('oc-scrim');
      const TLAB = { view: 'Seans', edit: 'Seansı düzenle', cancel: 'Seansı iptal et', coach: 'Eğitmeni değiştir', ro: 'Sabit grup' };
      function openOcc(el) {
        const s = S.filter((x) => x.id === el.getAttribute('data-id'))[0]; if (!s) return;
        const wk = wkOf(el);
        if (s.id === 'f' && wk.getTime() === WK0.getTime()) { location.hash = 'seans'; return; }
        const e = eff(s, wk), day = addD(wk, e.d);
        cur = { s: s, wk: wk, e: e, day: day, x: isX(s, wk), past: isPast(day, { s: e.s, l: e.l }) };
        opener = document.activeElement; step = 'view'; paint(); sheet.hidden = false; scrim.hidden = false; g('oc-x').focus();
      }
      SHARED.openOcc = openOcc;
      function close() { sheet.hidden = true; scrim.hidden = true; if (opener && document.contains(opener)) opener.focus(); }
      function foot(html) { g('oc-foot').innerHTML = html; }
      function paint() {
        const { s, wk, e, day } = cur, room = rOf(s, wk), cap = cOf(s, wk);
        ['view', 'edit', 'cancel', 'coach', 'ro'].forEach((p) => { g('oc-p-' + p).hidden = p !== step; });
        g('oc-title').textContent = step === 'view' ? s.t : TLAB[step];
        g('oc-sub').textContent = (step === 'view' ? '' : s.t + ' · ') + lab(day) + ', ' + hm(e.s) + ' - ' + hm(e.s + e.l) + ' · ' + room;
        if (step === 'view') {
          g('oc-badges').innerHTML = (cur.x ? '<span class="badge bad">İptal edildi</span>' : cur.past ? '<span class="badge soft">Geçmiş</span>' : '<span class="badge">Planlandı</span>') + '<span class="badge soft">' + esc(seriesText(s, wk)) + '</span>';
          const rows = [['Kontenjan', s.h + ' / ' + cap, cap - s.h > 0 ? (cap - s.h) + ' yer boş' : 'Dolu'], ['Eğitmen', coAt(s, wk), 'Dersi veren'], ['Salon', room, 'Oda sınırı ' + ROOMS[room]]];
          if (!s.once) rows.push(['Seri', 'Her ' + DN[e.d] + ' ' + hm(e.s), s.until != null ? 'Son seans ' + lab(addD(new Date(s.until), e.d)) : 'Bitiş tarihi yok']);
          g('oc-facts').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
          g('oc-vnote').textContent = cur.x ? 'Bu seans iptal edildi, kaydı silinmedi.' : cur.past ? 'Geçmiş seans değiştirilemez.' : s.once ? 'Tek seans. Düzenleme yalnız bu seansı etkiler.' : 'Yalnız bu seansı ya da bu seanstan sonraki seansları değiştirebilirsin.';
          const pend = !!pending[key(s, wk)], ro = !s.once && !s.p && !cur.x && !cur.past;
          g('oc-roster').hidden = !ro;
          if (ro) {
            const gl = grpOf(s);
            g('oc-ro-ul').innerHTML = gl.length ? gl.map((n) => '<li><div class="ro-l"><span>' + esc(n) + '</span><button type="button" class="btn ghost sm" data-ro-rm="' + esc(n) + '">Çıkar</button></div><span class="ch">Her hafta otomatik rezervasyon</span></li>').join('') : '<li><span class="ch">Sabit grup üyesi yok. Üye atarsan her hafta bu seansa otomatik yer ayrılır.</span></li>';
            g('oc-ro-add').disabled = s.h >= cap; g('oc-ro-add').title = s.h >= cap ? 'Kontenjan dolu' : '';
          }
          if (pend && !cur.x && !cur.past) g('oc-vnote').textContent = 'Bu seansta kaydedilmemiş bir taşıma var. Eğitmeni değiştirmeden önce kaydet ya da geri al.';
          foot(cur.x || cur.past ? '<button type="button" class="btn outline" id="oc-close">Kapat</button>' : '<button type="button" class="btn ghost" id="oc-cancel-go" style="margin-right:auto;color:var(--destructive)">İptal et</button><button type="button" class="btn outline" id="oc-co-go"' + (pend ? ' disabled' : '') + '>Eğitmeni değiştir</button><button type="button" class="btn" id="oc-edit-go">Düzenle</button>');
        } else if (step === 'edit') {
          g('oc-d').innerHTML = DN.map((d, i) => '<option value="' + i + '"' + (i === e.d ? ' selected' : '') + '>' + d + '</option>').join('');
          g('oc-s').value = hm(e.s);
          g('oc-l').innerHTML = [30, 45, 60, 75, 90, 120].map((v) => '<option value="' + v + '"' + (v === e.l ? ' selected' : '') + '>' + v + ' dk</option>').join('');
          g('oc-r').innerHTML = Object.keys(ROOMS).map((r) => '<option' + (r === room ? ' selected' : '') + '>' + r + '</option>').join('');
          g('oc-c').value = cap; g('oc-notify').checked = true;
          g('oc-scope-w').hidden = !!s.once; g('oc-scope').querySelector('input[value="one"]').checked = true;
          g('oc-sc-h').textContent = 'Seri bu seanstan itibaren yeni gün, saat ve salonla devam eder. Önceki seanslar değişmez.';
          foot('<button type="button" class="btn outline" id="oc-back">Geri</button><button type="button" class="btn" id="oc-save" disabled>Değişikliği kaydet</button>'); editEff();
        } else if (step === 'coach') {
          const curN = SH(FULLN(coAt(s, wk))) , names = SHARED.sd.IN.filter((x) => x.on && SH(x.n) !== coAt(s, wk));
          g('oc-co').innerHTML = names.map((x) => '<option value="' + esc(x.n) + '">' + esc(x.n) + (x.d.indexOf((typeOfT(s.t) || {}).n) > -1 ? '' : ' (dersi vermiyor)') + '</option>').join('');
          g('oc-co-h').textContent = 'Şu an: ' + FULLN(coAt(s, wk)) + '. Yalnız aktif eğitmenler listelenir.';
          g('oc-cw').value = ''; g('oc-conotify').checked = true; g('oc-cs-w').hidden = !!s.once; g('oc-cs').querySelector('input[value="one"]').checked = true;
          foot('<button type="button" class="btn outline" id="oc-back">Geri</button><button type="button" class="btn" id="oc-co-save" disabled>Eğitmeni değiştir</button>'); coEff();
        } else if (step === 'ro') {
          roPaint();
        } else {
          g('oc-why').value = ''; g('oc-cnote').value = ''; g('oc-cnotify').checked = true; g('oc-tel').checked = false;
          g('oc-cscope-w').hidden = !!s.once; g('oc-cscope').querySelector('input[value="one"]').checked = true;
          g('oc-td').value = '2026-11-' + (day.getDate() + 3 > 30 ? '30' : ('0' + (day.getDate() + 3)).slice(-2)); g('oc-tt').value = hm(e.s);
          g('oc-tr').innerHTML = Object.keys(ROOMS).map((r) => '<option' + (r === room ? ' selected' : '') + '>' + r + '</option>').join('');
          foot('<button type="button" class="btn outline" id="oc-back">Geri</button><button type="button" class="btn danger" id="oc-cok" disabled>Seansı iptal et</button>'); cancelEff();
        }
        swap(sheet);
      }
      const FULLN = (sh) => SHARED.coachFull(sh);
      const typeOfT = (t) => SHARED.sd.TYPES.filter((x) => typeBase(t).indexOf(x.n) === 0)[0];
      /* Eğitmen değiştirme */
      function coEff() {
        const { s, wk, e, day } = cur, scope = s.once ? 'one' : sc('oc-cs'), nm = g('oc-co').value, why = g('oc-cw').value, curN = FULLN(coAt(s, wk));
        let err = '';
        if (!nm) err = 'Bu dersi verebilecek başka aktif eğitmen yok.';
        else if (!SHARED.sdTeaches(nm, s.t)) err = nm.split(' ')[0] + ' bu dersi vermiyor. Stüdyo > Eğitmenler bölümünde ders listesine ekle.';
        const ws = nm ? weeksOf(s, wk, scope).slice(0, 12) : [];
        if (!err) for (const w of ws) {
          const d2 = addD(w, e.d), iso = isoOf(d2), room = rOf(s, w);
          if (isPast(d2, { s: e.s, l: e.l })) continue;
          const m = SHARED.sdIssue(nm, iso, e.s, e.l, room); if (m) { err = lab(d2) + ': ' + m; break; }
          for (const o of S) {
            if (o === s || !live(o, w) || isX(o, w) || coAt(o, w) !== SH(nm)) continue;
            const ee = eff(o, w); if (ee.d === e.d && ee.s < e.s + e.l && e.s < ee.s + ee.l) { err = lab(d2) + ' ' + hm(Math.max(ee.s, e.s)) + ': ' + nm.split(' ')[0] + ' aynı saatte ' + o.t + ' veriyor.'; break; }
          }
          if (err) break;
        }
        const n = weeksOf(s, wk, scope).length;
        const rows = [['Eğitmen', SH(curN) + ' → ' + (nm ? SH(nm) : '-'), scope === 'one' ? lab(day) + ' seansı için.' : s.until != null ? 'Bu seanstan itibaren ' + n + ' seans.' : 'Bu seanstan itibaren tüm haftalar. Seri iki parçaya ayrılır.'],
          ['Uygunluk', err ? 'Sorun var' : 'Uygun', err ? 'Aşağıdaki uyarıyı gider.' : 'Uygunluk, izin ve çakışma kontrol edildi.'],
          ['Program', 'Değişmez', 'Gün, saat, salon ve ' + s.h + ' rezervasyon aynı kalır.'],
          ['Bildirim', g('oc-conotify').checked ? s.h + ' üyeye e-posta' : 'Gönderilmez', g('oc-conotify').checked ? 'Yeni eğitmen adı iletilir.' : 'Üyeler değişikliği kendisi görür.']];
        g('oc-coeff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        const eb = g('oc-coerr'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('oc-co-save').disabled = !!err || !why; return { nm: nm, scope: scope, why: why };
      }
      g('oc-p-coach').addEventListener('input', () => coEff()); g('oc-p-coach').addEventListener('change', () => coEff());
      function setCoach(s, wk, sh, scope) {
        const t = wk.getTime();
        if (s.once) { s.coach = sh; return; }
        if (scope === 'one') { const k = key(s, wk); ovr[k] = Object.assign({}, ovr[k], { coach: sh }); return; }
        Object.keys(ovr).forEach((k) => { const p = k.split('@'); if (p[0] === s.id && +p[1] >= t && ovr[k].coach) delete ovr[k].coach; });
        applyChange(s, wk, { d: s.d, s: s.s, l: s.l, r: s.r, c: s.c, coach: sh }, 'fol');
      }
      /* Sabit grup */
      const roBlocks = (m, s) => {
        const b = [], nm = m.n;
        if (!m.on) b.push('Üye pasif.'); if (m.term || m.ended) b.push('Hakkı kapanmış.');
        if (grpOf(s).indexOf(nm) > -1) b.push('Zaten bu grupta.');
        if (m.debt > 0) b.push('Açık borç ₺' + m.debt + '.');
        const fz = SHARED.frozen ? SHARED.frozen(nm) : null; if (fz) b.push('Hak donduruldu.');
        const d = SHARED.pendingDocs ? SHARED.pendingDocs(nm, 'Rezervasyon') : []; if (d.length) b.push('Belge kabul bekliyor: ' + d.join(', ') + '.');
        if (m.k === 'c' && m.av < RO_N) b.push('Hak yetmiyor: ' + RO_N + ' seans için ' + m.av + ' hak var.');
        return b;
      };
      function roPaint() {
        const { s, wk, e, day } = cur, ro = cur.ro, add = ro.mode === 'add', cap = cOf(s, wk);
        g('oc-title').textContent = add ? 'Sabit gruba üye ekle' : 'Gruptan çıkar';
        g('oc-ro-list').hidden = !add; g('oc-ro-why-w').hidden = add; g('oc-ro-why').value = '';
        if (add) g('oc-ro-list').innerHTML = '<legend class="label">Üye</legend>' + stu.map((m) => { const b = roBlocks(m, s); return '<label class="opt" style="' + (b.length ? 'opacity:.6' : '') + '"><input type="radio" name="oc-ro" value="' + esc(m.n) + '"' + (b.length ? ' disabled' : '') + '><span><b>' + esc(m.n) + '</b><small>' + (m.k === 'c' ? m.pkg + ', ' + m.av + ' hak' : m.pkg) + (b.length ? ' · ' + esc(b[0]) : '') + '</small></span></label>'; }).join('');
        foot('<button type="button" class="btn outline" id="oc-back">Geri</button><button type="button" class="' + (add ? 'btn' : 'btn danger') + '" id="oc-ro-save" disabled>' + (add ? 'Sabit gruba ekle' : 'Gruptan çıkar') + '</button>'); roEff();
      }
      function roEff() {
        const { s, wk, e, day } = cur, ro = cur.ro, add = ro.mode === 'add', cap = cOf(s, wk); let nm = ro.name, err = '', rows = [], ok = false;
        if (add) { const r = document.querySelector('input[name="oc-ro"]:checked'); nm = r ? r.value : ''; if (s.h >= cap) err = 'Kontenjan dolu (' + s.h + ' / ' + cap + ').'; }
        const m = nm ? stuOf(nm) : null;
        if (add) {
          if (m) { rows = [['Sabit grup', m.n, 'Her ' + DN[e.d] + ' ' + hm(e.s) + ' seansına bu seanstan itibaren otomatik yer ayrılır.'], ['Rezervasyon', RO_N + ' seans', 'Önümüzdeki ' + RO_N + ' haftanın seansı için rezervasyon açılır, sonrası haftalık yenilenir.'], ['Hak', m.k === 'c' ? RO_N + ' ders ayrılır' : 'Sınırsız', m.k === 'c' ? 'Kullanılabilir hak ' + m.av + ' → ' + (m.av - RO_N) + '.' : 'Süreli hak, ders sayısı düşmez.'], ['Kontenjan', (s.h + 1) + ' / ' + cap, 'Bu seans ve sonraki seanslar.']]; ok = !err; }
          else rows = [['Sabit grup', '-', 'Eklenecek üyeyi seç.']];
        } else {
          rows = [['Sabit grup', nm, 'Yaklaşan ' + RO_N + ' seanstaki rezervasyonu iptal edilir.'], ['Hak', m && m.k === 'c' ? RO_N + ' ders iade' : 'Değişmez', 'Ayrılmış haklar üyeye geri döner.'], ['Kontenjan', (s.h - 1) + ' / ' + cap, 'Boşalan yer rezervasyona açılır.']]; ok = !!g('oc-ro-why').value;
        }
        rows.push(['Bildirim', g('oc-ro-notify').checked ? '1 üyeye e-posta' : 'Gönderilmez', '']);
        g('oc-ro-eff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span>' + (x[2] ? '<span class="ch">' + esc(x[2]) + '</span>' : '') + '</li>').join('');
        const eb = g('oc-ro-err'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('oc-ro-save').disabled = !ok || !!err; return { nm: nm, m: m };
      }
      g('oc-p-ro').addEventListener('input', () => roEff()); g('oc-p-ro').addEventListener('change', () => roEff());
      g('oc-p-view').addEventListener('click', (ev) => {
        const a = ev.target.closest('#oc-ro-add'), r = ev.target.closest('[data-ro-rm]');
        if (a && !a.disabled) { cur.ro = { mode: 'add' }; step = 'ro'; paint(); }
        else if (r) { cur.ro = { mode: 'rm', name: r.getAttribute('data-ro-rm') }; step = 'ro'; paint(); }
      });
      /* Düzenleme etkisi */
      const sc = (name) => { const r = document.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : 'one'; };
      function chOf() { return { d: +g('oc-d').value, s: mins(g('oc-s').value), l: +g('oc-l').value, r: g('oc-r').value, c: +g('oc-c').value }; }
      function editEff() {
        const { s, wk, e, day } = cur, ch = chOf(), scope = s.once ? 'one' : sc('oc-sc'), room = rOf(s, wk), cap = cOf(s, wk);
        const changed = ch.d !== e.d || ch.s !== e.s || ch.l !== e.l || ch.r !== room || ch.c !== cap;
        let err = '';
        if (isNaN(ch.s) || ch.s < H0 * 60 || ch.s + ch.l > H1 * 60) err = 'Seans 08:00 - 22:00 arasında olmalı.';
        else if (!ch.c || ch.c < s.h) err = 'Kontenjan ayrılmış ' + s.h + ' yerin altına inemez.';
        else if (ch.c > ROOMS[ch.r]) err = ch.r + ' oda sınırı ' + ROOMS[ch.r] + '. Kontenjan bunu aşamaz.';
        else if (changed) err = clash(s, wk, scope, ch);
        const ws = weeksOf(s, wk, scope), last = ws[ws.length - 1];
        const span = scope === 'one' ? lab(day) + ' (1 seans)' : s.until != null ? lab(addD(wk, ch.d)) + ' ve sonrası, ' + ws.length + ' seans' : 'Bu seans ve sonraki tüm haftalar';
        const rows = [['Kapsam', span, scope === 'one' ? 'Seri aynı kalır, yalnız bu seans farklı olur.' : 'Seri iki parçaya ayrılır, bu seanstan sonrası yeni değerleri alır.'],
          ['Yeni zaman', DN[ch.d] + ' ' + (isNaN(ch.s) ? '-' : hm(ch.s) + ' - ' + hm(ch.s + ch.l)) + ' · ' + ch.r, changed ? 'Önceki: ' + DN[e.d] + ' ' + hm(e.s) + ' - ' + hm(e.s + e.l) + ' · ' + room : 'Henüz değişiklik yok.'],
          ['Üyeler', s.h + ' rezervasyon', scope === 'one' ? 'Bu seanstaki rezervasyonlar yeni saate taşınır.' : 'Bu ve sonraki seanslardaki rezervasyonlar yeni saate taşınır.']];
        g('oc-eff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        const eb = g('oc-err'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('oc-save').disabled = !changed || !!err; return { ch: ch, scope: scope, last: last };
      }
      function cancelEff() {
        const { s, wk, e, day } = cur, scope = s.once ? 'one' : sc('oc-csc'), tel = g('oc-tel').checked && scope === 'one';
        g('oc-tel-w').hidden = !tel; g('oc-tel-sw').hidden = scope !== 'one';
        let err = '';
        const td = dOf(g('oc-td').value), tt = mins(g('oc-tt').value);
        if (tel) err = isNaN(td) || isNaN(tt) ? 'Telafi tarihini ve saatini gir.' : tt < H0 * 60 || tt + e.l > H1 * 60 ? 'Telafi 08:00 - 22:00 arasında olmalı.' : clash(Object.assign({}, s, { id: '_tel' }), mon(td), 'one', { d: idx(td), s: tt, l: e.l, r: g('oc-tr').value });
        const ws = weeksOf(s, wk, scope);
        const rows = scope === 'one'
          ? [['Seans', 'İptal edilir', lab(day) + ' seansı programda üstü çizili kalır. Seri devam eder.'], ['Rezervasyonlar', s.h + ' kayıt', tel ? 'Telafi seansına taşınır, hak ayrılmış kalır.' : 'İptal edilir, ayrılmış haklar iade edilir.']]
          : [['Seri', 'Bu seanstan itibaren biter', s.until != null ? ws.length + ' seans iptal edilir.' : 'Sonraki tüm haftalar iptal edilir. Önceki seanslar kalır.'], ['Rezervasyonlar', s.h + ' + sonrakiler', 'İptal edilir, ayrılmış haklar iade edilir.']];
        if (tel) rows.push(['Telafi', isNaN(td) ? '-' : lab(td) + ', ' + hm(tt) + ' - ' + hm(tt + e.l), err || g('oc-tr').value + ', ' + coachOf(s)]);
        rows.push(['Bildirim', g('oc-cnotify').checked ? s.h + ' üyeye e-posta' : 'Gönderilmez', g('oc-cnotify').checked ? 'Neden ve varsa telafi bilgisi yazılır.' : 'Üyeler iptali kendisi görür.']);
        g('oc-ceff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        const eb = g('oc-cerr'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('oc-cok').textContent = scope === 'one' ? 'Seansı iptal et' : 'Seriyi bu seanstan itibaren bitir';
        g('oc-cok').disabled = !!err || !g('oc-why').value;
      }
      g('oc-p-edit').addEventListener('input', () => editEff()); g('oc-p-edit').addEventListener('change', () => editEff());
      g('oc-p-cancel').addEventListener('input', cancelEff); g('oc-p-cancel').addEventListener('change', cancelEff);
      g('oc-foot').addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return; const id = b.id, { s, wk, e, day } = cur;
        if (id === 'oc-close') close();
        else if (id === 'oc-edit-go') { step = 'edit'; paint(); g('oc-s').focus(); }
        else if (id === 'oc-cancel-go') { step = 'cancel'; paint(); g('oc-why').focus(); }
        else if (id === 'oc-co-go') { step = 'coach'; paint(); g('oc-co').focus(); }
        else if (id === 'oc-co-save') {
          const r = coEff(); if (g('oc-co-save').disabled) return;
          setCoach(s, wk, SH(r.nm), r.scope); close(); render(); SHARED.sdRefresh && SHARED.sdRefresh();
          toast('Eğitmen ' + SH(r.nm) + ' oldu' + (r.scope === 'one' ? ', yalnız ' + lab(day) + ' seansı' : ', bu ve sonraki seanslar') + (g('oc-conotify').checked ? ', üyelere bildirim gönderildi' : ''));
        } else if (id === 'oc-ro-save') {
          const r = roEff(); if (g('oc-ro-save').disabled) return; const gl = grpOf(s), m = r.m, ty = typeBase(s.t);
          if (cur.ro.mode === 'add') {
            gl.push(m.n); s.h++;
            if (m.k === 'c') { m.rs += RO_N; m.av -= RO_N; }
            m.rez.unshift({ d: DN[e.d] + ', ' + day.getDate() + ' ' + MN[day.getMonth()].slice(0, 3) + ' ' + hm(e.s), c: ty, r: 'up', y: 'wait' }); if (!m.next) m.next = DN[e.d] + ' ' + hm(e.s);
            toast(m.n + ' sabit gruba eklendi, ' + RO_N + ' seans için yer ayrıldı');
          } else {
            const nm = cur.ro.name, mm = stuOf(nm); gl.splice(gl.indexOf(nm), 1); s.h = Math.max(0, s.h - 1);
            if (mm) { mm.rez.forEach((x) => { if (x.r === 'up' && x.c === ty) { x.r = 'cancelled'; x.y = ''; if (mm.k === 'c') { mm.rs = Math.max(0, mm.rs - 1); mm.av += 1; } } }); }
            toast(nm + ' gruptan çıkarıldı, haklar iade edildi');
          }
          SHARED.refreshMembers && SHARED.refreshMembers(); step = 'view'; paint(); render();
        }
        else if (id === 'oc-back') { step = 'view'; paint(); }
        else if (id === 'oc-save') {
          const r = editEff(); if (g('oc-save').disabled) return;
          applyChange(s, wk, r.ch, r.scope); anchor = new Date(addD(wk, r.ch.d)); close(); render();
          toast((r.scope === 'one' ? 'Yalnız ' + lab(day) + ' seansı değişti' : 'Bu ve sonraki seanslar güncellendi') + (g('oc-notify').checked ? ', üyelere bildirim gönderildi' : ''));
        } else if (id === 'oc-cok') {
          const scope = s.once ? 'one' : sc('oc-csc'), tel = g('oc-tel').checked && scope === 'one', why = g('oc-why').value;
          if (scope === 'one') {
            s.xs = s.xs || {}; s.xs[wk.getTime()] = 1;
            if (tel) { const td = dOf(g('oc-td').value); S.push({ id: 'o' + (++seq2), once: mon(td).getTime(), d: idx(td), s: mins(g('oc-tt').value), l: e.l, t: s.t.replace(/ · Telafi$/, '') + ' · Telafi', r: g('oc-tr').value, h: s.h, c: cOf(s, wk), p: s.p, coach: coachOf(s) }); }
          } else endSeries(s, wk);
          close(); render();
          toast(scope === 'one' ? lab(day) + ' seansı iptal edildi' + (tel ? ', telafi planlandı' : '') : 'Seri ' + lab(day) + ' seansından itibaren bitirildi');
        }
      });
      g('oc-x').addEventListener('click', close); scrim.addEventListener('click', close);
      document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !sheet.hidden) close(); });

      /* ----- Sürükle-bırak kaydı: kapsam sorusu ----- */
      const mvList = g('mv-list'), mvOk = g('mv-ok'), mvd = g('mv-dlg');
      const w = document.createElement('div'); w.id = 'mv-scope-w'; w.style.cssText = 'display:grid;gap:8px;margin-top:12px';
      w.innerHTML = '<fieldset class="scope" id="mv-scope"><legend class="label">Değişiklik kapsamı</legend><label class="opt"><input type="radio" name="mv-sc" value="one" checked><span><b>Yalnız bu hafta</b><small>Seriyi bozmaz, yalnız bu seansı taşır</small></span></label><label class="opt"><input type="radio" name="mv-sc" value="fol"><span><b>Bu ve sonraki haftalar</b><small>Seri bu seanstan itibaren yeni gün ve saatte devam eder</small></span></label></fieldset><p class="mg-warn" id="mv-err" hidden><i data-i="ban"></i><span></span></p>';
      mvList.after(w); swap(w);
      const recurring = () => Object.keys(pending).filter((k) => { const s = S.filter((x) => x.id === k.split('@')[0])[0]; return s && !s.once; });
      function mvCheck() {
        const fol = sc('mv-sc') === 'fol' && recurring().length; let err = '';
        if (fol) recurring().some((k) => { const s = S.filter((x) => x.id === k.split('@')[0])[0], wk = new Date(+k.split('@')[1]), p = pending[k]; err = clash(s, wk, 'fol', { d: p.d, s: p.s, l: p.l, r: rOf(s, wk) }); return !!err; });
        mvd.querySelector('.card-h p').textContent = fol ? 'Bu seanstan sonraki haftalar da değişir.' : 'Yalnızca bu haftanın seansları değişir.'; const eb = g('mv-err'); eb.hidden = !err; eb.querySelector('span').textContent = err; mvOk.disabled = !!err;
      }
      g('sb-save').addEventListener('click', () => { w.hidden = !recurring().length; w.querySelector('input[value="one"]').checked = true; mvCheck(); });
      w.addEventListener('change', mvCheck);
      mvOk.addEventListener('click', (ev) => {
        if (sc('mv-sc') !== 'fol' || !recurring().length) return;
        ev.stopImmediatePropagation();
        const n = Object.keys(pending).length, nt = g('mv-notify').checked;
        Object.keys(pending).forEach((k) => {
          const s = S.filter((x) => x.id === k.split('@')[0])[0], wk = new Date(+k.split('@')[1]), p = pending[k];
          if (s.once) saved[k] = p; else { const cp = { d: p.d, s: p.s, l: p.l, r: rOf(s, wk), c: cOf(s, wk) }; delete pending[k]; applyChange(s, wk, cp, 'fol'); }
        });
        Object.keys(pending).forEach((k) => { saved[k] = pending[k]; }); pending = {}; closeMv(); render();
        toast(n + ' seans kaydedildi, bu ve sonraki haftalar güncellendi' + (nt ? ', üyelere bildirim gönderildi' : ''));
      }, true);
    })();
    window.addEventListener('hashchange', function () { if (location.hash === '#program') { first = true; render(); } });
    render();
  })();

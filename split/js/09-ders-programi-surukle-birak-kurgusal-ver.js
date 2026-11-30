/* ---------- Ders programı: sürükle-bırak (kurgusal veri) ---------- */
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
    
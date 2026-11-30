/* ---------- Hakediş ve eğitmen anlaşmaları (kurgusal veri; seanslar Ders programı ile tutarlı) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="hakedis"]');
    var SD = SHARED.sd, IN = SD.IN;
    var DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var TODAY = '2026-11-04', MODEL = { seans: 'Seans başı', saat: 'Saatlik', katilim: 'Katılımcı başı' };
    function money(n) { return (n < 0 ? '-' : '') + '₺' + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function pd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function fd(s) { var d = pd(s); return d.getDate() + ' ' + MON[d.getMonth()]; }
    function fdw(s) { var d = pd(s); return DAYS[(d.getDay() + 6) % 7] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function sh(n) { var p = n.split(' '); return p[0] + ' ' + p[1][0] + '.'; }
    function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }

    /* Anlaşmalar: sürümlü, yürürlük tarihli */
    var AGR = {
      'Elif K.': [{ v: 1, from: '2026-09-01', model: 'seans', amt: 400, min: 0, note: 'İlk anlaşma' }, { v: 2, from: '2026-10-15', model: 'seans', amt: 450, min: 0, note: 'Ekim ücret güncellemesi' }],
      'Mert A.': [{ v: 1, from: '2026-09-01', model: 'saat', amt: 300, min: 0, note: 'İlk anlaşma' }],
      'Kaan S.': [{ v: 1, from: '2026-09-01', model: 'katilim', amt: 60, min: 250, note: 'İlk anlaşma' }],
      'Ceren B.': [{ v: 1, from: '2026-09-01', model: 'seans', amt: 400, min: 0, note: 'İlk anlaşma' }],
      'Deniz Y.': [{ v: 1, from: '2026-09-01', model: 'saat', amt: 500, min: 0, note: 'İlk anlaşma' }]
    };
    function agrAt(c, d) { var l = (AGR[c] || []).filter(function (a) { return a.from <= d; }); return l[l.length - 1] || null; }
    function calc(a, l, att) { return !a ? 0 : a.model === 'seans' ? a.amt : a.model === 'saat' ? Math.round(a.amt * l / 60) : Math.max(a.min, att * a.amt); }
    function basis(a, l, att) { return !a ? '-' : a.model === 'seans' ? 'Seans başı' : a.model === 'saat' ? (l / 60).toString().replace('.', ',') + ' sa × ' + money(a.amt) : (att * a.amt < a.min ? 'Asgari ' + money(a.min) : att + ' katılımcı × ' + money(a.amt)); }
    function rate(a) { return !a ? '-' : money(a.amt) + (a.model === 'saat' ? ' / saat' : a.model === 'katilim' ? ' / katılımcı' : ' / seans') + (a.model === 'katilim' && a.min ? ' (asgari ' + money(a.min) + ')' : ''); }

    /* Kök hakediş satırları: kapanan geçmiş seanslar */
    var LINES = [], lid = 1;
    (function () {
      var base = SHARED.cal.filter(function (x) { return !x.once && !x.from; });
      for (var d = pd('2026-10-01'); iso(d) <= '2026-11-03'; d.setDate(d.getDate() + 1)) {
        var di = iso(d), idx = (d.getDay() + 6) % 7; if (di === '2026-10-29') continue;
        base.forEach(function (s) {
          if (s.d !== idx) return; var c = SHARED.coachOf(s), a = agrAt(c, di), att = s.p ? 1 : Math.max(1, s.h - ((d.getDate() + s.d) % 3));
          LINES.push({ id: lid++, d: di, t: s.t, c: c, l: s.l, att: att, v: a ? a.v : 0, basis: basis(a, s.l, att), amt: calc(a, s.l, att) });
        });
      }
      LINES.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : a.id - b.id; });
    })();
    /* Etkinlik görevi: yoklaması kapanmış ve görevi doğrulanmış etkinlik, eğitmenin anlaşmasına göre hakediş satırı üretir. İkinci kez satır yazılmaz. */
    function syncEv() {
      if (!SHARED.ev || !SHARED.ev.E) return;
      SHARED.ev.E.forEach(function (e) {
        if (e.st !== 'done') return;
        e.duty.forEach(function (c) {
          if (e.dv[c] !== 'ok' || LINES.some(function (x) { return x.ev === e.id && x.c === c; })) return;
          var a = agrAt(c, e.d), t1 = e.s.split(':'), t2 = e.e.split(':'), len = (+t2[0] * 60 + +t2[1]) - (+t1[0] * 60 + +t1[1]), att = 0;
          Object.keys(e.att.marks || {}).forEach(function (k) { if (e.att.marks[k] === 'attended') att++; });
          LINES.push({ id: lid++, d: e.d, t: e.t, c: c, l: len, att: att, v: a ? a.v : 0, basis: basis(a, len, att), amt: calc(a, len, att), ev: e.id, live: hkReady });
        });
      });
    }
    var hkReady = false; setTimeout(function () { hkReady = true; }, 0);
    SHARED.hkSync = syncEv;
    SHARED.hkReport = function () { syncEv(); var cs = []; LINES.forEach(function (x) { if (cs.indexOf(x.c) < 0) cs.push(x.c); }); return cs.map(function (c) { var ls = LINES.filter(function (x) { return x.c === c; }); return [c, ls.length, ls.reduce(function (a, x) { return a + x.amt; }, 0), PAYS.filter(function (p) { return p.c === c; }).reduce(function (a, p) { return a + p.amt; }, 0)]; }); };
    function sumTo(c, upto) { syncEv(); return LINES.filter(function (x) { return x.c === c && x.d <= upto; }).reduce(function (a, x) { return a + x.amt; }, 0); }
    var PAYS = [], pid = 1;
    function addPay(c, d, amt, m, note, kind, ref) { PAYS.push({ id: pid++, c: c, d: d, amt: amt, m: m, note: note || '', kind: kind || 'p', ref: ref || 0 }); return pid - 1; }
    addPay('Elif K.', '2026-10-26', sumTo('Elif K.', '2026-10-25'), 'Havale', 'Ekim ilk 3 hafta');
    var mp = addPay('Mert A.', '2026-10-26', sumTo('Mert A.', '2026-10-25') + 100, 'Havale', 'Ekim ilk 3 hafta');
    addPay('Mert A.', '2026-10-28', -100, 'Havale', 'Yanlış tutar girildi', 'c', mp);
    addPay('Kaan S.', '2026-11-02', sumTo('Kaan S.', '2026-10-31') - 120, 'Nakit', 'Ekim, kalan sonra');
    addPay('Ceren B.', '2026-11-03', sumTo('Ceren B.', '2026-11-03') + 250, 'Havale', 'Ekim ve Kasım');
    addPay('Deniz Y.', '2026-11-02', sumTo('Deniz Y.', '2026-10-31'), 'Nakit', 'Ekim');

    function coaches() { return IN.filter(function (e) { return e.on && AGR[sh(e.n)]; }).map(function (e) { return sh(e.n); }); }
    function alloc(c) {
      syncEv();
      var ls = LINES.filter(function (x) { return x.c === c; }), net = PAYS.filter(function (p) { return p.c === c; }).reduce(function (a, p) { return a + p.amt; }, 0), left = net, tot = 0;
      var out = ls.map(function (x) { var p = Math.min(Math.max(left, 0), x.amt); left -= p; tot += x.amt; return { x: x, paid: p }; });
      return { rows: out, total: tot, paid: net, rem: Math.max(0, tot - net), over: Math.max(0, net - tot) };
    }

    /* Hakediş sayfası */
    var tab = 'ins', per = 'all', who = '', shown = 15;
    function inPer(d) { return per === 'all' || d.indexOf(per) === 0; }
    function whoList() { return who ? [who] : coaches(); }
    function kpi(l, v, s, c) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum"' + (c ? ' style="color:' + c + '"' : '') + '>' + v + '</b><span class="sub">' + s + '</span></div>'; }
    function render() {
      var cs = whoList(), A = cs.map(alloc), tot = 0, paid = 0, rem = 0, over = 0, nl = 0;
      A.forEach(function (a) { tot += a.total; paid += Math.min(a.paid, a.total); rem += a.rem; over += a.over; nl += a.rows.length; });
      $$('hk-kpi').innerHTML = kpi('Toplam hakediş', money(tot), nl + ' kapanan seans') + kpi('Ödenen', money(paid), 'Düzeltmeler dahil') + kpi('Kalan', money(rem), rem ? 'Ödeme bekliyor' : 'Borç yok', rem ? 'var(--destructive)' : '') + kpi('Fazla ödeme', money(over), over ? 'Sonraki hakedişten düşer' : 'Yok');
      $$('hk-ins').innerHTML = coaches().filter(function (c) { return !who || c === who; }).map(function (c) {
        var a = alloc(c), g = agrAt(c, TODAY);
        return '<tr><td><span class="nm"><span>' + esc(SHARED.coachFull(c)) + '</span><small>' + c + '</small></span></td><td class="tnum">' + MODEL[g.model] + '<span class="pk-sub-p">' + rate(g) + ' · v' + g.v + '</span></td><td class="r tnum">' + a.rows.length + '</td><td class="r tnum">' + money(a.total) + '</td><td class="r tnum">' + money(a.paid) + '</td><td class="r tnum">' + (a.over ? '<span class="badge soft">Fazla ' + money(a.over) + '</span>' : a.rem ? '<b style="color:var(--destructive);font-weight:500">' + money(a.rem) + '</b>' : '<span class="muted">-</span>') + '</td><td class="act"><button type="button" class="btn outline sm" data-pay="' + esc(c) + '">Ödeme kaydet</button></td></tr>';
      }).join('') || '<tr><td colspan="7" class="muted" style="padding:32px 0;text-align:center">Anlaşması olan eğitmen yok.</td></tr>';
      var rows = []; A.forEach(function (a) { a.rows.forEach(function (r) { if (inPer(r.x.d)) rows.push(r); }); });
      rows.sort(function (a, b) { return a.x.d < b.x.d ? 1 : a.x.d > b.x.d ? -1 : b.x.id - a.x.id; });
      $$('hk-lines').innerHTML = rows.slice(0, shown).map(function (r) {
        var x = r.x, rem = x.amt - r.paid, st = r.paid >= x.amt ? '<span class="badge ok">Ödendi</span>' : r.paid > 0 ? '<span class="badge">Kısmi</span>' : '<span class="badge soft">Bekliyor</span>';
        return '<tr><td class="tnum">' + fdw(x.d) + '</td><td><span class="nm"><span>' + esc(x.t) + '</span><small class="tnum">' + (x.ev ? 'Etkinlik görevi · ' : '') + x.l + ' dk · ' + x.att + ' katılımcı</small></span></td><td>' + x.c + '</td><td class="muted tnum">' + esc(x.basis) + '<span class="pk-sub-p">v' + x.v + '</span></td><td class="r tnum">' + money(x.amt) + '</td><td class="r tnum">' + money(r.paid) + '</td><td class="r tnum">' + (rem ? money(rem) : '<span class="muted">-</span>') + '</td><td>' + (x.live ? '<span class="badge">Yeni</span> ' : '') + st + '</td></tr>';
      }).join('') || '<tr><td colspan="8" class="muted" style="padding:32px 0;text-align:center">Bu dönemde hakediş satırı yok.</td></tr>';
      $$('hk-more').hidden = rows.length <= shown; $$('hk-more').textContent = 'Daha fazla göster (' + (rows.length - shown) + ')';
      var ps = PAYS.filter(function (p) { return (!who || p.c === who) && inPer(p.d); }).sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : b.id - a.id; });
      $$('hk-pays').innerHTML = ps.map(function (p) {
        var eff = p.kind === 'p' ? p.amt + PAYS.filter(function (q) { return q.ref === p.id; }).reduce(function (a, q) { return a + q.amt; }, 0) : 0;
        return '<tr class="' + (p.kind === 'c' ? 'sub' : '') + '"><td class="tnum">' + (p.kind === 'c' ? '<span class="muted">↳ </span>' : '') + fd(p.d) + '</td><td>' + p.c + '</td><td>' + (p.kind === 'p' ? 'Ödeme · ' + p.m : 'Düzeltme') + '</td><td class="r tnum">' + (p.kind === 'c' ? (p.amt > 0 ? '+' : '') : '') + money(p.amt) + '</td><td class="muted">' + esc(p.note) + '</td><td class="act">' + (p.kind === 'p' ? '<button type="button" class="btn ghost sm" data-fix="' + p.id + '">Düzelt</button>' + (eff !== p.amt ? '<span class="pk-sub-p tnum">Güncel ' + money(eff) + '</span>' : '') : '') + '</td></tr>';
      }).join('') || '<tr><td colspan="6" class="muted" style="padding:32px 0;text-align:center">Ödeme kaydı yok.</td></tr>';
      $$('hk-s').textContent = tab === 'lines' ? rows.length + ' satır' : tab === 'pays' ? ps.length + ' kayıt' : coaches().length + ' eğitmen';
      view.querySelectorAll('[data-hkpanel]').forEach(function (p) { p.hidden = p.getAttribute('data-hkpanel') !== tab; });
      $$('hk-tabs').querySelectorAll('[role=tab]').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-hk') === tab)); });
      $$('hk-who').innerHTML = '<option value="">Tüm eğitmenler</option>' + coaches().map(function (c) { return '<option value="' + c + '"' + (c === who ? ' selected' : '') + '>' + c + '</option>'; }).join('');
    }
    $$('hk-tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-hk]'); if (b) { tab = b.getAttribute('data-hk'); render(); } });
    $$('hk-who').addEventListener('change', function () { who = $$('hk-who').value; shown = 15; render(); });
    $$('hk-per').addEventListener('click', function (e) { var b = e.target.closest('button[data-p]'); if (!b) return; per = b.getAttribute('data-p'); shown = 15; $$('hk-per').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render(); });
    $$('hk-more').addEventListener('click', function () { shown += 20; render(); });

    /* Çekmece: ödeme kaydet / düzelt */
    var sheet = $$('hp-sheet'), scrim = $$('hp-scrim'), opener = null, mode = 'new', fixId = 0;
    function num(id) { return Math.round(+$$(id).value.replace(/\D/g, '')) || 0; }
    function segV(id) { return $$(id).querySelector('[aria-pressed="true"]').textContent; }
    function hpCheck() {
      var eff = [], err = '', ok = false;
      if (mode === 'new') {
        var c = $$('hp-who2').value, a = alloc(c), amt = num('hp-amt'), d = $$('hp-d').value, over = Math.max(0, amt - a.rem);
        $$('hp-who-h').textContent = 'Kalan ' + money(a.rem) + (a.over ? ', avans ' + money(a.over) : '');
        if (!(amt > 0)) err = ''; else if (!d || d > TODAY) err = 'Ödeme tarihi bugünden ileri olamaz.';
        var left = amt, full = 0, part = 0; a.rows.forEach(function (r) { var need = r.x.amt - r.paid; if (need > 0 && left > 0) { if (left >= need) full++; else part++; left -= Math.min(left, need); } });
        eff = amt > 0 ? [['Kalan', money(a.rem) + ' → ' + money(Math.max(0, a.rem - amt)), full + ' satır tamamen ödenir' + (part ? ', 1 satır kısmi kalır' : '') + '. En eski hakedişten başlanır.']] : [['Kalan', money(a.rem), 'Tutar yazınca dağıtım görünür.']];
        if (over > 0 && amt > 0) eff.push(['Fazla ödeme', money(over), 'Hakedişi aşıyor. Fazlası avans olarak kalır.']);
        $$('hp-over-w').hidden = !(over > 0 && amt > 0);
        ok = amt > 0 && !err && (over === 0 || $$('hp-over').checked);
      } else {
        var p = PAYS.filter(function (x) { return x.id === fixId; })[0], cur = p.amt + PAYS.filter(function (q) { return q.ref === p.id; }).reduce(function (s, q) { return s + q.amt; }, 0), dec = segV('hp-k') === 'Azalt', f = num('hp-famt'), al = alloc(p.c), delta = dec ? -f : f;
        if (f > 0 && dec && f > cur) err = 'Azaltma, bu ödemenin güncel tutarını (' + money(cur) + ') aşamaz.';
        var newNet = al.paid + delta, after = Math.max(0, al.total - newNet), afterOver = Math.max(0, newNet - al.total);
        eff = f > 0 ? [['Ödeme', money(cur) + ' → ' + money(cur + delta), 'Özgün ' + money(p.amt) + ' kaydı değişmez, düzeltme satırı eklenir.'], [afterOver ? 'Fazla ödeme' : 'Kalan', afterOver ? money(afterOver) : money(al.rem) + ' → ' + money(after), dec ? 'Azaltılan tutar tekrar hakediş borcuna döner.' : 'Artış en eski hakedişe dağıtılır.']] : [['Ödeme', money(cur), 'Fark yazınca etki görünür.']];
        ok = f > 0 && !err && !!$$('hp-why').value.trim();
      }
      $$('hp-eff').innerHTML = eff.map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + esc(r[1]) + '</b></span><span class="ch">' + esc(r[2]) + '</span></li>'; }).join('');
      var er = $$('hp-err'); er.hidden = !err; er.querySelector('span').textContent = err; $$('hp-ok').disabled = !ok;
    }
    function open(m, c, id) {
      opener = document.activeElement; mode = m; fixId = id || 0;
      $$('hp-new').hidden = m !== 'new'; $$('hp-fix').hidden = m !== 'fix';
      if (m === 'new') {
        $$('hp-title').textContent = 'Ödeme kaydet'; $$('hp-sub').textContent = 'Eğitmene yaptığın ödemeyi kaydet. Üye tahsilatından ayrıdır.'; $$('hp-ok').textContent = 'Ödemeyi kaydet';
        $$('hp-who2').innerHTML = coaches().map(function (x) { return '<option value="' + x + '"' + (x === (c || who || coaches()[0]) ? ' selected' : '') + '>' + esc(SHARED.coachFull(x)) + '</option>'; }).join('');
        var a = alloc($$('hp-who2').value); $$('hp-amt').value = a.rem || ''; $$('hp-d').value = TODAY; $$('hp-note').value = ''; $$('hp-over').checked = false;
      } else {
        var p = PAYS.filter(function (x) { return x.id === id; })[0];
        $$('hp-title').textContent = 'Ödemeyi düzelt'; $$('hp-sub').textContent = p.c + ' · ' + fd(p.d) + ' · ' + p.m; $$('hp-ok').textContent = 'Düzeltmeyi kaydet';
        var chain = PAYS.filter(function (q) { return q.ref === p.id; });
        $$('hp-orig').innerHTML = '<li><span class="row-l"><span>Özgün ödeme</span><b class="tnum">' + money(p.amt) + '</b></span><span class="ch">' + fd(p.d) + (p.note ? ' · ' + esc(p.note) : '') + '</span></li>' + chain.map(function (q) { return '<li><span class="row-l"><span>Düzeltme</span><b class="tnum">' + (q.amt > 0 ? '+' : '') + money(q.amt) + '</b></span><span class="ch">' + fd(q.d) + ' · ' + esc(q.note) + '</span></li>'; }).join('');
        $$('hp-famt').value = ''; $$('hp-why').value = ''; $$('hp-k').querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === 0)); });
      }
      sheet.hidden = false; scrim.hidden = false; hpCheck(); (m === 'new' ? $$('hp-amt') : $$('hp-famt')).focus();
    }
    function close() { sheet.hidden = true; scrim.hidden = true; if (opener) opener.focus(); }
    $$('hp-form').addEventListener('input', hpCheck); $$('hp-form').addEventListener('change', hpCheck); $$('hp-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('hp-form').addEventListener('click', function (e) { var b = e.target.closest('.seg button'); if (!b) return; b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); hpCheck(); });
    $$('hp-who2').addEventListener('change', function () { $$('hp-amt').value = alloc($$('hp-who2').value).rem || ''; $$('hp-over').checked = false; hpCheck(); });
    $$('hp-x').addEventListener('click', close); $$('hp-cancel').addEventListener('click', close); scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });
    $$('hk-pay').addEventListener('click', function () { open('new'); });
    view.addEventListener('click', function (e) {
      var a = e.target.closest('[data-pay]'), f = e.target.closest('[data-fix]');
      if (a) open('new', a.getAttribute('data-pay')); else if (f) open('fix', null, +f.getAttribute('data-fix'));
    });
    $$('hp-ok').addEventListener('click', function () {
      if ($$('hp-ok').disabled) return;
      if (mode === 'new') { var c = $$('hp-who2').value, amt = num('hp-amt'); addPay(c, $$('hp-d').value, amt, segV('hp-m'), $$('hp-note').value.trim()); close(); render(); toast(c + ' için ' + money(amt) + ' ödeme kaydedildi'); if (SHARED.audit) SHARED.audit('Hakediş', 'Hakediş ödemesi kaydedildi', c + ' · ' + money(amt), 'ok', 'Yöntem: ' + segV('hp-m').toLowerCase()); }
      else { var p = PAYS.filter(function (x) { return x.id === fixId; })[0], dec = segV('hp-k') === 'Azalt', f = num('hp-famt'); addPay(p.c, TODAY, dec ? -f : f, p.m, $$('hp-why').value.trim(), 'c', p.id); close(); render(); toast('Düzeltme kaydedildi, özgün ödeme korunur'); if (SHARED.audit) SHARED.audit('Hakediş', 'Hakediş ödemesi düzeltildi', p.c + ' · ' + (dec ? '-' : '+') + money(f), 'ok', 'Gerekçe: ' + $$('hp-why').value.trim() + ' · Özgün ödeme korunur'); }
    });

    /* Stüdyo > Anlaşmalar */
    var agCur = null, agM = 'seans', agBase = '';
    function weekly(c, a) { return SHARED.calAll().filter(function (o) { return !o.x && SHARED.coachOf(o.s) === c; }).reduce(function (t, o) { return t + calc(a, o.s.l, o.s.h); }, 0); }
    function agRender() {
      var b = $$('ag-body'); if (!b) return;
      b.innerHTML = IN.filter(function (e) { return e.on; }).map(function (e) {
        var c = sh(e.n), g = agrAt(c, TODAY), pend = (AGR[c] || []).filter(function (a) { return a.from > TODAY; })[0];
        return '<tr tabindex="0" data-c="' + esc(c) + '"><td><span class="nm"><span>' + esc(e.n) + '</span><small>' + c + (SHARED.agrAcc ? (function () { var a = SHARED.agrAcc(c); return a.st === 'ok' ? ' · metin kabul edildi' : a.st === 'cfg' ? ' · metin yayınlanmadı' : ' · metin kabulü bekliyor'; })() : '') + '</small></span></td><td>' + (g ? MODEL[g.model] : '<span class="muted">Anlaşma yok</span>') + '</td><td class="tnum">' + (g ? rate(g) : '-') + '</td><td class="tnum">' + (g ? fd(g.from) + (pend ? '<span class="pk-sub-p">Sonraki: ' + fd(pend.from) + ', v' + pend.v + '</span>' : '') : '-') + '</td><td class="tnum">' + (g ? 'v' + g.v : '-') + '</td><td class="r tnum">' + (g ? money(weekly(c, g)) : '-') + '</td></tr>';
      }).join('');
    }
    var ag = (function () { var sh2 = $$('ag-sheet'), sc = $$('ag-scrim'), op = null; function cl() { sh2.hidden = true; sc.hidden = true; if (op) op.focus(); } $$('ag-x').addEventListener('click', cl); $$('ag-cancel').addEventListener('click', cl); sc.addEventListener('click', cl); document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh2.hidden) cl(); }); return { open: function () { op = document.activeElement; sh2.hidden = false; sc.hidden = false; }, close: cl }; })();
    function agDraft() { return { v: 0, from: $$('ag-from').value, model: agM, amt: num('ag-amt'), min: agM === 'katilim' ? num('ag-min') : 0, note: $$('ag-note').value.trim() }; }
    function agSig(a) { return [a.model, a.amt, a.min].join('~'); }
    function agCheck() {
      var d = agDraft(), g = agrAt(agCur, TODAY), err = '', ch = !g || agSig(d) !== agSig(g);
      $$('ag-al').innerHTML = (agM === 'seans' ? 'Seans ücreti' : agM === 'saat' ? 'Saat ücreti' : 'Katılımcı başı ücret') + '<span class="hint">₺</span>'; $$('ag-min-w').hidden = agM !== 'katilim';
      $$('ag-mh').textContent = agM === 'seans' ? 'Süreye ve katılıma bakmadan sabit tutar.' : agM === 'saat' ? 'Seans süresi × saat ücreti.' : 'Katılımcı sayısı × ücret, asgari tutarın altına düşmez.';
      if (!(d.amt > 0)) err = ''; else if (!d.from || d.from < TODAY) err = 'Yürürlük tarihi bugünden önce olamaz.'; else if (agM === 'katilim' && !(d.min > 0)) err = 'Asgari ücreti yaz.';
      var cnt = LINES.filter(function (x) { return x.c === agCur; }).length, wk0 = g ? weekly(agCur, g) : 0, wk1 = d.amt > 0 ? weekly(agCur, d) : 0;
      $$('ag-eff').innerHTML = [['Yeni sürüm', 'v' + ((AGR[agCur] || []).length + 1), 'Yürürlük ' + (d.from ? fd(d.from) : '-') + '. Bu tarihten sonra kapanan seanslar yeni sürümle hesaplanır.'], ['Mevcut hakediş', cnt + ' satır', 'Değişmez, eski sürümle kalır.'], ['Haftalık tahmin', money(wk0) + ' → ' + money(wk1), 'Bu haftanın seanslarına göre, katılım mevcut doluluktan alınır.']].map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + esc(r[1]) + '</b></span><span class="ch">' + esc(r[2]) + '</span></li>'; }).join('');
      var er = $$('ag-err'); er.hidden = !err; er.querySelector('span').textContent = err; $$('ag-save').disabled = !!err || !(d.amt > 0) || !ch || !$$('ag-ok').checked;
    }
    function agOpen(c) {
      agCur = c; var g = agrAt(c, TODAY), full = SHARED.coachFull(c);
      $$('ag-title').textContent = full; $$('ag-sub').textContent = g ? 'Güncel: ' + MODEL[g.model] + ', ' + rate(g) + ' (v' + g.v + ')' : 'Henüz anlaşma yok.';
      agM = g ? g.model : 'seans'; $$('ag-model').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === agM)); });
      $$('ag-amt').value = g ? g.amt : ''; $$('ag-min').value = g && g.min ? g.min : ''; $$('ag-from').value = '2026-11-05'; $$('ag-note').value = ''; $$('ag-ok').checked = false;
      $$('ag-hist').innerHTML = (AGR[c] || []).slice().reverse().map(function (a) { return '<li><div class="row-l"><span><b>v' + a.v + '</b> · ' + MODEL[a.model] + ', ' + rate(a) + '</span><span class="tnum muted">' + fd(a.from) + '</span></div><span class="ch">' + esc(a.note || '-') + '</span></li>'; }).join('') || '<li><span class="ch">Sürüm yok.</span></li>';
      ag.open(); agCheck(); $$('ag-amt').focus();
    }
    $$('ag-model').addEventListener('click', function (e) { var b = e.target.closest('button[data-m]'); if (!b) return; agM = b.getAttribute('data-m'); $$('ag-model').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); agCheck(); });
    $$('ag-form').addEventListener('input', agCheck); $$('ag-form').addEventListener('change', agCheck); $$('ag-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('ag-save').addEventListener('click', function () {
      if ($$('ag-save').disabled) return; var d = agDraft(); d.v = (AGR[agCur] || []).length + 1; (AGR[agCur] = AGR[agCur] || []).push(d); ag.close(); agRender(); render(); toast(agCur + ' anlaşması v' + d.v + ' yayınlandı, ' + fd(d.from) + ' tarihinde başlar');
    });
    $$('ag-body').addEventListener('click', function (e) { var tr = e.target.closest('tr[data-c]'); if (tr) agOpen(tr.getAttribute('data-c')); });
    $$('ag-body').addEventListener('keydown', function (e) { var tr = e.target.closest('tr[data-c]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); agOpen(tr.getAttribute('data-c')); } });

    /* Seans detayı: yoklama kapanışında hakediş etkisi */
    var f = { c: 'Elif K.', t: 'Arjantin tango teknik', l: 60, att: 8 }, fa = agrAt(f.c, TODAY);
    if ($$('att-hint')) $$('att-hint').textContent = 'Yoklamayı kapatınca hak tüketimi uygulanır. Hakediş: ' + f.c + ' için ' + money(calc(fa, f.l, f.att)) + ' oluşur.';
    SHARED.hkClose = function () {
      if (SHARED.planHas && !SHARED.planHas('payroll')) { $$('att-note').textContent = 'Yoklama kapatıldı. Başlangıç planında hakediş satırı oluşmaz.'; return; }
      var a = agrAt(f.c, TODAY); LINES.push({ id: lid++, d: TODAY, t: f.t, c: f.c, l: f.l, att: f.att, v: a.v, basis: basis(a, f.l, f.att), amt: calc(a, f.l, f.att), live: true });
      $$('att-note').textContent = 'Yoklama kapatıldı. Hakediş: ' + f.c + ' ' + money(calc(a, f.l, f.att)) + ' oluştu.'; render(); agRender();
    };
    SHARED.hkRefresh = function () { agRender(); render(); };
    SHARED.hkOf = function (c) { var a = alloc(c), g = agrAt(c, TODAY); return { rows: a.rows, total: a.total, paid: a.paid, rem: a.rem, pays: PAYS.filter(function (p) { return p.c === c; }), agr: g, rate: rate(g) }; };
    SHARED.hkCalc = function (c, l, att) { var g = agrAt(c, TODAY); return { amt: calc(g, l, att), basis: basis(g, l, att) }; };
    SHARED.hkAdd = function (c, d, t, l, att) { if (SHARED.planHas && !SHARED.planHas('payroll')) return; var g = agrAt(c, d); LINES.push({ id: lid++, d: d, t: t, c: c, l: l, att: att, v: g ? g.v : 0, basis: basis(g, l, att), amt: calc(g, l, att), live: true }); render(); agRender(); };
    window.addEventListener('hashchange', function () { if (location.hash === '#hakedis' || location.hash === '#studyo') { agRender(); render(); } });
    render(); agRender(); swap(view); swap($$('hp-sheet')); swap($$('ag-sheet'));
  })();

  
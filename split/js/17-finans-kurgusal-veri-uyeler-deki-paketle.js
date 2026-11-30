/* ---------- Finans (kurgusal veri, Üyeler'deki paketlerle tutarlı) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var money = function (n) { return '₺' + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    var MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var TODAY = new Date(2026, 10, 4);
    function dl(n) { var d = new Date(2026, 9, 1 + n); return d.getDate() + ' ' + MON[d.getMonth()]; }
    function isNov(n) { return new Date(2026, 9, 1 + n).getMonth() === 10; }
    var M = {
      cem: 'Cem Demir', selin: 'Selin Aksoy', burak: 'Burak Kaya', merve: 'Merve Tan', derya: 'Derya Sönmez', ece: 'Ece Mutlu',
      kerem: 'Kerem Zorlu', nehir: 'Nehir Gür', tolga: 'Tolga Yıldız', emre: 'Emre Vural'
    };
    (SHARED.renamers = SHARED.renamers || []).push(function (o, n) { Object.keys(M).forEach(function (k) { if (M[k] === o) M[k] = n; }); if (typeof render === 'function' && $$('fn-body')) render(); });
    var R = [], rid = 1;
    function sale(n, u, item, a) { R.push({ id: rid++, n: n, u: u, k: 's', m: item, a: a, void: false }); }
    function pay(n, u, method, a) { R.push({ id: rid++, n: n, u: u, k: 't', m: method, a: a, void: false, why: '' }); }
    sale(4, 'derya', '12 derslik paket', 1800); pay(4, 'derya', 'Kart', 1800);
    sale(11, 'tolga', '8 derslik paket', 1200); pay(11, 'tolga', 'Nakit', 1200);
    sale(14, 'burak', '12 derslik paket', 1800); pay(14, 'burak', 'Kart', 1800);
    sale(0, 'selin', '8 derslik paket', 1200); pay(0, 'selin', 'Nakit', 1200);
    sale(0, 'kerem', '8 derslik paket', 1200); pay(0, 'kerem', 'Nakit', 750);
    sale(0, 'emre', 'Aylık sınırsız', 1500); pay(0, 'emre', 'Havale', 1500);
    sale(29, 'nehir', '12 derslik paket', 1800); pay(29, 'nehir', 'Kart', 1800);
    sale(31, 'cem', 'Aylık sınırsız', 1500); pay(31, 'cem', 'Kart', 1500);
    sale(31, 'merve', 'Aylık sınırsız', 1500); pay(31, 'merve', 'Havale', 1500);
    sale(32, 'ece', 'Aylık sınırsız', 1500); pay(32, 'ece', 'Nakit', 1500);
    R.push({ id: rid++, n: 20, u: 'kerem', k: 'r', m: 'İade: Salsa atölyesi', a: 300, void: false, sign: '-' });
    var N0 = R.length;
    R.sort(function (a, b) { return b.n - a.n || b.id - a.id; });

    var fil = 'all', cur = null, voiding = null;
    var DD = {}, CC = { kerem: 300 };
    var REM = { derya: [7, 12, 1], tolga: [6, 8, 0], burak: [9, 12, 1], selin: [5, 8, 1], kerem: [4, 8, 0], emre: [0, 30, 0], nehir: [10, 12, 2], cem: [27, 30, 0], merve: [27, 30, 1], ece: [11, 30, 0] };
    function base(u) { return R.reduce(function (s, r) { return r.u !== u || r.void || (r.k !== 's' && r.k !== 't') ? s : s + (r.k === 's' ? r.a : -r.a); }, 0); }
    function net(u) { return base(u) + (DD[u] || 0); }
    function debtOf(u) { return Math.max(0, net(u)); }
    function creditOf(u) { return Math.max(0, -net(u)) + (CC[u] || 0); }
    function debtors() { return Object.keys(M).map(function (u) { return { u: u, d: debtOf(u) }; }).filter(function (x) { return x.d > 0; }); }
    function creditors() { return Object.keys(M).map(function (u) { return { u: u, c: creditOf(u) }; }).filter(function (x) { return x.c > 0; }); }

    SHARED.finSold = function (name) { return R.filter(function (r) { return r.k === 's' && !r.void && r.m === name && r.n >= 4; }).length; };
    SHARED.finTotals = function () {
      var nov = R.filter(function (r) { return !r.void && isNov(r.n); });
      var s = nov.filter(function (r) { return r.k === 's'; }).reduce(function (a, r) { return a + r.a; }, 0) - nov.filter(function (r) { return r.k === 'r'; }).reduce(function (a, r) { return a + r.a; }, 0);
      var t = nov.filter(function (r) { return r.k === 't'; }).reduce(function (a, r) { return a + r.a; }, 0);
      return { ciro: s, tah: t, borc: debtors().reduce(function (a, x) { return a + x.d; }, 0) };
    };
    function kpis() {
      var nov = R.filter(function (r) { return !r.void && isNov(r.n); });
      var s = nov.filter(function (r) { return r.k === 's'; }).reduce(function (a, r) { return a + r.a; }, 0) - nov.filter(function (r) { return r.k === 'r'; }).reduce(function (a, r) { return a + r.a; }, 0);
      var t = nov.filter(function (r) { return r.k === 't'; }).reduce(function (a, r) { return a + r.a; }, 0);
      var ds = debtors(), cs = creditors(), tot = ds.reduce(function (a, x) { return a + x.d; }, 0);
      function k(l, v, sub, c) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum ' + (c || '') + '">' + v + '</b><span class="sub">' + sub + '</span></div>'; }
      $$('fn-kpi').innerHTML = k('Kasım satış', money(s), 'Paket ve etkinlik, iade düşülmüş') + k('Kasım tahsilat', money(t), 'Alınan ödeme', 'pos-n') +
        k('Açık borç', money(tot), ds.length + ' üyede, tahsilat bekliyor', tot ? 'debt' : '') + k('Üye alacağı', money(cs.reduce(function (a, x) { return a + x.c; }, 0)), cs.length + ' üyeye iade ya da mahsup');
      $$('fn-pill').textContent = ds.length; $$('fn-apill').textContent = cs.length;
    }
    function render() {
      var q = $$('fn-search').value.trim().toLocaleLowerCase('tr'), me = $$('fn-method').value;
      var rows = R.filter(function (r) {
        return (fil === 'all' || (fil === 'o' ? r.k !== 's' && r.k !== 't' : r.k === fil)) && M[r.u].toLocaleLowerCase('tr').indexOf(q) > -1 && (!me || (r.k === 't' && r.m === me));
      });
      var KN = { s: 'Satış', t: 'Tahsilat', r: 'Satış iadesi', c: 'Nakit iade', m: 'Mahsup', d: 'Borç düzeltme' };
      $$('fn-body').innerHTML = rows.map(function (r) {
        var tah = r.k === 't', sgn = tah ? '+' : r.k === 's' || r.k === 'm' ? '' : (r.sign || ''), act = '';
        if (r.k === 's' && !r.void && !r.refunded && !r.ev) act = '<button type="button" class="btn ghost sm" data-refund="' + r.id + '">İade</button>';
        if (tah && !r.void) act = '<button type="button" class="btn ghost sm" data-corr="' + r.id + '">Düzelt</button><button type="button" class="btn ghost sm" data-void="' + r.id + '">İptal et</button>';
        return '<tr class="' + (r.void ? 'void' : '') + '"><td class="tnum">' + dl(r.n) + '</td><td>' + M[r.u] + '</td><td>' + KN[r.k] + (r.void ? ' <span class="badge soft" title="' + (r.why || '').replace(/"/g, '&quot;') + '">İptal edildi</span>' : '') + (r.refunded ? ' <span class="badge soft">İade edildi</span>' : '') + (r.corr ? ' <span class="badge soft" title="' + r.corr + '">Düzeltildi</span>' : '') + '</td>' +
          '<td class="muted">' + r.m + (r.note ? ' · ' + r.note : '') + '</td><td class="r tnum amt ' + (tah && !r.void ? 'pos' : '') + '">' + sgn + money(r.a) + '</td>' +
          '<td class="act">' + act + '</td></tr>';
      }).join('') || emptyRow(6, 'kayıt');
      $$('fn-count').textContent = rows.length + ' kayıt gösteriliyor';
      var ds = debtors().sort(function (a, b) { return b.d - a.d; });
      $$('fn-debt').innerHTML = ds.map(function (x) {
        var last = R.filter(function (r) { return r.u === x.u && r.k === 's' && !r.void; })[0];
        return '<tr><td>' + M[x.u] + '</td><td class="muted tnum">' + (last ? last.m + ' · ' + dl(last.n) : '-') + '</td><td class="r tnum"><span class="debt">' + money(x.d) + '</span></td><td class="act"><button type="button" class="btn outline sm" data-collect="' + x.u + '">Tahsilat al</button> <button type="button" class="btn ghost sm" data-adj="' + x.u + '">Borç düzelt</button></td></tr>';
      }).join('') || '<tr><td colspan="4" class="muted" style="padding:32px 0;text-align:center">Açık borç yok.</td></tr>';
      $$('fn-dsum').textContent = ds.length ? ds.length + ' üyede toplam ' + money(ds.reduce(function (a, x) { return a + x.d; }, 0)) + ' açık borç' : 'Tüm üyelerin borcu kapalı';
      var cs = creditors().sort(function (a, b) { return b.c - a.c; });
      $$('fn-cred').innerHTML = cs.map(function (x) {
        var d = debtOf(x.u);
        return '<tr><td>' + M[x.u] + '</td><td class="r tnum pos">' + money(x.c) + '</td><td class="tnum">' + (d ? '<span class="debt">' + money(d) + '</span>' : '<span class="muted">-</span>') + '</td><td class="act"><button type="button" class="btn outline sm" data-cb="' + x.u + '">Nakit iade</button> <button type="button" class="btn outline sm" data-off="' + x.u + '"' + (d ? '' : ' disabled title="Mahsup edilecek borç yok"') + '>Borca mahsup</button></td></tr>';
      }).join('') || '<tr><td colspan="4" class="muted" style="padding:32px 0;text-align:center">Üye alacağı yok.</td></tr>';
      $$('fn-csum').textContent = cs.length ? cs.length + ' üyede toplam ' + money(cs.reduce(function (a, x) { return a + x.c; }, 0)) + ' alacak' : 'Alacak yok';
      kpis();
    }

    /* Etkinlik köprüsü: etkinlik kaydı ödemesi Finans ve üye kaydına yazılır */
    function keyOf(name) { var k = Object.keys(M).filter(function (x) { return M[x] === name; })[0]; if (!k) { k = 'x' + Object.keys(M).length; M[k] = name; } return k; }
    function sortR() { var so = R.slice().sort(function (a, b) { return b.n - a.n || b.id - a.id; }); R.length = 0; so.forEach(function (r) { R.push(r); }); }
    SHARED.finEvent = function (o) {
      var u = keyOf(o.n), n = o.day == null ? Math.round((TODAY - new Date(2026, 9, 1)) / 864e5) : o.day, m = SHARED.stu().filter(function (x) { return x.n === o.n; })[0], lab = 'Etkinlik: ' + o.title, dstr = new Date(2026, 9, 1 + n).getDate() + ' ' + MON[new Date(2026, 9, 1 + n).getMonth()];
      if (o.how === 'paid' || o.how === 'due') {
        R.push({ id: rid++, n: n, u: u, k: 's', m: lab, a: o.a, void: false, ev: o.title });
        if (o.how === 'paid') { R.push({ id: rid++, n: n, u: u, k: 't', m: o.m || 'Havale', a: o.a, void: false, why: '', note: o.title, ev: o.title }); if (m) m.pay.unshift({ d: dstr, t: 'Etkinlik ödemesi', m: o.title + ' · ' + (o.m || 'Havale'), a: o.a }); }
        else if (m) m.debt = (m.debt || 0) + o.a;
      } else if (o.how === 'collect') {
        R.push({ id: rid++, n: n, u: u, k: 't', m: o.m || 'Havale', a: o.a, void: false, why: '', note: o.title, ev: o.title });
        if (SHARED.audit) SHARED.audit('Finans', 'Etkinlik ödemesi alındı', o.n + ' · ' + money(o.a), 'ok', o.title + ' · ' + (o.m || 'Havale').toLowerCase());
        if (m) { m.debt = Math.max(0, (m.debt || 0) - o.a); m.pay.unshift({ d: dstr, t: 'Etkinlik ödemesi', m: o.title + ' · ' + (o.m || 'Havale'), a: o.a }); }
      } else if (o.how === 'cancel-paid') {
        CC[u] = (CC[u] || 0) + o.a; R.push({ id: rid++, n: n, u: u, k: 'r', m: 'İade: ' + o.title, a: o.a, void: false, sign: '-', note: 'Etkinlik kaydı iptali, alacak', ev: o.title });
        if (m) m.cr = (m.cr || 0) + o.a;
      } else if (o.how === 'cancel-due') {
        R.forEach(function (r) { if (r.u === u && r.ev === o.title && r.k === 's' && !r.void) { r.void = true; r.why = 'Etkinlik kaydı iptal edildi'; } });
        if (m) m.debt = Math.max(0, (m.debt || 0) - o.a);
      }
      sortR(); if (SHARED.refreshMembers) SHARED.refreshMembers(); if ($$('fn-body')) render();
    };

    SHARED.finPay = function (o) {
      var u = keyOf(o.n), n = Math.round((TODAY - new Date(2026, 9, 1)) / 864e5);
      R.push({ id: rid++, n: n, u: u, k: 't', m: o.m || 'Havale', a: o.a, void: false, why: '', note: o.note || 'Üye panelinden' }); sortR(); if ($$('fn-body')) render();
    };
    SHARED.finDebt = function (name, a, why) { if (!a) return; var u = keyOf(name); DD[u] = (DD[u] || 0) + a; addRec(u, 'd', 'Borç artırıldı', a, '+', why || 'Kayıt birleştirme'); if ($$('fn-body')) render(); };
    SHARED.finEvRows = function () { return R.filter(function (r) { return r.ev && !r.void && (r.k === 's' || r.k === 't'); }).map(function (r) { return { d: new Date(2026, 9, 1 + r.n), a: r.a, k: r.k, ev: r.ev }; }); };

    /* Tahsilat çekmecesi */
    var sheet = $$('fn-sheet'), scrim = $$('fn-scrim'), opener = null;
    function amt() { return Math.round(+$$('fn-amt').value.replace(/\D/g, '')) || 0; }
    function hint() { var d = debtOf($$('fn-uye').value); $$('fn-debt-hint').textContent = d > 0 ? 'Açık borç ' + money(d) : 'Açık borç yok, tutar peşin ödeme olarak kaydedilir'; }
    function open(u) {
      opener = document.activeElement;
      $$('fn-uye').innerHTML = Object.keys(M).map(function (k) { var d = debtOf(k); return '<option value="' + k + '">' + M[k] + (d > 0 ? ' · borç ' + money(d) : '') + '</option>'; }).join('');
      var ds = debtors(); $$('fn-uye').value = u || (ds[0] ? ds[0].u : 'cem');
      $$('fn-amt').value = debtOf($$('fn-uye').value) > 0 ? debtOf($$('fn-uye').value) : ''; $$('fn-note').value = '';
      $$('fn-m').querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === 0)); });
      hint(); $$('fn-save').disabled = !amt(); sheet.hidden = false; scrim.hidden = false; $$('fn-amt').focus();
    }
    function close() { sheet.hidden = true; scrim.hidden = true; if (opener) opener.focus(); }
    $$('fn-add').addEventListener('click', function () { open(null); });
    $$('fn-x').addEventListener('click', close); $$('fn-cancel').addEventListener('click', close); scrim.addEventListener('click', close);
    $$('fn-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('fn-uye').addEventListener('change', function () { var d = debtOf($$('fn-uye').value); $$('fn-amt').value = d > 0 ? d : ''; hint(); $$('fn-save').disabled = !amt(); });
    $$('fn-amt').addEventListener('input', function () { $$('fn-save').disabled = !amt(); });
    $$('fn-m').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); });
    $$('fn-save').addEventListener('click', function () {
      if (!amt()) return;
      var u = $$('fn-uye').value, m = $$('fn-m').querySelector('[aria-pressed="true"]').textContent, nt = $$('fn-note').value.trim();
      var n = Math.round((TODAY - new Date(2026, 9, 1)) / 864e5);
      R.unshift({ id: rid++, n: n, u: u, k: 't', m: m, a: amt(), void: false, why: '', note: nt });
      var sorted = R.slice().sort(function (a, b) { return b.n - a.n || b.id - a.id; }); R.length = 0; sorted.forEach(function (r) { R.push(r); });
      var a0 = amt(); close(); render(); toast(money(a0) + ' tahsilat kaydedildi, ' + M[u]);
      var mm = SHARED.stu().filter(function (x) { return x.n === M[u]; })[0];
      if (mm) { mm.debt = Math.max(0, (mm.debt || 0) - a0); mm.pay.unshift({ d: '4 Kas', t: 'Tahsilat', m: m, a: -a0 }); if (SHARED.refreshMembers) SHARED.refreshMembers(); if (!mm.debt && mm.n === 'Kerem Zorlu' && SHARED.ibDone) { SHARED.ibDone(3); SHARED.ibDone(10); } } if (SHARED.audit) SHARED.audit('Finans', 'Tahsilat kaydedildi', M[u] + ' · ' + money(a0), 'ok', 'Yöntem: ' + m.toLowerCase() + (nt ? ' · ' + nt : ''));
    });


    /* İade, düzeltme, mahsup çekmecesi */
    var fx = null, fxs = $$('fx-sheet'), fxsc = $$('fx-scrim'), fxop = null;
    function eff(rows) { return '<div><p class="sub">Etki</p><ul class="aff" id="fx-eff">' + rows.map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + r[1] + '</b></span>' + (r[2] ? '<span class="ch">' + r[2] + '</span>' : '') + '</li>'; }).join('') + '</ul></div>'; }
    function why() { return '<div class="field"><label class="label" for="fx-why">Gerekçe<span class="hint">Zorunlu</span></label><textarea class="input" id="fx-why" rows="2" placeholder="Örn. Üye paketi bıraktı"></textarea><span class="hint">Kayıt silinmez, hareket geçmişine düşer.</span></div>'; }
    function fxMethod(list) { return '<div class="field"><span class="label">Yöntem</span><div class="seg" role="group" aria-label="Yöntem" id="fx-m">' + list.map(function (m, i) { return '<button type="button" aria-pressed="' + (i === 0) + '">' + m + '</button>'; }).join('') + '</div></div>'; }
    function refundable(r) { var v = REM[r.u] || [0, 1, 0]; return Math.round(r.a * v[0] / v[1]); }
    function openFx(mode, ctx) {
      fxop = document.activeElement; fx = { mode: mode, ctx: ctx }; var b = $$('fx-body'), ok = $$('fx-ok');
      if (mode === 'refund') {
        var r = ctx, mx = refundable(r), v = REM[r.u] || [0, 1, 0];
        $$('fx-title').textContent = 'Satışı iade et'; $$('fx-sub').textContent = M[r.u] + ' · ' + r.m + ', ' + dl(r.n) + ', ' + money(r.a); ok.textContent = 'İadeyi uygula';
        b.innerHTML = '<div class="field"><label class="label" for="fx-amt">İade tutarı<span class="hint">en çok ' + money(mx) + ', kullanılmayan hak oranında</span></label><input class="input tnum" id="fx-amt" inputmode="numeric" value="' + mx + '" style="max-width:9rem"></div>' + why() + '<div id="fx-e"></div><p class="note" id="fx-err" style="color:var(--destructive)" hidden></p>';
      } else if (mode === 'corr') {
        var t = ctx; $$('fx-title').textContent = 'Tahsilatı düzelt'; $$('fx-sub').textContent = M[t.u] + ' · ' + dl(t.n) + ', ' + t.m + ', ' + money(t.a); ok.textContent = 'Düzeltmeyi uygula';
        b.innerHTML = '<div class="field"><label class="label" for="fx-amt">Doğru tutar<span class="hint">₺</span></label><input class="input tnum" id="fx-amt" inputmode="numeric" value="' + t.a + '" style="max-width:9rem"></div>' + fxMethod(['Nakit', 'Kart', 'Havale']) + why() + '<div id="fx-e"></div><p class="note" id="fx-err" style="color:var(--destructive)" hidden></p>';
        b.querySelectorAll('#fx-m button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.textContent === t.m)); });
      } else if (mode === 'cb') {
        var c = creditOf(ctx); $$('fx-title').textContent = 'Nakit iade'; $$('fx-sub').textContent = M[ctx] + ' · alacak ' + money(c); ok.textContent = 'İadeyi kaydet';
        b.innerHTML = '<div class="field"><label class="label" for="fx-amt">Tutar<span class="hint">en çok ' + money(c) + '</span></label><input class="input tnum" id="fx-amt" inputmode="numeric" value="' + c + '" style="max-width:9rem"></div>' + fxMethod(['Nakit', 'Havale']) + why() + '<div id="fx-e"></div><p class="note" id="fx-err" style="color:var(--destructive)" hidden></p>';
      } else if (mode === 'off') {
        var mo = Math.min(creditOf(ctx), debtOf(ctx)); $$('fx-title').textContent = 'Borca mahsup'; $$('fx-sub').textContent = M[ctx] + ' · alacak ' + money(creditOf(ctx)) + ', borç ' + money(debtOf(ctx)); ok.textContent = 'Mahsup et';
        b.innerHTML = '<div class="field"><label class="label" for="fx-amt">Tutar<span class="hint">en çok ' + money(mo) + '</span></label><input class="input tnum" id="fx-amt" inputmode="numeric" value="' + mo + '" style="max-width:9rem"></div><div class="field"><label class="label" for="fx-note">Not<span class="hint">İsteğe bağlı</span></label><input class="input" id="fx-note"></div><div id="fx-e"></div><p class="note" id="fx-err" style="color:var(--destructive)" hidden></p>';
      } else {
        $$('fx-title').textContent = 'Borcu düzelt'; $$('fx-sub').textContent = M[ctx] + ' · açık borç ' + money(debtOf(ctx)); ok.textContent = 'Düzeltmeyi kaydet';
        b.innerHTML = '<div class="field"><span class="label">İşlem</span><div class="seg" role="group" aria-label="İşlem" id="fx-m"><button type="button" aria-pressed="true">Borcu azalt</button><button type="button" aria-pressed="false">Borcu artır</button></div></div><div class="field"><label class="label" for="fx-amt">Tutar<span class="hint">₺</span></label><input class="input tnum" id="fx-amt" inputmode="numeric" value="" style="max-width:9rem"></div>' + why() + '<div id="fx-e"></div><p class="note" id="fx-err" style="color:var(--destructive)" hidden></p>';
      }
      fxs.hidden = false; fxsc.hidden = false; updFx(); (b.querySelector('#fx-amt') || b.querySelector('textarea')).focus();
    }
    function fxv() { return Math.round(+($$('fx-amt').value || '0').replace(/\D/g, '')) || 0; }
    function fxm() { var e = $$('fx-m'); return e ? e.querySelector('[aria-pressed="true"]').textContent : ''; }
    function updFx() {
      var m = fx.mode, c = fx.ctx, v = fxv(), rows = [], ok = v > 0, err = '', w = $$('fx-why') ? !!$$('fx-why').value.trim() : true;
      if (m === 'refund') {
        var mx = refundable(c), u = c.u, D = debtOf(u), C = creditOf(u), dd = Math.min(D, v), nc = C + v - dd, rm = REM[u];
        if (v > mx) { ok = false; err = 'İade tutarı en çok ' + money(mx) + ' olabilir.'; }
        rows = [['İade tutarı', money(v), 'Kullanılmayan hak oranı ' + rm[0] + '/' + rm[1] + ' üzerinden.'], ['Açık borç', money(D) + ' → ' + money(D - dd), dd ? 'İade önce açık borçtan düşer.' : ''], ['Üye alacağı', money(C) + ' → ' + money(nc), nc > C ? 'Kalan tutar alacak olur, nakit iade ya da mahsup edilebilir.' : ''], ['Hak', rm[0] ? rm[0] + (rm[1] >= 30 ? ' günlük süre' : ' ders') + ' kapanır' : 'Kalan hak yok', rm[2] ? rm[2] + ' yaklaşan rezervasyon iptal edilir.' : 'Yaklaşan rezervasyon yok.']];
        ok = ok && w;
      } else if (m === 'corr') {
        var u2 = c.u, D0 = debtOf(u2), C0 = creditOf(u2), old = c.a; c.a = v || old; var D1 = debtOf(u2), C1 = creditOf(u2); c.a = old;
        rows = [['Tahsilat', money(old) + ' → ' + money(v), fxm() !== c.m ? 'Yöntem: ' + c.m + ' → ' + fxm() : 'Yöntem aynı.'], ['Açık borç', money(D0) + ' → ' + money(D1)], ['Üye alacağı', money(C0) + ' → ' + money(C1), C1 > C0 ? 'Fazla tutar alacak olarak kalır.' : '']];
        ok = ok && w && (v !== c.a || fxm() !== c.m);
      } else if (m === 'cb') {
        var Cc = creditOf(c); if (v > Cc) { ok = false; err = 'Alacak ' + money(Cc) + ', daha fazlası iade edilemez.'; }
        rows = [['İade', money(v), fxm() + ' ile ödenir.'], ['Üye alacağı', money(Cc) + ' → ' + money(Math.max(0, Cc - v))]]; ok = ok && w;
      } else if (m === 'off') {
        var mo = Math.min(creditOf(c), debtOf(c)); if (v > mo) { ok = false; err = 'En çok ' + money(mo) + ' mahsup edilebilir.'; }
        rows = [['Mahsup', money(v)], ['Açık borç', money(debtOf(c)) + ' → ' + money(Math.max(0, debtOf(c) - v))], ['Üye alacağı', money(creditOf(c)) + ' → ' + money(Math.max(0, creditOf(c) - v)), 'Nakit hareketi oluşmaz.']];
      } else {
        var Dd = debtOf(c), dec = fxm() === 'Borcu azalt'; if (dec && v > Dd) { ok = false; err = 'Borç ' + money(Dd) + ', daha fazlası düşülemez.'; }
        rows = [['Açık borç', money(Dd) + ' → ' + money(dec ? Math.max(0, Dd - v) : Dd + v), dec ? 'Tahsilat değil, borç kaydı düzeltilir.' : 'Gerekçeli ek borç kaydı.']]; ok = ok && w;
      }
      $$('fx-e').innerHTML = eff(rows); var er = $$('fx-err'); er.hidden = !err; er.textContent = err; $$('fx-ok').disabled = !ok;
    }
    function closeFx() { fxs.hidden = true; fxsc.hidden = true; fx = null; if (fxop) fxop.focus(); }
    function addRec(u, k, m, a, sign, note) { var n = Math.round((TODAY - new Date(2026, 9, 1)) / 864e5); R.push({ id: rid++, n: n, u: u, k: k, m: m, a: a, void: false, sign: sign, note: note }); R.sort(function (a, b) { return b.n - a.n || b.id - a.id; }); }
    $$('fx-body').addEventListener('input', function () { if (fx) updFx(); });
    $$('fx-body').addEventListener('click', function (e) { var bt = e.target.closest('#fx-m button'); if (bt) { bt.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === bt)); }); updFx(); } });
    $$('fx-x').addEventListener('click', closeFx); $$('fx-cancel').addEventListener('click', closeFx); fxsc.addEventListener('click', closeFx);
    $$('fx-ok').addEventListener('click', function () {
      if (!fx || $$('fx-ok').disabled) return; var m = fx.mode, c = fx.ctx, v = fxv(), wy = $$('fx-why') ? $$('fx-why').value.trim() : '', msg;
      if (m === 'refund') {
        var u = c.u, D = debtOf(u), dd = Math.min(D, v); DD[u] = (DD[u] || 0) - dd; CC[u] = (CC[u] || 0) + (v - dd); c.refunded = true;
        addRec(u, 'r', 'İade: ' + c.m, v, '-', wy); msg = money(v) + ' iade uygulandı, ' + M[u];
      } else if (m === 'corr') {
        var old = c.a; c.corr = money(old) + ' → ' + money(v) + ' · ' + wy; c.a = v; c.m = fxm(); msg = 'Tahsilat düzeltildi, ' + M[c.u];
      } else if (m === 'cb') {
        var x = Math.min(CC[c] || 0, v); CC[c] = (CC[c] || 0) - x; DD[c] = (DD[c] || 0) + (v - x);
        addRec(c, 'c', 'Alacak iadesi · ' + fxm(), v, '-', wy); msg = money(v) + ' nakit iade kaydedildi';
      } else if (m === 'off') {
        CC[c] = (CC[c] || 0) - v; DD[c] = (DD[c] || 0) - v; addRec(c, 'm', 'Alacak borca mahsup', v, '', ($$('fx-note').value || '').trim()); msg = money(v) + ' borca mahsup edildi';
      } else {
        var dec = fxm() === 'Borcu azalt'; DD[c] = (DD[c] || 0) + (dec ? -v : v); addRec(c, 'd', dec ? 'Borç azaltıldı' : 'Borç artırıldı', v, dec ? '-' : '+', wy); msg = 'Borç düzeltmesi kaydedildi';
      }
      closeFx(); render(); toast(msg);
    });

    /* İptal diyaloğu: gerekçe zorunlu */
    var dlg = $$('fn-dlg'), dsc = $$('fn-dscrim');
    function closeDlg() { dlg.hidden = true; dsc.hidden = true; voiding = null; }
    $$('fn-why').addEventListener('input', function () { $$('fn-dlg-ok').disabled = !$$('fn-why').value.trim(); });
    $$('fn-dlg-cancel').addEventListener('click', closeDlg); dsc.addEventListener('click', closeDlg);
    $$('fn-dlg-ok').addEventListener('click', function () {
      if (!voiding) return; voiding.void = true; voiding.why = $$('fn-why').value.trim(); var r = voiding; closeDlg(); render();
      toast('Tahsilat iptal edildi, ' + money(r.a) + ' ' + M[r.u] + ' borcuna eklendi'); if (r.ev && r.k === 't' && SHARED.ev && SHARED.ev.unpay) SHARED.ev.unpay(r.ev, M[r.u], r.a);
      if (!r.ev && r.k === 't' && SHARED.memVoid) SHARED.memVoid(M[r.u], r.a, r.why); if (SHARED.audit) SHARED.audit('Finans', 'Tahsilat iptal edildi', M[r.u] + ' · ' + money(r.a), 'ok', 'Gerekçe: ' + r.why);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!dlg.hidden) closeDlg(); else if (fx) closeFx(); else if (!sheet.hidden) close();
    });

    /* Liste ve sekmeler */
    document.querySelector('[data-view="finans"]').addEventListener('click', function (e) {
      var v = e.target.closest('[data-void]'), c = e.target.closest('[data-collect]'), t = e.target.closest('[data-ftab]');
      var byId = function (a) { return R.filter(function (r) { return r.id === +a; })[0]; };
      var q1 = e.target.closest('[data-refund]'), q2 = e.target.closest('[data-corr]'), q3 = e.target.closest('[data-cb]'), q4 = e.target.closest('[data-off]'), q5 = e.target.closest('[data-adj]');
      if (q1) openFx('refund', byId(q1.getAttribute('data-refund')));
      if (q2) openFx('corr', byId(q2.getAttribute('data-corr')));
      if (q3) openFx('cb', q3.getAttribute('data-cb'));
      if (q4 && !q4.disabled) openFx('off', q4.getAttribute('data-off'));
      if (q5) openFx('adj', q5.getAttribute('data-adj'));
      if (v) {
        voiding = R.filter(function (r) { return r.id === +v.getAttribute('data-void'); })[0];
        $$('fn-dlg-sub').textContent = M[voiding.u] + ', ' + dl(voiding.n) + ', ' + voiding.m + ', ' + money(voiding.a);
        $$('fn-why').value = ''; $$('fn-dlg-ok').disabled = true; dlg.hidden = false; dsc.hidden = false; $$('fn-why').focus();
      }
      if (c) open(c.getAttribute('data-collect'));
      if (t) {
        document.querySelectorAll('[data-ftab]').forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
        document.querySelectorAll('[data-fpanel]').forEach(function (p) { p.hidden = p.getAttribute('data-fpanel') !== t.getAttribute('data-ftab'); });
      }
    });
    $$('fn-search').addEventListener('input', render); $$('fn-method').addEventListener('change', render);
    $$('fn-filter').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return; fil = b.getAttribute('data-f');
      $$('fn-filter').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render();
    });
    render(); swap($$('fn-sheet')); swap($$('fx-sheet')); swap(document.querySelector('[data-view="finans"]'));
  })();

  
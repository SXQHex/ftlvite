/* ---------- Raporlar (kurgusal veri; son 30 gün Paketler ile aynı: 10 paket, ₺12.100) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var money = function (n) { return '₺' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    var MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var PRICE = { '8 derslik paket': 1200, '12 derslik paket': 1800, 'Aylık sınırsız': 1500, 'Deneme dersi': 200 };
    var D = {
      30: {
        label: 'Son 30 gün', weeks: [2400, 3100, 3300, 3300],
        pk: { '8 derslik paket': 3, '12 derslik paket': 2, 'Aylık sınırsız': 3, 'Deneme dersi': 2 },
        cls: [['Salsa orta', 8, 83, 91], ['Bachata başlangıç', 8, 75, 88], ['Arjantin tango teknik', 8, 72, 94], ['Salsa başlangıç', 12, 71, 86], ['Bachata orta', 8, 68, 90], ['Pilates mat', 8, 60, 89]]
      },
      90: {
        label: 'Son 90 gün', weeks: [2400, 2700, 2100, 3000, 2400, 2700, 2400, 2500, 2500, 2400, 3100, 3300, 3300],
        pk: { '8 derslik paket': 9, '12 derslik paket': 6, 'Aylık sınırsız': 8, 'Deneme dersi': 6 },
        cls: [['Salsa orta', 25, 80, 90], ['Bachata başlangıç', 25, 72, 87], ['Arjantin tango teknik', 26, 69, 93], ['Salsa başlangıç', 38, 70, 85], ['Bachata orta', 24, 64, 89], ['Pilates mat', 26, 58, 88]]
      }
    };
    var cur = 30, TODAYD = new Date(2026, 10, 4), CX = { d1: '2026-10-01', d2: '2026-11-04' };
    function pdt(v) { var a = v.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
    function dd(d) { return d.getDate() + ' ' + MON[d.getMonth()]; }
    function cxDays() { return Math.round((pdt(CX.d2) - pdt(CX.d1)) / 86400000) + 1; }
    function cxErr() { if (!CX.d1 || !CX.d2) return 'İki tarihi de seç.'; if (pdt(CX.d2) < pdt(CX.d1)) return 'Bitiş başlangıçtan önce olamaz.'; if (pdt(CX.d2) > TODAYD) return 'Bitiş bugünden sonra olamaz.'; if (cxDays() > 366) return 'En fazla 366 gün seçebilirsin.'; return ''; }
    function customData() {
      var n = cxDays(), f = n / 90, b = D[90], w = Math.max(1, Math.ceil(n / 7)), weeks = [], i, pk = {}, cls = b.cls.map(function (c) { return [c[0], Math.max(1, Math.round(c[1] * f)), c[2], c[3]]; });
      for (i = 0; i < w; i++) weeks.push(b.weeks[(b.weeks.length - 1 - i % b.weeks.length)]); weeks.reverse();
      Object.keys(b.pk).forEach(function (k) { pk[k] = Math.max(1, Math.round(b.pk[k] * f)); });
      return { label: dd(pdt(CX.d1)) + ' - ' + dd(pdt(CX.d2)), weeks: weeks, pk: pk, cls: cls };
    }
    function curD() { return cur === 'x' ? customData() : D[cur]; }
    function evRev(len) {
      var end = cur === 'x' ? pdt(CX.d2) : TODAYD, days = cur === 'x' ? cxDays() : cur, a = new Date(end); a.setDate(a.getDate() - days + 1);
      var o = { sales: 0, coll: 0, by: {}, wk: [], n: 0 }, i; for (i = 0; i < len; i++) o.wk.push(0);
      (SHARED.finEvRows ? SHARED.finEvRows() : []).forEach(function (r) {
        if (r.d < a || r.d > end) return;
        if (r.k === 't') { o.coll += r.a; return; }
        o.sales += r.a; o.n++; o.by[r.ev] = (o.by[r.ev] || 0) + r.a;
        var m = new Date(r.d); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); var off = Math.round((new Date(2026, 10, 2) - m) / 6048e5), ix = len - 1 - off;
        if (ix >= 0 && ix < len) o.wk[ix] += r.a;
      });
      return o;
    }
    SHARED.rpPeriod = function () { return cur === 'x' ? { label: customData().label, days: cxDays() } : { label: D[cur].label, days: cur }; };
    function weekLabels(n) {
      var out = [], last = new Date(2026, 10, 2);
      for (var i = n - 1; i >= 0; i--) { var d = new Date(last); d.setDate(d.getDate() - 7 * i); out.push(d.getDate() + ' ' + MON[d.getMonth()]); }
      return out;
    }
    function chart(vals) {
      var W = 640, H = 240, L = 52, R = 8, T = 16, B = 28, n = vals.length;
      var max = Math.ceil(Math.max.apply(null, vals) / 1000) * 1000, step = max / 4, pw = W - L - R, ph = H - T - B, slot = pw / n, bw = Math.min(40, slot * 0.6);
      var labels = weekLabels(n), s = '<svg class="rp-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Haftalık ciro, ' + vals.map(function (v, i) { return labels[i] + ' haftası ' + money(v); }).join(', ') + '">';
      for (var k = 0; k <= 4; k++) {
        var y = T + ph - (ph * k / 4);
        s += '<line class="ch-g" x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '"/><text class="ch-t" x="' + (L - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + money(step * k) + '</text>';
      }
      vals.forEach(function (v, i) {
        var h = ph * v / max, x = L + slot * i + (slot - bw) / 2, y = T + ph - h;
        s += '<rect class="ch-b" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="3"><title>' + labels[i] + ' haftası: ' + money(v) + '</title></rect>';
        if (n <= 6) s += '<text class="ch-v" x="' + (x + bw / 2) + '" y="' + (y - 6) + '" text-anchor="middle">' + money(v) + '</text>';
        if ((n - 1 - i) % (n > 6 ? 2 : 1) === 0) s += '<text class="ch-t" x="' + (x + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + labels[i] + '</text>';
      });
      return s + '</svg>';
    }
    function render() {
      if (cur === 'x' && cxErr()) { $$('rp-dh').textContent = cxErr(); $$('rp-dh').className = 'status dirty'; return; }
      $$('rp-dh').textContent = cxDays() + ' gün'; $$('rp-dh').className = 'status';
      var d0 = curD(), EV = evRev(d0.weeks.length), d = Object.assign({}, d0, { weeks: d0.weeks.map(function (v, i) { return v + EV.wk[i]; }) }), rev = d.weeks.reduce(function (a, b) { return a + b; }, 0);
      var names = Object.keys(d.pk), cnt = names.reduce(function (a, k) { return a + d.pk[k]; }, 0);
      var pkRev = names.reduce(function (a, k) { return a + d.pk[k] * PRICE[k]; }, 0);
      var ses = d.cls.reduce(function (a, c) { return a + c[1]; }, 0);
      var occ = Math.round(d.cls.reduce(function (a, c) { return a + c[1] * c[2]; }, 0) / ses);
      var att = Math.round(d.cls.reduce(function (a, c) { return a + c[1] * c[3]; }, 0) / ses);
      function k(l, v, s) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum">' + v + '</b><span class="sub">' + s + '</span></div>'; }
      $$('rp-kpi').innerHTML = k('Ciro', money(rev), d.label + ', brüt' + (EV.sales ? ' · etkinlik ' + money(EV.sales) : '')) + k('Satılan paket', String(cnt), 'adet') + k('Ortalama doluluk', '%' + occ, ses + ' seans') + k('Gelen oranı', '%' + att, 'Yoklaması kapanan seanslar');
      $$('rp-sub').textContent = d.label + ' için satış, doluluk ve yoklama özeti.';
      $$('rp-chart').innerHTML = chart(d.weeks);
      $$('rp-pk-sub').textContent = cnt + ' paket, ' + money(pkRev) + (EV.sales ? ' · etkinlik ' + money(EV.sales) : '');
      var top = Math.max.apply(null, names.map(function (k) { return d.pk[k] * PRICE[k]; }).concat([EV.sales]));
      $$('rp-pk').innerHTML = names.map(function (k) {
        var r = d.pk[k] * PRICE[k];
        return '<div><div class="rp-bar-h"><b>' + k + '</b><span>' + d.pk[k] + ' adet · ' + money(r) + '</span></div><div class="rp-bar-t" role="img" aria-label="' + k + ' ' + money(r) + '"><i style="width:' + Math.round(r / top * 100) + '%"></i></div></div>';
      }).join('') + (EV.sales ? '<div><div class="rp-bar-h"><b>Etkinlikler</b><span>' + EV.n + ' kayıt · ' + money(EV.sales) + '</span></div><div class="rp-bar-t" role="img" aria-label="Etkinlikler ' + money(EV.sales) + '"><i style="width:' + Math.round(EV.sales / top * 100) + '%"></i></div></div>' : '');
      renderTab(d, rev, pkRev, EV);
      $$('rp-body').innerHTML = d.cls.slice().sort(function (a, b) { return b[2] - a[2]; }).map(function (c) {
        return '<tr><td>' + c[0] + '</td><td class="r tnum">' + c[1] + '</td><td><span class="minibar tnum"><span class="bar"><i style="width:' + c[2] + '%"></i></span>%' + c[2] + '</span></td><td class="r tnum">%' + c[3] + '</td></tr>';
      }).join('');
    }
    window.addEventListener('hashchange', function () { if (location.hash === '#raporlar') render(); });
    $$('rp-range').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-r]'); if (!b) return; var v = b.getAttribute('data-r'); cur = v === 'x' ? 'x' : +v; $$('rp-custom').hidden = cur !== 'x';
      $$('rp-range').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render();
    });
    ['rp-d1', 'rp-d2'].forEach(function (id) { $$(id).addEventListener('input', function () { CX.d1 = $$('rp-d1').value; CX.d2 = $$('rp-d2').value; render(); }); });
    var RT = 'ozet', BY = 'uye', TLm = function (n) { return money(n); };
    $$('rp-tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-rt]'); if (!b) return; RT = b.getAttribute('data-rt'); showTab(); });
    function showTab() { $$('rp-tabs').querySelectorAll('[data-rt]').forEach(function (x) { x.setAttribute('aria-selected', String(x.getAttribute('data-rt') === RT)); }); ['ozet', 'tahsilat', 'egitmen', 'islem'].forEach(function (k) { $$('rp-p-' + k).hidden = k !== RT; }); $$('rp-range').parentNode.style.visibility = RT === 'islem' ? 'hidden' : ''; if (RT === 'islem') jobsRender(); }
    $$('rt-by').addEventListener('click', function (e) { var b = e.target.closest('[data-b]'); if (!b) return; BY = b.getAttribute('data-b'); $$('rt-by').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render(); });
    var EG = [['Elif Kara', 17, 7250, 5450], ['Mert Aydın', 14, 4200, 4200], ['Ceren Bulut', 9, 2700, 1350], ['Kaan Sezer', 12, 3600, 3600]];
    function renderTab(d, rev, pkRev, EV) {
      if (SHARED.hkReport) EG = SHARED.hkReport();
      EV = EV || { sales: 0, coll: 0, n: 0, by: {} };
      var stu = SHARED.stu(), f = (cur === 'x' ? cxDays() : cur) / 30, debtors = stu.filter(function (x) { return x.debt > 0; }).sort(function (a, b) { return b.debt - a.debt; });
      var debt = debtors.reduce(function (a, x) { return a + x.debt; }, 0), cr = stu.reduce(function (a, x) { return a + (x.cr || 0); }, 0), col = Math.round((rev - EV.sales) * 0.86) + EV.coll;
      function k(l, v, s2, c) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum">' + v + '</b><span class="sub">' + s2 + '</span></div>'; }
      $$('rt-kpi').innerHTML = k('Tahsil edilen', money(col), d.label) + k('Açık borç', money(debt), debtors.length + ' üye') + k('Alacak', money(cr), 'İade veya mahsup bekliyor') + k('Tahsilat oranı', '%' + Math.round(col / (col + debt) * 100), 'Tahsil / (tahsil + borç)');
      var h, rows;
      if (BY === 'uye') { $$('rt-sub').textContent = 'Açık borcu olan üyeler, en yüksekten.'; h = '<tr><th>Üye</th><th>Hak</th><th>Son ödeme</th><th class="r">Açık borç</th></tr>'; rows = debtors.length ? debtors.map(function (x) { return '<tr><td>' + x.n + '</td><td class="muted">' + (x.pkg || '-') + '</td><td class="tnum muted">' + (x.pay && x.pay[0] ? x.pay[0].d : '-') + '</td><td class="r tnum">' + money(x.debt) + '</td></tr>'; }).join('') : '<tr><td colspan="4" class="muted">Açık borcu olan üye yok.</td></tr>'; }
      else if (BY === 'egt') { $$('rt-sub').textContent = 'Seans katılımından doğan ciro, eğitmene göre.'; h = '<tr><th>Eğitmen</th><th class="r">Seans</th><th class="r">Katılım</th><th class="r">Ciro payı</th></tr>'; rows = EG.map(function (e, i) { return '<tr><td>' + e[0] + '</td><td class="r tnum">' + Math.round(e[1] * f) + '</td><td class="r tnum">' + Math.round(e[1] * f * (9 - i)) + '</td><td class="r tnum">' + money(Math.round(rev * [0.34, 0.28, 0.2, 0.18][i])) + '</td></tr>'; }).join(''); }
      else { $$('rt-sub').textContent = 'Satılan paketler ve brüt tutar.'; h = '<tr><th>Paket</th><th class="r">Adet</th><th class="r">Brüt tutar</th></tr>'; rows = Object.keys(d.pk).map(function (n) { return '<tr><td>' + n + '</td><td class="r tnum">' + d.pk[n] + '</td><td class="r tnum">' + money(d.pk[n] * PRICE[n]) + '</td></tr>'; }).join('') + (EV.sales ? '<tr><td>Etkinlikler</td><td class="r tnum">' + EV.n + '</td><td class="r tnum">' + money(EV.sales) + '</td></tr>' : ''); }
      $$('rt-h').innerHTML = h; $$('rt-body').innerHTML = rows;
      var hk = EG.reduce(function (a, e) { return a + e[2]; }, 0), pd = EG.reduce(function (a, e) { return a + e[3]; }, 0);
      $$('re-kpi').innerHTML = k('Toplam hakediş', money(hk), '4 eğitmen') + k('Ödenen', money(pd), 'Ödeme kayıtları') + k('Kalan', money(hk - pd), 'Ödeme bekliyor') + k('Ders başı ortalama', money(Math.round(hk / EG.reduce(function (a, e) { return a + e[1]; }, 0))), 'Kapanan seans');
      $$('re-body').innerHTML = EG.map(function (e) { return '<tr><td>' + e[0] + '</td><td class="r tnum">' + e[1] + '</td><td class="r tnum">' + money(e[2]) + '</td><td class="r tnum">' + money(e[3]) + '</td><td class="r tnum">' + (e[2] - e[3] ? money(e[2] - e[3]) : '-') + '</td></tr>'; }).join('');
      var CS = SHARED.crmStats ? SHARED.crmStats() : null, fn = CS ? CS.fn : [['Yeni aday', 24], ['Deneme dersi', 11], ['Üye oldu', 6]], src = CS ? CS.src : [['Instagram', 9], ['Tavsiye', 7], ['Web formu', 5], ['Yoldan geçen', 3]], top0 = Math.max(1, fn[0][1]);
      $$('re-crm').innerHTML = '<div class="rp-bars">' + fn.map(function (x) { return '<div><div class="rp-bar-h"><b>' + x[0] + '</b><span>' + x[1] + ' kişi</span></div><div class="rp-bar-t" role="img" aria-label="' + x[0] + ' ' + x[1] + '"><i style="width:' + Math.round(x[1] / top0 * 100) + '%"></i></div></div>'; }).join('') + '</div><p class="status" style="margin:12px 0 0">Dönüşüm %' + Math.round(fn[2][1] / top0 * 100) + '. Kaynaklar: ' + src.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') + '.</p>';
    }
    /* Dışa aktarma işleri (report_export_start / report_file_get) */
    var JOBS = [], JID = 0, IMPS = [], io = null, ioOp = null;
    var REPS = { ozet: 'Satış ve doluluk özeti', tahsilat: 'Tahsilat ve borç', uye: 'Borçlu üye listesi', hakedis: 'Eğitmen hakedişi', crm: 'Aday hunisi' };
    function jobsRender() {
      $$('ri-exp').innerHTML = JOBS.length ? '<ul class="lines" style="padding:0">' + JOBS.map(function (j) {
        var st = j.st === 'run' ? '<span style="display:flex;align-items:center;gap:8px"><span class="bar" style="width:96px"><i style="width:' + j.p + '%"></i></span><span class="tnum muted">%' + j.p + '</span></span>' : j.st === 'ok' ? '<span style="display:flex;align-items:center;gap:8px"><span class="badge ok">Hazır</span><button type="button" class="btn ghost sm" data-jdl="' + j.id + '">İndir</button></span>' : '<span style="display:flex;align-items:center;gap:8px"><span class="badge bad">Başarısız</span><button type="button" class="btn ghost sm" data-jre="' + j.id + '">Yeniden dene</button></span>';
        return '<li><div><b style="font-weight:500">' + j.n + '</b><p class="s tnum">' + j.r + ' · CSV' + (j.pii ? ' · Kişi bilgisi içerir' : '') + (j.st === 'err' ? ' · Zaman aşımı, işlem tamamlanmadı' : j.st === 'ok' ? ' · ' + j.rows + ' satır · 24 saat geçerli' : ' · Hazırlanıyor') + '</p></div>' + st + '</li>';
      }).join('') + '</ul>' : '<p class="muted" style="margin:0">Henüz dışa aktarma yok. Raporlar sayfasında "Dışa aktar" ile başlat.</p>';
      $$('ri-imp').innerHTML = IMPS.length ? '<ul class="lines" style="padding:0">' + IMPS.map(function (m, i) { return '<li><div><b style="font-weight:500">' + m.file + '</b><p class="s tnum">' + m.at + ' · ' + m.ok + ' aktarıldı, ' + m.skip + ' atlandı</p></div><button type="button" class="btn ghost sm" data-irows="' + i + '">Satırları gör</button></li>'; }).join('') + '</ul>' : '<p class="muted" style="margin:0">Henüz içe aktarma yok.</p>';
      var run = JOBS.filter(function (j) { return j.st === 'run'; }).length; $$('rp-jn').hidden = !run; $$('rp-jn').textContent = run;
    }
    function jobStep(j) {
      if (j.st !== 'run') return;
      j.p = Math.min(100, j.p + 18 + (j.id * 7) % 13);
      if (j.fail && !j.retried && j.p >= 60) { j.st = 'err'; j.p = 60; jobsRender(); toast('Dışa aktarma tamamlanamadı, yeniden deneyebilirsin'); return; }
      if (j.p >= 100) { j.st = 'ok'; j.p = 100; jobsRender(); toast(j.n + ' hazır'); return; }
      jobsRender(); setTimeout(function () { jobStep(j); }, 450);
    }
    function jobStart(o) { var j = { id: ++JID, n: o.n, r: o.r, pii: o.pii, rows: o.rows, st: 'run', p: 0, fail: o.fail, retried: false }; JOBS.unshift(j); RT = 'islem'; showTab(); setTimeout(function () { jobStep(j); }, 450); return j; }
    $$('ri-exp').addEventListener('click', function (e) {
      var d = e.target.closest('[data-jdl]'), r = e.target.closest('[data-jre]');
      if (d) { var j = JOBS.filter(function (x) { return x.id === +d.getAttribute('data-jdl'); })[0]; toast(j.n + ' indirilecek (CSV, tasarımda dosya yok)'); }
      if (r) { var k2 = JOBS.filter(function (x) { return x.id === +r.getAttribute('data-jre'); })[0]; k2.st = 'run'; k2.p = 0; k2.retried = true; jobsRender(); setTimeout(function () { jobStep(k2); }, 450); }
    });
    /* Ortak çekmece */
    function ioOpen(o) { io = o; ioOp = document.activeElement; $$('io-t').textContent = o.t; $$('io-sub').textContent = o.sub || ''; $$('io-b').innerHTML = o.body; $$('io-ok').textContent = o.ok || ''; $$('io-ok').hidden = !o.ok; $$('io-ok').className = 'btn'; $$('io-cancel').textContent = o.no || 'Vazgeç'; $$('io-sheet').hidden = $$('io-scrim').hidden = false; swap($$('io-sheet')); if (o.chk) o.chk(); else $$('io-ok').disabled = false; ($$('io-sheet').querySelector('input,select') || $$('io-ok')).focus(); }
    function ioClose() { $$('io-sheet').hidden = $$('io-scrim').hidden = true; io = null; if (ioOp && ioOp.focus && document.contains(ioOp)) ioOp.focus(); }
    $$('io-x').addEventListener('click', ioClose); $$('io-cancel').addEventListener('click', ioClose); $$('io-scrim').addEventListener('click', ioClose);
    $$('io-ok').addEventListener('click', function () { if (!$$('io-ok').disabled && io && io.onOk) io.onOk(); });
    $$('io-sheet').addEventListener('input', function () { if (io && io.chk) io.chk(); }); $$('io-sheet').addEventListener('change', function () { if (io && io.chk) io.chk(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$$('io-sheet').hidden) ioClose(); });
    /* Dışa aktar */
    $$('rp-exp').addEventListener('click', function () {
      if (cur === 'x' && cxErr()) { toast(cxErr()); return; }
      var P = SHARED.rpPeriod(), pay = !SHARED.planHas || SHARED.planHas('payroll'), def = RT === 'tahsilat' ? 'tahsilat' : RT === 'egitmen' && pay ? 'hakedis' : 'ozet', long = P.days > 180;
      ioOpen({ t: 'Raporu dışa aktar', sub: P.label + ' · CSV', ok: 'Dışa aktarmayı başlat',
        body: '<div class="field"><label class="label" for="ex-r">Rapor</label><select class="select" id="ex-r">' + Object.keys(REPS).filter(function (k) { return pay || k !== 'hakedis'; }).map(function (k) { return '<option value="' + k + '"' + (k === def ? ' selected' : '') + '>' + REPS[k] + '</option>'; }).join('') + '</select></div><div id="ex-eff"></div>',
        chk: function () { var k = $$('ex-r').value, pii = k === 'uye'; $$('ex-eff').innerHTML = '<ul class="aff"><li><span class="row-l"><span>Dönem</span><b class="tnum">' + P.days + ' gün</b></span><span class="ch">' + P.label + '</span></li><li><span class="row-l"><span>Dosya</span><b class="tnum">CSV</b></span><span class="ch">UTF-8, noktalı virgül ayraçlı, Excel\'de açılır.</span></li><li><span class="row-l"><span>Hazırlık</span><b class="tnum">' + (long ? 'Uzun sürebilir' : 'Birkaç saniye') + '</b></span><span class="ch">Dosyalar sekmesinden izlersin, sayfadan ayrılabilirsin.</span></li></ul>' + (pii ? '<p class="note" role="note"><i data-i="lock"></i><span>Bu dosya üyelerin adı ve borç bilgisini içerir. 24 saat sonra silinir, güvenli sakla.</span></p>' : ''); swap($$('ex-eff')); $$('io-ok').disabled = false; },
        onOk: function () { var k = $$('ex-r').value; if (SHARED.audit) SHARED.audit('Raporlar', 'Rapor dışa aktarma başlatıldı', REPS[k], 'ok', P.label + (k === 'uye' ? ' · kişisel veri içerir' : '')); jobStart({ n: REPS[k], r: P.label, pii: k === 'uye', rows: k === 'uye' ? SHARED.stu().filter(function (x) { return x.debt > 0; }).length : 6 + (P.days > 90 ? 6 : 0), fail: long }); ioClose(); toast('Dışa aktarma başlatıldı'); } });
    });
    /* İçe aktar sihirbazı (import_upload_prepare / preview / apply / rows_list) */
    var SAMPLE = 'Ad Soyad;E-posta;Telefon\nBurcu Yalçın;burcu.yalcin@ornek.test;0532 111 22 33\nSelin Aksoy;selin.aksoy@ornek.test;0532 000 00 02\nTolga Eren;tolga.eren@ornek.test;\nDeniz Kaya;deniz.kaya@@ornek.test;0533 444 55 66\nÖykü Tan;oyku.tan@ornek.test;12\nTolga Eren;tolga.eren@ornek.test;0535 222 33 44\nMelis Arda;melis.arda@ornek.test;0536 333 44 55\n;;0537 000 11 22\nCan Polat;can.polat@ornek.test;0538 555 66 77\nEce Sönmez;ece.sonmez@ornek.test;0539 666 77 88\nBarış Akın;baris.akin;0530 777 88 99\nNil Duman;nil.duman@ornek.test;0531 888 99 00';
    var IMPMAIL = {}, ST = { ok: ['ok', 'Aktarılır'], warn: ['', 'Uyarı'], dup: ['soft', 'Zaten kayıtlı'], err: ['bad', 'Hatalı'], lim: ['bad', 'Plan limiti'] };
    function csvParse(t, name) {
      var lines = t.replace(/^﻿/, '').split(/\r?\n/).filter(function (l) { return l.trim() !== ''; }); if (lines.length < 2) return { e: 'Dosyada başlık satırından sonra satır yok.' };
      var sep = lines[0].indexOf(';') > -1 ? ';' : ',', hd = lines[0].split(sep).map(function (x) { return x.trim().toLocaleLowerCase('tr'); });
      var ci = hd.map(function (x) { return /e-?posta|mail/.test(x) ? 'm' : /telefon|gsm/.test(x) ? 't' : /ad/.test(x) ? 'n' : ''; });
      if (ci.indexOf('m') < 0) return { e: 'E-posta sütunu bulunamadı. Başlık satırında "E-posta" olmalı.' };
      if (lines.length - 1 > 500) return { e: 'En fazla 500 satır içe aktarılır. Dosyada ' + (lines.length - 1) + ' satır var.' };
      var existing = {}; SHARED.stu().forEach(function (x) { if (x.mail) existing[x.mail.toLowerCase()] = 1; }); var seen = {}, room = SHARED.memLimit() - SHARED.memActive(), rows = [];
      lines.slice(1).forEach(function (l, i) {
        var c = l.split(sep), r = { i: i + 2, n: '', m: '', t: '', st: 'ok', why: '' }; ci.forEach(function (k, j) { if (k && c[j] !== undefined) r[k] = c[j].trim(); });
        var ml = r.m.toLowerCase();
        if (!r.m) { r.st = 'err'; r.why = 'E-posta boş.'; } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.m)) { r.st = 'err'; r.why = 'E-posta geçerli değil.'; }
        else if (existing[ml] || IMPMAIL[ml]) { r.st = 'dup'; r.why = 'Bu e-posta ile üye ya da davet var.'; } else if (seen[ml]) { r.st = 'dup'; r.why = 'Dosyada ' + seen[ml] + '. satırla aynı.'; }
        else if (room <= 0) { r.st = 'lim'; r.why = 'Aktif üye limiti (' + SHARED.memLimit() + ') doldu.'; } else { seen[ml] = r.i; room--; if (r.t && !/^[+0-9 ()-]{10,}$/.test(r.t)) { r.st = 'warn'; r.t = ''; r.why = 'Telefon geçersiz, boş aktarılır.'; } }
        rows.push(r);
      });
      return { rows: rows, file: name };
    }
    function cnt(rows, k) { return rows.filter(function (r) { return r.st === k; }).length; }
    function impStart() { ioOpen({ t: 'Üyeleri içe aktar', sub: 'Adım 1 / 3 · Dosya', no: 'Vazgeç', body: '<p class="muted" style="margin-top:0">CSV dosyası, ilk satır başlık. Zorunlu sütun <b>E-posta</b>, isteğe bağlı <b>Ad Soyad</b> ve <b>Telefon</b>. En fazla 500 satır.</p><div class="field"><label class="label" for="im-f">CSV dosyası</label><input class="input" type="file" id="im-f" accept=".csv,text/csv"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn outline sm" id="im-s">Örnek dosyayı kullan</button><button type="button" class="btn ghost sm" id="im-t">Şablonu indir</button></div><p class="note" id="im-e" role="alert" hidden style="margin-top:12px"></p><ul class="aff" style="margin-top:12px"><li><span class="row-l"><span>Davet</span></span><span class="ch">Aktarılan kişiler davet e-postasıyla gelir, adını ve telefonunu kendileri tamamlar.</span></li><li><span class="row-l"><span>Tekrar</span></span><span class="ch">Aynı e-posta ile üye ya da davet varsa o satır atlanır.</span></li></ul>',
      onOk: null, ok: '', chk: function () {} }); $$('io-ok').hidden = true;
      function go(t, n) { var r = csvParse(t, n); if (r.e) { $$('im-e').textContent = r.e; $$('im-e').hidden = false; return; } impPreview(r); }
      $$('im-s').onclick = function () { go(SAMPLE, 'uyeler-ornek.csv'); }; $$('im-t').onclick = function () { toast('Şablon indirilecek (Ad Soyad;E-posta;Telefon)'); };
      $$('im-f').onchange = function () { var f = this.files[0]; if (!f) return; if (f.size > 1048576) { $$('im-e').textContent = 'Dosya 1 MB sınırını aşıyor.'; $$('im-e').hidden = false; return; } var rd = new FileReader(); rd.onload = function () { go(String(rd.result), f.name); }; rd.readAsText(f); };
    }
    function impTable(rows, flt) {
      var v = rows.filter(function (r) { return !flt || (flt === 'sorun' ? r.st !== 'ok' : r.st === flt); });
      return '<div class="table-wrap" style="overflow:visible"><table class="list static" style="table-layout:fixed;width:100%;min-width:0"><colgroup><col style="width:3.2rem"><col style="width:48%"><col></colgroup><thead><tr><th>Satır</th><th>Kişi</th><th>Durum</th></tr></thead><tbody>' + (v.length ? v.slice(0, 50).map(function (r) { var b = ST[r.st]; return '<tr><td class="tnum">' + r.i + '</td><td style="overflow-wrap:anywhere">' + (r.n ? '<b style="font-weight:500">' + r.n + '</b><br>' : '') + (r.m || '<span class="muted">E-posta yok</span>') + '</td><td style="white-space:normal"><span class="badge ' + b[0] + '">' + b[1] + '</span>' + (r.why ? '<div class="muted" style="font-size:12px;margin-top:4px">' + r.why + '</div>' : '') + '</td></tr>'; }).join('') + (v.length > 50 ? '<tr><td colspan="3" class="muted">...ve ' + (v.length - 50) + ' satır daha</td></tr>' : '') : '<tr><td colspan="3" class="muted">Bu filtrede satır yok.</td></tr>') + '</tbody></table></div>';
    }
    function impPreview(R) {
      var rows = R.rows, ok = cnt(rows, 'ok') + cnt(rows, 'warn'), skip = rows.length - ok, flt = '';
      function draw() {
        $$('io-b').innerHTML = '<div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:12px"><div class="kpi card"><span class="l">Aktarılır</span><b class="tnum">' + ok + '</b></div><div class="kpi card"><span class="l">Atlanır</span><b class="tnum">' + skip + '</b></div><div class="kpi card"><span class="l">Uyarı</span><b class="tnum">' + cnt(rows, 'warn') + '</b></div></div><div class="seg sm" role="group" aria-label="Satır filtresi" id="im-flt" style="margin-bottom:12px">' + [['', 'Tümü'], ['sorun', 'Sorunlu'], ['err', 'Hatalı'], ['dup', 'Tekrar']].map(function (x) { return '<button type="button" data-f="' + x[0] + '" aria-pressed="' + (flt === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' + impTable(rows, flt) + (skip ? '<label class="opt" style="margin-top:12px"><input type="checkbox" id="im-ack"><span><b>' + skip + ' satırın atlanacağını biliyorum</b><small>Atlanan satırlar içe aktarılmaz, listesini sonra indirebilirsin.</small></span></label>' : '');
        $$('im-flt').onclick = function (e) { var b = e.target.closest('[data-f]'); if (!b) return; flt = b.getAttribute('data-f'); draw(); }; if ($$('im-ack')) $$('im-ack').onchange = function () { io.chk(); }; io.chk();
      }
      io.ok = ''; $$('io-t').textContent = 'Önizleme'; $$('io-sub').textContent = 'Adım 2 / 3 · ' + R.file + ' · ' + rows.length + ' satır'; $$('io-ok').hidden = false; $$('io-ok').textContent = ok + ' üyeyi içe aktar';
      io.chk = function () { $$('io-ok').disabled = !ok || ($$('im-ack') ? !$$('im-ack').checked : false); };
      io.onOk = function () { impApply(R, ok, skip); }; draw();
    }
    function impApply(R, ok, skip) {
      $$('io-ok').disabled = true; $$('io-t').textContent = 'İçe aktarılıyor'; $$('io-sub').textContent = 'Adım 3 / 3'; $$('io-cancel').hidden = true; var p = 0;
      $$('io-b').innerHTML = '<p class="muted" style="margin-top:0">Satırlar işleniyor. Bu pencereyi kapatsan da iş sürer.</p><div class="bar"><i id="im-b" style="width:0"></i></div><p class="status tnum" id="im-p" style="margin-top:8px">%0</p>';
      (function tick() { p = Math.min(100, p + 25); $$('im-b').style.width = p + '%'; $$('im-p').textContent = '%' + p; if (p < 100) { setTimeout(tick, 300); return; }
        R.rows.forEach(function (r) { if (r.st === 'ok' || r.st === 'warn') { IMPMAIL[r.m.toLowerCase()] = 1; if (SHARED.memberAdd) SHARED.memberAdd({ n: r.n, mail: r.m, tel: r.t }); } });
        if (SHARED.audit) SHARED.audit('Üyeler', 'Üyeler içe aktarıldı', R.file, 'ok', ok + ' aktarıldı, ' + skip + ' atlandı');
        var rec = { file: R.file, at: '4 Kas 14:20', ok: ok, skip: skip, rows: R.rows }; IMPS.unshift(rec); jobsRender(); if (SHARED.hist) { /* Ayarlar geçmişine yazılmaz: denetim ekranına kalır */ }
        $$('io-t').textContent = 'İçe aktarma tamamlandı'; $$('io-sub').textContent = R.file; $$('io-cancel').hidden = false; $$('io-cancel').textContent = 'Kapat'; $$('io-ok').hidden = false; $$('io-ok').textContent = 'Satırları gör'; $$('io-ok').disabled = false;
        $$('io-b').innerHTML = '<ul class="aff"><li><span class="row-l"><span>Aktarılan</span><b class="tnum">' + ok + '</b></span><span class="ch">Davet e-postası gönderildi. Kişiler hesabını kendisi tamamlar.</span></li><li><span class="row-l"><span>Atlanan</span><b class="tnum">' + skip + '</b></span><span class="ch">' + (skip ? 'Hatalı, tekrar ya da limit nedeniyle.' : 'Yok.') + '</span></li><li><span class="row-l"><span>Paket ve rezervasyon</span><b class="tnum">Yok</b></span><span class="ch">Aktarılan üyelerin paketi ve rezervasyonu olmaz. Satışı Üyeler sayfasından yaparsın.</span></li></ul>' + (skip ? '<button type="button" class="btn outline sm" id="im-dl" style="margin-top:12px">Atlanan satırları indir</button>' : '');
        if ($$('im-dl')) $$('im-dl').onclick = function () { toast('Atlanan ' + skip + ' satır CSV olarak indirilecek'); }; io.onOk = function () { impRows(rec); };
      })();
    }
    function impRows(rec) {
      var flt = ''; function draw() { $$('io-b').innerHTML = '<div class="seg sm" role="group" aria-label="Satır filtresi" id="im-flt" style="margin-bottom:12px">' + [['', 'Tümü'], ['ok', 'Aktarılan'], ['sorun', 'Sorunlu']].map(function (x) { return '<button type="button" data-f="' + x[0] + '" aria-pressed="' + (flt === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' + impTable(rec.rows, flt); $$('im-flt').onclick = function (e) { var b = e.target.closest('[data-f]'); if (!b) return; flt = b.getAttribute('data-f'); draw(); }; }
      $$('io-t').textContent = 'İçe aktarılan satırlar'; $$('io-sub').textContent = rec.file + ' · ' + rec.at; $$('io-ok').hidden = true; $$('io-cancel').hidden = false; $$('io-cancel').textContent = 'Kapat'; io.onOk = null; draw();
    }
    $$('st-imp').addEventListener('click', impStart);
    $$('ri-imp').addEventListener('click', function (e) { var b = e.target.closest('[data-irows]'); if (!b) return; ioOpen({ t: '', body: '', ok: '' }); impRows(IMPS[+b.getAttribute('data-irows')]); });
    render(); showTab();
  })();

  
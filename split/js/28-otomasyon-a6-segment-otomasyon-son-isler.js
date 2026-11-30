/* ---------- Otomasyon (A6): segment, otomasyon, son işler. Kurgusal veri; üyeler Üyeler ile aynı kaynaktan ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="otomasyon"]');
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    var stu = SHARED.stu(), REM = SHARED.rem;
    var MAILOFF = { 2: true };
    var MON = { oca: 1, 'şub': 2, mar: 3, nis: 4, may: 5, haz: 6, tem: 7, 'ağu': 8, eyl: 9, eki: 10, kas: 11, ara: 12 };
    function endDays(s) {
      var e = (s.per.split(' - ')[1] || '').split(' '), m = MON[(e[1] || '').slice(0, 3).toLocaleLowerCase('tr')] || 12, y = m <= 2 ? 2027 : 2026;
      return Math.round((Date.UTC(y, m - 1, +e[0]) - Date.UTC(2026, 10, 4)) / 86400000);
    }
    var CONDS = {
      low: { t: 'Kalan hak', u: 'hak veya daha az', v: 2, num: true, test: function (s, v) { return s.k === 'c' && s.av <= v; } },
      ending: { t: 'Paketin bitişine', u: 'gün veya daha az kaldı', v: 30, num: true, test: function (s, v) { var d = endDays(s); return d >= 0 && d <= v; } },
      debt: { t: 'Açık borcu var', test: function (s) { return s.debt > 0; } },
      nonext: { t: 'Yaklaşan rezervasyonu yok', test: function (s) { return !s.next; } },
      kind: { t: 'Hak türü', opts: [['c', 'Ders sayılı'], ['t', 'Süreli']], v: 'c', test: function (s, v) { return s.k === v; } }
    };
    function cText(c) { var d = CONDS[c.k]; return d.num ? d.t + ' ' + c.v + ' ' + d.u : d.opts ? d.t + ': ' + d.opts.filter(function (o) { return o[0] === c.v; })[0][1] : d.t; }
    function match(cs) { return stu.filter(function (s) { return s.on && cs.every(function (c) { return CONDS[c.k].test(s, c.v); }); }); }
    var SEG = [
      { id: 1, n: 'Hakkı azalanlar', c: [{ k: 'low', v: 2 }] },
      { id: 2, n: 'Paketi 30 gün içinde bitecekler', c: [{ k: 'ending', v: 30 }] },
      { id: 3, n: 'Açık borcu olanlar', c: [{ k: 'debt' }] },
      { id: 4, n: 'Yaklaşan dersi olmayanlar', c: [{ k: 'nonext' }] },
      { id: 5, n: 'Ders sayılı, hakkı az', c: [{ k: 'kind', v: 'c' }, { k: 'low', v: 6 }] }
    ];
    var TPL0 = ['Paket bitiş hatırlatması', 'Hak azaldı bildirimi', 'Ders planı hatırlatması', 'Borç hatırlatması'];
    function tplList() { return SHARED.tpl ? SHARED.tpl() : TPL0; }
    SHARED.otUse = function (n) { return AUTO.filter(function (a) { return a.act === 'mail' && a.tpl === n; }).map(function (a) { return a.n; }); };
    var TRIG = { enter: 'Segmente girdiğinde', weekly: 'Segmentteyken, haftada en çok bir kez' };
    var AUTO = [
      { id: 1, n: 'Paket bitişi hatırlatması', seg: 2, trig: 'weekly', act: 'mail', tpl: 'Paket bitiş hatırlatması', on: true, sent: { 1: 4, 4: 4 } },
      { id: 2, n: 'Hak azalınca takip görevi', seg: 1, trig: 'enter', act: 'task', own: 'Ayşe Y.', tx: 'Paket yenilemesi için ara', on: true, sent: { 5: 4 } },
      { id: 3, n: 'Borç hatırlatması', seg: 3, trig: 'weekly', act: 'mail', tpl: 'Borç hatırlatması', on: false, sent: {} },
      { id: 4, n: 'Yaklaşan dersi olmayan üyeye mesaj', seg: 4, trig: 'weekly', act: 'mail', tpl: 'Ders planı hatırlatması', on: true, sent: { 12: 4 } }
    ];
    var JOBS = [
      { id: 3, a: 4, at: '4 Kas 08:02', by: 'Zamanlanmış', st: 'partial', m: { acc: 1, del: 1, of: 2 }, retry: true, hist: [],
        lines: [{ n: 'Tolga Yıldız', s: 'ok', t: 'E-posta kabul edildi, teslim edildi' }, { n: 'Kerem Zorlu', s: 'fail', t: 'E-posta sağlayıcısı geçici olarak yanıt vermedi, yeniden denenebilir' }] },
      { id: 1, a: 1, at: '4 Kas 08:00', by: 'Zamanlanmış', st: 'done', m: { acc: 2, del: 1, of: 2 }, retry: false, hist: [],
        lines: [{ n: 'Cem Demir', s: 'ok', t: 'E-posta kabul edildi, teslim edildi' }, { n: 'Merve Tan', s: 'ok', t: 'E-posta kabul edildi, teslim bekleniyor' }] },
      { id: 2, a: 2, at: '4 Kas 08:00', by: 'Zamanlanmış', st: 'done', m: null, retry: false, hist: [], lines: [{ n: 'Onur Çelik', s: 'ok', t: 'Takip görevi oluşturuldu, sorumlu Ayşe Y.' }] },
      { id: 4, a: 3, at: '1 Kas 09:15', by: 'Ayşe Y., elle', st: 'failed', m: { acc: 0, del: 0, of: 1 }, retry: false, hist: [], lines: [{ n: 'Kerem Zorlu', s: 'fail', t: 'İş başlamadan durdu, şablon arşivlenmişti. Yeniden denenemez, otomasyonu düzeltip elle çalıştır.' }] }
    ];
    var jid = 10, tick = 21, tab = 'auto', sgCur = null, auCur = null;
    function segOf(id) { return SEG.filter(function (x) { return x.id === id; })[0]; }
    function autoOf(id) { return AUTO.filter(function (x) { return x.id === id; })[0]; }
    function jobOf(id) { return JOBS.filter(function (x) { return x.id === id; })[0]; }
    function usedBy(sid) { return AUTO.filter(function (a) { return a.seg === sid; }); }
    function lastJob(a) { return JOBS.filter(function (j) { return j.a === a.id; })[0]; }
    function retryN() { return JOBS.filter(function (j) { return j.retry; }).length; }
    var STB = { done: ['ok', 'Tamamlandı'], partial: ['', 'Kısmen tamamlandı'], failed: ['bad', 'Başarısız'], wait: ['soft', 'Beklemede'] };
    function stBadge(j) { var b = STB[j.st]; return '<span class="badge ' + b[0] + '">' + b[1] + '</span>'; }
    function whenText(a) { var s = segOf(a.seg); return '<b style="font-weight:500">' + esc(s ? s.n : 'Segment silinmiş') + '</b><span class="muted" style="display:block;font-size:12px">' + TRIG[a.trig] + '</span>'; }
    function whatText(a) { return a.act === 'mail' ? 'E-posta: ' + esc(a.tpl) : a.act === 'task' ? 'Görev: ' + esc(a.tx) + ' (' + esc(a.own) + ')' : 'Gelen kutusu uyarısı: ' + esc(a.tx); }

    function side() { var c = document.querySelector('[data-route="otomasyon"] .count'); if (c) { var n = retryN(); c.textContent = n; c.hidden = !n; } }
    function banner() {
      var n = retryN(), b = $$('ot-banner');
      b.innerHTML = n ? '<p class="mg-warn" style="margin-bottom:16px"><i data-i="ban"></i><span>' + n + ' iş yeniden denenebilir. Başarılı olanlar tekrar gönderilmez. <button type="button" class="btn outline sm" data-jump="jobs" style="margin-left:8px">Son işlere git</button></span></p>' : '';
      swap(b);
    }
    function render() {
      $$('ot-auto').innerHTML = AUTO.map(function (a) {
        var j = lastJob(a);
        return '<tr><td><b style="font-weight:500">' + esc(a.n) + '</b></td><td>' + whenText(a) + '</td><td>' + whatText(a) + '</td><td>' + (j ? '<span class="tnum muted" style="display:block;font-size:12px">' + j.at + '</span>' + stBadge(j) : '<span class="muted">Henüz çalışmadı</span>') + '</td>' +
          '<td class="r" style="white-space:nowrap"><button type="button" class="btn outline sm" data-au="' + a.id + '">Düzenle</button> <button type="button" class="btn outline sm" data-run="' + a.id + '">Şimdi çalıştır</button></td>' +
          '<td><input type="checkbox" class="switch" role="switch" data-asw="' + a.id + '" aria-label="' + esc(a.n) + ' açık"' + (a.on ? ' checked' : '') + '></td></tr>';
      }).join('');
      $$('ot-auto-c').textContent = AUTO.length + ' otomasyon, ' + AUTO.filter(function (a) { return a.on; }).length + ' açık';
      $$('ot-seg').innerHTML = SEG.map(function (s) {
        var u = usedBy(s.id);
        return '<tr><td><b style="font-weight:500">' + esc(s.n) + '</b></td><td>' + s.c.map(function (c) { return '<span class="badge soft" style="margin:0 4px 4px 0">' + esc(cText(c)) + '</span>'; }).join('') + '</td><td class="r tnum">' + match(s.c).length + '</td>' +
          '<td>' + (u.length ? u.map(function (a) { return esc(a.n); }).join(', ') : '<span class="muted">Kullanılmıyor</span>') + '</td><td class="r"><button type="button" class="btn outline sm" data-sg="' + s.id + '">Düzenle</button></td></tr>';
      }).join('');
      $$('ot-jobs').innerHTML = JOBS.map(function (j) {
        var a = autoOf(j.a), m = j.m;
        return '<tr><td class="tnum">' + j.at + '</td><td>' + esc(a ? a.n : '') + '</td><td>' + esc(j.by) + '</td><td>' + stBadge(j) + (j.retry ? '<span class="badge soft" style="margin-left:4px">Yeniden denenebilir</span>' : '') + '</td><td class="r tnum">' + j.lines.length + '</td>' +
          '<td class="r tnum">' + (m ? m.acc + ' / ' + m.of : '–') + '</td><td class="r tnum">' + (m ? m.del + ' / ' + m.acc + (m.del < m.acc ? '<span class="muted" style="display:block;font-size:12px">teslim bekleniyor</span>' : '') : '–') + '</td>' +
          '<td class="r"><button type="button" class="btn outline sm" data-jb="' + j.id + '">Ayrıntı</button></td></tr>';
      }).join('');
      $$('ot-n-auto').textContent = AUTO.length; $$('ot-n-seg').textContent = SEG.length;
      var rn = retryN(); $$('ot-n-jobs').hidden = !rn; $$('ot-n-jobs').textContent = rn;
      banner(); side(); swap(view);
    }
    SHARED.otRefresh = render;
    function setTab(t) {
      tab = t;
      view.querySelectorAll('[data-ot]').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-ot') === t)); });
      view.querySelectorAll('[data-op]').forEach(function (p) { p.hidden = p.getAttribute('data-op') !== t; });
      var add = $$('ot-add'); add.hidden = t === 'jobs'; add.querySelector('span').textContent = t === 'seg' ? 'Segment ekle' : 'Otomasyon ekle';
    }
    $$('ot-tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-ot]'); if (b) setTab(b.getAttribute('data-ot')); });

    /* Ortak onay iletişim kutusu */
    var dlgFn = null;
    function dlg(o) {
      $$('od-t').textContent = o.t; $$('od-b').innerHTML = o.b;
      var ok = $$('od-ok'); ok.hidden = !o.ok; ok.textContent = o.ok || ''; ok.disabled = !!o.dis; ok.className = 'btn' + (o.danger ? ' danger' : '');
      $$('od-cancel').textContent = o.ok ? 'Vazgeç' : 'Kapat'; dlgFn = o.fn;
      $$('od-dlg').hidden = false; $$('od-scrim').hidden = false; swap($$('od-dlg')); (o.ok && !o.dis ? ok : $$('od-cancel')).focus();
    }
    function dlgClose() { $$('od-dlg').hidden = true; $$('od-scrim').hidden = true; dlgFn = null; }
    $$('od-cancel').addEventListener('click', dlgClose); $$('od-scrim').addEventListener('click', dlgClose);
    $$('od-ok').addEventListener('click', function () { var f = dlgFn; dlgClose(); if (f) f(); });
    function rowsHtml(items) { return '<ul class="aff">' + items.map(function (i) { return '<li><div class="row-l"><span>' + esc(i[0]) + '</span><span class="' + (i[2] ? '' : 'muted') + ' tnum">' + esc(i[1]) + '</span></div></li>'; }).join('') + '</ul>'; }

    /* Elle çalıştırma: önizleme, sonra onay (automation_run) */
    function inQuietNow() {
      if (!REM.qon || !REM.qa || !REM.qb || REM.qa === REM.qb) return false;
      var m = 14 * 60 + 20, a = +REM.qa.slice(0, 2) * 60 + +REM.qa.slice(3), b = +REM.qb.slice(0, 2) * 60 + +REM.qb.slice(3);
      return a < b ? m >= a && m < b : m >= a || m < b;
    }
    function pendingRetry(a, s) { return JOBS.some(function (j) { return j.a === a.id && j.retry && j.lines.some(function (l) { return l.n === s.n && l.s === 'fail'; }); }); }
    function plan(a) {
      var seg = segOf(a.seg), ms = seg ? match(seg.c) : [], el = [], sk = [];
      ms.forEach(function (s) {
        var why = '';
        if (a.act === 'mail' && MAILOFF[s.id]) why = 'E-posta bildirim izni yok';
        else if (a.act === 'mail' && pendingRetry(a, s)) why = 'Yeniden denenecek iş bekliyor';
        else if (a.sent[s.id] != null && 4 - a.sent[s.id] < 7) why = 'Son 7 günde işlendi';
        if (why) sk.push([s, why]); else el.push(s);
      });
      return { el: el, sk: sk, ms: ms, seg: seg };
    }
    function runPrev(a) {
      var p = plan(a), items = [];
      if (!p.seg) { dlg({ t: 'Çalıştırılamaz', b: '<p class="muted">Bu otomasyonun segmenti silinmiş. Düzenleyip bir segment seç.</p>' }); return; }
      if (a.act === 'mail' && !REM.mail) { dlg({ t: 'Çalıştırılamaz', b: '<p class="muted">E-posta kanalı kapalı. Ayarlar > Bildirimler bölümünden aç.</p>' }); return; }
      if (a.act === 'mail' && SHARED.tplArchived && SHARED.tplArchived(a.tpl)) { dlg({ t: 'Çalıştırılamaz', b: '<p class="muted">' + esc(a.tpl) + ' şablonu arşivde. Otomasyonda başka bir şablon seç ya da şablonu Ayarlar > Şablonlar bölümünden yayına al.</p>' }); return; }
      p.el.forEach(function (s) { items.push([s.n, a.act === 'mail' ? 'E-posta gönderilecek' : a.act === 'task' ? 'Görev açılacak' : 'Uyarı düşecek', true]); });
      p.sk.forEach(function (x) { items.push([x[0].n, 'Atlanacak: ' + x[1], false]); });
      var q = a.act === 'mail' && inQuietNow(), body = '<p class="muted">' + esc(a.n) + ' · ' + esc(p.seg.n) + ' · şu an ' + p.ms.length + ' üye eşleşiyor.</p>' + (items.length ? rowsHtml(items) : '<p class="muted">Segmentte şu an eşleşen üye yok.</p>') +
        (q ? '<p class="note" style="margin:0"><i data-i="clock"></i><span>Sessiz saatteyiz. E-postalar ' + esc(REM.qb) + ' olunca gönderilecek, iş Beklemede görünür.</span></p>' : '') +
        '<p class="note" style="margin:0"><i data-i="lock"></i><span>Aynı üyeye 7 gün içinde ikinci kez işlem yapılmaz. Tekrar gönderim tek sonuç üretir.</span></p>';
      dlg({ t: 'Şimdi çalıştır', b: body, ok: p.el.length ? p.el.length + ' üye için çalıştır' : 'Yeni üye yok', dis: !p.el.length, fn: function () { runApply(a, p, q); } });
    }
    function runApply(a, p, q) {
      var at = '4 Kas 14:' + (tick++), lines = [];
      p.el.forEach(function (s) {
        var made = a.act === 'task' && SHARED.taskAdd ? SHARED.taskAdd(s.id, a.tx, a.own) : true; a.sent[s.id] = 4;
        if (!made) { lines.push({ n: s.n, s: 'skip', t: 'Atlandı: açık takip görevi zaten var' }); return; }
        lines.push({ n: s.n, s: 'ok', t: a.act === 'mail' ? (q ? 'E-posta sırada, gönderim ' + REM.qb : 'E-posta kabul edildi, teslim bekleniyor') : a.act === 'task' ? 'Takip görevi oluşturuldu (Adaylar > Takipler), sorumlu ' + a.own : 'Gelen kutusu uyarısı oluşturuldu' });
      });
      p.sk.forEach(function (x) { lines.push({ n: x[0].n, s: 'skip', t: 'Atlandı: ' + x[1] }); });
      JOBS.unshift({ id: jid++, a: a.id, at: at, by: 'Ayşe Y., elle', st: q ? 'wait' : 'done', m: a.act === 'mail' ? { acc: q ? 0 : p.el.length, del: 0, of: p.el.length } : null, retry: false, hist: [], lines: lines });
      render(); toast(a.n + ' çalıştırıldı, ' + p.el.length + ' üye');
    }
    /* Yeniden dene: yalnız retry_available */
    function retryPrev(j) {
      var a = autoOf(j.a) || { n: 'Silinmiş otomasyon', sent: {} }, bad = j.lines.filter(function (l) { return l.s === 'fail'; }), good = j.lines.filter(function (l) { return l.s === 'ok'; });
      var items = bad.map(function (l) { return [l.n, 'Yeniden denenecek', true]; }).concat(good.map(function (l) { return [l.n, 'Tekrar gönderilmez', false]; }));
      dlg({ t: 'Başarısız satırları yeniden dene', b: '<p class="muted">' + esc(a.n) + ' · ' + j.at + '</p>' + rowsHtml(items), ok: bad.length + ' satırı yeniden dene', fn: function () {
        var at = '4 Kas 14:' + (tick++);
        bad.forEach(function (l) { l.s = 'ok'; l.t = 'E-posta kabul edildi, teslim bekleniyor (yeniden deneme ' + at + ')'; var s = stu.filter(function (x) { return x.n === l.n; })[0]; if (s) a.sent[s.id] = 4; });
        j.m.acc += bad.length; j.st = 'done'; j.retry = false; j.hist.push(at + ' yeniden deneme, ' + bad.length + ' satır');
        if (SHARED.ibDone) SHARED.ibDone(11); render(); toast('Yeniden deneme tamamlandı, ' + bad.length + ' satır');
      } });
    }
    function jobDetail(j) {
      var a = autoOf(j.a), ICON = { ok: 'Başarılı', fail: 'Hata', skip: 'Atlandı' };
      var body = '<p class="muted">' + esc(a ? a.n : '') + ' · ' + j.at + ' · ' + esc(j.by) + '</p>' + rowsHtml(j.lines.map(function (l) { return [l.n, ICON[l.s] + ': ' + l.t, l.s === 'fail']; })) +
        (j.hist.length ? '<p class="sub" style="margin:0">Geçmiş</p><ul class="aff">' + j.hist.map(function (h) { return '<li><span class="ch tnum">' + esc(h) + '</span></li>'; }).join('') + '</ul>' : '');
      dlg({ t: 'İş ayrıntısı', b: body, ok: j.retry ? 'Başarısız satırları yeniden dene' : '', fn: j.retry ? function () { retryPrev(j); } : null });
    }

    /* Anahtar: anında uygulanır */
    $$('ot-auto').addEventListener('change', function (e) {
      var sw = e.target.closest('[data-asw]'); if (!sw) return; var a = autoOf(+sw.getAttribute('data-asw'));
      if (sw.checked) {
        if (!segOf(a.seg)) { sw.checked = false; toast('Segment silinmiş, önce düzenle'); return; }
        if (a.act === 'mail' && !REM.mail) { sw.checked = false; toast('E-posta kanalı kapalı, Ayarlar > Bildirimler\'den aç'); return; }
      }
      a.on = sw.checked; render(); toast(a.n + (a.on ? ' açıldı' : ' kapatıldı'));
    });
    view.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-au]'))) auOpen(autoOf(+t.getAttribute('data-au')));
      else if ((t = e.target.closest('[data-run]'))) runPrev(autoOf(+t.getAttribute('data-run')));
      else if ((t = e.target.closest('[data-sg]'))) sgOpen(segOf(+t.getAttribute('data-sg')));
      else if ((t = e.target.closest('[data-jb]'))) jobDetail(jobOf(+t.getAttribute('data-jb')));
      else if ((t = e.target.closest('[data-jump]'))) setTab(t.getAttribute('data-jump'));
    });
    $$('ot-add').addEventListener('click', function () { if (tab === 'seg') sgOpen(null); else auOpen(null); });

    /* Segment çekmecesi (segment_save) */
    var sgOp = null;
    function sgEls() { return { sh: $$('sg-sheet'), sc: $$('sg-scrim') }; }
    function sgOpen(s) {
      sgOp = document.activeElement;
      sgCur = s ? { id: s.id, n: s.n, c: s.c.map(function (c) { return { k: c.k, v: c.v }; }) } : { id: null, n: '', c: [] };
      $$('sg-title').textContent = s ? 'Segmenti düzenle' : 'Segment ekle'; $$('sg-sub').textContent = s ? s.n : 'Koşulları seç, eşleşen üyeleri anında gör.';
      $$('sg-n').value = sgCur.n; $$('sg-del').hidden = !s; sgPaint();
      var e = sgEls(); e.sh.hidden = false; e.sc.hidden = false; $$('sg-n').focus();
    }
    function sgClose() { var e = sgEls(); e.sh.hidden = true; e.sc.hidden = true; if (sgOp) sgOp.focus(); }
    function sgPaint() {
      $$('sg-conds').innerHTML = sgCur.c.map(function (c, i) {
        var d = CONDS[c.k];
        return '<div style="display:flex;gap:8px;align-items:center"><span style="flex:1">' + d.t + '</span>' +
          (d.num ? '<input class="input tnum" style="width:4.5rem;height:32px" data-cv="' + i + '" value="' + c.v + '" inputmode="numeric" aria-label="' + d.t + ' değeri"><span class="muted" style="flex:1.4;font-size:13px">' + d.u + '</span>' :
            d.opts ? '<select class="select" style="width:auto;height:32px" data-cv="' + i + '" aria-label="' + d.t + '">' + d.opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === c.v ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select><span style="flex:1"></span>' : '<span style="flex:2"></span>') +
          '<button type="button" class="btn ghost icon sm" data-cx="' + i + '" aria-label="Koşulu kaldır"><i data-i="x"></i></button></div>';
      }).join('') || '<p class="muted" style="margin:0;font-size:13px">Henüz koşul yok.</p>';
      var have = sgCur.c.map(function (c) { return c.k; });
      $$('sg-add').innerHTML = '<option value="">Koşul ekle</option>' + Object.keys(CONDS).filter(function (k) { return have.indexOf(k) < 0; }).map(function (k) { return '<option value="' + k + '">' + CONDS[k].t + '</option>'; }).join('');
      sgCheck(); swap($$('sg-sheet'));
    }
    function sgValid() { return sgCur.c.every(function (c) { return !CONDS[c.k].num || (/^\d+$/.test(String(c.v)) && +c.v >= 1 && +c.v <= 365); }); }
    function sgCheck() {
      var n = sgCur.n.trim(), e = '';
      if (!n) e = 'Segment adı gerekli.';
      else if (SEG.some(function (s) { return s.id !== sgCur.id && s.n.toLocaleLowerCase('tr') === n.toLocaleLowerCase('tr'); })) e = 'Bu adla başka bir segment var.';
      else if (!sgCur.c.length) e = 'En az bir koşul ekle. Koşulsuz segment tüm aktif üyeleri kapsar.';
      else if (!sgValid()) e = 'Sayısal koşullar 1 ile 365 arasında olmalı.';
      var w = $$('sg-err'); w.hidden = !e; w.querySelector('span').textContent = e; $$('sg-save').disabled = !!e;
      var ms = sgValid() ? match(sgCur.c) : [];
      $$('sg-res').innerHTML = '<li><div class="row-l"><span><b style="font-weight:500">' + ms.length + ' üye</b></span><span class="muted">yalnız aktif üyeler</span></div>' + (ms.length ? '<span class="ch">' + ms.map(function (s) { return esc(s.n) + (MAILOFF[s.id] ? ' (e-posta izni yok)' : ''); }).join(', ') + '</span>' : '<span class="ch">Şu an eşleşen üye yok, segment yine de kaydedilebilir.</span>') + '</li>';
      var u = sgCur.id ? usedBy(sgCur.id) : []; $$('sg-del').disabled = !!u.length; $$('sg-del').title = u.length ? 'Kullanan otomasyon: ' + u.map(function (a) { return a.n; }).join(', ') : '';
    }
    $$('sg-n').addEventListener('input', function () { sgCur.n = this.value; sgCheck(); });
    $$('sg-add').addEventListener('change', function () { var k = this.value; if (!k) return; var d = CONDS[k], c = { k: k }; if (d.v != null) c.v = d.v; sgCur.c.push(c); sgPaint(); });
    $$('sg-conds').addEventListener('input', function (e) { var i = e.target.getAttribute('data-cv'); if (i == null) return; sgCur.c[+i].v = CONDS[sgCur.c[+i].k].num ? e.target.value.trim() : e.target.value; sgCheck(); });
    $$('sg-conds').addEventListener('click', function (e) { var b = e.target.closest('[data-cx]'); if (!b) return; sgCur.c.splice(+b.getAttribute('data-cx'), 1); sgPaint(); });
    $$('sg-save').addEventListener('click', function () {
      if ($$('sg-save').disabled) return;
      var o = { id: sgCur.id || (Math.max.apply(null, SEG.map(function (s) { return s.id; })) + 1), n: sgCur.n.trim(), c: sgCur.c.map(function (c) { return CONDS[c.k].num ? { k: c.k, v: +c.v } : c; }) };
      if (sgCur.id) SEG[SEG.indexOf(segOf(sgCur.id))] = o; else SEG.push(o);
      sgClose(); render(); toast('Segment kaydedildi, ' + match(o.c).length + ' üye eşleşiyor');
    });
    $$('sg-del').addEventListener('click', function () {
      if ($$('sg-del').disabled) return; var s = segOf(sgCur.id);
      dlg({ t: 'Segmenti sil', b: '<p class="muted">' + esc(s.n) + ' silinecek. Kullanan otomasyon yok, üyelere ve geçmiş işlere dokunulmaz.</p>', ok: 'Segmenti sil', danger: true, fn: function () { SEG.splice(SEG.indexOf(s), 1); sgClose(); render(); toast('Segment silindi'); } });
    });
    $$('sg-x').addEventListener('click', sgClose); $$('sg-cancel').addEventListener('click', sgClose); $$('sg-scrim').addEventListener('click', sgClose);

    /* Otomasyon çekmecesi (automation_save) */
    var auOp = null;
    function auOpen(a) {
      auOp = document.activeElement;
      auCur = a ? { id: a.id } : { id: null };
      $$('au-title').textContent = a ? 'Otomasyonu düzenle' : 'Otomasyon ekle'; $$('au-sub').textContent = a ? a.n : 'Yeni otomasyon kapalı başlar, istersen açarsın.';
      $$('au-s').innerHTML = SEG.map(function (s) { return '<option value="' + s.id + '">' + esc(s.n) + '</option>'; }).join('') + (a && !segOf(a.seg) ? '<option value="">Silinmiş segment</option>' : '');
      $$('au-tpl').innerHTML = tplList().map(function (t) { return '<option>' + t + '</option>'; }).join('');
      var d = a || { n: '', seg: SEG[0].id, trig: 'weekly', act: 'mail', tpl: tplList()[0], own: 'Ayşe Y.', tx: '', on: false };
      $$('au-n').value = d.n; $$('au-s').value = d.seg == null || !segOf(d.seg) ? '' : d.seg; $$('au-t').value = d.trig; $$('au-a').value = d.act; $$('au-tpl').value = d.tpl || tplList()[0]; $$('au-own').value = d.own || 'Ayşe Y.'; $$('au-tx').value = d.tx || ''; $$('au-on').checked = !!d.on;
      $$('au-del').hidden = !a; auCheck(); $$('au-sheet').hidden = false; $$('au-scrim').hidden = false; $$('au-n').focus(); swap($$('au-sheet'));
    }
    function auClose() { $$('au-sheet').hidden = true; $$('au-scrim').hidden = true; if (auOp) auOp.focus(); }
    function auCheck() {
      var act = $$('au-a').value, n = $$('au-n').value.trim(), sid = +$$('au-s').value, e = '';
      $$('au-tpl-w').hidden = act !== 'mail'; $$('au-own-w').hidden = act !== 'task'; $$('au-tx-w').hidden = act === 'mail'; $$('au-tx-l').textContent = act === 'task' ? 'Görev metni' : 'Uyarı başlığı';
      if (!n) e = 'Otomasyon adı gerekli.';
      else if (AUTO.some(function (a) { return a.id !== auCur.id && a.n.toLocaleLowerCase('tr') === n.toLocaleLowerCase('tr'); })) e = 'Bu adla başka bir otomasyon var.';
      else if (!segOf(sid)) e = 'Bir segment seç.';
      else if (act !== 'mail' && !$$('au-tx').value.trim()) e = act === 'task' ? 'Görev metni gerekli.' : 'Uyarı başlığı gerekli.';
      else if (act === 'mail' && $$('au-on').checked && !REM.mail) e = 'E-posta kanalı kapalı. Ayarlar > Bildirimler bölümünden aç ya da bu otomasyonu kapalı kaydet.';
      var w = $$('au-err'); w.hidden = !e; w.querySelector('span').textContent = e; $$('au-save').disabled = !!e;
      var seg = segOf(sid), cnt = seg ? match(seg.c).length : 0, eff = [];
      eff.push('Segment şu an ' + cnt + ' üye eşleşiyor.');
      if (act === 'mail') { eff.push('E-posta yalnızca bildirim izni olan üyeye gider, izni olmayan atlanır.'); eff.push('Sessiz saatte gönderim saat ' + (REM.qon ? REM.qb : 'sınırsız') + (REM.qon ? ' olunca yapılır.' : ', sessiz saat kapalı.')); }
      else if (act === 'task') eff.push('Yönetici görevi ' + $$('au-own').value + ' için açılır, üyeye mesaj gitmez.');
      else eff.push('Gelen kutusunda İşlem bekliyor uyarısı oluşur, üyeye mesaj gitmez.');
      eff.push('Aynı üyeye 7 gün içinde en çok bir kez işlem yapılır.'); eff.push('Hata olursa iş durur, otomatik yeniden deneme yok. Denenebilir işleri sen yeniden dersin.');
      $$('au-eff').innerHTML = eff.map(function (x) { return '<li><span class="ch" style="color:var(--foreground)">' + esc(x) + '</span></li>'; }).join('');
    }
    $$('au-form').addEventListener('input', auCheck); $$('au-form').addEventListener('change', auCheck); $$('au-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('au-save').addEventListener('click', function () {
      if ($$('au-save').disabled) return; var act = $$('au-a').value;
      var o = { n: $$('au-n').value.trim(), seg: +$$('au-s').value, trig: $$('au-t').value, act: act, on: $$('au-on').checked };
      if (act === 'mail') o.tpl = $$('au-tpl').value; else { o.tx = $$('au-tx').value.trim(); if (act === 'task') o.own = $$('au-own').value; }
      if (auCur.id) { var a = autoOf(auCur.id); o.id = a.id; o.sent = a.sent; AUTO[AUTO.indexOf(a)] = o; } else { o.id = Math.max.apply(null, AUTO.map(function (x) { return x.id; })) + 1; o.sent = {}; AUTO.push(o); }
      auClose(); render(); toast('Otomasyon kaydedildi' + (o.on ? ', açık' : ', kapalı'));
    });
    $$('au-del').addEventListener('click', function () {
      var a = autoOf(auCur.id);
      dlg({ t: 'Otomasyonu sil', b: '<p class="muted">' + esc(a.n) + ' silinecek. Geçmiş işler kayıtta kalır.</p>', ok: 'Otomasyonu sil', danger: true, fn: function () { AUTO.splice(AUTO.indexOf(a), 1); auClose(); render(); toast('Otomasyon silindi'); } });
    });
    $$('au-x').addEventListener('click', auClose); $$('au-cancel').addEventListener('click', auClose); $$('au-scrim').addEventListener('click', auClose);

    setTab('auto'); render(); if (SHARED.tpRefresh) SHARED.tpRefresh();
  })();

  
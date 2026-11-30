/* ---------- Denetim ve işlem durumu (S11/F33; kurgusal veri) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var MO = { Oca: 1, Şub: 2, Mar: 3, Nis: 4, May: 5, Haz: 6, Tem: 7, Ağu: 8, Eyl: 9, Eki: 10, Kas: 11, Ara: 12 };
    function key(at) { var m = /(\d+) (\S+) (\d+):(\d+)/.exec(at); return ((MO[m[2]] * 31 + +m[1]) * 24 + +m[3]) * 60 + +m[4]; }
    var NOW = key('4 Kas 14:20'), DAY = 24 * 60, AID = 5000;
    var A = [
      ['4 Kas 13:58', 'Ayşe Y.', 'Finans', 'Tahsilat kaydedildi', 'Burak Kaya · ₺1.800', 'ok', 'Yöntem: kart', ''],
      ['4 Kas 12:40', 'Ayşe Y.', 'Yoklama', 'Yoklama düzeltildi', 'Salsa orta, 3 Kas · Derya Sönmez', 'ok', 'Gelmedi → Geldi · Gerekçe: Yanlış işaretlendi', ''],
      ['4 Kas 11:15', 'Elif K.', 'Hakediş', 'Hakediş ödemesi kaydı denendi', 'Elif Kara · ₺1.800', 'denied', 'Eğitmen rolünde bu işlem yok', ''],
      ['4 Kas 10:02', 'Mehmet K.', 'Ekip', 'Rol atandı', 'Merve Tan · Resepsiyon', 'ok', 'Rol yok → Resepsiyon', ''],
      ['3 Kas 18:22', 'Sistem', 'Otomasyon', 'Toplu bildirim gönderildi', 'Yeni dönem duyurusu · 42 alıcı', 'fail', '38 gönderildi, 4 iletilemedi (geçersiz adres)', 'OP-2040'],
      ['3 Kas 16:05', 'Ayşe Y.', 'Belgeler', 'Belge sürümü yayınlandı', 'Sağlık ve sorumluluk beyanı v2', 'ok', 'Tüm üyelerden yeniden kabul istendi', ''],
      ['3 Kas 15:30', 'Ayşe Y.', 'Üyeler', 'Hak düzeltildi', 'Onur Çelik · 8 derslik paket', 'ok', 'Kalan ders: 1 → 2 · Gerekçe: Telafi', ''],
      ['2 Kas 19:44', 'Ayşe Y.', 'Finans', 'İade yapıldı', 'Mert Aydın · ₺450', 'fail', 'Kart sağlayıcısı işlemi reddetti', 'OP-2035'],
      ['2 Kas 14:10', 'Ayşe Y.', 'Üyeler', 'Dondurma uygulandı', 'Nehir Gür · 5 gün', 'ok', 'Bitiş 10 Kas, hak süresi 5 gün uzadı', ''],
      ['1 Kas 09:30', 'Ayşe Y.', 'Paketler', 'Paket sürümü yayınlandı', '12 derslik paket v3', 'ok', 'Fiyat ₺1.700 → ₺1.800 (yeni satışlar)', 'OP-2036'],
      ['30 Eki 17:20', 'Sistem', 'Hakediş', 'Hakediş ödemesi düzeltmesi', 'Ceren Bulut · ₺1.350', 'fail', 'Sağlayıcı yanıt vermedi, otomatik yeniden deneme', 'OP-2039'],
      ['27 Eki 13:00', 'Ayşe Y.', 'Etkinlikler', 'Etkinlik yayınlandı', 'Tango Milonga Atölyesi', 'ok', 'Kontenjan 20, ücret ₺450', ''],
      ['21 Eki 10:15', 'Mehmet K.', 'Üyeler', 'Üye pasifleştirildi', 'Aylin Polat', 'ok', 'Gerekçe: Taşındı', ''],
      ['12 Eki 16:48', 'Ayşe Y.', 'Seans', 'Seans taşındı', 'Bachata orta · 14 Eki 19:00 → 20:00', 'ok', '9 üyeye bildirim gitti', '']
    ];
    function all() {
      var out = A.map(function (a) { return { k: key(a[0]), at: a[0], by: a[1], mod: a[2], act: a[3], obj: a[4], res: a[5], d: a[6], op: a[7], id: 'AU-' + (4000 + key(a[0]) % 997) }; });
      (SHARED.histAll ? SHARED.histAll() : []).forEach(function (h, i) { out.push({ k: key(h.at), at: h.at, by: h.by, mod: 'Ayarlar', act: 'Ayar değişti', obj: h.sec, res: 'ok', d: h.lines.join('\n'), op: '', id: 'AU-' + (3000 + i) }); });
      (SHARED.secAll ? SHARED.secAll() : []).forEach(function (x, i) { out.push({ k: key(x[2]), at: x[2], by: 'Ayşe Y.', mod: 'Güvenlik', act: x[0], obj: 'Hesap', res: 'ok', d: x[1], op: '', id: 'AU-' + (2000 + i) }); });
      (EXTRA || []).forEach(function (x) { out.push(x); });
      return out.sort(function (a, b) { return b.k - a.k; });
    }
    var EXTRA = [], PER = 30, LIM = 12, SHOW = LIM;
    function auditAdd(mod, act, obj, res, d, op, by0) { var m = 20 + (AID++ % 40); EXTRA.push({ k: NOW + (AID % 7), at: '4 Kas 14:' + m, by: by0 || 'Ayşe Y.', mod: mod, act: act, obj: obj, res: res, d: d || '', op: op || '', id: 'AU-' + AID }); }
    SHARED.audit = auditAdd; SHARED.tl = function (n) { return '₺' + Math.abs(n).toLocaleString('tr-TR'); };
    var RES = { ok: ['ok', 'Başarılı'], fail: ['bad', 'Başarısız'], denied: ['', 'Reddedildi'] };
    var OPS = [
      { id: 'OP-2041', n: 'Seans taşıma: Salsa orta, 6 Kas 18:00 → 19:00', st: 'preview', left: 11 * 60, note: '12 üyeye bildirim gider, çakışma yok.' },
      { id: 'OP-2040', n: 'Toplu bildirim: Yeni dönem duyurusu', st: 'partial', done: 38, total: 42, retry: true, note: '4 alıcıya iletilemedi (geçersiz adres).' },
      { id: 'OP-2039', n: 'Hakediş ödemesi düzeltmesi: Ceren Bulut', st: 'retry_wait', next: '14:35', att: 2, max: 5, note: 'Sağlayıcı yanıt vermedi. Sistem kendisi yeniden deneyecek, senin yapacağın bir şey yok.' },
      { id: 'OP-2038', n: 'Üye içe aktarma: uyeler-ornek.csv', st: 'failed', retry: true, note: 'Dosya okunamadı, zaman aşımı.' },
      { id: 'OP-2037', n: 'Dışa aktarma: Eğitmen hakedişi', st: 'running', p: 35 },
      { id: 'OP-2035', n: 'İade: Mert Aydın · ₺450', st: 'failed', retry: false, note: 'Kart sağlayıcısı reddetti. İşlem tekrarlanamaz, Finans > İade ile yenisini başlat.' },
      { id: 'OP-2036', n: 'Paket sürümü yayını: 12 derslik paket v3', st: 'done', note: 'Yeni satışlar v3 ile yapılır, eski satışlar etkilenmedi.' }
    ];
    var SL = { preview: ['', 'Onay bekliyor'], running: ['', 'Çalışıyor'], partial: ['bad', 'Kısmen tamamlandı'], retry_wait: ['', 'Yeniden denenecek'], failed: ['bad', 'Başarısız'], done: ['ok', 'Tamamlandı'], expired: ['soft', 'Onay süresi doldu'] };
    function attn() { return OPS.filter(function (o) { return o.st === 'partial' || o.st === 'expired' || (o.st === 'failed' && o.retry) || o.st === 'preview'; }).length; }
    function side() { var c = document.querySelector('[data-route="denetim"] .count'); if (c) { var n = attn(); c.textContent = n; c.hidden = !n; } var b = $$('dn-n'); if (b) { b.textContent = attn(); b.hidden = !attn(); } }
    var TAB = 'kayit', F = { q: '', mod: '', res: '', per: 30 };
    function modOpts() { var m = {}; all().forEach(function (x) { m[x.mod] = 1; }); $$('dn-mod').innerHTML = '<option value="">Tüm modüller</option>' + Object.keys(m).sort().map(function (k) { return '<option' + (F.mod === k ? ' selected' : '') + '>' + k + '</option>'; }).join(''); }
    function renderLog() {
      var rows = all().filter(function (x) { return (!F.mod || x.mod === F.mod) && (!F.res || x.res === F.res) && (!F.per || NOW - x.k <= F.per * DAY) && (!F.q || (x.by + ' ' + x.act + ' ' + x.obj + ' ' + x.mod).toLocaleLowerCase('tr').indexOf(F.q) > -1); });
      $$('dn-body').innerHTML = rows.length ? rows.slice(0, SHOW).map(function (x) { var r = RES[x.res]; return '<tr data-au="' + x.id + '" tabindex="0" style="cursor:pointer"><td class="tnum muted" style="white-space:nowrap">' + x.at + '</td><td>' + x.by + '</td><td>' + x.act + '</td><td class="muted">' + x.obj + '</td><td><span class="badge ' + r[0] + '">' + r[1] + '</span></td></tr>'; }).join('') : '<tr><td colspan="5" class="muted">Bu filtreye uyan kayıt yok.</td></tr>';
      $$('dn-st').textContent = rows.length + ' kayıttan ' + Math.min(SHOW, rows.length) + ' tanesi gösteriliyor.'; $$('dn-more').hidden = rows.length <= SHOW;
    }
    $$('dn-q').addEventListener('input', function () { F.q = this.value.trim().toLocaleLowerCase('tr'); SHOW = LIM; renderLog(); });
    $$('dn-mod').addEventListener('change', function () { F.mod = this.value; SHOW = LIM; renderLog(); }); $$('dn-res').addEventListener('change', function () { F.res = this.value; SHOW = LIM; renderLog(); });
    $$('dn-per').addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; F.per = +b.getAttribute('data-p'); $$('dn-per').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); SHOW = LIM; renderLog(); });
    $$('dn-more').addEventListener('click', function () { SHOW += LIM; renderLog(); });
    /* Çekmece */
    var dn = null, dnOp = null;
    function dOpen(o) { dn = o; dnOp = document.activeElement; $$('dn-t').textContent = o.t; $$('dn-sub').textContent = o.sub || ''; $$('dn-b').innerHTML = o.body; $$('dn-ok').hidden = !o.ok; $$('dn-ok').textContent = o.ok || ''; $$('dn-ok').className = 'btn' + (o.danger ? ' danger' : ''); $$('dn-ok').disabled = false; $$('dn-sheet').hidden = $$('dn-scrim').hidden = false; swap($$('dn-sheet')); $$('dn-ok').hidden ? $$('dn-cancel').focus() : $$('dn-ok').focus(); }
    function dClose() { $$('dn-sheet').hidden = $$('dn-scrim').hidden = true; dn = null; if (dnOp && dnOp.focus && document.contains(dnOp)) dnOp.focus(); }
    $$('dn-x').addEventListener('click', dClose); $$('dn-cancel').addEventListener('click', dClose); $$('dn-scrim').addEventListener('click', dClose);
    $$('dn-ok').addEventListener('click', function () { if (!$$('dn-ok').disabled && dn && dn.onOk) dn.onOk(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$$('dn-sheet').hidden) dClose(); });
    function kv(rows) { return '<dl class="kv" style="margin:0;grid-template-columns:7rem 1fr">' + rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>'; }
    function openAudit(id) {
      var x = all().filter(function (y) { return y.id === id; })[0]; if (!x) return; var r = RES[x.res];
      dOpen({ t: x.act, sub: x.obj, body: kv([['Kayıt', x.id], ['Zaman', x.at + ' (Europe/Istanbul)'], ['Kişi', x.by], ['Modül', x.mod], ['Sonuç', '<span class="badge ' + r[0] + '">' + r[1] + '</span>'], ['Cihaz', x.by === 'Sistem' ? 'Sistem işi' : 'Chrome, Windows · IP 88.231.•••.12']]) + '<div class="pn-h" style="margin:16px 0 8px"><h2>Ayrıntı</h2></div><div class="note" style="white-space:pre-line">' + (x.d || 'Ek ayrıntı yok.') + '</div>' + (x.op ? '<p style="margin:12px 0 0"><button type="button" class="btn outline sm" id="dn-goop" data-op="' + x.op + '">İşlem durumunu aç (' + x.op + ')</button></p>' : '') + '<p class="status" style="margin-top:12px"><i data-i="lock"></i> Bu kayıt değiştirilemez ve silinemez. 2 yıl saklanır.</p>' });
      if ($$('dn-goop')) $$('dn-goop').onclick = function () { dClose(); tab('islem'); var el = document.querySelector('[data-opid="' + this.getAttribute('data-op') + '"]'); if (el) el.scrollIntoView({ block: 'center' }); };
    }
    $$('dn-body').addEventListener('click', function (e) { var t = e.target.closest('[data-au]'); if (t) openAudit(t.getAttribute('data-au')); });
    $$('dn-body').addEventListener('keydown', function (e) { if (e.key === 'Enter') { var t = e.target.closest('[data-au]'); if (t) openAudit(t.getAttribute('data-au')); } });
    /* İşlemler */
    function fmt(sec) { return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
    function renderOps() {
      function k(l, v, s2) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum">' + v + '</b><span class="sub">' + s2 + '</span></div>'; }
      var c = function (st) { return OPS.filter(function (o) { return o.st === st; }).length; };
      $$('dn-kpi').innerHTML = k('Dikkat gerektiren', attn(), 'Onay, kısmi ya da yeniden denenebilir') + k('Çalışıyor', c('running'), 'İlerleme canlı') + k('Yeniden denenecek', c('retry_wait'), 'Sistem kendisi dener') + k('Tamamlanan', c('done'), 'Bu liste');
      $$('dn-ops').innerHTML = '<ul class="lines" style="padding:0">' + OPS.map(function (o) {
        var s2 = SL[o.st], mid = '', act = '';
        if (o.st === 'running') mid = '<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span class="bar" style="width:160px"><i style="width:' + o.p + '%"></i></span><span class="tnum muted">%' + o.p + '</span></div>';
        if (o.st === 'partial') mid = '<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span class="bar" style="width:160px"><i style="width:' + Math.round(o.done / o.total * 100) + '%"></i></span><span class="tnum muted">' + o.done + ' / ' + o.total + '</span></div>';
        if (o.st === 'retry_wait') mid = '<p class="s tnum" style="margin:6px 0 0">Sonraki deneme ' + o.next + ' · ' + o.att + ' / ' + o.max + '</p>';
        if (o.st === 'preview') mid = '<p class="s tnum" style="margin:6px 0 0">Önizleme ' + fmt(o.left) + ' sonra geçersiz olur.</p>';
        if (o.st === 'preview') act = '<button type="button" class="btn outline sm" data-oa="pv" data-id="' + o.id + '">Önizlemeyi aç</button>';
        if (o.st === 'expired') act = '<button type="button" class="btn outline sm" data-oa="renew" data-id="' + o.id + '">Önizlemeyi yenile</button>';
        if ((o.st === 'partial' || o.st === 'failed') && o.retry) act = '<button type="button" class="btn outline sm" data-oa="retry" data-id="' + o.id + '">' + (o.st === 'partial' ? 'Başarısızları yeniden dene' : 'Yeniden dene') + '</button>';
        return '<li data-opid="' + o.id + '"><div><b style="font-weight:500">' + o.n + '</b><p class="s">' + o.id + (o.note ? ' · ' + o.note : '') + '</p>' + mid + '</div><span style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end"><span class="badge ' + s2[0] + '">' + s2[1] + '</span>' + act + '</span></li>';
      }).join('') + '</ul>'; swap($$('dn-ops')); side();
    }
    function get(id) { return OPS.filter(function (o) { return o.id === id; })[0]; }
    function startRun(o, label) { o.st = 'running'; o.p = 0; o.run = label; renderOps(); }
    $$('dn-ops').addEventListener('click', function (e) {
      var b = e.target.closest('[data-oa]'); if (!b || b.disabled) return; var o = get(b.getAttribute('data-id')), a = b.getAttribute('data-oa');
      if (a === 'pv') dOpen({ t: 'Önizleme', sub: o.id + ' · ' + fmt(o.left) + ' sonra geçersiz', ok: 'Uygula', body: '<ul class="aff"><li><span class="row-l"><span>Seans</span><b class="tnum">Salsa orta</b></span><span class="ch">6 Kas 18:00 → 19:00, Salon A</span></li><li><span class="row-l"><span>Bildirim</span><b class="tnum">12 üye</b></span><span class="ch">Değişiklik e-postası gider.</span></li><li><span class="row-l"><span>Çakışma</span><b class="tnum">Yok</b></span><span class="ch">Salon A ve Elif Kara o saatte uygun.</span></li></ul><p class="note" role="note"><span>Uygula düğmesine bir kez bas. Tekrar gönderim aynı sonucu verir, işlem ikinci kez yapılmaz.</span></p>', onOk: function () { $$('dn-ok').disabled = true; dClose(); o.n = 'Seans taşıma: Salsa orta, 6 Kas 19:00'; o.run = 'seans'; startRun(o); toast('İşlem başladı'); } });
      if (a === 'renew') { o.st = 'preview'; o.left = 15 * 60; renderOps(); toast('Önizleme yenilendi, 15 dk geçerli'); }
      if (a === 'retry') { b.disabled = true; o.retry = false; o.run = 'retry'; if (o.st === 'partial') { o.done = o.done; } startRun(o); toast('Yeniden deneme başladı'); }
    });
    var tick = setInterval(function () {
      var v = document.querySelector('[data-view="denetim"]'), vis = v && !v.hidden && TAB === 'islem', ch = false;
      OPS.forEach(function (o) {
        if (o.st === 'running') { o.p = Math.min(100, o.p + 9 + (o.id.charCodeAt(5) % 5)); ch = true; if (o.p >= 100) { var wasRetry = o.run === 'retry', wasPartial = o.total && o.done < o.total; o.st = 'done'; if (o.total) o.done = o.total; o.note = wasPartial ? 'Kalan alıcılara gönderildi.' : o.run === 'seans' ? 'Seans taşındı, 12 üyeye bildirim gitti.' : o.id === 'OP-2038' ? '7 üye içe aktarıldı.' : 'Hazır, Raporlar > Dosyalar.'; auditAdd(o.run === 'seans' ? 'Seans' : o.total ? 'Otomasyon' : 'Sistem', 'İşlem tamamlandı', o.n, 'ok', o.note, o.id); } }
        if (o.st === 'preview') { o.left = Math.max(0, o.left - 1); if (o.left === 0) { o.st = 'expired'; o.note = 'Onay süresi doldu, işlem yapılmadı.'; ch = true; } }
      });
      if (vis && ch) renderOps(); else if (ch) side();
    }, 800);
    function tab(t) { TAB = t; $$('dn-tabs').querySelectorAll('[data-dt]').forEach(function (x) { x.setAttribute('aria-selected', String(x.getAttribute('data-dt') === t)); }); $$('dn-p-kayit').hidden = t !== 'kayit'; $$('dn-p-islem').hidden = t !== 'islem'; $$('dn-exp').hidden = t !== 'kayit'; if (t === 'kayit') { modOpts(); renderLog(); } else renderOps(); }
    $$('dn-tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-dt]'); if (b) tab(b.getAttribute('data-dt')); });
    $$('dn-exp').addEventListener('click', function () { var id = 'OP-' + (2042 + OPS.length - 7); OPS.unshift({ id: id, n: 'Dışa aktarma: Denetim kaydı (' + (F.per ? 'son ' + F.per + ' gün' : 'tümü') + ')', st: 'running', p: 0, run: 'exp' }); auditAdd('Denetim', 'Dışa aktarma başlatıldı', 'Denetim kaydı', 'ok', 'Filtre: ' + (F.mod || 'tüm modüller'), id); tab('islem'); toast('Dışa aktarma başlatıldı'); });
    window.addEventListener('hashchange', function () { if ((location.hash || '').slice(1) === 'denetim') tab(TAB); });
    SHARED.opsAttn = attn; side(); tab('kayit');
  })();

  
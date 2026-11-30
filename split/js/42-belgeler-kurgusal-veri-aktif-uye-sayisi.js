/* ---------- Belgeler (kurgusal veri; aktif üye sayısı Üyeler ile tutarlı: 10) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="belgeler"]');
    var M = ['Cem Demir', 'Selin Aksoy', 'Burak Kaya', 'Merve Tan', 'Onur Çelik', 'Derya Sönmez', 'Ece Mutlu', 'Kerem Zorlu', 'Nehir Gür', 'Tolga Yıldız'];
    (SHARED.renamers = SHARED.renamers || []).push(function (o, n) { var i = M.indexOf(o); if (i > -1) M[i] = n; if (typeof render === 'function') render(); });
    var DOCS = [
      { id: 1, n: 'Kayıt ve katılım şartları', v: 3, need: ['Satış', 'Rezervasyon'], date: '12 Eki', st: 'on', hist: [[3, '12 Eki 2026', 'Yeniden kabul istendi'], [2, '3 Ağu 2026', 'Yeniden kabul istenmedi'], [1, '2 Haz 2026', 'İlk yayın']] },
      { id: 2, n: 'Sağlık ve sorumluluk beyanı', v: 2, need: ['Rezervasyon'], date: '1 Eyl', st: 'on', hist: [[2, '1 Eyl 2026', 'Yeniden kabul istendi'], [1, '2 Haz 2026', 'İlk yayın']] },
      { id: 3, n: 'İptal ve telafi koşulları', v: 1, need: ['Satış'], date: '15 Eyl', st: 'on', hist: [[1, '15 Eyl 2026', 'İlk yayın']] },
      { id: 4, n: 'Atölye katılım şartları', v: 1, need: ['Rezervasyon'], date: '', st: 'draft', file: 'atolye-sartlari.pdf · 142 KB', hist: [] }
    ];
    var ACC = {
      1: ['ok', 'ok', 'ok', 'ok', 'old', 'ok', 'ok', 'none', 'ok', 'ok'],
      2: ['ok', 'ok', 'old', 'ok', 'ok', 'ok', 'old', 'ok', 'none', 'ok'],
      3: ['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok'],
      4: ['none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'none']
    };
    var nextId = 5, lastPub = '12 Eki', tab = 'docs', fil = 'pend', cur = null, mode = 'new', fileInfo = null, shown = false, kind = 'file', catSel = null;
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function ini(n) { var p = n.split(' '); return (p[0][0] + p[1][0]).toLocaleUpperCase('tr'); }
    function okN(d) { return ACC[d.id].filter(function (x) { return x === 'ok'; }).length; }
    function live() { return DOCS.filter(function (d) { return d.st === 'on'; }); }
    function pendingRows() {
      var r = [];
      live().forEach(function (d) { ACC[d.id].forEach(function (s, i) { if (s !== 'ok') r.push({ d: d, i: i, s: s }); }); });
      return r.sort(function (a, b) { return a.i - b.i || a.d.id - b.d.id; });
    }
    function render() {
      var lv = live(), pm = {}; pendingRows().forEach(function (r) { pm[r.i] = 1; });
      var pn = Object.keys(pm).length;
      $$('bd-kpi').innerHTML = [['Yayında belge', String(lv.length), 'sürümlü'], ['Taslak', String(DOCS.length - lv.length), 'yayınlanmadı'], ['Kabul bekleyen üye', pn + '<small> / 10</small>', 'en az bir belge'], ['Son yayın', lastPub, 'yeni sürüm']].map(function (k) {
        return '<div class="card kpi"><span class="l">' + k[0] + '</span><b class="tnum">' + k[1] + '</b><span class="sub">' + k[2] + '</span></div>';
      }).join('');
      $$('bd-pill').textContent = String(pendingRows().length);
      $$('bd-body').innerHTML = DOCS.map(function (d) {
        var on = d.st === 'on';
        return '<tr tabindex="0" data-id="' + d.id + '"><td><span class="bd-name"><i data-i="filetext"></i><span class="nm"><span>' + esc(d.n) + '</span>' + (d.kind === 'txt' ? ' <span class="badge soft">Dijital</span>' : '') + '</span></span></td>' +
          '<td>' + d.need.map(function (n) { return '<span class="badge soft" style="margin:0 4px 4px 0">' + n + '</span>'; }).join('') + '</td>' +
          '<td class="tnum">v' + d.v + '</td><td class="muted tnum">' + (d.date || '-') + '</td>' +
          '<td>' + (on ? '<span class="minibar"><span class="bar"><i style="width:' + okN(d) * 10 + '%"></i></span><span class="tnum">' + okN(d) + ' / 10</span></span>' : '<span class="muted">-</span>') + '</td>' +
          '<td>' + (on ? '<span class="badge">Yayında</span>' : '<span class="badge soft">Taslak</span>') + '</td></tr>';
      }).join('');
      $$('bd-count').textContent = lv.length + ' belge yayında, ' + (DOCS.length - lv.length) + ' taslak';
      var rows = [];
      if (fil === 'pend') rows = pendingRows(); else live().forEach(function (d) { M.forEach(function (n, i) { rows.push({ d: d, i: i, s: ACC[d.id][i] }); }); });
      if (fil === 'all') rows.sort(function (a, b) { return a.i - b.i || a.d.id - b.d.id; });
      $$('bd-acc').innerHTML = rows.map(function (r) {
        var b = r.s === 'ok' ? '<span class="badge ok">' + '<i data-i="check"></i>' + 'Kabul etti</span>' : r.s === 'old' ? '<span class="badge soft">Eski sürümü kabul etti (v' + (r.d.v - 1) + ')</span>' : '<span class="badge bad">Bekliyor</span>';
        return '<tr><td><span class="who"><span class="avatar sm">' + ini(M[r.i]) + '</span>' + M[r.i] + '</span></td><td>' + esc(r.d.n) + '</td><td class="tnum">v' + r.d.v + '</td><td>' + b + '</td></tr>';
      }).join('') || '<tr><td colspan="4" class="muted" style="padding:32px 0;text-align:center">Kabul bekleyen üye yok.</td></tr>';
      $$('bd-acc-count').textContent = rows.length + ' kayıt gösteriliyor';
      swap(view);
    }

    /* Çekmece */
    var sheet = $$('bd-sheet'), scrim = $$('bd-scrim'), opener = null;
    function needs() { return Array.prototype.slice.call($$('bd-need').querySelectorAll('input:checked')).map(function (i) { return i.value; }); }
    function renew() { return mode === 'version' && document.querySelector('input[name="bd-r"]:checked').value === 'yes'; }
    function valid() { return !!($$('bd-ad').value.trim() && (kind === 'txt' ? $$('bd-txt').value.trim().length >= 20 : fileInfo) && needs().length); }
    function setKind(k) { kind = k; $$('bd-kind').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === k)); }); $$('bd-txt-w').hidden = k !== 'txt'; $$('bd-file-w').hidden = k === 'txt'; }
    function sync() {
      $$('bd-show').disabled = !valid(); $$('bd-show').hidden = shown;
      $$('bd-pub').hidden = !shown; $$('bd-pub').disabled = !$$('bd-ok').checked;
      $$('bd-prev').hidden = !shown;
    }
    function invalidate() {
      if (!shown) return;
      shown = false; $$('bd-ok').checked = false; $$('bd-stale').hidden = false; sync();
    }
    function preview() {
      var n = needs(), cnt, sub;
      if (mode === 'version') {
        var pend = ACC[cur.id].filter(function (x) { return x !== 'ok'; }).length;
        cnt = renew() ? 10 : pend;
        sub = renew() ? 'Eski sürümü kabul etmiş üyeler de yeniden kabul eder.' : 'Yalnızca henüz kabul etmeyenler.';
      } else { cnt = 10; sub = 'Tüm aktif üyeler ilk kabulü verir.'; }
      var rez = n.indexOf('Rezervasyon') > -1 || n.indexOf('Yoklama') > -1;
      $$('bd-prev-l').innerHTML =
        '<li><span class="row-l"><span>Kabul etmesi gereken üye</span><b class="tnum">' + cnt + ' / 10</b></span><span class="ch">' + sub + '</span></li>' +
        '<li><span class="row-l"><span>Korunan kesin rezervasyon</span><b class="tnum">' + (rez ? '22' : '0') + '</b></span><span class="ch">' + (rez ? 'Bugünkü 3 seans. Mevcut rezervasyonlar iptal edilmez, üye bir sonraki işleminde kabul eder.' : 'Rezervasyonlar etkilenmez, yalnızca ' + n.join(' ve ').toLocaleLowerCase('tr') + ' sırasında kabul istenir.') + '</span></li>' +
        '<li><span class="row-l"><span>Önizleme geçerliliği</span><b class="tnum">14:35</b></span><span class="ch">Süre dolarsa etkiyi yeniden göster. Kabulü yönetici adına veremez, üye kendisi verir.</span></li>';
      shown = true; $$('bd-ok').checked = false; $$('bd-stale').hidden = true; sync();
    }
    function open(d, m) {
      opener = document.activeElement; cur = d || null; mode = m; shown = false; fileInfo = d && m === 'draft' ? d.file : null; setKind(d && d.kind === 'txt' ? 'txt' : 'file'); $$('bd-txt').value = d && d.txt ? d.txt : ''; $$('bd-kind').querySelectorAll('button').forEach(function (b) { b.disabled = m === 'version'; });
      $$('bd-title').textContent = m === 'new' ? 'Belge yükle' : d.n;
      $$('bd-sub').textContent = m === 'new' ? 'Yeni belge ilk sürüm olarak yayınlanır.' : m === 'draft' ? 'Taslak, henüz yayınlanmadı.' : 'Şu an v' + d.v + ' yayında. Yeni sürüm yüklersen geçmiş sürümler korunur.';
      $$('bd-hist-wrap').hidden = m !== 'version';
      $$('bd-hist').innerHTML = m === 'version' ? d.hist.map(function (h) { return '<li><span class="row-l"><b>v' + h[0] + '</b><span class="tnum muted">' + h[1] + '</span></span><span class="ch">' + h[2] + '</span></li>'; }).join('') : '';
      $$('bd-renew').hidden = m !== 'version';
      document.querySelector('input[name="bd-r"][value="yes"]').checked = true;
      $$('bd-ad').value = d ? d.n : ''; $$('bd-ad').readOnly = m === 'version'; $$('bd-ad-h').textContent = m === 'version' ? 'Yeni sürümde ad değişmez' : '';
      $$('bd-dosya').value = ''; $$('bd-file-info').textContent = fileInfo || '';
      $$('bd-need').querySelectorAll('input').forEach(function (i) { i.checked = !!d && d.need.indexOf(i.value) > -1; });
      $$('bd-err').hidden = true; $$('bd-stale').hidden = true; $$('bd-ok').checked = false;
      sync(); sheet.hidden = false; scrim.hidden = false; (m === 'version' ? $$('bd-dosya') : $$('bd-ad')).focus();
    }
    function close() { sheet.hidden = true; scrim.hidden = true; if (opener) opener.focus(); }
    function err(t) { $$('bd-err').hidden = !t; $$('bd-err').querySelector('span').textContent = t || ''; }
    $$('bd-dosya').addEventListener('change', function () {
      var f = this.files && this.files[0]; fileInfo = null; err('');
      if (f) {
        if (!/\.(pdf|txt)$/i.test(f.name)) err('Yalnızca PDF ya da düz metin (.txt) yüklenebilir.');
        else if (f.size > 2 * 1024 * 1024) err('Dosya 2 MiB sınırını aşıyor.');
        else {
          fileInfo = f.name + ' · ' + Math.max(1, Math.round(f.size / 1024)) + ' KB';
          if (!$$('bd-ad').value.trim()) { var b = f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '); $$('bd-ad').value = b.charAt(0).toLocaleUpperCase('tr') + b.slice(1); }
        }
      }
      $$('bd-file-info').textContent = fileInfo || '';
      invalidate(); sync();
    });
    $$('bd-form').addEventListener('input', function (e) { if (e.target.id !== 'bd-ok' && e.target.id !== 'bd-dosya') invalidate(); sync(); });
    $$('bd-form').addEventListener('change', function (e) { if (e.target.id !== 'bd-ok' && e.target.id !== 'bd-dosya') invalidate(); sync(); });
    $$('bd-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('bd-kind').addEventListener('click', function (e) { var b = e.target.closest('button[data-v]'); if (!b || b.disabled) return; setKind(b.getAttribute('data-v')); err(''); invalidate(); sync(); });
    $$('bd-show').addEventListener('click', function () { if (!$$('bd-show').disabled) preview(); });
    $$('bd-pub').addEventListener('click', function () {
      if ($$('bd-pub').disabled) return;
      var n = needs(), t = $$('bd-ad').value.trim(), msg;
      if (mode === 'version') {
        var rn = renew(); cur.v++; cur.date = '4 Kas'; cur.need = n; if (cur.kind === 'txt') cur.txt = $$('bd-txt').value.trim(); cur.hist.unshift([cur.v, '4 Kas 2026', rn ? 'Yeniden kabul istendi' : 'Yeniden kabul istenmedi']);
        if (rn) ACC[cur.id] = ACC[cur.id].map(function (x) { return x === 'ok' ? 'old' : x; });
        msg = cur.n + ' v' + cur.v + ' yayınlandı';
      } else if (mode === 'draft') {
        cur.n = t; cur.need = n; cur.kind = kind; cur.txt = kind === 'txt' ? $$('bd-txt').value.trim() : ''; cur.file = kind === 'txt' ? '' : cur.file; cur.st = 'on'; cur.date = '4 Kas'; cur.hist = [[1, '4 Kas 2026', 'İlk yayın']]; msg = t + ' yayınlandı';
      } else {
        var id = nextId++; DOCS.push({ id: id, n: t, v: 1, need: n, kind: kind, txt: kind === 'txt' ? $$('bd-txt').value.trim() : '', date: '4 Kas', st: 'on', hist: [[1, '4 Kas 2026', 'İlk yayın']] });
        ACC[id] = M.map(function () { return 'none'; }); msg = t + ' yayınlandı';
      }
      lastPub = '4 Kas'; if (SHARED.audit) SHARED.audit('Belgeler', 'Belge yayınlandı', t, 'ok', ''); close(); render(); toast(msg);
    });
    $$('bd-add').addEventListener('click', function () { open(null, 'new'); });
    $$('bd-x').addEventListener('click', close); $$('bd-cancel').addEventListener('click', close); scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });
    function rowOpen(e) {
      var tr = e.target.closest('tr[data-id]'); if (!tr) return;
      var d = DOCS.filter(function (x) { return x.id === +tr.getAttribute('data-id'); })[0]; open(d, d.st === 'on' ? 'version' : 'draft');
    }
    $$('bd-body').addEventListener('click', rowOpen);
    $$('bd-body').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rowOpen(e); } });
    view.querySelectorAll('[data-bt]').forEach(function (b) {
      b.addEventListener('click', function () {
        tab = b.getAttribute('data-bt');
        view.querySelectorAll('[data-bt]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        view.querySelectorAll('[data-bpanel]').forEach(function (p) { p.hidden = p.getAttribute('data-bpanel') !== tab; });
        $$('bd-filter').hidden = tab !== 'acc';
      });
    });
    $$('bd-filter').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return; fil = b.getAttribute('data-f');
      $$('bd-filter').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render();
    });
    SHARED.docsOf = function (name) { var i = M.indexOf(name); if (i < 0) return []; return live().map(function (d) { return { id: d.id, n: d.n, v: d.v, need: d.need, s: ACC[d.id][i], date: d.date, kind: d.kind, txt: d.txt }; }); };
    SHARED.docAccept = function (name, id) { var i = M.indexOf(name); if (i < 0 || !ACC[id]) return; ACC[id][i] = 'ok'; render(); };
    SHARED.pendingDocs = function (name, op) {
      var i = M.indexOf(name); if (i < 0) return [];
      return live().filter(function (d) { return d.need.indexOf(op) > -1 && ACC[d.id][i] !== 'ok'; }).map(function (d) { return d.n + ' v' + d.v; });
    };
    /* İçerik kataloğu: kod + kanal başına sürümlü metin (taslak, yayın, kaldırma, geçersiz kılma) */
    var CAT = [
      { code: 'instructor.agreement', n: 'Eğitmen anlaşması', ch: 'Uygulama', rev: 3, st: 'pub', txt: 'Eğitmen anlaşması. Ders başına ücret, iptal ve telafi kuralları Hakediş bölümündeki koşullarla birlikte geçerlidir. Stüdyo ödemeleri ay sonunda hakediş dökümüne göre yapar. Eğitmen, kendi derslerinde yoklamayı aynı gün içinde kapatmayı kabul eder.' },
      { code: 'member.event_terms', n: 'Etkinlik katılım onayı', ch: 'Uygulama', rev: 1, st: 'draft', txt: 'Etkinliğe katılarak, etkinlik sırasında çekilebilecek fotoğraf ve videoların stüdyo tarafından tanıtımda kullanılabileceğini, iptalin etkinlikten 48 saat öncesine kadar ücretsiz olduğunu kabul edersin.' },
      { code: 'member.privacy', n: 'Gizlilik bildirimi', ch: 'Uygulama ve e-posta', rev: 2, st: 'pub', txt: 'Kişisel verilerin yalnızca üyelik, rezervasyon ve ödeme işlemlerini yürütmek için işlenir. Verilerini istediğin zaman dışa aktarabilir ya da silinmesini isteyebilirsin.' }
    ];
    var CST = { pub: ['Yayında', 'badge'], draft: ['Taslak', 'badge soft'], ret: ['Kaldırıldı', 'badge soft'], inv: ['Geçersiz', 'badge bad'] };
    function catDraw() {
      $$('bd-cat').innerHTML = CAT.map(function (c) { var t = CST[c.st]; return '<tr tabindex="0" data-code="' + c.code + '"><td>' + esc(c.n) + '</td><td class="muted tnum">' + c.code + '</td><td>' + c.ch + '</td><td class="tnum">r' + c.rev + '</td><td><span class="' + t[1] + '">' + t[0] + '</span></td></tr>'; }).join('');
      $$('bd-cat-count').textContent = CAT.length + ' içerik, ' + CAT.filter(function (c) { return c.st === 'pub'; }).length + ' yayında';
      swap(view);
    }
    function catOpen(code) {
      var c = CAT.filter(function (x) { return x.code === code; })[0]; if (!c) return; catSel = c;
      var ro = c.st === 'inv' || c.st === 'ret';
      SHARED.dlg({ t: c.n + ' · r' + c.rev, b: '<p class="muted" style="margin-bottom:8px">' + esc(c.code) + ' · ' + esc(c.ch) + '</p><label class="label" for="bc-t">Metin</label><textarea class="input" id="bc-t" rows="7" style="height:auto;padding:8px 12px"' + (ro ? ' readonly' : '') + '>' + esc(c.txt) + '</textarea><p class="hint" style="margin-top:8px">' + (c.st === 'pub' ? 'Yayınlı metni değiştirmek yeni taslak revizyonu açar.' : c.st === 'draft' ? 'Taslak yayınlanınca üyeler bu metni okuyup kabul eder.' : 'Bu içerik kullanımda değil.') + '</p>', ok: ro ? '' : (c.st === 'pub' ? 'Yeni taslak kaydet' : 'Yayınla'), fn: function () {
        var v = $$('bc-t').value.trim(); if (v.length < 20) { toast('Metin en az 20 karakter olmalı'); return; }
        if (c.st === 'pub') { c.txt = v; c.rev++; c.st = 'draft'; act('Taslak kaydedildi', c); toast(c.n + ' taslağı r' + c.rev + ' kaydedildi'); }
        else { c.txt = v; c.st = 'pub'; act('Yayınlandı', c); toast(c.n + ' r' + c.rev + ' yayınlandı'); }
        catDraw();
      } });
      if (c.st === 'pub' || c.st === 'draft') {
        var f = $$('tm-dok').parentNode; Array.prototype.slice.call(f.querySelectorAll('.bc-x')).forEach(function (x) { x.remove(); });
        [['Kaldır', 'ret'], ['Geçersiz kıl', 'inv']].forEach(function (a) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'btn outline bc-x'; b.textContent = a[0];
          b.addEventListener('click', function () { b.parentNode.querySelectorAll('.bc-x').forEach(function (x) { x.remove(); }); $$('tm-dcancel').click(); c.st = a[1]; act(a[0], c); catDraw(); toast(c.n + (a[1] === 'ret' ? ' kaldırıldı' : ' geçersiz kılındı')); });
          f.insertBefore(b, $$('tm-dcancel'));
        });
      }
    }
    function act(a, c) { if (SHARED.audit) SHARED.audit('Belgeler', 'İçerik ' + a.toLocaleLowerCase('tr'), c.code + ' r' + c.rev, 'ok', ''); }
    $$('bd-cat').addEventListener('click', function (e) { var tr = e.target.closest('tr[data-code]'); if (tr) catOpen(tr.getAttribute('data-code')); });
    $$('bd-cat').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var tr = e.target.closest('tr[data-code]'); if (tr) { e.preventDefault(); catOpen(tr.getAttribute('data-code')); } } });
    var AGA = { 'Elif K.': 2, 'Mert A.': 3, 'Kaan S.': 2, 'Deniz Y.': 3 }, AGT = { 'Elif K.': '2 Eki', 'Mert A.': '14 Eki', 'Kaan S.': '3 Eyl', 'Deniz Y.': '20 Eki' };
    SHARED.agrAcc = function (c) {
      var k = SHARED.catGet('instructor.agreement'), pub = k && k.st === 'pub'; if (!pub) return { st: 'cfg', rev: 0 };
      var r = AGA[c]; if (!r) return { st: 'none', rev: k.rev }; return r === k.rev ? { st: 'ok', rev: k.rev, at: AGT[c] + ' 2026' } : { st: 'old', rev: k.rev, acc: r };
    };
    SHARED.agrAccept = function (c) { var k = SHARED.catGet('instructor.agreement'); if (!k || k.st !== 'pub') return; AGA[c] = k.rev; AGT[c] = '4 Kas'; if (SHARED.audit) SHARED.audit('Hakediş', 'Anlaşma metni kabul edildi', c + ' r' + k.rev, 'ok', '', 'Eğitmen', c); };
    SHARED.catGet = function (code) { var c = CAT.filter(function (x) { return x.code === code; })[0]; return c ? { n: c.n, st: c.st, rev: c.rev, txt: c.txt } : null; };
    /* Etkinlik köprüsü: adı Belgeler'de yayında olan belge için kabul durumu */
    SHARED.evDocState = function (name, docName) { var d = live().filter(function (x) { return x.n === docName && x.need.indexOf('Etkinlik kaydı') > -1; })[0], i = M.indexOf(name); if (!d || i < 0) return null; return ACC[d.id][i] === 'ok'; };
    render(); catDraw(); swap(sheet);
  })();

  
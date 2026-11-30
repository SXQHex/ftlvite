import { P, SHARED, emptyRow, swap, toast } from './kabuk.js';
(function () {
    P.archive = '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>';
    function V(d, note, ch) { return { d: d, note: note, ch: ch || [] }; }
    var PKS = [
      { id: 1, n: '8 derslik paket', t: 'c', ders: 8, gun: 90, fiyat: 1200, kap: ['Grup dersleri'], on: true, arc: false, act: 4, sold: 3, q: 'none', qn: 0, frz: true, frzd: 30, nv: 150, hist: [V('10 Eki', 'Dondurma izni açıldı', ['Dondurma: kapalı → en fazla 30 gün']), V('1 Eyl', 'İlk yayın')] },
      { id: 2, n: '12 derslik paket', t: 'c', ders: 12, gun: 90, fiyat: 1800, kap: ['Grup dersleri'], on: true, arc: false, act: 3, sold: 2, q: 'none', qn: 0, frz: true, frzd: 30, nv: 150, hist: [V('1 Eyl', 'İlk yayın')] },
      { id: 3, n: 'Aylık sınırsız', t: 't', ders: 0, gun: 30, fiyat: 1500, kap: ['Grup dersleri', 'Atölye ve etkinlik'], on: true, arc: false, act: 3, sold: 3, q: 'none', qn: 0, frz: true, frzd: 14, nv: 0, hist: [V('1 Eyl', 'İlk yayın')] },
      { id: 4, n: 'Deneme dersi', t: 'c', ders: 1, gun: 14, fiyat: 200, kap: ['Grup dersleri'], on: true, arc: false, act: 0, sold: 2, q: 'none', qn: 0, frz: false, frzd: 0, nv: 200, hist: [V('1 Eyl', 'İlk yayın')] },
      { id: 5, n: 'Özel ders, 4 seans', t: 'c', ders: 4, gun: 60, fiyat: 2400, kap: ['Özel ders'], on: false, arc: false, act: 0, sold: 0, q: 'week', qn: 1, frz: true, frzd: 30, nv: 600, hist: [V('1 Eyl', 'İlk yayın')] },
      { id: 6, n: 'Yaz 10 derslik', t: 'c', ders: 10, gun: 75, fiyat: 1400, kap: ['Grup dersleri'], on: false, arc: true, act: 0, sold: 0, q: 'none', qn: 0, frz: false, frzd: 0, nv: 140, hist: [V('1 Haz', 'İlk yayın')] }
    ];
    PKS.forEach(function (p) { p.ver = p.hist.length; p.hist.forEach(function (h, i) { h.v = p.hist.length - i; }); });
    var SALES = [
      { p: 1, u: 'Tolga Yıldız', d: '12 Eki', a: 1200, v: 2 }, { p: 1, u: 'Selin Aksoy', d: '1 Eki', a: 1200, v: 1 }, { p: 1, u: 'Kerem Zorlu', d: '1 Eki', a: 1200, v: 1 },
      { p: 2, u: 'Nehir Gür', d: '30 Eki', a: 1800, v: 1 }, { p: 2, u: 'Burak Kaya', d: '15 Eki', a: 1800, v: 1 }, { p: 2, u: 'Derya Sönmez', d: '5 Eki', a: 1800, v: 1 },
      { p: 3, u: 'Ece Mutlu', d: '2 Kas', a: 1500, v: 1 }, { p: 3, u: 'Cem Demir', d: '1 Kas', a: 1500, v: 1 }, { p: 3, u: 'Merve Tan', d: '1 Kas', a: 1500, v: 1 }
    ];
    var nextId = 7, fil = 'all', editing = null, kind = 'c', baseSig = '', stage = 1;
    var money = function (n) { return '₺' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    var $$ = function (id) { return document.getElementById(id); };
    var short = { 'Grup dersleri': 'Grup', 'Özel ders': 'Özel', 'Atölye ve etkinlik': 'Atölye' };
    var QN = { none: 'Yok', week: 'Haftalık', month: 'Aylık' };
    SHARED.pkgFreeze = function (name) { var p = PKS.filter(function (x) { return x.n === name; })[0]; return p ? { on: p.frz, max: p.frzd } : { on: true, max: 30 }; };
    SHARED.pkgNv = function (name) { var p = PKS.filter(function (x) { return x.n === name; })[0]; return p && p.t === 'c' ? p.nv : 0; };

    function status(p) { return p.arc ? 'arc' : p.on ? 'on' : 'off'; }
    function qTxt(p) { return p.q === 'none' ? '' : (p.q === 'week' ? 'Haftada' : 'Ayda') + ' en fazla ' + p.qn + ' ders'; }
    function kpis() {
      var live = PKS.filter(function (p) { return !p.arc; }), on = live.filter(function (p) { return p.on; });
      var sold = PKS.reduce(function (a, p) { return a + p.sold; }, 0);
      var rev = PKS.reduce(function (a, p) { return a + p.sold * p.fiyat; }, 0);
      var act = PKS.reduce(function (a, p) { return a + p.act; }, 0);
      function k(l, v, s) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum">' + v + '</b><span class="sub">' + s + '</span></div>'; }
      $$('pk-kpi').innerHTML = k('Satışta', on.length + '<small> / ' + live.length + '</small>', 'paket') +
        k('Son 30 gün satış', String(sold), 'adet paket') + k('Son 30 gün ciro', money(rev), 'brüt tutar') + k('Aktif hak sahibi', String(act), 'üye');
    }
    function syncUse() { PKS.forEach(function (p) { if (SHARED.pkgAct) p.act = SHARED.pkgAct(p.n); if (SHARED.finSold) p.sold = SHARED.finSold(p.n); }); }
    function render() {
      syncUse();
      var q = $$('pk-search').value.trim().toLocaleLowerCase('tr');
      var rows = PKS.filter(function (p) {
        return (fil === 'all' ? !p.arc : status(p) === fil) && p.n.toLocaleLowerCase('tr').indexOf(q) > -1;
      });
      $$('pk-body').innerHTML = rows.map(function (p) {
        var type = p.t === 'c' ? p.ders + ' ders' : 'Sınırsız ders';
        return '<tr tabindex="0" class="' + (p.arc ? 'arc' : '') + '" data-id="' + p.id + '"><td><span class="nm"><span>' + p.n + '</span><small>' + (p.t === 'c' ? 'Ders sayılı' : 'Süreli') + ' · v' + p.ver + (p.arc ? ' · Arşivde' : '') + (p.draft ? ' · Taslak var' : '') + '</small></span></td>' +
          '<td><span class="pk-sc">' + p.kap.map(function (c) { return '<span class="badge soft">' + short[c] + '</span>'; }).join('') + '</span></td>' +
          '<td class="tnum">' + type + '<span class="pk-sub-p">' + p.gun + ' gün' + (p.q !== 'none' ? ' · ' + qTxt(p) : '') + (p.frz ? '' : ' · Dondurma yok') + '</span></td>' +
          '<td class="r tnum">' + money(p.fiyat) + (p.t === 'c' ? '<span class="pk-sub-p">' + money(Math.round(p.fiyat / p.ders)) + ' / ders</span>' : '') + '</td>' +
          '<td class="r tnum">' + (p.act || '<span class="muted">-</span>') + '</td>' +
          '<td>' + (p.arc ? '<span class="badge soft">Arşiv</span>' : '<input type="checkbox" class="switch" role="switch" data-sw="' + p.id + '" aria-label="' + p.n + ' satışta"' + (p.on ? ' checked' : '') + '>') + '</td></tr>';
      }).join('') || emptyRow(6, 'paket');
      var live = PKS.filter(function (p) { return !p.arc; }).length;
      $$('pk-count').textContent = rows.length + ' paket gösteriliyor, ' + live + ' etkin paket';
      kpis();
    }

    /* Çekmece */
    var sheet = $$('pk-sheet'), scrim = $$('pk-scrim'), opener = null;
    function num(id) { return Math.round(+$$(id).value.replace(/\D/g, '')) || 0; }
    function checked() { return Array.prototype.slice.call($$('pk-kapsam').querySelectorAll('input:checked')).map(function (i) { return i.value; }); }
    function collect() { return { n: $$('pk-ad').value.trim(), t: kind, ders: kind === 'c' ? num('pk-ders') : 0, gun: num('pk-gun'), fiyat: num('pk-fiyat'), kap: checked(), on: $$('pk-on').checked, q: $$('pk-q').value, qn: $$('pk-q').value === 'none' ? 0 : num('pk-qn'), frz: $$('pk-frz').checked, frzd: $$('pk-frz').checked ? num('pk-frzd') : 0, nv: kind === 'c' ? num('pk-nv') : 0 }; }
    var COMM = ['t', 'ders', 'gun', 'fiyat', 'kap', 'q', 'qn', 'frz', 'frzd', 'nv'];
    function sigOf(d) { return [d.n, d.t, d.ders, d.gun, d.fiyat, d.kap.join('|'), d.on, d.q, d.qn, d.frz, d.frzd, d.nv].join('~'); }
    function sig() { return sigOf(collect()); }
    function diff(p, d) {
      var o = [];
      if (p.fiyat !== d.fiyat) o.push('Fiyat: ' + money(p.fiyat) + ' → ' + money(d.fiyat));
      if (p.t !== d.t) o.push('Tür: ' + (p.t === 'c' ? 'Ders sayılı' : 'Süreli') + ' → ' + (d.t === 'c' ? 'Ders sayılı' : 'Süreli'));
      if (p.ders !== d.ders) o.push('Ders sayısı: ' + (p.ders || 'Sınırsız') + ' → ' + (d.ders || 'Sınırsız'));
      if (p.gun !== d.gun) o.push('Geçerlilik: ' + p.gun + ' → ' + d.gun + ' gün');
      if (p.kap.join('|') !== d.kap.join('|')) o.push('Kapsam: ' + p.kap.map(function (c) { return short[c]; }).join(', ') + ' → ' + d.kap.map(function (c) { return short[c]; }).join(', '));
      if (p.q !== d.q || p.qn !== d.qn) o.push('Kullanım sınırı: ' + (qTxt(p) || 'yok') + ' → ' + (qTxt(d) || 'yok'));
      if (p.frz !== d.frz || p.frzd !== d.frzd) o.push('Dondurma: ' + (p.frz ? 'en fazla ' + p.frzd + ' gün' : 'kapalı') + ' → ' + (d.frz ? 'en fazla ' + d.frzd + ' gün' : 'kapalı'));
      if (p.nv !== d.nv) o.push('Negatif ders değeri: ' + money(p.nv) + ' → ' + money(d.nv));
      return o;
    }
    function commChanged() { if (!editing) return false; var d = collect(); return COMM.some(function (k) { return JSON.stringify(editing[k]) !== JSON.stringify(d[k]); }); }
    function setKind(k) {
      kind = k;
      $$('pk-tur').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-t') === k)); });
      $$('pk-f-ders').hidden = k !== 'c'; $$('pk-f-birim').hidden = k !== 'c'; $$('pk-f-nv').hidden = k !== 'c';
    }
    function problem() {
      var d = collect();
      if (!d.n) return ''; if (!(d.fiyat > 0) || !(d.gun > 0) || (d.t === 'c' && !(d.ders > 0))) return ''; if (!d.kap.length) return 'En az bir kapsam seç.';
      if (d.q !== 'none' && !(d.qn > 0)) return 'Kullanım sınırı için ders sayısını yaz.';
      if (d.frz && !(d.frzd > 0 && d.frzd <= 90)) return 'Dondurma süresi 1 ile 90 gün arasında olmalı.';
      if (d.t === 'c' && !(d.nv > 0)) return 'Negatif limit için ders değeri yaz.';
      return null;
    }
    function sync() {
      var pr = problem(), er = $$('pk-err');
      $$('pk-birim').value = kind === 'c' && num('pk-ders') ? money(Math.round(num('pk-fiyat') / num('pk-ders'))) : '-';
      $$('pk-qn-w').hidden = $$('pk-q').value === 'none'; $$('pk-frzd-w').hidden = !$$('pk-frz').checked;
      er.hidden = !pr; er.querySelector('span').textContent = pr || '';
      var ch = editing && sig() !== baseSig, cm = commChanged();
      $$('pk-save').textContent = !editing ? 'Paketi ekle' : cm ? 'Sürümü hazırla' : 'Değişiklikleri kaydet';
      $$('pk-save').disabled = pr !== null || (editing && !ch && !editing.draft);
    }
    function fill(d) {
      $$('pk-ad').value = d.n; setKind(d.t); $$('pk-ders').value = d.ders || '8'; $$('pk-gun').value = d.gun; $$('pk-fiyat').value = d.fiyat || '';
      $$('pk-kapsam').querySelectorAll('input').forEach(function (i) { i.checked = d.kap.indexOf(i.value) > -1; });
      $$('pk-on').checked = d.on; $$('pk-q').value = d.q; $$('pk-qn').value = d.qn || 1; $$('pk-frz').checked = d.frz; $$('pk-frzd').value = d.frzd || 30; $$('pk-nv').value = d.nv || '';
    }
    function view(st) {
      stage = st; $$('pk-form').hidden = st !== 1; $$('pk-pub').hidden = st !== 2; $$('pk-f1').hidden = st !== 1; $$('pk-f2').hidden = st !== 2;
      $$('pk-title').textContent = st === 2 ? 'Yeni sürümü yayınla' : (editing ? editing.n : 'Yeni paket');
      $$('pk-sub').textContent = st === 2 ? editing.n + ' · v' + editing.ver + ' → v' + (editing.ver + 1) : editing ? (editing.act ? editing.act + ' üyenin aktif hakkı var. Mevcut haklar değişmez.' : 'Henüz aktif hak sahibi yok.') : 'Üyelere satışta görünecek paketi tanımla.';
    }
    function verHtml(p) {
      return '<li><div class="row-l"><span><b>v' + p.ver + '</b> · yayında</span><span class="tnum muted">' + p.hist[0].d + '</span></div><span class="ch">' + esc(p.hist[0].note || '-') + '</span></li>' + p.hist.slice(1, 3).map(function (h) { return '<li><div class="row-l"><span>v' + h.v + '</span><span class="tnum muted">' + h.d + '</span></div><span class="ch">' + esc(h.note || '-') + (h.ch.length ? ': ' + esc(h.ch.join('; ')) : '') + '</span></li>'; }).join('');
    }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function salesHtml(p) {
      var l = SALES.filter(function (x) { return x.p === p.id; });
      return l.length ? l.map(function (x) { return '<li><div class="row-l"><span>' + esc(x.u) + '</span><span class="tnum">' + money(x.a) + '</span></div><span class="ch tnum">' + x.d + ' · v' + x.v + '</span></li>'; }).join('') : '<li><span class="ch">Bu pakette satış kaydı yok.</span></li>';
    }
    function openSheet(p) {
      opener = document.activeElement; editing = p || null;
      $$('pk-save').textContent = p ? 'Değişiklikleri kaydet' : 'Paketi ekle';
      fill(p ? (p.draft || p) : { n: '', t: 'c', ders: 8, gun: 90, fiyat: 0, kap: ['Grup dersleri'], on: true, q: 'none', qn: 0, frz: true, frzd: 30, nv: 0 });
      $$('pk-on').disabled = !!(p && p.arc);
      $$('pk-info').hidden = !p; $$('pk-arc').hidden = !p; $$('pk-hist').hidden = !p;
      $$('pk-draft').hidden = !(p && p.draft);
      if (p) { $$('pk-ver').innerHTML = verHtml(p); $$('pk-sales').innerHTML = salesHtml(p); }
      $$('pk-arc-t').textContent = p && p.arc ? 'Arşivden çıkar' : 'Arşivle';
      $$('pk-arc').style.color = p && p.arc ? 'var(--foreground)' : '';
      baseSig = p ? sigOf(p) : ''; view(1); sync();
      sheet.hidden = false; scrim.hidden = false; $$('pk-ad').focus();
    }
    function closeSheet() { sheet.hidden = true; scrim.hidden = true; if (opener) opener.focus(); }

    $$('pk-add').addEventListener('click', function () { openSheet(null); });
    $$('pk-x').addEventListener('click', closeSheet); $$('pk-cancel').addEventListener('click', closeSheet); scrim.addEventListener('click', closeSheet);
    $$('pk-form').addEventListener('input', sync); $$('pk-form').addEventListener('change', sync);
    $$('pk-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('pk-tur').addEventListener('click', function (e) { var b = e.target.closest('button[data-t]'); if (!b) return; setKind(b.getAttribute('data-t')); sync(); });
    $$('pk-draft-x').addEventListener('click', function () { editing.draft = null; fill(editing); $$('pk-draft').hidden = true; baseSig = sigOf(editing); sync(); render(); toast('Taslak silindi'); });
    $$('pk-save').addEventListener('click', function () {
      if ($$('pk-save').disabled || problem() !== null) return;
      var d = collect();
      if (!editing) { d.id = nextId++; d.arc = false; d.act = 0; d.sold = 0; d.ver = 1; d.hist = [{ v: 1, d: '4 Kas', note: 'İlk yayın', ch: [] }]; PKS.unshift(d); if (SHARED.audit) SHARED.audit('Paketler', 'Paket eklendi', d.n, 'ok', 'Yeni paket'); toast('Paket eklendi'); closeSheet(); render(); return; }
      if (commChanged()) { prepPub(d); view(2); return; }
      editing.n = d.n; editing.on = d.on; if (SHARED.audit) SHARED.audit('Paketler', 'Paket güncellendi', d.n, 'ok', ''); closeSheet(); render(); toast('Paket güncellendi');
    });
    /* Sürüm yayını: etki -> onay -> yayın */
    var pubD = null;
    function prepPub(d) {
      pubD = d; var ch = diff(editing, d), p = editing;
      $$('pk-pub-ch').innerHTML = ch.map(function (c) { return '<li><span class="ch" style="color:var(--foreground)">' + esc(c) + '</span></li>'; }).join('');
      var rows = [['Yeni sürüm', 'v' + p.ver + ' → v' + (p.ver + 1), 'Bundan sonraki satışlar v' + (p.ver + 1) + ' ile yapılır.'], ['Mevcut haklar', p.act + ' üye', p.act ? 'Eski sürümle (v' + p.ver + ') sürer, değişmez.' : 'Aktif hak yok, etkilenen üye yok.']];
      if (ch.some(function (c) { return c.indexOf('Dondurma') === 0; })) rows.push(['Dondurma', 'Yalnız yeni satışlar', 'Dondurulmuş ya da dondurma planlı haklar aynen kalır.']);
      if (ch.some(function (c) { return c.indexOf('Kullanım') === 0; })) rows.push(['Kullanım sınırı', 'Yeni haklarda', 'Mevcut haklarda eski sınır geçerli.']);
      if (ch.some(function (c) { return c.indexOf('Negatif') === 0; })) rows.push(['Negatif ders değeri', 'Yeni kullanımda', 'Kullanılmış negatif dersler eski değerle kalır.']);
      $$('pk-pub-eff').innerHTML = rows.map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + r[1] + '</b></span><span class="ch">' + r[2] + '</span></li>'; }).join('');
      $$('pk-pub-ok').checked = false; $$('pk-pub-note').value = ''; $$('pk-go').disabled = true;
    }
    $$('pk-pub-ok').addEventListener('change', function () { $$('pk-go').disabled = !$$('pk-pub-ok').checked; });
    $$('pk-back').addEventListener('click', function () { view(1); sync(); });
    $$('pk-draftsave').addEventListener('click', function () { editing.draft = pubD; closeSheet(); render(); toast('Taslak saklandı, satışta v' + editing.ver + ' sürüyor'); });
    $$('pk-go').addEventListener('click', function () {
      if ($$('pk-go').disabled) return; var p = editing, ch = diff(p, pubD);
      Object.assign(p, pubD, { on: pubD.on }); p.ver++; p.draft = null;
      p.hist.unshift({ v: p.ver, d: '4 Kas', note: $$('pk-pub-note').value.trim(), ch: ch });
      closeSheet(); render(); if (SHARED.audit) SHARED.audit('Paketler', 'Paket sürümü yayınlandı', p.n, 'ok', 'v' + p.ver); toast(p.n + ' v' + p.ver + ' yayınlandı');
    });

    /* Arşivle diyaloğu */
    var dlg = $$('pk-dlg'), dsc = $$('pk-dscrim');
    function closeDlg() { dlg.hidden = true; dsc.hidden = true; }
    $$('pk-arc').addEventListener('click', function () {
      if (!editing) return;
      if (editing.arc) { editing.arc = false; if (SHARED.audit) SHARED.audit('Paketler', 'Paket arşivden çıkarıldı', editing.n, 'ok', 'Satışa kapalı'); closeSheet(); render(); toast('Paket arşivden çıkarıldı, satışa kapalı'); return; }
      $$('pk-dlg-title').textContent = 'Paketi arşivle';
      $$('pk-dlg-sub').textContent = editing.n + ' satıştan kalkar' + (editing.act ? '. ' + editing.act + ' üyenin mevcut hakları sürer.' : '.');
      dlg.hidden = false; dsc.hidden = false; $$('pk-dlg-ok').focus();
    });
    $$('pk-dlg-cancel').addEventListener('click', closeDlg); dsc.addEventListener('click', closeDlg);
    $$('pk-dlg-ok').addEventListener('click', function () { editing.arc = true; editing.on = false; if (SHARED.audit) SHARED.audit('Paketler', 'Paket arşivlendi', editing.n, 'ok', ''); closeDlg(); closeSheet(); render(); toast('Paket arşivlendi'); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!dlg.hidden) closeDlg(); else if (!sheet.hidden) closeSheet();
    });

    /* Liste */
    $$('pk-body').addEventListener('click', function (e) {
      var sw = e.target.closest('[data-sw]');
      if (sw) {
        var p = PKS.filter(function (x) { return x.id === +sw.getAttribute('data-sw'); })[0];
        p.on = sw.checked; if (SHARED.audit) SHARED.audit('Paketler', p.on ? 'Satışa açıldı' : 'Satışa kapatıldı', p.n, 'ok', ''); render(); toast(p.on ? p.n + ' satışa açıldı' : p.n + ' satışa kapatıldı'); return;
      }
      var tr = e.target.closest('tr[data-id]'); if (!tr) return;
      openSheet(PKS.filter(function (x) { return x.id === +tr.getAttribute('data-id'); })[0]);
    });
    $$('pk-body').addEventListener('keydown', function (e) {
      if (e.target.closest('[data-sw]')) return;
      var tr = e.target.closest('tr[data-id]'); if (!tr || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); openSheet(PKS.filter(function (x) { return x.id === +tr.getAttribute('data-id'); })[0]);
    });
    $$('pk-search').addEventListener('input', render);
    $$('pk-filter').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return; fil = b.getAttribute('data-f');
      $$('pk-filter').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render();
    });
    render(); swap($$('pk-sheet')); swap(document.querySelector('[data-view="paketler"]'));
  })();

/* ---------- Gelen kutusu (kurgusal veri, Üyeler ve Finans ile tutarlı) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="gelen-kutusu"]');
    var IT = [
      { id: 11, kind: 'Uyarı', title: 'Otomasyon kısmen tamamlandı: Yaklaşan dersi olmayan üyeye mesaj', time: '08:02', read: false, todo: true, done: false,
        body: 'Segmentteki 2 üyeden 1\'ine e-posta kabul edildi. Kerem Zorlu için e-posta sağlayıcısı geçici olarak yanıt vermedi. İş durdu, başarılı satır tekrar gönderilmez. Son işlerden yeniden deneyebilirsin.',
        ctx: [['Otomasyon', 'Yaklaşan dersi olmayan üyeye mesaj'], ['İş durumu', 'Kısmen tamamlandı'], ['E-posta kabulü', '1 / 2'], ['Yeniden deneme', 'Kullanılabilir']], acts: [['Son işleri aç', '#otomasyon']] },
      { id: 8, kind: 'Talep', title: 'Selin Aksoy özel ders talebi gönderdi', time: '10:05', read: false, todo: true, done: false,
        body: 'Selin Aksoy Cum 6 Kasım 16:00 - 17:00 için Deniz Y. ile bire bir ders istiyor. Talep onaylanana kadar kesin rezervasyon değildir.',
        ctx: [['Üye', 'Selin Aksoy'], ['İstenen zaman', 'Cum 6 Kas, 16:00 - 17:00'], ['Eğitmen', 'Deniz Y.'], ['Hak', '8 derslik paket, 5 hak kaldı']], acts: [['Talepleri aç', '#talepler']] },
      { id: 1, kind: 'İptal', title: 'Onur Çelik rezervasyonunu iptal etti', time: '19:12', read: false, todo: false, done: false,
        body: 'Onur Çelik, Pzt 9 Kasım 14:30 Arjantin tango teknik dersindeki yerini iptal etti. Ders başlamadan 5 gün önce iptal edildiği için hakkı iade edildi. Seansta 1 yer boşaldı.',
        ctx: [['Üye', 'Onur Çelik'], ['Seans', 'Arjantin tango teknik, Çar 14:30'], ['Kontenjan', '8 / 12'], ['Hak', 'İade edildi, 2 hak kullanılabilir']], acts: [['Seansı aç', '#seans']] },
      { id: 2, kind: 'Mesaj', title: 'Merve Tan', time: '17:48', read: false, todo: true, done: false, reply: true, sent: '',
        body: 'Merhaba, bu hafta Salı 19:00 dersine 15 dakika geç katılacağım. Kapıyı açık bırakabilir misiniz?',
        ctx: [['Üye', 'Merve Tan'], ['Hak', 'Aylık sınırsız, 30 Kasım\'a kadar'], ['Sıradaki ders', 'Sal 19:00']], acts: [] },
      { id: 3, kind: 'Uyarı', title: 'Kerem Zorlu için açık borç', time: '09:00', read: false, todo: true, done: false,
        body: '8 derslik paketin ₺450 tutarındaki kalanı 1 Ekim\'den beri tahsil edilmedi. Üyenin 4 hakkı duruyor.',
        ctx: [['Üye', 'Kerem Zorlu'], ['Paket', '8 derslik paket'], ['Açık borç', '₺450'], ['Hak', '4 kaldı']], acts: [['Finansa git', '#finans']] },
      { id: 4, kind: 'Uyarı', title: 'Bachata orta dolu', time: 'Dün', read: false, todo: true, done: false,
        body: 'Cum 6 Kasım 19:00 Bachata orta seansı 12 / 12 doldu. Bekleme listesinde kimse yok. Kontenjanı artırmak ya da ikinci bir seans eklemek isteyebilirsin.',
        ctx: [['Seans', 'Bachata orta, Cum 19:00'], ['Salon', 'Salon B, oda sınırı 12'], ['Kontenjan', '12 / 12']], acts: [['Programı aç', '#program']] },
      { id: 5, kind: 'Uyarı', title: 'Onur Çelik\'in hakkı azaldı', time: 'Dün', read: true, todo: true, done: false,
        body: '8 derslik paketten 2 hak kaldı, 1 hak bir rezervasyona ayrılmış durumda. Hak bitince üye yeni rezervasyon yapamaz.',
        ctx: [['Üye', 'Onur Çelik'], ['Paket', '8 derslik paket, 20 Aralık\'a kadar'], ['Kullanılabilir', '2 hak']], acts: [['Üyelere git', '#uyeler']] },
      { id: 6, kind: 'Bilgi', title: 'Ece Mutlu daveti kabul etti', time: '2 Kas', read: true, todo: false, done: false,
        body: 'Ece Mutlu davetini kabul etti ve profilini tamamladı. Üye aktif, aylık sınırsız hakkı 15 Kasım\'da başlayacak.',
        ctx: [['Üye', 'Ece Mutlu'], ['Durum', 'Aktif'], ['Aktif üye', '10 / 250']], acts: [['Üyelere git', '#uyeler']] },
      { id: 7, kind: 'Bilgi', title: 'Cuma Salsa orta seansı iptal edildi', time: '30 Eki', read: true, todo: false, done: false,
        body: 'Cum 6 Kasım 18:00 Salsa orta seansı iptal edildi. Rezervasyonu olan üye yoktu, bildirim gönderilmedi.',
        ctx: [['Seans', 'Salsa orta, Cum 18:00'], ['Etkilenen üye', '0']], acts: [['Programı aç', '#program']] },
      { id: 9, kind: 'Bilgi', title: 'Yer teklifi kabul edildi: Cem Demir', time: '3 Kas', read: true, todo: false, done: false,
        body: 'Tolga Yıldız\'ın bıraktığı yer bekleme listesinden verildi. Emre Vural\'ın teklifi süresi doldu, Alp Demir reddetti, Cem Demir 3 Kasım 10:52\'de kabul etti.',
        ctx: [['Seans', 'Arjantin tango teknik, Çar 14:30'], ['Kategori', 'Erkek, 3 / 3'], ['Teklif sırası', 'Emre V., Alp D., Cem D.']], acts: [['Seansı aç', '#seans']] },
      { id: 10, kind: 'Uyarı', title: 'Bekleme listesinde teklif verilemeyen üye', time: '3 Kas', read: true, todo: true, done: false,
        body: 'Kerem Zorlu tango seansında sırada ama açık borcu var. Borç kapanana kadar teklif verilmez, yer açılınca sıradaki uygun üyeye geçilir.',
        ctx: [['Üye', 'Kerem Zorlu'], ['Sıra', '1. sıra'], ['Açık borç', '₺450']], acts: [['Finansa git', '#finans'], ['Seansı aç', '#seans']] }
    ];
    var fil = 'all', sel = 1, chk = {}, lastChk = null, shown = [], undo = null, undoT = null;
    function byId(id) { return IT.filter(function (x) { return x.id === id; })[0]; }
    function unread() { return IT.filter(function (x) { return !x.read && !x.arch; }).length; }
    function nSel() { return Object.keys(chk).length; }
    function counts() {
      var n = unread(), c = document.querySelector('[data-route="gelen-kutusu"] .count');
      if (c) { c.textContent = n; c.hidden = !n; }
    }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function list() {
      var q = $$('ib-search').value.trim().toLocaleLowerCase('tr');
      var rows = IT.filter(function (x) {
        return (fil === 'arch' ? !!x.arch : !x.arch && (fil === 'all' || (fil === 'unread' && !x.read) || (fil === 'todo' && x.todo && !x.done))) && (x.title + ' ' + x.body).toLocaleLowerCase('tr').indexOf(q) > -1;
      });
      shown = rows.map(function (x) { return x.id; });
      Object.keys(chk).forEach(function (k) { if (shown.indexOf(+k) < 0) delete chk[k]; });
      $$('ib-rows').innerHTML = rows.map(function (x) {
        var pv = x.reply ? x.body : x.body.split('. ')[0].replace(/\.$/, '');
        return '<div class="ib-item' + (chk[x.id] ? ' sel' : '') + '"><label class="ib-chk"><input type="checkbox" data-ck="' + x.id + '"' + (chk[x.id] ? ' checked' : '') + ' aria-label="' + esc(x.title) + ' iletisini seç"></label><button type="button" class="ib-row ' + (x.read ? 'read' : '') + '" data-id="' + x.id + '" aria-selected="' + (sel === x.id) + '"><span class="ib-dot" aria-hidden="true"></span>' +
          '<span><span class="ib-t">' + esc(x.title) + (x.read ? '' : '<span class="sr-only"> (okunmadı)</span>') + '</span><span class="ib-p">' + esc(pv) + '</span></span>' +
          '<span class="ib-meta"><span class="tnum">' + x.time + '</span>' + (x.todo && !x.done ? '<span class="badge">İşlem bekliyor</span>' : x.done ? '<span class="badge soft">Tamamlandı</span>' : '<span class="badge soft">' + x.kind + '</span>') + '</span></button></div>';
      }).join('') || (fil === 'arch' ? '<div class="state" role="status"><span class="st-i">' + ic('package') + '</span><h3>Arşivde ileti yok</h3><p>Arşivlediğin iletiler burada durur, silinmez.</p></div>' : fil === 'all' && !q ? '<div class="state" role="status"><span class="st-i">' + ic('check') + '</span><h3>Gelen kutusu boş</h3><p>Yeni mesaj ya da işlem gerektiren uyarı gelince burada görünür.</p></div>' : emptyRow(1, 'ileti').replace(/^<tr[^>]*><td[^>]*>/, '').replace(/<\/td><\/tr>$/, ''));
      $$('ib-count').textContent = rows.length + (fil === 'arch' ? ' arşivli ileti' : ' ileti gösteriliyor, ' + unread() + ' okunmamış');
      var n = nSel(); $$('ib-sa').checked = n > 0 && n === shown.length; $$('ib-sa').indeterminate = n > 0 && n < shown.length; $$('ib-sa').disabled = !shown.length;
      $$('ib-bt').textContent = n ? n + ' seçili' : 'Tümünü seç'; $$('ib-bulk').hidden = !n; $$('ib-bk-arch').textContent = fil === 'arch' ? 'Arşivden çıkar' : 'Arşivle';
      counts();
    }
    function detail() {
      var x = byId(sel), d = $$('ib-detail');
      if (!x) { d.innerHTML = '<div class="card-c muted" style="padding:32px 20px;text-align:center">Okumak için bir ileti seç.</div>'; return; }
      var badges = '<span class="badge soft">' + x.kind + '</span>' + (x.todo ? (x.done ? '<span class="badge ok"><i data-i="check"></i>Tamamlandı</span>' : '<span class="badge">İşlem bekliyor</span>') : '');
      d.innerHTML = '<div class="card-h"><button type="button" class="back ib-back" id="ib-back"><i data-i="arrowleft"></i>Gelen kutusu</button><h2>' + esc(x.title) + '</h2><p class="tnum">' + x.time + '</p><div class="badges">' + badges + '</div></div>' +
        '<div class="card-c ib-body"><p class="ib-text ' + (x.reply ? 'ib-quote' : '') + '">' + esc(x.body) + '</p>' +
        '<dl class="kv" style="margin:0;grid-template-columns:7rem 1fr">' + x.ctx.map(function (c) { return '<dt>' + c[0] + '</dt><dd>' + esc(c[1]) + '</dd>'; }).join('') + '</dl>' +
        (x.reply ? (x.sent ? '<div class="ib-sent"><i data-i="check"></i><div><b style="font-weight:500">Yanıtladın</b><p class="muted">' + esc(x.sent) + '</p></div></div>' :
          '<div class="field"><label class="label" for="ib-reply">Yanıt<span class="hint">Üyeye e-postayla gider</span></label><textarea class="input" id="ib-reply" rows="3" placeholder="Yanıtını yaz"></textarea></div>') : '') + '</div>' +
        '<div class="card-f"><div style="display:flex;gap:8px;flex-wrap:wrap">' + x.acts.map(function (a) { return '<a class="btn outline sm" href="' + a[1] + '">' + a[0] + '</a>'; }).join('') +
        (x.corr && x.corr.st === 'wait' ? '<button type="button" class="btn sm" id="ib-cok">Talebi kabul et</button><button type="button" class="btn outline sm" id="ib-cno">Reddet</button>' : '') +
        (x.todo && !x.done && !x.reply && !(x.corr && x.corr.st === 'wait') ? '<button type="button" class="btn sm" id="ib-done">İşlem tamamlandı</button>' : '') +
        (x.reply && !x.sent ? '<button type="button" class="btn sm" id="ib-send" disabled>Yanıtla</button>' : '') + '</div>' +
        '<div style="display:flex;gap:4px;flex-wrap:wrap"><button type="button" class="btn ghost sm" id="ib-unread">' + (x.read ? 'Okunmadı yap' : 'Okundu yap') + '</button><button type="button" class="btn ghost sm" id="ib-arch">' + (x.arch ? 'Arşivden çıkar' : 'Arşivle') + '</button><button type="button" class="btn ghost sm" id="ib-del">Sil</button></div></div>';
      swap(d);
    }
    function open(id, narrow) {
      sel = id; var x = byId(id); x.read = true; list(); detail();
      if (narrow) { view.classList.add('ib-open'); window.scrollTo(0, 0); }
    }
    function undoShow(msg, fn) { undo = fn; $$('ib-undo-t').textContent = msg; $$('ib-undo').hidden = false; clearTimeout(undoT); undoT = setTimeout(function () { undo = null; $$('ib-undo').hidden = true; }, 7000); }
    $$('ib-undo-b').addEventListener('click', function () { if (undo) undo(); undo = null; $$('ib-undo').hidden = true; clearTimeout(undoT); list(); detail(); toast('İşlem geri alındı'); });
    function act(ids, kind) {
      var xs = ids.map(byId).filter(Boolean), prev = xs.map(function (x) { return { x: x, read: x.read, arch: x.arch }; }), pend = xs.filter(function (x) { return x.todo && !x.done; }).length;
      if (kind === 'read' || kind === 'unread') { xs.forEach(function (x) { x.read = kind === 'read'; }); toast(xs.length + ' ileti ' + (kind === 'read' ? 'okundu' : 'okunmadı') + ' yapıldı'); }
      else if (kind === 'arch') { var to = fil !== 'arch'; xs.forEach(function (x) { x.arch = to; if (to) x.read = true; }); undoShow(xs.length + ' ileti ' + (to ? 'arşivlendi' : 'arşivden çıkarıldı') + (to && pend ? ', ' + pend + ' tanesinde işlem bekliyor' : ''), function () { prev.forEach(function (p) { p.x.arch = p.arch; p.x.read = p.read; }); }); }
      else if (kind === 'del') { var idx = xs.map(function (x) { return IT.indexOf(x); }); IT = IT.filter(function (x) { return xs.indexOf(x) < 0; }); undoShow(xs.length + ' ileti silindi' + (pend ? ', ' + pend + ' tanesinde işlem bekliyordu' : ''), function () { xs.forEach(function (x, i) { IT.splice(Math.min(idx[i], IT.length), 0, x); }); }); }
      chk = {}; if (xs.some(function (x) { return x.id === sel && (kind === 'del' || (kind === 'arch' && ((fil === 'arch') !== !!x.arch))); })) sel = null; list(); detail();
    }
    $$('ib-sa').addEventListener('change', function () { chk = {}; if (this.checked) shown.forEach(function (id) { chk[id] = 1; }); list(); });
    $$('ib-bulk').addEventListener('click', function (e) { var b = e.target.closest('[data-bk]'); if (b) act(Object.keys(chk).map(Number), b.getAttribute('data-bk')); });
    $$('ib-rows').addEventListener('change', function (e) {
      var c = e.target.closest('[data-ck]'); if (!c) return; var id = +c.getAttribute('data-ck');
      if (window.__ibShift && lastChk != null && shown.indexOf(lastChk) > -1) { var a = shown.indexOf(lastChk), z = shown.indexOf(id), lo = Math.min(a, z), hi = Math.max(a, z); for (var i = lo; i <= hi; i++) { if (c.checked) chk[shown[i]] = 1; else delete chk[shown[i]]; } }
      else if (c.checked) chk[id] = 1; else delete chk[id];
      lastChk = id; list();
      var f = $$('ib-rows').querySelector('[data-ck="' + id + '"]'); if (f) f.focus();
    });
    $$('ib-rows').addEventListener('click', function (e) { window.__ibShift = e.shiftKey; });
    $$('ib-rows').addEventListener('click', function (e) {
      var r = e.target.closest('.ib-row'); if (r) open(+r.getAttribute('data-id'), window.matchMedia('(max-width: 1180px)').matches);
    });
    $$('ib-detail').addEventListener('click', function (e) {
      var x = byId(sel); if (!x) return;
      if (e.target.closest('#ib-back')) { view.classList.remove('ib-open'); return; }
      if (e.target.closest('#ib-done')) { x.done = true; list(); detail(); toast('İşlem tamamlandı olarak işaretlendi'); }
      if (e.target.closest('#ib-cok')) { x.corr.st = 'ok'; x.done = true; x.ctx = x.ctx.concat([['Karar', 'Kabul edildi. Yoklamayı Seans detayından düzelt.']]); CORR[x.corr.sn] = { st: 'ok', why: '' }; if (SHARED.audit) SHARED.audit('Yoklama', 'Düzeltme talebi kabul edildi', x.corr.sn, 'ok', 'Elif K.'); list(); detail(); toast('Talep kabul edildi, eğitmene bildirildi'); return; }
      if (e.target.closest('#ib-cno')) { SHARED.dlg({ t: 'Düzeltme talebi reddedilsin mi?', b: '<div class="field"><label class="label" for="ib-cw">Gerekçe<span class="hint">Zorunlu, eğitmene gösterilir</span></label><textarea class="input" id="ib-cw" rows="3" style="height:auto;padding:8px 12px"></textarea></div>', ok: 'Reddet', dis: true, fn: function () { var w = $$('ib-cw').value.trim(); x.corr.st = 'no'; x.done = true; x.ctx = x.ctx.concat([['Karar', 'Reddedildi: ' + w]]); CORR[x.corr.sn] = { st: 'no', why: w }; if (SHARED.audit) SHARED.audit('Yoklama', 'Düzeltme talebi reddedildi', x.corr.sn, 'ok', w); list(); detail(); toast('Talep reddedildi, eğitmene bildirildi'); } }); return; }
      if (e.target.closest('#ib-send')) { var t = $$('ib-reply').value.trim(); if (!t) return; x.sent = t; x.done = true; list(); detail(); toast('Yanıt gönderildi, ' + x.title); }
      if (e.target.closest('#ib-arch')) { act([x.id], 'arch'); return; }
      if (e.target.closest('#ib-del')) { act([x.id], 'del'); return; }
      if (e.target.closest('#ib-unread')) { x.read = !x.read; list(); detail(); toast(x.read ? 'Okundu olarak işaretlendi' : 'Okunmadı olarak işaretlendi'); }
    });
    $$('tm-dlg').addEventListener('input', function (e) { if (e.target.id === 'ib-cw') $$('tm-dok').disabled = e.target.value.trim().length < 4; });
    $$('ib-detail').addEventListener('input', function (e) { if (e.target.id === 'ib-reply') $$('ib-send').disabled = !e.target.value.trim(); });
    $$('ib-all').addEventListener('click', function () { IT.forEach(function (x) { if (!x.arch) x.read = true; }); list(); detail(); toast('Tüm iletiler okundu olarak işaretlendi'); });
    $$('ib-search').addEventListener('input', list);
    $$('ib-filter').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return; fil = b.getAttribute('data-f');
      $$('ib-filter').querySelectorAll('button').forEach(function (z) { z.setAttribute('aria-pressed', String(z === b)); }); list();
    });
    window.addEventListener('hashchange', function () { if (location.hash !== '#gelen-kutusu') view.classList.remove('ib-open'); });
    SHARED.ibAdd = function (o) { var id = IT.reduce(function (m, x) { return Math.max(m, x.id); }, 0) + 1; IT.unshift({ id: id, kind: o.kind || 'Talep', title: o.title, time: '14:20', read: false, todo: true, done: false, body: o.body, ctx: o.ctx || [], acts: o.acts || [], corr: o.corr || null }); list(); if (sel) detail(); return id; };
    var CORR = {}; SHARED.corrOf = function (sn) { return CORR[sn] || null; }; SHARED.corrClear = function (sn) { delete CORR[sn]; };
    SHARED.ibDone = function (id) { var x = byId(id); if (x) { x.done = true; x.read = true; list(); detail(); } };
    byId(sel).read = true; list(); detail(); swap(view);
  })();

  
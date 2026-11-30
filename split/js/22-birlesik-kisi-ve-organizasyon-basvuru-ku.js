/* ---------- Birleşik kişi ve organizasyon başvuru kutusu (C2). Kurgusal veri ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="merkezler"]');
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function CE() { return SHARED.centers(); }
    function cn(id) { var c = CE().filter(function (x) { return x.id === id; })[0]; return c ? c.n : '-'; }
    function aud(a, o, d) { if (SHARED.audit) SHARED.audit('Kişiler', a, o, 'ok', d || ''); }
    var ACTC = 0, q = '', VAL = null, deny = '';
    var PPL = [
      { no: 'AB-10041', n: 'Selin Aksoy', mail: 'selin.aksoy@ornek.test', tel: '+90 532 000 00 02', src: 'Web formu', cons: 'Kayıt ve katılım şartları v3, 12 Eki', rec: [{ c: 1, st: 'Üye', d: '2 Haz 2026' }, { c: 2, st: 'Aday', d: '20 Eki 2026' }], hist: [['2 Haz 2026', 1, 'Üye oldu, katılım şartları v2 kabul edildi'], ['20 Eki 2026', 2, 'Aday olarak eklendi (Instagram)'], ['12 Eki 2026', 1, 'Katılım şartları v3 yeniden kabul edildi']] },
      { no: 'AB-10042', n: 'Kerem Zorlu', mail: 'kerem.zorlu@ornek.test', tel: '+90 532 000 00 07', src: 'Tavsiye', cons: 'Kayıt ve katılım şartları v3, 14 Eki', rec: [{ c: 1, st: 'Üye', d: '9 Mar 2026' }], hist: [['9 Mar 2026', 1, 'Üye oldu']] },
      { no: 'AB-10043', n: 'Deniz Yalçın', mail: 'deniz.yalcin@ornek.test', tel: '+90 533 000 00 11', src: 'Web formu', cons: 'Kayıt ve katılım şartları v3, 3 Kas', rec: [{ c: 2, st: 'Üye', d: '14 Nis 2026' }, { c: 3, st: 'Üye', d: '1 Eyl 2026' }], hist: [['14 Nis 2026', 2, 'Üye oldu'], ['1 Eyl 2026', 3, 'İkinci merkezde üye oldu, aynı kişi kaydı kullanıldı']] },
      { no: 'AB-10044', n: 'Ece Mutlu', mail: 'ece.mutlu@ornek.test', tel: '+90 532 000 00 15', src: 'Instagram', cons: 'Kayıt ve katılım şartları v3, 20 Eki', rec: [{ c: 1, st: 'Üye', d: '22 Haz 2026' }], hist: [['22 Haz 2026', 1, 'Üye oldu']] },
      { no: 'AB-10045', n: 'Burak Kaya', mail: 'burak.kaya@ornek.test', tel: '+90 534 000 00 21', src: 'Yoldan geçen', cons: '-', rec: [{ c: 3, st: 'Aday', d: '2 Kas 2026' }], hist: [['2 Kas 2026', 3, 'Aday olarak eklendi']] },
      { no: 'AB-10047', n: 'Onur Çelik', mail: 'onur.celik@ornek.test', tel: '+90 535 000 00 33', src: 'Tavsiye', cons: 'Kayıt ve katılım şartları v3, 5 Kas', rec: [{ c: 2, st: 'Üye', d: '5 Kas 2026' }], hist: [['5 Kas 2026', 2, 'Üye oldu']] },
      { no: 'AB-10051', n: 'Selin Aksoy', mail: 's.aksoy@ornek.test', tel: '+90 532 000 00 02', src: 'Instagram', cons: '-', rec: [{ c: 2, st: 'Aday', d: '3 Kas 2026' }, { c: 3, st: 'Aday', d: '3 Kas 2026' }], hist: [['3 Kas 2026', 2, 'Aday olarak eklendi'], ['3 Kas 2026', 3, 'Aday olarak eklendi']] }
    ];
    var MG = [{ id: 1, a: 'AB-10041', b: 'AB-10051', why: 'Aynı telefon numarası', appr: {}, st: 'open', keep: 'AB-10041' }];
    var APPS = [
      { id: 1, n: 'Gamze Işık', ct: 'gamze.isik@ornek.test · +90 536 000 00 41', int: 'Bachata', src: 'Organizasyon formu', at: '3 Kas 10:12', cons: 'Başvuru onayı v2', c: 0, st: 'new', hint: '' },
      { id: 2, n: 'Tuna Öz', ct: 'tuna.oz@ornek.test · +90 537 000 00 52', int: 'Pilates', src: 'Organizasyon formu', at: '3 Kas 16:40', cons: 'Başvuru onayı v2', c: 0, st: 'new', hint: '' },
      { id: 3, n: 'Selin A.', ct: '+90 532 000 00 02', int: 'Salsa', src: 'Organizasyon formu', at: '4 Kas 08:05', cons: 'Başvuru onayı v2', c: 0, st: 'new', hint: 'Aynı telefon AB-10041 kişisinde var. Öneri, otomatik birleşmez.' },
      { id: 4, n: 'Haluk Er', ct: 'haluk.er@ornek.test', int: 'Arjantin tango', src: 'Organizasyon formu', at: '2 Kas 12:30', cons: 'Başvuru onayı v2', c: 3, st: 'asg', hint: '' }
    ];
    function recs(p) { return ACTC ? p.rec.filter(function (r) { return r.c === ACTC; }) : p.rec; }
    function seen() { return PPL.filter(function (p) { return !ACTC || p.rec.some(function (r) { return r.c === ACTC; }); }).filter(function (p) { var t = (p.no + ' ' + p.n + ' ' + p.mail + ' ' + p.tel).toLocaleLowerCase('tr'); return !q || t.indexOf(q.toLocaleLowerCase('tr')) > -1; }); }
    function badges(p) { return recs(p).map(function (r) { return '<span class="badge' + (r.st === 'Üye' ? '' : ' soft') + '" style="margin:0 4px 4px 0">' + esc(cn(r.c)) + ' · ' + r.st + '</span>'; }).join('') + (ACTC && p.rec.length > recs(p).length ? '<span class="muted" style="font-size:12px">+' + (p.rec.length - recs(p).length) + ' merkez görünmez</span>' : ''); }
    function pOf(no) { return PPL.filter(function (p) { return p.no === no; })[0]; }
    function involved(m) { var o = {}; pOf(m.a).rec.concat(pOf(m.b).rec).forEach(function (r) { o[r.c] = 1; }); return Object.keys(o).map(Number); }
    function actSel(k) { return '<select class="select" id="mc-act-' + k + '" aria-label="Görüntüleyen rol" style="width:21rem;max-width:100%;height:32px"><option value="0"' + (ACTC === 0 ? ' selected' : '') + '>Organizasyon yöneticisi (Mehmet K.)</option>' + CE().filter(function (c) { return c.on; }).map(function (c) { return '<option value="' + c.id + '"' + (ACTC === c.id ? ' selected' : '') + '>' + esc(c.n) + ' yöneticisi</option>'; }).join('') + '</select>'; }
    function mgR() {
      var open = MG.filter(function (m) { return m.st === 'open' && (!ACTC || involved(m).indexOf(ACTC) > -1); });
      return open.map(function (m) {
        var inv = involved(m), all = inv.every(function (c) { return m.appr[c]; }), a = pOf(m.a), b = pOf(m.b);
        return '<div class="card"><div class="card-h"><h2>Olası kopya kişi</h2><p>' + esc(a.n) + ' (' + a.no + ') ve ' + esc(b.n) + ' (' + b.no + '): ' + esc(m.why) + '. Birleşim için ilgili her merkezin yöneticisi onaylamalı.</p></div><div class="card-c"><ul class="aff">' +
          inv.map(function (c) { return '<li><span class="row-l"><span>' + esc(cn(c)) + '</span><b>' + (m.appr[c] ? 'Onayladı' : 'Onay bekliyor') + '</b></span>' + (m.appr[c] ? '' : '<span class="ch">' + esc(SHARED.centerMgr(c).join(', ')) + ' onaylar.</span>') + '</li>'; }).join('') + '</ul>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="btn outline sm" data-mgv="' + m.id + '">İncele</button>' +
          (ACTC && inv.indexOf(ACTC) > -1 && !m.appr[ACTC] ? '<button type="button" class="btn sm" data-mga="' + m.id + '">' + esc(cn(ACTC)) + ' adına onayla</button>' : '') +
          (!ACTC ? '<button type="button" class="btn sm" data-mgo="' + m.id + '"' + (all ? '' : ' disabled title="Önce tüm merkezler onaylamalı"') + '>Birleştir</button>' : '') +
          '<button type="button" class="btn ghost sm" data-mgn="' + m.id + '">Kopya değil</button></div></div></div>';
      }).join('');
    }
    function pplR() {
      $$('mc-ppl').innerHTML = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="muted" style="font-size:13px">Bakış açısı</span>' + actSel('p') + '</div>' +
        '<p class="note" style="margin:0"><i data-i="lock"></i><span>Tek kişi kaydı organizasyonda tutulur, Abone No değişmez. Hak, ödeme ve borç kendi merkezinde kalır, merkezler arası taşınmaz. Merkez yöneticisi yalnızca kendi merkezinde kaydı olan kişileri görür. İletişim bilgisini yalnızca kişinin kendisi düzenler.</span></p>' + mgR() +
        '<div class="card"><div class="toolbar"><div style="margin-right:auto"><h2>Kişiler</h2><p class="muted" style="font-size:13px" id="mc-pc"></p></div><div class="searchbox"><i data-i="search"></i><input class="input" id="mc-pq" placeholder="Ad, Abone No ya da telefon" aria-label="Kişi ara" value="' + esc(q) + '"></div></div>' +
        '<div class="table-wrap" style="padding:0 20px 4px"><table class="list" style="min-width:44rem"><thead><tr><th>Abone No</th><th>Kişi</th><th>Merkezler</th><th>Kaynak</th></tr></thead><tbody id="mc-pb"></tbody></table></div><div class="card-f"><span class="status">Satıra tıklayarak kaynak ve onay geçmişini aç.</span></div></div>';
      swap($$('mc-ppl')); pRows();
    }
    function pRows() {
      var l = seen(), d = '';
      if (ACTC && q && !l.length) { var hid = PPL.filter(function (p) { return p.no.toLocaleLowerCase('tr') === q.trim().toLocaleLowerCase('tr'); })[0]; if (hid) d = '<tr><td colspan="4"><div style="padding:16px"><b style="font-weight:500">Bu kişi için merkezinde kayıt yok</b><p class="muted" style="margin:4px 0 0">Başka bir merkeze ait kişi bilgisi gösterilmez. Gerekirse organizasyon yöneticisinden iste.</p></div></td></tr>'; }
      $$('mc-pc').textContent = l.length + ' kişi' + (ACTC ? ', ' + cn(ACTC) : ', tüm organizasyon');
      $$('mc-pb').innerHTML = d || l.map(function (p) { return '<tr tabindex="0" data-pn="' + p.no + '"><td class="tnum">' + p.no + '</td><td><b style="font-weight:500">' + esc(p.n) + '</b><br><span class="muted" style="font-size:12px">' + esc(p.mail) + '</span></td><td>' + badges(p) + '</td><td class="muted">' + esc(p.src) + '</td></tr>'; }).join('') || '<tr><td colspan="4"><div style="padding:16px" class="muted">Kişi bulunamadı.</div></td></tr>';
    }
    function detail(no) {
      var p = pOf(no); if (!p) return;
      if (ACTC && !p.rec.some(function (r) { return r.c === ACTC; })) { SHARED.dlg({ t: 'Erişim yok', b: '<p class="muted">Bu kişinin ' + esc(cn(ACTC)) + ' merkezinde kaydı yok. Başka merkezin kişi bilgisi gösterilmez.</p>' }); return; }
      var h = p.hist.filter(function (x) { return !ACTC || x[1] === ACTC; });
      SHARED.dlg({ t: p.n + ' · ' + p.no, b: '<ul class="aff"><li><span class="row-l"><span>İletişim</span><b>' + esc(p.mail) + '</b></span><span class="ch">' + esc(p.tel) + ' · Kişi bilgisini yalnızca kişinin kendisi düzenler.</span></li><li><span class="row-l"><span>Kaynak</span><b>' + esc(p.src) + '</b></span><span class="ch">Onay: ' + esc(p.cons) + '</span></li></ul><p class="sub">Merkez kayıtları</p><ul class="aff">' + recs(p).map(function (r) { return '<li><span class="row-l"><span>' + esc(cn(r.c)) + '</span><b>' + r.st + '</b></span><span class="ch">' + r.d + (ACTC ? '' : ', hak ve borç bu merkezde tutulur') + '</span></li>'; }).join('') + '</ul><p class="sub">Kaynak ve onay geçmişi</p><ul class="aff">' + h.map(function (x) { return '<li><span class="row-l"><span>' + x[0] + '</span><b>' + esc(cn(x[1])) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>'; }).join('') + '</ul>' + (ACTC && p.rec.length > recs(p).length ? '<p class="muted" style="font-size:13px">Diğer merkezlerdeki kayıtlar bu bakış açısında görünmez.</p>' : '') });
    }
    function mgOf(id) { return MG.filter(function (m) { return m.id === id; })[0]; }
    function preview(m) {
      var a = pOf(m.a), b = pOf(m.b), k = m.keep, kp = pOf(k), dp = k === a.no ? b : a;
      SHARED.dlg({ t: 'Birleşim önizlemesi', b: '<ul class="aff"><li><span class="row-l"><span>Kalan kayıt</span><b>' + kp.no + ' · ' + esc(kp.n) + '</b></span><span class="ch">Abone No korunur. İletişim bilgisi kalan kaydınkidir (' + esc(kp.mail) + ').</span></li><li><span class="row-l"><span>Silinen kayıt</span><b>' + dp.no + '</b></span><span class="ch">Geçmişi kalan kayda taşınır, kaynak ve onay geçmişi birleşir.</span></li><li><span class="row-l"><span>Merkez kayıtları</span><b>' + (function () { var o = {}; kp.rec.concat(dp.rec).forEach(function (r) { o[r.c] = 1; }); return Object.keys(o).length; })() + ' merkez</b></span><span class="ch">Aynı merkezdeki iki aday kaydı tek kayda iner. Hak, ödeme ve borç merkezler arasında taşınmaz.</span></li></ul>' + (kp.no === a.no ? '' : '') });
    }
    function apply(m) {
      var kp = pOf(m.keep), dp = pOf(m.keep === m.a ? m.b : m.a);
      dp.rec.forEach(function (r) { var ex = kp.rec.filter(function (x) { return x.c === r.c; })[0]; if (!ex) kp.rec.push(r); else if (ex.st !== 'Üye' && r.st === 'Üye') ex.st = 'Üye'; });
      var ap = involved(m).map(cn).join(', '); kp.hist = kp.hist.concat(dp.hist); m.st = 'done'; PPL.splice(PPL.indexOf(dp), 1);
      aud('Kişi kayıtları birleştirildi', kp.no, dp.no + ' silindi · onaylayan merkezler: ' + ap); toast('Kayıtlar birleştirildi, Abone No ' + kp.no); pplR();
    }
    $$('mc-ppl').addEventListener('change', function (e) { if (e.target.id === 'mc-act-p') { ACTC = +e.target.value; pplR(); } });
    $$('mc-ppl').addEventListener('input', function (e) { if (e.target.id === 'mc-pq') { q = e.target.value; pRows(); } });
    $$('mc-ppl').addEventListener('click', function (e) {
      var r = e.target.closest('tr[data-pn]'); if (r) { detail(r.getAttribute('data-pn')); return; }
      var b = e.target.closest('button'); if (!b) return; var id;
      if ((id = b.getAttribute('data-mgv'))) preview(mgOf(+id));
      else if ((id = b.getAttribute('data-mga'))) { var m = mgOf(+id); m.appr[ACTC] = true; aud('Birleşim onaylandı', cn(ACTC), m.a + ' + ' + m.b); toast(cn(ACTC) + ' onayladı'); pplR(); }
      else if ((id = b.getAttribute('data-mgo'))) { var m2 = mgOf(+id); SHARED.dlg({ t: 'Kayıtlar birleştirilsin mi?', b: '<p class="muted">' + m2.b + ' kaydı silinir, ' + m2.a + ' kalır. Bu işlem geri alınmaz. Tüm merkezler onayladı.</p>', ok: 'Birleştir', danger: true, fn: function () { apply(m2); } }); }
      else if ((id = b.getAttribute('data-mgn'))) { var m3 = mgOf(+id); SHARED.dlg({ t: 'Bu iki kayıt farklı kişi mi?', b: '<p class="muted">Öneri bir daha gösterilmez. Kayıtlar olduğu gibi kalır.</p>', ok: 'Kopya değil', fn: function () { m3.st = 'no'; aud('Birleşim önerisi reddedildi', m3.a + ' / ' + m3.b); toast('Kopya değil olarak işaretlendi'); pplR(); } }); }
    });
    /* Başvurular */
    function offers(d) { var D = SHARED.centerDisc(); return CE().filter(function (c) { return c.on && (D[d] || []).indexOf(c.id) > -1; }); }
    function appR() {
      var l = APPS.filter(function (a) { return !ACTC ? a.st !== 'closed' : a.c === ACTC; }), nw = APPS.filter(function (a) { return a.st === 'new'; }).length;
      $$('mc-n-app').textContent = nw; $$('mc-n-app').hidden = !nw;
      $$('mc-app').innerHTML = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="muted" style="font-size:13px">Bakış açısı</span>' + actSel('a') + '</div><p class="note" style="margin:0"><i data-i="lock"></i><span>Organizasyonun herkese açık formundan gelen başvurular önce burada bekler. Organizasyon yöneticisi merkeze atar; başvuru merkezin aday listesine yalnızca atanınca düşer. Telefon eşleşmesi öneridir, kişiler otomatik birleşmez.</span></p>' +
        '<div class="card"><div class="toolbar"><div style="margin-right:auto"><h2>Başvurular</h2><p class="muted" style="font-size:13px">' + nw + ' atanmamış, ' + l.length + ' kayıt gösteriliyor</p></div></div><div class="table-wrap" style="padding:0 20px 8px"><table class="list static" style="min-width:48rem"><thead><tr><th>Başvuran</th><th>İlgi</th><th>Gönderim</th><th>Öneri ve izin</th><th>Durum</th><th class="r">Eylem</th></tr></thead><tbody>' +
        (l.map(function (a) { return '<tr><td><b style="font-weight:500">' + esc(a.n) + '</b><br><span class="muted" style="font-size:12px">' + esc(a.ct) + '</span></td><td>' + esc(a.int) + '</td><td class="tnum muted">' + a.at + '</td><td class="muted" style="font-size:13px">' + (a.hint ? esc(a.hint) + '<br>' : '') + 'İzin: ' + esc(a.cons) + '</td><td>' + (a.st === 'new' ? '<span class="badge">Atanmamış</span>' : '<span class="badge soft">' + esc(cn(a.c)) + '</span>') + '</td><td class="r">' + (ACTC ? '<span class="muted">Salt okunur</span>' : a.st === 'new' ? '<button type="button" class="btn outline sm" data-aa="' + a.id + '">Merkeze ata</button> <button type="button" class="btn ghost sm" data-ac="' + a.id + '">Kapat</button>' : '<button type="button" class="btn ghost sm" data-at="' + a.id + '">Aktar</button>') + '</td></tr>'; }).join('') || '<tr><td colspan="6"><div style="padding:16px" class="muted">Başvuru yok.</div></td></tr>') + '</tbody></table></div></div>';
      swap($$('mc-app'));
    }
    function aOf(id) { return APPS.filter(function (a) { return a.id === id; })[0]; }
    function form(t, body, val, ok, fn) { VAL = val; SHARED.dlg({ t: t, b: body, ok: ok, dis: true, fn: function () { VAL = null; fn(); } }); }
    $$('tm-dlg').addEventListener('input', function () { if (VAL) $$('tm-dok').disabled = !VAL(); }); $$('tm-dlg').addEventListener('change', function () { if (VAL) $$('tm-dok').disabled = !VAL(); });
    $$('mc-app').addEventListener('change', function (e) { if (e.target.id === 'mc-act-a') { ACTC = +e.target.value; appR(); } });
    $$('mc-app').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var id;
      if ((id = b.getAttribute('data-aa'))) {
        var a = aOf(+id), of = offers(a.int);
        form('Merkeze ata', '<p class="muted">' + esc(a.n) + ' · ' + esc(a.int) + '. Yalnızca bu disiplini sunan aktif merkezler listelenir.</p>' + (of.length ? '<div class="field"><label class="label" for="mc-dsel">Merkez</label><select class="select" id="mc-dsel"><option value="">Seç</option>' + of.map(function (c) { return '<option value="' + c.id + '">' + esc(c.n) + '</option>'; }).join('') + '</select></div>' : '<p class="mg-warn"><i data-i="ban"></i><span>' + esc(a.int) + ' hiçbir aktif merkezde açık değil. Önce Disiplinler sekmesinde bir merkezde aç.</span></p>'), function () { return !!($$('mc-dsel') && $$('mc-dsel').value); }, 'Ata', function () { a.c = +$$('mc-dsel').value; a.st = 'asg'; aud('Başvuru merkeze atandı', a.n, cn(a.c)); toast(a.n + ', ' + cn(a.c) + ' adaylarına eklendi'); appR(); });
      } else if ((id = b.getAttribute('data-at'))) {
        var a2 = aOf(+id), of2 = offers(a2.int).filter(function (c) { return c.id !== a2.c; });
        form('Başka merkeze aktar', '<p class="muted">' + esc(a2.n) + ' şu an ' + esc(cn(a2.c)) + ' merkezinde. Aktarım nedeni geçmişe yazılır.</p>' + (of2.length ? '<div class="field"><label class="label" for="mc-dsel">Yeni merkez</label><select class="select" id="mc-dsel"><option value="">Seç</option>' + of2.map(function (c) { return '<option value="' + c.id + '">' + esc(c.n) + '</option>'; }).join('') + '</select></div><div class="field"><label class="label" for="mc-dwhy">Neden<span class="hint">Zorunlu</span></label><input class="input" id="mc-dwhy" autocomplete="off"></div>' : '<p class="mg-warn"><i data-i="ban"></i><span>' + esc(a2.int) + ' başka bir merkezde açık değil.</span></p>'), function () { return !!($$('mc-dsel') && $$('mc-dsel').value && $$('mc-dwhy').value.trim()); }, 'Aktar', function () { var o = cn(a2.c); a2.c = +$$('mc-dsel').value; aud('Başvuru aktarıldı', a2.n, o + ' → ' + cn(a2.c) + ' · ' + $$('mc-dwhy').value.trim()); toast('Aktarıldı: ' + cn(a2.c)); appR(); });
      } else if ((id = b.getAttribute('data-ac'))) {
        var a3 = aOf(+id); form('Başvuruyu kapat', '<p class="muted">' + esc(a3.n) + ' başvurusu hiçbir merkeze atanmadan kapatılır.</p><div class="field"><label class="label" for="mc-dwhy">Neden<span class="hint">Zorunlu</span></label><input class="input" id="mc-dwhy" autocomplete="off" placeholder="Örn. Spam, mükerrer"></div>', function () { return !!$$('mc-dwhy').value.trim(); }, 'Kapat', function () { a3.st = 'closed'; aud('Başvuru kapatıldı', a3.n, $$('mc-dwhy').value.trim()); toast('Başvuru kapatıldı'); appR(); });
      }
    });
    (SHARED.renamers = SHARED.renamers || []).push(function (o, n) { PPL.forEach(function (p) { if (p.no === 'AB-10041' && p.n === o) p.n = n; }); });
    SHARED.pplShared = function () { return PPL.filter(function (p) { return p.rec.filter(function (r) { return r.st === 'Üye'; }).length > 1; }).length; };
    SHARED.mcExtra = function (t) { if (t === 'ppl') pplR(); if (t === 'app') appR(); };
    appR();
  })();

  
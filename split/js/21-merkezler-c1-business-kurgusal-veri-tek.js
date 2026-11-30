/* ---------- Merkezler (C1): Business. Kurgusal veri; tek mock kaynak, yöneticiler Ekip'ten ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="merkezler"]');
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    var MAXC = 5;
    var CEN = [
      { id: 1, n: 'Moda Merkez', loc: 'Kadıköy, İstanbul', tel: '+90 216 000 00 01', mgr: ['Ayşe Y.'], on: true, mem: 0, sal: 3 },
      { id: 2, n: 'Bostancı Şube', loc: 'Kadıköy, İstanbul', tel: '+90 216 000 00 02', mgr: ['Mehmet K.'], on: true, mem: 84, sal: 2 },
      { id: 3, n: 'Beşiktaş Şube', loc: 'Beşiktaş, İstanbul', tel: '+90 212 000 00 03', mgr: ['Zeynep A.'], on: true, mem: 61, sal: 2 }
    ], cid = 4, edit = null, tab = 'list', SEL = 1, OM = ['Mehmet K.'], opener = null;
    var POL = [
      { id: 'iptal', n: 'Rezervasyon iptal süresi', d: 'Seanstan en geç kaç saat önce ücretsiz iptal edilir.', opts: ['2 saat', '6 saat', '12 saat', '24 saat'], v: '6 saat', mode: 'adv', ov: { 2: '12 saat' } },
      { id: 'gec', n: 'Geç iptalde hak düşer', d: 'İptal süresi geçtikten sonra iptal edilen rezervasyonun hakkı.', opts: ['Evet', 'Hayır'], v: 'Evet', mode: 'adv', ov: {} },
      { id: 'borc', n: 'Borçlu üyenin rezervasyonu', d: 'Açık borcu olan üyenin yeni rezervasyon yapabilmesi.', opts: ['İzinli', 'Engelli'], v: 'İzinli', mode: 'adv', ov: { 3: 'Engelli' } },
      { id: 'den', n: 'Deneme dersi', d: 'Aynı kişinin kaç kez deneme dersi alabileceği.', opts: ['Kişi başı bir kez', 'Sınırsız'], v: 'Kişi başı bir kez', mode: 'req', ov: {} }
    ];
    var DISC = { 'Salsa': [1, 2, 3], 'Bachata': [1, 2], 'Arjantin tango': [1, 3], 'Pilates': [2, 3] }, DLOCK = { 'Salsa|1': 'Moda Merkez\'de planlı Salsa seansları var', 'Pilates|2': 'Bostancı Şube\'de aktif Pilates paketi satışı var' };
    function cOf(id) { return CEN.filter(function (c) { return c.id === id; })[0]; }
    function actC() { return CEN.filter(function (c) { return c.on; }); }
    function team() { return SHARED.teamNames ? SHARED.teamNames() : ['Ayşe Y.', 'Mehmet K.']; }
    function aud(act, obj, det) { if (SHARED.audit) SHARED.audit('Merkezler', act, obj, 'ok', det || ''); }
    function mem(c) { return c.id === 1 && SHARED.memActive ? SHARED.memActive() : c.mem; }
    function opt(list, cur) { return list.map(function (x) { return '<option' + (x === cur ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join(''); }
    /* Merkezler sekmesi */
    function listR() {
      $$('mc-n').textContent = CEN.length; $$('mc-count').textContent = CEN.length + ' / ' + MAXC + ' merkez kullanılıyor.';
      $$('mc-body').innerHTML = CEN.map(function (c) {
        return '<tr tabindex="0" data-c="' + c.id + '" class="' + (c.on ? '' : 'off') + '"><td><b style="font-weight:500">' + esc(c.n) + '</b></td><td class="muted">' + esc(c.loc) + '</td><td>' + esc(c.mgr.join(', ') || '-') + '</td><td class="r tnum">' + mem(c) + '</td><td class="r tnum">' + c.sal + '</td><td>' + (c.on ? '<span class="badge">Aktif</span>' : '<span class="badge soft">Pasif</span>') + '</td></tr>';
      }).join('');
    }
    /* Sheet */
    function sOpen(c) {
      opener = document.activeElement; edit = c ? c.id : 0;
      $$('mc-title').textContent = c ? 'Merkezi düzenle' : 'Merkez ekle'; $$('mc-sub').textContent = c ? c.n : CEN.length + ' / ' + MAXC + ' merkez, bu eklemeyle ' + (CEN.length + 1) + ' olur.';
      $$('mc-n2').value = c ? c.n : ''; $$('mc-loc').value = c ? c.loc : ''; $$('mc-tel').value = c ? c.tel : ''; $$('mc-on').checked = c ? c.on : true;
      $$('mc-mgr2').innerHTML = opt(team(), c ? c.mgr[0] : team()[0]); $$('mc-mgr2').disabled = !!c; $$('mc-mgr2').parentNode.querySelector('.hint').textContent = c ? 'Yöneticiler sekmesinden değişir' : 'Ekip\'ten seç';
      sCheck(); $$('mc-sheet').hidden = $$('mc-scrim').hidden = false; swap($$('mc-sheet')); $$('mc-n2').focus();
    }
    function sClose() { $$('mc-sheet').hidden = $$('mc-scrim').hidden = true; if (opener && opener.focus && document.contains(opener)) opener.focus(); }
    function sCheck() {
      var n = $$('mc-n2').value.trim(), l = $$('mc-loc').value.trim(), er = '';
      if (n.length < 3) er = 'Merkez adı en az 3 karakter olmalı.';
      else if (CEN.some(function (c) { return c.id !== edit && c.n.toLocaleLowerCase('tr') === n.toLocaleLowerCase('tr'); })) er = 'Bu adla bir merkez zaten var.';
      else if (!l) er = 'Konum gerekli.';
      else if (edit && !$$('mc-on').checked && actC().length === 1 && cOf(edit).on) er = 'En az bir aktif merkez kalmalı.';
      var e = $$('mc-err'); e.hidden = !er || (!n && !l); e.querySelector('span').textContent = er;
      $$('mc-save').disabled = !!er;
    }
    $$('mc-form').addEventListener('input', sCheck); $$('mc-form').addEventListener('change', sCheck); $$('mc-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('mc-x').addEventListener('click', sClose); $$('mc-cancel').addEventListener('click', sClose); $$('mc-scrim').addEventListener('click', sClose);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$$('mc-sheet').hidden) sClose(); });
    $$('mc-save').addEventListener('click', function () {
      if ($$('mc-save').disabled) return; var f = { n: $$('mc-n2').value.trim(), loc: $$('mc-loc').value.trim(), tel: $$('mc-tel').value.trim(), on: $$('mc-on').checked };
      if (edit) { var c = cOf(edit), was = c.on; c.n = f.n; c.loc = f.loc; c.tel = f.tel; c.on = f.on; aud(was !== f.on ? (f.on ? 'Merkez etkinleştirildi' : 'Merkez pasifleştirildi') : 'Merkez güncellendi', c.n); toast('Merkez güncellendi'); }
      else { var nc = { id: cid++, n: f.n, loc: f.loc, tel: f.tel, mgr: [$$('mc-mgr2').value], on: f.on, mem: 0, sal: 0 }; CEN.push(nc); aud('Merkez eklendi', nc.n, 'Yönetici ' + nc.mgr[0]); toast('Merkez eklendi'); }
      sClose(); all(); if (SHARED.centerSync) SHARED.centerSync();
    });
    $$('mc-add').addEventListener('click', function () {
      if (CEN.length >= MAXC) { SHARED.dlg({ t: '6. merkez eklenemez', b: '<p class="muted">İşletme planında en fazla ' + MAXC + ' merkez vardır (' + CEN.length + ' / ' + MAXC + '). Özel limit tanımlanmaz. Yeni merkez için kullanılmayan bir merkezi pasifleştirip geçmişini koruyabilirsin, ama pasif merkez de sayıya girer.</p>' }); return; }
      sOpen(null);
    });
    $$('mc-body').addEventListener('click', function (e) { var r = e.target.closest('tr[data-c]'); if (r) sOpen(cOf(+r.getAttribute('data-c'))); });
    $$('mc-body').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var r = e.target.closest('tr[data-c]'); if (r) { e.preventDefault(); sOpen(cOf(+r.getAttribute('data-c'))); } } });
    /* Yöneticiler */
    function mgrR() {
      var t = team();
      $$('mc-mgr').innerHTML =
        '<div class="card"><div class="card-h"><h2>Sahip</h2><p>Plan, ekip ve hesap. Sahip kimliği tek başına finans ya da merkez operasyon yetkisi vermez.</p></div><div class="card-c"><ul class="aff"><li><span class="row-l"><span>Ayşe Yılmaz</span><b>Sahip</b></span><span class="ch">Devretmek ayrı akıştır (organizasyon yaşam döngüsü).</span></li></ul></div></div>' +
        '<div class="card"><div class="card-h"><h2>Organizasyon yöneticileri</h2><p>Tüm merkezleri görür ve organizasyon ayarlarını yönetir. Bir merkezin finans ve operasyon işi için ayrıca o merkezin yöneticisi olmak gerekir.</p></div><div class="card-c"><ul class="aff">' +
        (OM.map(function (n) { return '<li><span class="row-l"><span>' + esc(n) + '</span><button type="button" class="btn ghost sm" data-omx="' + esc(n) + '">Kaldır</button></span></li>'; }).join('') || '<li><span class="ch">Organizasyon yöneticisi yok.</span></li>') + '</ul>' +
        '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><select class="select" id="mc-om-s" aria-label="Kişi" style="width:12rem;height:32px">' + opt(t.filter(function (n) { return OM.indexOf(n) < 0; }), '') + '</select><button type="button" class="btn outline sm" id="mc-om-a">Ata</button></div></div></div>' +
        '<div class="card"><div class="card-h"><h2>Merkez yöneticileri</h2><p>Her aktif merkezin en az bir yöneticisi olmalı. Yetki yalnızca atandığı merkez için geçerlidir.</p></div><div class="card-c table-wrap"><table class="list static"><thead><tr><th>Merkez</th><th>Yöneticiler</th><th class="r">Ekle</th></tr></thead><tbody>' +
        CEN.map(function (c) { return '<tr><td>' + esc(c.n) + (c.on ? '' : ' <span class="badge soft">Pasif</span>') + '</td><td>' + (c.mgr.map(function (n) { return '<span class="badge soft" style="margin:0 4px 4px 0">' + esc(n) + ' <button type="button" class="btn ghost icon sm" style="height:18px;width:18px;padding:0" data-mx="' + c.id + '|' + esc(n) + '" aria-label="' + esc(n) + ' yöneticiliğini kaldır">×</button></span>'; }).join('') || '<span class="muted">-</span>') + '</td><td class="r"><span style="display:inline-flex;gap:6px"><select class="select" data-ms="' + c.id + '" aria-label="' + esc(c.n) + ' için kişi" style="width:9rem;height:32px">' + opt(t.filter(function (n) { return c.mgr.indexOf(n) < 0; }), '') + '</select><button type="button" class="btn outline sm" data-ma="' + c.id + '">Ata</button></span></td></tr>'; }).join('') + '</tbody></table></div></div>' +
        '<p class="note"><i data-i="lock"></i><span>Kişiler Ayarlar > Ekip listesinden gelir. Önce kişiyi Ekip\'te davet etmelisin.</span></p>';
      swap($$('mc-mgr'));
    }
    $$('mc-mgr').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'mc-om-a') { var v = $$('mc-om-s').value; if (!v) { toast('Atanacak kişi kalmadı'); return; } OM.push(v); aud('Organizasyon yöneticisi atandı', v); toast(v + ' organizasyon yöneticisi oldu'); mgrR(); }
      else if (b.getAttribute('data-omx')) { var n = b.getAttribute('data-omx'); SHARED.dlg({ t: 'Organizasyon yöneticiliği kaldırılsın mı?', b: '<p class="muted">' + esc(n) + ' tüm merkezleri görme ve organizasyon ayarı yetkisini kaybeder. Merkez yöneticisi olduğu merkezler etkilenmez.</p>', ok: 'Kaldır', danger: true, fn: function () { OM = OM.filter(function (x) { return x !== n; }); aud('Organizasyon yöneticisi kaldırıldı', n); toast('Yetki kaldırıldı'); mgrR(); } }); }
      else if (b.getAttribute('data-ma')) { var c = cOf(+b.getAttribute('data-ma')), sel = view.querySelector('[data-ms="' + c.id + '"]').value; if (!sel) { toast('Atanacak kişi kalmadı'); return; } c.mgr.push(sel); aud('Merkez yöneticisi atandı', c.n, sel); toast(sel + ', ' + c.n + ' yöneticisi oldu'); mgrR(); listR(); }
      else if (b.getAttribute('data-mx')) {
        var p = b.getAttribute('data-mx').split('|'), cc = cOf(+p[0]);
        if (cc.on && cc.mgr.length === 1) { SHARED.dlg({ t: 'Son merkez yöneticisi kaldırılamaz', b: '<p class="muted">' + esc(cc.n) + ' aktif ve tek yöneticisi ' + esc(p[1]) + '. Önce başka bir yönetici ata ya da merkezi pasifleştir.</p>' }); return; }
        SHARED.dlg({ t: 'Merkez yöneticiliği kaldırılsın mı?', b: '<p class="muted">' + esc(p[1]) + ', ' + esc(cc.n) + ' için operasyon ve finans yetkisini kaybeder. Diğer merkezlerdeki yetkisi değişmez.</p>', ok: 'Kaldır', danger: true, fn: function () { cc.mgr = cc.mgr.filter(function (x) { return x !== p[1]; }); aud('Merkez yöneticisi kaldırıldı', cc.n, p[1]); toast('Yetki kaldırıldı'); mgrR(); listR(); } });
      }
    });
    /* Politikalar */
    function efv(p, c) { return p.mode === 'req' ? p.v : (p.ov[c.id] || p.v); }
    function polR() {
      var ac = actC();
      $$('mc-pol').innerHTML = '<p class="note" style="margin:0"><i data-i="lock"></i><span>Organizasyon değeri bütün merkezlere miras kalır. <b>Zorunlu</b> politikada merkez değer değiştiremez, <b>Tavsiye</b> politikada izinli olarak kendi değerini seçer.</span></p>' + POL.map(function (p) {
        return '<div class="card"><div class="card-h" style="display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap"><div style="margin-right:auto"><h2>' + esc(p.n) + '</h2><p>' + esc(p.d) + '</p></div>' +
          '<select class="select" data-pv="' + p.id + '" aria-label="' + esc(p.n) + ' organizasyon değeri" style="width:11rem;height:32px">' + opt(p.opts, p.v) + '</select>' +
          '<div class="seg" role="group" aria-label="Miras kipi"><button type="button" data-pm="' + p.id + '|req" aria-pressed="' + (p.mode === 'req') + '">Zorunlu</button><button type="button" data-pm="' + p.id + '|adv" aria-pressed="' + (p.mode === 'adv') + '">Tavsiye</button></div></div>' +
          '<div class="card-c table-wrap"><table class="list static"><thead><tr><th>Merkez</th><th>Geçerli değer</th><th>Kaynak</th><th class="r">Merkez değeri</th></tr></thead><tbody>' +
          ac.map(function (c) { var own = p.mode === 'adv' && p.ov[c.id]; return '<tr><td>' + esc(c.n) + '</td><td class="tnum">' + esc(efv(p, c)) + '</td><td>' + (own ? '<span class="badge">Merkez değeri</span>' : '<span class="badge soft">Miras</span>') + '</td><td class="r"><select class="select" data-po="' + p.id + '|' + c.id + '" aria-label="' + esc(c.n) + ' ' + esc(p.n) + '" style="width:12rem;height:32px"' + (p.mode === 'req' ? ' disabled title="Zorunlu politikada merkez değeri değişmez"' : '') + '><option value="">Organizasyondan miras</option>' + opt(p.opts, p.ov[c.id] || '') + '</select></td></tr>'; }).join('') + '</tbody></table></div></div>';
      }).join('');
      swap($$('mc-pol'));
    }
    function polOf(id) { return POL.filter(function (p) { return p.id === id; })[0]; }
    $$('mc-pol').addEventListener('change', function (e) {
      var t = e.target, id;
      if ((id = t.getAttribute('data-pv'))) { var p = polOf(id); p.v = t.value; aud('Politika yayınlandı', p.n, 'Organizasyon değeri: ' + p.v); toast('Organizasyon değeri güncellendi'); polR(); }
      else if ((id = t.getAttribute('data-po'))) { var q = id.split('|'), pp = polOf(q[0]), c = cOf(+q[1]); if (t.value) pp.ov[c.id] = t.value; else delete pp.ov[c.id]; aud('Merkez politika değeri', c.n + ' · ' + pp.n, t.value || 'Miras'); toast(c.n + ': ' + (t.value || 'miras')); polR(); }
    });
    $$('mc-pol').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pm]'); if (!b) return; var q = b.getAttribute('data-pm').split('|'), p = polOf(q[0]); if (p.mode === q[1]) return;
      if (q[1] === 'req') {
        var ov = Object.keys(p.ov);
        var go = function () { p.mode = 'req'; p.ov = {}; aud('Politika kipi değişti', p.n, 'Zorunlu'); toast('Zorunlu yapıldı'); polR(); };
        if (ov.length) SHARED.dlg({ t: 'Zorunlu yapılsın mı?', b: '<p class="muted">' + ov.length + ' merkezin kendi değeri sıfırlanır ve organizasyon değeri (' + esc(p.v) + ') geçerli olur:</p><ul class="aff">' + ov.map(function (k) { var c = cOf(+k); return '<li><span class="row-l"><span>' + esc(c.n) + '</span><b>' + esc(p.ov[k]) + ' → ' + esc(p.v) + '</b></span></li>'; }).join('') + '</ul>', ok: 'Zorunlu yap', fn: go }); else go();
      } else { p.mode = 'adv'; aud('Politika kipi değişti', p.n, 'Tavsiye'); toast('Tavsiye yapıldı, merkezler değer seçebilir'); polR(); }
    });
    /* Disiplinler */
    function disR() {
      var ac = actC();
      $$('mc-dis').innerHTML = '<div class="card"><div class="card-h"><h2>Disiplinler</h2><p>Disiplin organizasyon düzeyinde tanımlanır, her merkez kendi sunduklarını açar.</p></div><div class="card-c"><div class="table-wrap"><table class="list static"><thead><tr><th>Disiplin</th>' + ac.map(function (c) { return '<th class="r">' + esc(c.n) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        Object.keys(DISC).map(function (d) { return '<tr><td>' + esc(d) + '</td>' + ac.map(function (c) { return '<td class="r"><input type="checkbox" class="switch" role="switch" data-dc="' + esc(d) + '|' + c.id + '" aria-label="' + esc(d) + ', ' + esc(c.n) + '"' + (DISC[d].indexOf(c.id) > -1 ? ' checked' : '') + '></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="mg-warn" id="mc-derr" hidden><i data-i="ban"></i><span></span></p>' +
        '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><input class="input" id="mc-dn" placeholder="Yeni disiplin adı" aria-label="Yeni disiplin adı" style="width:14rem;height:32px"><button type="button" class="btn outline sm" id="mc-da" disabled>Disiplin ekle</button></div></div></div>';
      swap($$('mc-dis'));
    }
    $$('mc-dis').addEventListener('input', function (e) { if (e.target.id !== 'mc-dn') return; var v = e.target.value.trim(), dup = Object.keys(DISC).some(function (d) { return d.toLocaleLowerCase('tr') === v.toLocaleLowerCase('tr'); }); $$('mc-da').disabled = v.length < 2 || dup; });
    $$('mc-dis').addEventListener('click', function (e) { if (e.target.id !== 'mc-da' || e.target.disabled) return; var v = $$('mc-dn').value.trim(); DISC[v] = []; aud('Disiplin eklendi', v, 'Hiçbir merkezde açık değil'); toast('Disiplin eklendi, merkezlerde aç'); disR(); });
    $$('mc-dis').addEventListener('change', function (e) {
      var k = e.target.getAttribute('data-dc'); if (!k) return; var q = k.split('|'), c = cOf(+q[1]), on = e.target.checked;
      if (!on && DLOCK[q[0] + '|' + c.id]) { e.target.checked = true; var er = $$('mc-derr'); er.hidden = false; er.querySelector('span').textContent = q[0] + ' kapatılamaz: ' + DLOCK[q[0] + '|' + c.id] + '. Önce seansları ve satışları kapat.'; return; }
      $$('mc-derr').hidden = true; if (on) DISC[q[0]].push(c.id); else DISC[q[0]] = DISC[q[0]].filter(function (x) { return x !== c.id; });
      aud('Merkez disiplini', c.n + ' · ' + q[0], on ? 'Açıldı' : 'Kapatıldı'); toast(c.n + ': ' + q[0] + (on ? ' açıldı' : ' kapatıldı'));
    });
    /* Sekmeler */
    function all() { listR(); if (tab === 'mgr') mgrR(); if (tab === 'pol') polR(); if (tab === 'dis') disR(); if (SHARED.mcExtra) SHARED.mcExtra(tab); }
    $$('mc-tabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-mct]'); if (!b) return; tab = b.getAttribute('data-mct');
      [].forEach.call($$('mc-tabs').querySelectorAll('[data-mct]'), function (x) { x.setAttribute('aria-selected', String(x === b)); });
      [].forEach.call(view.querySelectorAll('[data-mcp]'), function (p) { p.hidden = p.getAttribute('data-mcp') !== tab; }); all();
    });
    window.addEventListener('hashchange', function () { if (location.hash === '#merkezler') all(); });
    /* Merkez seçici (kenar çubuğu) */
    var studioBtn = document.querySelector('#sidebar .studio'), pop = document.createElement('div');
    pop.id = 'ctr-pop'; pop.className = 'card'; pop.setAttribute('role', 'menu'); pop.hidden = true; pop.style.cssText = 'position:fixed;z-index:60;width:16rem;padding:6px;box-shadow:0 8px 24px oklch(0 0 0 / 14%)'; document.body.appendChild(pop);
    document.body.insertAdjacentHTML('beforeend', '<div id="ctr-bar" class="pvbar" role="status" hidden style="position:sticky;top:0;z-index:29"><span id="ctr-bar-t"></span><button type="button" class="btn outline sm" id="ctr-bar-b">Moda Merkez\'e dön</button></div>');
    function biz() { return SHARED.planHas && SHARED.planHas('multicenter'); }
    SHARED.centerLabel = function () { return biz() ? (SEL ? cOf(SEL).n : 'Tüm merkezler') : 'Merkez şube'; };
    SHARED.centerSync = function () {
      if (!biz()) SEL = 1; else if (SEL && (!cOf(SEL) || !cOf(SEL).on)) SEL = (CEN.filter(function (c) { return c.on; })[0] || { id: 1 }).id;
      var sm = studioBtn.querySelector('.studio-txt small'); if (sm && document.body.className.indexOf('role-egt') < 0) sm.textContent = SHARED.centerLabel();
      studioBtn.setAttribute('aria-haspopup', biz() ? 'menu' : 'false'); studioBtn.setAttribute('aria-label', biz() ? 'Merkez seç, şu an ' + SHARED.centerLabel() : 'Stüdyo'); studioBtn.title = biz() ? 'Merkez değiştir' : 'Tek merkez, çoklu merkez İşletme planında';
      var bar = $$('ctr-bar'), away = biz() && SEL !== 1; bar.hidden = !away; if (away) $$('ctr-bar-t').textContent = (SEL ? cOf(SEL).n : 'Tüm merkezler') + ' görünümü. Bu önizlemede örnek veri yalnızca Moda Merkez için tanımlı, sayfalar Moda Merkez verisiyle açılır.';
      if (view && !view.hidden) all();
    };
    function popR() {
      pop.innerHTML = '<p class="sb-label" style="padding:6px 8px 2px">Merkez</p>' + [{ id: 0, n: 'Tüm merkezler' }].concat(actC()).map(function (c) { return '<button type="button" role="menuitemradio" aria-checked="' + (SEL === c.id) + '" data-pc="' + c.id + '" class="sb-item" style="width:100%;justify-content:space-between"><span>' + esc(c.n) + '</span>' + (SEL === c.id ? '<i data-i="check"></i>' : '') + '</button>'; }).join('') + '<div style="border-top:1px solid var(--border);margin:6px 0"></div><a class="sb-item" href="#merkezler" data-pc="manage">Merkezleri yönet</a>'; swap(pop);
    }
    function popClose() { pop.hidden = true; studioBtn.setAttribute('aria-expanded', 'false'); }
    studioBtn.addEventListener('click', function (e) {
      if (!biz()) { toast('Tek merkez. Çoklu merkez İşletme planında'); return; } e.stopPropagation();
      if (!pop.hidden) { popClose(); return; } popR(); var r = studioBtn.getBoundingClientRect(); pop.style.left = r.left + 'px'; pop.style.top = (r.bottom + 4) + 'px'; pop.hidden = false; studioBtn.setAttribute('aria-expanded', 'true'); var f = pop.querySelector('[aria-checked="true"]'); if (f) f.focus();
    });
    pop.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pc]'); if (!b) return; var v = b.getAttribute('data-pc'); popClose();
      if (v === 'manage') return; SEL = +v; SHARED.centerSync(); toast((SEL ? cOf(SEL).n : 'Tüm merkezler') + ' görünümü'); aud('Merkez değiştirildi', SEL ? cOf(SEL).n : 'Tüm merkezler');
    });
    document.addEventListener('click', function (e) { if (!pop.hidden && !pop.contains(e.target) && !studioBtn.contains(e.target)) popClose(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { popClose(); studioBtn.focus(); } });
    $$('ctr-bar-b').addEventListener('click', function () { SEL = 1; SHARED.centerSync(); });
    SHARED.centersPlan = function (cur, keepName) {
      if (cur === 'isletme') { CEN.forEach(function (c) { if (c.arch) { c.arch = false; c.on = true; } }); return; }
      var keep = CEN.filter(function (c) { return c.n === keepName; })[0] || CEN.filter(function (c) { return c.on; })[0];
      CEN.forEach(function (c) { if (c !== keep && c.on) { c.on = false; c.arch = true; } });
    };
    SHARED.centers = function () { return CEN; }; SHARED.centerDisc = function () { return DISC; }; SHARED.centerMgr = function (id) { return (cOf(id) || { mgr: [] }).mgr; };
    listR(); swap(view); SHARED.centerSync();
  })();

  
/* ---------- Ayarlar (kurgusal veri; salonlar takvimle, üye sayısı Üyeler ile tutarlı) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="ayarlar"]');

    /* Bölümler */
    var tabs = view.querySelectorAll('[data-stab]');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
        view.querySelectorAll('[data-spanel]').forEach(function (p) { p.hidden = p.getAttribute('data-spanel') !== t.getAttribute('data-stab'); });
      });
    });

    /* Tek kaydet çubuğu: değişiklik olunca açılır */
    function snap(form) {
      return Array.prototype.map.call(form.querySelectorAll('input:not([readonly]),select'), function (f) { return f.type === 'checkbox' ? String(f.checked) : f.value; });
    }
    var SECN = { 'ay-yayin': 'Yayın', 'ay-genel': 'Genel', 'ay-marka': 'Genel', 'ay-kural': 'Rezervasyon', 'ay-salon': 'Salonlar', 'ay-hat': 'Bildirimler' };
    function diffOf(form, a, b) {
      var out = [];
      form.querySelectorAll('input:not([readonly]),select').forEach(function (f, i) {
        if (a[i] === b[i]) return;
        var lab = f.id ? form.querySelector('label[for="' + f.id + '"]') : null, name = lab ? lab.childNodes[0].textContent.trim() : (f.getAttribute('aria-label') || f.id || 'Alan');
        function show(v) { if (f.type === 'checkbox') return v === 'true' ? 'Açık' : 'Kapalı'; if (f.tagName === 'SELECT') { var o = Array.prototype.filter.call(f.options, function (x) { return x.value === v; })[0]; return o ? o.text : v; } return v === '' ? 'boş' : v; }
        out.push(name + ': ' + show(a[i]) + ' → ' + show(b[i]));
      });
      return out;
    }
    function bind(form, check, msg, after) {
      var save = form.querySelector('[data-save]'), cancel = form.querySelector('[data-cancel]'), st = form.querySelector('[data-st]');
      var base = snap(form);
      function sync() {
        var d = snap(form).join('\u0001') !== base.join('\u0001'), ok = !check || check();
        save.disabled = !d || !ok; cancel.disabled = !d;
        st.textContent = !d ? 'Tüm değişiklikler kaydedildi' : ok ? 'Kaydedilmemiş değişiklikler var' : 'Değişiklikleri kaydetmeden önce hataları düzelt';
        st.classList.toggle('dirty', d);
      }
      form.addEventListener('input', sync); form.addEventListener('change', sync);
      form.addEventListener('submit', function (e) { e.preventDefault(); if (save.disabled) return; var nb = snap(form), dl = diffOf(form, base, nb); base = nb; sync(); if (after) after(); var rs = SHARED.resetNote ? SHARED.resetNote() : false; if (SHARED.hist) SHARED.hist(SECN[form.id] || 'Genel', (rs ? ['Varsayılana sıfırlandı'] : []).concat(dl)); toast(rs ? 'Varsayılana sıfırlandı' : msg); });
      cancel.addEventListener('click', function () {
        form.querySelectorAll('input:not([readonly]),select').forEach(function (f, i) { if (f.type === 'checkbox') f.checked = base[i] === 'true'; else f.value = base[i]; });
        sync();
      });
      sync(); return sync;
    }
    bind($$('ay-genel'), function () { return $$('ay-ad').value.trim() && /^\S+@\S+\.\S+$/.test($$('ay-posta').value.trim()); }, 'Stüdyo bilgileri kaydedildi', function () {
      var n = document.querySelector('.studio-txt b'); if (n) n.textContent = $$('ay-ad').value.trim();
      var s = document.querySelector('.studio-txt small'); if (s) s.textContent = $$('ay-sube').value.trim();
    });
    bind($$('ay-kural'), null, 'Rezervasyon kuralları kaydedildi');

    /* Yayın: herkese açık sayfa ayarları. Önizleme yalnızca kayıtlı ayarları gösterir */
    var PUBV = 2;
    function pubRead() { return { on: $$('ay-py-on').checked, slug: $$('ay-py-slug').value.trim(), ders: $$('ay-py-ders').checked, etk: $$('ay-py-etk').checked, egt: $$('ay-py-egt').checked, yer: $$('ay-py-yer').value, form: $$('ay-py-form').checked, cons: $$('ay-py-cons').value.trim(), ver: PUBV }; }
    var PUBC = pubRead();
    SHARED.pubCfg = function () { return PUBC; };
    function pubOk() {
      var s = $$('ay-py-slug').value.trim(), okS = /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s) && s.length >= 3 && s.length <= 40, c = $$('ay-py-cons').value.trim(), okC = !$$('ay-py-form').checked || c.length >= 20;
      $$('ay-py-slug-h').textContent = okS ? 'Küçük harf, rakam ve tire, 3-40 karakter.' : 'Adres küçük harf, rakam ve tireden oluşmalı, 3-40 karakter.'; $$('ay-py-slug-h').style.color = okS ? '' : 'var(--destructive)';
      $$('ay-py-cons-h').textContent = okC ? 'Cümle değişince form sürümü artar. Eski başvurular kendi sürümüyle kalır.' : 'Başvuru formu açıkken onay cümlesi en az 20 karakter olmalı.'; $$('ay-py-cons-h').style.color = okC ? '' : 'var(--destructive)';
      $$('ay-py-ver').textContent = 'Form sürüm ' + (c !== PUBC.cons ? PUBV + 1 + ' (kayıtta)' : PUBV);
      if (okS && s !== PUBC.slug) { $$('ay-py-slug-h').textContent = $$('ay-py-on').checked ? 'Adres değişirse eski bağlantı çalışmaz, paylaştığın bağlantılar kırılır.' : 'Sayfa kapalı. Yeni adres yayına alınınca geçerli olur, eski adres kapalı kalır.'; $$('ay-py-slug-h').style.color = 'var(--warning, var(--muted-foreground))'; }
      return okS && okC;
    }
    bind($$('ay-yayin'), pubOk, 'Yayın ayarları kaydedildi', function () { var n = pubRead(); if (n.cons !== PUBC.cons) PUBV++; n.ver = PUBV; if (n.slug !== PUBC.slug) { if (SHARED.audit) SHARED.audit('Ayarlar', 'Sayfa adresi değişti', PUBC.slug + ' → ' + n.slug, 'ok', n.on ? 'Eski bağlantı çalışmaz' : 'Sayfa kapalı, yeni adres yayında geçerli'); toast(n.on ? 'Adres değişti, eski bağlantı artık çalışmıyor' : 'Adres kaydedildi, sayfa kapalı olduğu için yayına alınınca geçerli'); } PUBC = n; $$('ay-py-ver').textContent = 'Form sürüm ' + PUBV; if (SHARED.pubRender) SHARED.pubRender(); });
    $$('ay-py-pv').addEventListener('click', function () { SHARED.roleTo('pub'); });
    $$('ay-py-cp').addEventListener('click', function () {
      var u = 'ftksaas.example/s/' + PUBC.slug;
      function sel() { toast('Adres: ' + u); }
      try { navigator.clipboard.writeText('https://' + u).then(function () { toast('Bağlantı kopyalandı'); }, sel); } catch (e) { sel(); }
    });


    /* Salonlar: oda sınırı, gelecek seans kontenjanının altına inemez */
    var ROOMS = [
      { n: 'Salon A', cap: 16, use: 16, on: true, info: 'Grup dersleri' },
      { n: 'Salon B', cap: 12, use: 12, on: true, info: 'Grup dersleri' },
      { n: 'Stüdyo C', cap: 2, use: 1, on: true, info: 'Özel ders odası' }
    ];
    $$('ay-rooms').innerHTML = ROOMS.map(function (r, i) {
      return '<tr><td><span class="nm"><span>' + r.n + '</span><small>' + r.info + '</small></span></td>' +
        '<td><input class="input tnum" id="ay-cap-' + i + '" data-min="' + r.use + '" value="' + r.cap + '" inputmode="numeric" aria-label="' + r.n + ' oda sınırı" style="width:5rem;height:32px"><span class="hint" id="ay-cap-h-' + i + '" style="display:block"></span></td>' +
        '<td class="muted tnum">En yüksek kontenjan ' + r.use + '</td>' +
        '<td><input type="checkbox" class="switch" id="ay-on-' + i + '" role="switch" aria-label="' + r.n + ' açık"' + (r.on ? ' checked' : '') + '></td></tr>';
    }).join('');
    function roomsOk() {
      var ok = true;
      ROOMS.forEach(function (r, i) {
        var v = +$$('ay-cap-' + i).value.replace(/\D/g, ''), h = $$('ay-cap-h-' + i), bad = !(v >= r.use && v <= 50);
        h.textContent = bad ? (v < r.use ? 'En az ' + r.use : 'En fazla 50') : ''; h.style.color = bad ? 'var(--destructive)' : '';
        $$('ay-cap-' + i).setAttribute('aria-invalid', String(bad)); if (bad) ok = false;
      });
      return ok;
    }
    bind($$('ay-salon'), roomsOk, 'Salon ayarları kaydedildi');

    /* Bildirimler: anında uygulanır */
    var NT = [
      ['Yeni rezervasyon ve iptaller', 'Üyeler rezervasyon yaptığında ya da iptal ettiğinde.', true],
      ['Dolan seanslar', 'Bir seansın kontenjanı dolduğunda.', true],
      ['Açık borç uyarıları', 'Bir üyenin borcu 30 günü geçtiğinde.', true],
      ['Üye mesajları', 'Üyeler stüdyoya mesaj gönderdiğinde.', true],
      ['Günlük özet', 'Her sabah 08:00\'de günün programı.', false]
    ];
    $$('ay-notif').innerHTML = NT.map(function (n, i) {
      return '<div class="row"><div><p class="t"><label for="ay-n-' + i + '">' + n[0] + '</label></p><p class="d">' + n[1] + '</p></div><input type="checkbox" class="switch" id="ay-n-' + i + '" role="switch"' + (n[2] ? ' checked' : '') + '></div>';
    }).join('');
    $$('ay-notif').addEventListener('change', function (e) {
      var i = +e.target.id.split('-')[2]; toast(NT[i][0] + (e.target.checked ? ' açıldı' : ' kapatıldı'));
    });

    /* Hatırlatmalar (A6): tek kaydet çubuğu, gece aşan sessiz saat, kanal durumu */
    var REM = { mail: true, app: true, qon: true, qa: '22:00', qb: '08:00' };
    SHARED.rem = REM;
    var RM = [
      ['ders', 'Yaklaşan ders', 'Rezervasyonu olan üyeye ders öncesinde.', [['2', '2 saat önce'], ['12', '12 saat önce'], ['24', '24 saat önce']], '12'],
      ['paket', 'Paket bitişi', 'Süreli ya da dönemli hak bitmeden önce.', [['3', '3 gün önce'], ['7', '7 gün önce'], ['14', '14 gün önce']], '7'],
      ['vade', 'Vade ve açık borç', 'Ödeme vadesi yaklaşan ya da geçen üyeye.', [['0', 'Vade günü'], ['3', 'Vadeden 3 gün önce'], ['-3', 'Vadeden 3 gün sonra']], '3'],
      ['etkinlik', 'Etkinlik', 'Kayıtlı olunan atölye ve etkinlikten önce.', [['24', '24 saat önce'], ['72', '3 gün önce']], '24']
    ];
    $$('ay-hat-rows').innerHTML = RM.map(function (r) {
      return '<div class="row"><div><p class="t"><label for="ay-h-' + r[0] + '">' + r[1] + '</label></p><p class="d">' + r[2] + '</p></div>' +
        '<div style="display:flex;align-items:center;gap:12px"><select class="select" id="ay-h-' + r[0] + '-n" aria-label="' + r[1] + ' zamanı" style="width:auto;height:32px">' +
        r[3].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === r[4] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
        '<input type="checkbox" class="switch" id="ay-h-' + r[0] + '" role="switch" checked></div></div>';
    }).join('');
    var CHN = [['c-mail', 'E-posta', 'Üyenin kayıtlı adresine.', true, true], ['c-app', 'Uygulama içi', 'Üye panelindeki bildirim kutusu.', true, true], ['c-sms', 'SMS', 'Bu sürümde sunulmuyor.', false, false], ['c-wa', 'WhatsApp', 'Bağlı hesap yok.', false, false]];
    $$('ay-hat-ch').innerHTML = CHN.map(function (c) {
      return '<div class="row"><div><p class="t"><label for="ay-' + c[0] + '">' + c[1] + '</label></p><p class="d">' + c[2] + '</p></div><div style="display:flex;align-items:center;gap:12px"><span class="badge ' + (c[3] ? 'soft' : '') + '">' + (c[3] ? 'Kullanılabilir' : 'Kullanılamıyor') + '</span>' +
        '<input type="checkbox" class="switch" id="ay-' + c[0] + '" role="switch"' + (c[4] ? ' checked' : '') + (c[3] ? '' : ' disabled') + '></div></div>';
    }).join('');
    function mins(t) { var p = (t || '0:0').split(':'); return (+p[0]) * 60 + (+p[1]); }
    function inQ(m, a, b) { if (a === b) return false; return a < b ? m >= a && m < b : m >= a || m < b; }
    function fmtAbs(x) { var d = Math.floor(x / 1440), m = x - d * 1440; return (4 + d) + ' Kas ' + String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
    function hv(k) { return $$('ay-h-' + k).checked; }
    function hatPaint() {
      RM.forEach(function (r) { $$('ay-h-' + r[0] + '-n').disabled = !hv(r[0]); });
      var q = $$('ay-q-on').checked, a = $$('ay-q-a').value, b = $$('ay-q-b').value;
      $$('ay-q-a').disabled = !q; $$('ay-q-b').disabled = !q;
      $$('ay-q-n').textContent = !q ? 'Sessiz saat kapalı, hatırlatmalar planlanan saatte gider.' : (!a || !b || a === b) ? 'Başlangıç ve bitiş farklı olmalı.' :
        a < b ? a + ' - ' + b + ' arası hatırlatma gitmez, ' + b + ' olunca gönderilir.' : a + ' ile ertesi gün ' + b + ' arası hatırlatma gitmez (geceyi aşar), ' + b + ' olunca gönderilir.';
      var now = 14 * 60 + 20, lead = +$$('ay-h-ders-n').value;
      $$('ay-hat-pv').innerHTML = ['08:30', '14:30', '19:00'].map(function (t) {
        var ls = 1440 + mins(t), res;
        if (!hv('ders')) res = '<span class="muted">Hatırlatma kapalı</span>';
        else {
          var send = ls - lead * 60;
          if (send < now) res = '<span class="muted">Zamanı geçti, gönderilmez</span>';
          else if (q && a && b && a !== b && inQ(send % 1440, mins(a), mins(b))) {
            var d0 = Math.floor(send / 1440) * 1440, cand = d0 + mins(b); if (cand <= send) cand += 1440;
            res = cand >= ls ? '<span class="muted">Gönderilmez, ders başlamış olur</span>' : '<span class="badge soft">Ertelendi</span> ' + fmtAbs(cand) + ' <span class="muted">(sessiz saat)</span>';
          } else res = '<span class="badge ok">Planlandı</span> ' + fmtAbs(send);
        }
        return '<tr><td class="tnum">' + t + '</td><td class="tnum">' + res + '</td></tr>';
      }).join('');
    }
    function hatOk() {
      var any = RM.some(function (r) { return hv(r[0]); }), e = '';
      if (any && !$$('ay-c-mail').checked && !$$('ay-c-app').checked) e = 'Hatırlatma açıkken e-posta ya da uygulama içi kanallardan en az biri açık olmalı.';
      else if ($$('ay-q-on').checked && (!$$('ay-q-a').value || !$$('ay-q-b').value)) e = 'Sessiz saat başlangıcını ve bitişini gir.';
      else if ($$('ay-q-on').checked && $$('ay-q-a').value === $$('ay-q-b').value) e = 'Sessiz saat başlangıcı ve bitişi aynı olamaz.';
      var w = $$('ay-hat-err'); w.hidden = !e; w.querySelector('span').textContent = e; return !e;
    }
    bind($$('ay-hat'), function () { hatPaint(); return hatOk(); }, 'Hatırlatma ayarları kaydedildi', function () {
      REM.mail = $$('ay-c-mail').checked; REM.app = $$('ay-c-app').checked; REM.qon = $$('ay-q-on').checked; REM.qa = $$('ay-q-a').value; REM.qb = $$('ay-q-b').value;
      if (SHARED.otRefresh) SHARED.otRefresh();
    });
    hatPaint();

    /* Ekip ve yetkiler (A7): kişiler, roller, izin matrisi, rol kaldırma önizlemesi */
    var PM = ['Üyeleri ve profilleri görüntüle', 'Üye haklarını düzenle (dondur, düzelt, paket değiştir)', 'Rezervasyon ve yoklama', 'Program ve etkinlik düzenleme', 'Finans: tahsilat ve iade', 'Hakediş', 'Adaylar ve takip', 'Otomasyon ve hatırlatma', 'Raporlar', 'Stüdyo ayarları', 'Ekip ve roller', 'Plan ve abonelik'];
    var NOPS = 10, ADMIN_LIMIT = 3;
    var TEAM = [
      { id: 1, n: 'Ayşe Yılmaz', m: 'ayse.yilmaz@ornek.test', own: true, my: true, st: false, type: 'Resepsiyon', inv: false, perm: [], work: ['1 otomasyon sorumluluğu (Hak azalınca takip görevi)', '2 açık takip görevi'] },
      { id: 2, n: 'Mehmet Kara', m: 'mehmet.kara@ornek.test', own: false, my: true, st: false, type: 'Resepsiyon', inv: false, perm: [], work: ['2 bekleyen özel ders talebi', '3 açık takip görevi'] },
      { id: 3, n: 'Zeynep Arı', m: 'zeynep.ari@ornek.test', own: false, my: false, st: true, type: 'Resepsiyon', inv: false, perm: [1, 0, 1, 0, 1, 0, 1, 0, 0, 0], work: ['1 açık takip görevi'] },
      { id: 4, n: 'Can Eren', m: 'can.eren@ornek.test', own: false, my: false, st: true, type: 'Operasyon', inv: true, perm: [1, 0, 1, 1, 0, 0, 0, 0, 0, 0], work: [] }
    ];
    var tid = 5, tmCur = null, tmFn = null;
    function tOf(id) { return TEAM.filter(function (p) { return p.id === id; })[0]; }
    function eff(p, i) { return i >= NOPS ? p.own : p.my ? true : p.st ? !!p.perm[i] : false; }
    function admins(except) { return TEAM.filter(function (p) { return p.id !== except && (p.own || p.my); }).length; }
    function eh(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function roleBadges(p) { return (p.own ? '<span class="badge solid">Sahip</span> ' : '') + (p.my ? '<span class="badge">Merkez yöneticisi</span> ' : '') + (p.st ? '<span class="badge soft">Personel · ' + p.type + '</span>' : ''); }
    function roleShort(p) { return p.own && p.my ? 'Sahip, M. yöneticisi' : p.my ? 'M. yöneticisi' : p.st ? 'Personel · ' + p.type : 'Yalnız Sahip'; }
    function planAdm() { var n = admins(0), el = $$('ay-pl-adm'), b = $$('ay-pl-adm-b'); if (el) { el.textContent = n + ' / ' + ADMIN_LIMIT; b.style.width = Math.round(n / ADMIN_LIMIT * 100) + '%'; } }
    function ownNames() { return TEAM.filter(function (p) { return !p.inv; }).map(function (p) { var w = p.n.split(' '); return w[0] + ' ' + w[w.length - 1][0] + '.'; }); }
    SHARED.ownersRefresh = function () {
      var nm = ownNames();
      [['au-own', 0, []], ['tk-own', 0, ['Elif K.']], ['lb-own', 1, ['Elif K.']], ['lt-own', 1, ['Elif K.']]].forEach(function (c) {
        var el = $$(c[0]); if (!el) return; var cur = el.value, all = nm.concat(c[2].filter(function (x) { return nm.indexOf(x) < 0; }));
        el.innerHTML = (c[1] ? '<option value="">Tüm sorumlular</option>' : '') + all.map(function (x) { return '<option>' + x + '</option>'; }).join(''); if (all.indexOf(cur) > -1 || (c[1] && cur === '')) el.value = cur;
      });
    };
    SHARED.ownerSet = function (short) {
      var nw = TEAM.filter(function (p) { var w = p.n.split(' '); return w[0] + ' ' + w[w.length - 1][0] + '.' === short; })[0]; if (!nw) return;
      TEAM.forEach(function (p) { if (p.own) { p.own = false; p.my = true; p.work = p.work || []; } }); nw.own = true;
      peopleRender(); if (SHARED.ownersRefresh) SHARED.ownersRefresh();
    };
    function peopleRender() {
      $$('tm-body').innerHTML = TEAM.map(function (p) {
        return '<tr><td><b style="font-weight:500">' + eh(p.n) + '</b><span class="muted" style="display:block;font-size:12px">' + eh(p.m) + '</span></td><td>' + roleBadges(p) + '</td><td>' + (p.inv ? '<span class="badge soft">Davet bekliyor</span>' : '<span class="badge ok">Aktif</span>') + '</td>' +
          '<td class="r" style="white-space:nowrap">' + (p.own && !p.my ? '<button type="button" class="btn outline sm" data-tmself="' + p.id + '">Merkez yöneticisi rolünü üstlen</button> ' : '') + '' + (p.st && !p.inv ? '<button type="button" class="btn ghost sm" data-tmact="' + p.id + '">Bu kişi olarak görüntüle</button> ' : '') + '<button type="button" class="btn outline sm" data-tmedit="' + p.id + '">Düzenle</button></td></tr>';
      }).join('');
      $$('tm-n').textContent = TEAM.length; planAdm(); permRender(); swap($$('tm-body')); if (SHARED.ownersRefresh) SHARED.ownersRefresh();
    }
    $$('tm-body').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tmact]'); if (!b) return; var p = tOf(+b.getAttribute('data-tmact'));
      SHARED.actAs(p.n, PM.map(function (x, i) { return eff(p, i); }));
    });
    /* İzin matrisi: kendi tek kaydet çubuğu */
    var izBase = '';
    function izSnap() { return Array.prototype.map.call($$('ay-izin').querySelectorAll('input[type=checkbox]'), function (c) { return c.checked ? '1' : '0'; }).join(''); }
    function permRender() {
      var h = '<thead><tr><th>İzin</th>' + TEAM.map(function (p) { return '<th style="text-align:center">' + eh(p.n.split(' ')[0]) + '<span class="muted" style="display:block;font-weight:400;font-size:12px">' + eh(roleShort(p)) + '</span></th>'; }).join('') + '</tr></thead>';
      var b = '<tbody>' + PM.map(function (nm, i) {
        return '<tr><td>' + eh(nm) + (i >= NOPS ? '<span class="muted" style="display:block;font-size:12px">Yalnız Sahip</span>' : '') + '</td>' + TEAM.map(function (p) {
          var on = eff(p, i);
          if (i < NOPS && p.st && !p.my) return '<td style="text-align:center"><input type="checkbox" class="switch" id="ay-pm-' + p.id + '-' + i + '" role="switch" aria-label="' + eh(p.n + ': ' + nm) + '"' + (on ? ' checked' : '') + '></td>';
          var why = p.my ? 'Merkez yöneticisi rolünden gelir' : i >= NOPS ? (on ? 'Sahip rolünden gelir' : 'Yalnız Sahip') : p.own ? 'Sahip rolü tek başına bu yetkiyi vermez' : 'Rol yok';
          return '<td style="text-align:center" title="' + why + '">' + (on ? '<i data-i="check"></i><span class="sr-only">Var, ' + why + '</span>' : '<span class="muted" aria-label="Yok, ' + why + '">–</span>') + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody>';
      $$('tm-perm').innerHTML = h + b; izBase = izSnap(); izSync(); swap($$('tm-perm'));
    }
    var DEPS = [[1, 0], [4, 0], [3, 2]];
    function izSync() {
      var e = '';
      TEAM.forEach(function (p) {
        if (e || !p.st || p.my) return;
        DEPS.forEach(function (d) { if (!e && $$('ay-pm-' + p.id + '-' + d[0]).checked && !$$('ay-pm-' + p.id + '-' + d[1]).checked) e = p.n + ': "' + PM[d[0]] + '" için "' + PM[d[1]] + '" de açık olmalı.'; });
      });
      var dirty = izSnap() !== izBase, w = $$('tm-perr'); w.hidden = !e; w.querySelector('span').textContent = e;
      $$('tm-psave').disabled = !dirty || !!e; $$('tm-pcancel').disabled = !dirty;
      $$('tm-pst').textContent = !dirty ? 'Tüm değişiklikler kaydedildi' : e ? 'Değişiklikleri kaydetmeden önce hataları düzelt' : 'Kaydedilmemiş değişiklikler var'; $$('tm-pst').classList.toggle('dirty', dirty);
    }
    $$('ay-izin').addEventListener('change', izSync);
    $$('ay-izin').addEventListener('submit', function (e) {
      e.preventDefault(); if ($$('tm-psave').disabled) return;
      TEAM.forEach(function (p) { if (p.st && !p.my) for (var i = 0; i < NOPS; i++) p.perm[i] = $$('ay-pm-' + p.id + '-' + i).checked ? 1 : 0; });
      izBase = izSnap(); izSync(); hist('Ekip', ['İzin matrisi güncellendi']); toast('İzinler kaydedildi');
    });
    $$('tm-pcancel').addEventListener('click', function () {
      var b = izBase.split(''); Array.prototype.forEach.call($$('ay-izin').querySelectorAll('input[type=checkbox]'), function (c, i) { c.checked = b[i] === '1'; }); izSync();
    });
    $$('tm-tabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tm]'); if (!b) return; var t = b.getAttribute('data-tm');
      $$('tm-tabs').querySelectorAll('[data-tm]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      view.querySelectorAll('[data-tmp]').forEach(function (p) { p.hidden = p.getAttribute('data-tmp') !== t; });
    });
    /* Ortak onay kutusu */
    function tmDlg(o) {
      $$('tm-dt').textContent = o.t; $$('tm-db').innerHTML = o.b; var ok = $$('tm-dok'); ok.hidden = !o.ok; ok.textContent = o.ok || ''; ok.disabled = !!o.dis; ok.className = 'btn' + (o.danger ? ' danger' : '');
      $$('tm-dcancel').textContent = o.ok ? 'Vazgeç' : 'Kapat'; tmFn = o.fn; $$('tm-dlg').hidden = false; $$('tm-dscrim').hidden = false; swap($$('tm-dlg')); (o.ok && !o.dis ? ok : $$('tm-dcancel')).focus();
    }
    function tmDlgClose() { $$('tm-dlg').hidden = true; $$('tm-dscrim').hidden = true; tmFn = null; }
    $$('tm-dcancel').addEventListener('click', tmDlgClose); $$('tm-dscrim').addEventListener('click', tmDlgClose);
    $$('tm-dok').addEventListener('click', function () { var f = tmFn; tmDlgClose(); if (f) f(); });
    /* Kişi çekmecesi */
    var tmOp = null;
    function tmOpen(p) {
      tmOp = document.activeElement; tmCur = p ? p.id : null;
      $$('tm-title').textContent = p ? 'Rolleri düzenle' : 'Kişi davet et'; $$('tm-sub').textContent = p ? p.n : 'Davet kabul edilene kadar erişim açılmaz.';
      $$('tm-n2').value = p ? p.n : ''; $$('tm-m').value = p ? p.m : ''; $$('tm-n2').readOnly = !!p; $$('tm-m').readOnly = !!p; $$('tm-m-h').textContent = p ? 'Kişi bilgisini yalnız kişinin kendisi düzenler.' : '';
      $$('tm-r-own-w').hidden = !(p && p.own); $$('tm-r-own').checked = !!(p && p.own); $$('tm-r-my').checked = !!(p && p.my); $$('tm-r-st').checked = !!(p && p.st); $$('tm-st').value = p ? p.type : 'Resepsiyon';
      $$('tm-del').hidden = !(p && p.inv); tmCheck(); $$('tm-sheet').hidden = false; $$('tm-scrim').hidden = false; (p ? $$('tm-r-my') : $$('tm-n2')).focus(); swap($$('tm-sheet'));
    }
    function tmClose() { $$('tm-sheet').hidden = true; $$('tm-scrim').hidden = true; if (tmOp) tmOp.focus(); }
    function tmDiff() {
      var p = tOf(tmCur), my = $$('tm-r-my').checked, st = $$('tm-r-st').checked, add = [], rem = [];
      if (!p) { if (my) add.push('Merkez yöneticisi'); if (st) add.push('Personel'); return { add: add, rem: rem, my: my, st: st }; }
      if (my && !p.my) add.push('Merkez yöneticisi'); if (!my && p.my) rem.push('Merkez yöneticisi');
      if (st && !p.st) add.push('Personel'); if (!st && p.st) rem.push('Personel');
      return { add: add, rem: rem, my: my, st: st, type: $$('tm-st').value };
    }
    function tmCheck() {
      var p = tOf(tmCur), d = tmDiff(), e = '', n = $$('tm-n2').value.trim(), m = $$('tm-m').value.trim().toLocaleLowerCase('tr');
      $$('tm-st-w').hidden = !d.st;
      if (!p) { if (!n) e = 'Ad soyad gerekli.'; else if (!/^\S+@\S+\.\S+$/.test(m)) e = 'Geçerli bir e-posta gir.'; else if (TEAM.some(function (x) { return x.m.toLocaleLowerCase('tr') === m; })) e = 'Bu e-posta zaten ekipte.'; }
      if (!e && !d.my && !d.st && !p) e = 'En az bir rol seç.';
      if (!e && d.my && !(p && (p.own || p.my)) && admins(p ? p.id : 0) + 1 > ADMIN_LIMIT) e = 'Plan sınırı: yönetici hesabı ' + admins(0) + ' / ' + ADMIN_LIMIT + '. Yeni Merkez yöneticisi için planı yükselt ya da bir yönetici hesabını kaldır.';
      var w = $$('tm-err'); w.hidden = !e; w.querySelector('span').textContent = e;
      var changed = !p || d.add.length || d.rem.length || (p.st && d.st && d.type !== p.type);
      $$('tm-save').disabled = !!e || !changed; $$('tm-save').textContent = !p ? 'Davet gönder' : d.rem.length ? 'Önizlemeye geç' : 'Kaydet';
      var eff2 = [];
      if (!p) eff2.push('Davet e-postası gider, kişi kabul edene kadar erişimi yoktur.');
      if (d.add.length) eff2.push('Eklenecek: ' + d.add.join(', ') + '.');
      if (d.rem.length) eff2.push('Kaldırılacak: ' + d.rem.join(', ') + '. Kaybedilecek yetkiler ve açık işler bir sonraki adımda görünür.');
      if (d.my) eff2.push('Merkez yöneticisi merkezin tüm operasyon ve finans işlerini yapar.');
      if (d.st && !d.my) eff2.push('Personel izinleri İzinler sekmesinden ayarlanır, yeni personelde yalnız görüntüleme ve rezervasyon açıktır.');
      if (p && !p.own && !d.my && !d.st) eff2.push('Hiç rol kalmayacak: kişi ekipten çıkarılır.');
      if (p && p.own && !d.my) eff2.push('Sahip rolü tek başına finans ya da merkez yetkisi vermez.');
      if (!eff2.length) eff2.push('Değişiklik yok.');
      $$('tm-eff').innerHTML = eff2.map(function (x) { return '<li><span class="ch" style="color:var(--foreground)">' + eh(x) + '</span></li>'; }).join('');
    }
    $$('tm-form').addEventListener('input', tmCheck); $$('tm-form').addEventListener('change', tmCheck); $$('tm-form').addEventListener('submit', function (e) { e.preventDefault(); });
    function apply(p, d) { p.my = d.my; p.st = d.st; if (d.st) p.type = d.type; if (d.st && !p.perm.length) p.perm = [1, 0, 1, 0, 0, 0, 0, 0, 0, 0]; }
    function removePreview(p, d) {
      var np = { id: p.id, own: p.own, my: d.my, st: d.st, perm: p.perm }, gone = !np.own && !np.my && !np.st;
      var lost = [], i; for (i = 0; i < PM.length; i++) if (eff(p, i) && !eff(np, i)) lost.push(PM[i]);
      var others = TEAM.filter(function (x) { return x.id !== p.id && x.my; }), needHand = p.work.length && (!np.my && (p.my || gone));
      if (p.my && !d.my && !others.length) { tmDlg({ t: 'Rol kaldırılamaz', b: '<p class="muted">' + eh(p.n) + ' bu merkezin son Merkez yöneticisi. Önce başka bir kişiye bu rolü ver.</p>' }); return; }
      var body = '<p class="muted">' + eh(p.n) + ': ' + d.rem.join(', ') + ' rolü kaldırılacak.</p>' +
        '<p class="sub" style="margin:0">Kaybedilecek yetkiler (' + lost.length + ')</p><ul class="aff">' + (lost.length ? lost.map(function (x) { return '<li><span class="ch" style="color:var(--foreground)">' + eh(x) + '</span></li>'; }).join('') : '<li><span class="ch">Yetki kaybı yok.</span></li>') + '</ul>' +
        '<p class="sub" style="margin:0">Açık işler (' + p.work.length + ')</p><ul class="aff">' + (p.work.length ? p.work.map(function (x) { return '<li><span class="ch" style="color:var(--foreground)">' + eh(x) + '</span></li>'; }).join('') : '<li><span class="ch">Açık iş yok.</span></li>') + '</ul>' +
        (needHand ? '<div class="field"><label class="label" for="tm-hand">Açık işleri devret<span class="hint">Zorunlu</span></label><select class="select" id="tm-hand">' + others.map(function (x) { return '<option value="' + x.id + '">' + eh(x.n) + '</option>'; }).join('') + '</select></div>' : '') +
        (gone ? '<p class="note" style="margin:0"><i data-i="lock"></i><span>Başka rolü kalmadığı için ekipten çıkarılır, oturumları kapatılır. Yaptığı işlemler kayıtta kalır.</span></p>' : '');
      tmDlg({ t: 'Rol kaldırma önizlemesi', b: body, ok: 'Rolü kaldır', danger: true, fn: function () {
        var h = needHand ? tOf(+$$('tm-hand').value) : null;
        if (h) { h.work = h.work.concat(p.work.map(function (x) { return x + ' (devralındı: ' + p.n.split(' ')[0] + ')'; })); p.work = []; }
        if (gone) TEAM.splice(TEAM.indexOf(p), 1); else apply(p, d);
        hist('Ekip', [p.n + (gone ? ' ekipten çıkarıldı' : ': ' + d.rem.join(', ') + ' rolü kaldırıldı')]); tmClose(); peopleRender(); toast(gone ? p.n + ' ekipten çıkarıldı' : d.rem.join(', ') + ' rolü kaldırıldı' + (h ? ', açık işler ' + h.n + ' kişisine devredildi' : ''));
      } });
      if (needHand) { /* devir seçimi zorunlu: ilk seçenek varsayılan */ }
    }
    $$('tm-save').addEventListener('click', function () {
      if ($$('tm-save').disabled) return; var p = tOf(tmCur), d = tmDiff();
      if (!p) {
        TEAM.push({ id: tid++, n: $$('tm-n2').value.trim(), m: $$('tm-m').value.trim(), own: false, my: d.my, st: d.st, type: d.type || 'Resepsiyon', inv: true, perm: d.st ? [1, 0, 1, 0, 0, 0, 0, 0, 0, 0] : [], work: [] });
        tmClose(); peopleRender(); hist('Ekip', [$$('tm-n2').value.trim() + ' davet edildi']); toast('Davet gönderildi'); return;
      }
      if (d.rem.length) { removePreview(p, d); return; }
      apply(p, d); tmClose(); peopleRender(); hist('Ekip', [p.n + ' rolleri güncellendi']); toast('Roller kaydedildi');
    });
    $$('tm-del').addEventListener('click', function () {
      var p = tOf(tmCur); tmDlg({ t: 'Daveti geri çek', b: '<p class="muted">' + eh(p.n) + ' kişisine gönderilen davet geçersiz olur. Henüz erişimi olmadığı için yetki ya da açık iş etkilenmez.</p>', ok: 'Daveti geri çek', danger: true, fn: function () { TEAM.splice(TEAM.indexOf(p), 1); tmClose(); peopleRender(); toast('Davet geri çekildi'); } });
    });
    $$('tm-x').addEventListener('click', tmClose); $$('tm-cancel').addEventListener('click', tmClose); $$('tm-scrim').addEventListener('click', tmClose);
    $$('tm-add').addEventListener('click', function () { tmOpen(null); });
    $$('tm-body').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tmedit]'), s = e.target.closest('[data-tmself]');
      if (b) tmOpen(tOf(+b.getAttribute('data-tmedit')));
      else if (s) { var p = tOf(+s.getAttribute('data-tmself')); p.my = true; peopleRender(); toast('Merkez yöneticisi rolü üstlenildi'); }
    });
    peopleRender();

    /* Ayarlar S12 (A8): marka, politikalar, şablonlar, değişiklik geçmişi, varsayılana sıfırlama */
    var HCLK = 30;
    var HIST = [
      { at: '3 Kas 17:40', by: 'Ayşe Y.', sec: 'Rezervasyon', lines: ['Ücretsiz iptal süresi: 4 saat önce → 2 saat önce'] },
      { at: '28 Eki 11:05', by: 'Ayşe Y.', sec: 'Salonlar', lines: ['Salon B oda sınırı: 14 → 12'] },
      { at: '20 Eki 09:12', by: 'Ayşe Y.', sec: 'Genel', lines: ['Telefon: +90 212 000 00 01 → +90 212 000 00 00'] },
      { at: '15 Eki 16:30', by: 'Mehmet K.', sec: 'Bildirimler', lines: ['Günlük özet: Açık → Kapalı'] }
    ];
    var HSEC = ['Genel', 'Rezervasyon', 'Politikalar', 'Salonlar', 'Bildirimler', 'Şablonlar', 'Yayın', 'Ekip', 'Plan'];
    function hist(sec, lines) { if (SHARED.audit && sec === 'Ekip') SHARED.audit('Ekip', (lines && lines[0]) || 'Ekip değişikliği', 'Ekip', 'ok', ''); HIST.unshift({ at: '4 Kas 14:' + (HCLK++), by: 'Ayşe Y.', sec: sec, lines: lines && lines.length ? lines : ['Değişiklik kaydedildi'] }); histRender(); }
    function histRender() {
      var f = $$('hs-f').value, rows = HIST.filter(function (h) { return !f || h.sec === f; });
      $$('hs-body').innerHTML = rows.map(function (h) { return '<tr><td class="tnum" style="white-space:nowrap">' + h.at + '</td><td>' + eh(h.by) + '</td><td><span class="badge soft">' + h.sec + '</span></td><td>' + h.lines.map(function (l) { return '<span style="display:block">' + eh(l) + '</span>'; }).join('') + '</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">Bu bölümde kayıt yok.</td></tr>';
      $$('hs-cnt').textContent = rows.length + ' kayıt';
    }
    $$('hs-f').innerHTML = '<option value="">Tüm bölümler</option>' + HSEC.map(function (s) { return '<option>' + s + '</option>'; }).join('');
    $$('hs-f').addEventListener('change', histRender);
    SHARED.hist = hist; SHARED.histAll = function () { return HIST; };

    /* Marka */
    var MK = [['Grafit', 'oklch(0.27 0 0)', 0.27], ['Mavi', 'oklch(0.55 0.2 260)', 0.55], ['Yeşil', 'oklch(0.6 0.15 155)', 0.6], ['Kırmızı', 'oklch(0.58 0.22 27)', 0.58], ['Turuncu', 'oklch(0.78 0.16 60)', 0.78], ['Mor', 'oklch(0.52 0.22 300)', 0.52]];
    var mkLogo = '', mkSaved = '', mkErr = '';
    function mkSel() { return MK.filter(function (m) { return m[0] === $$('ay-mk-col').value; })[0] || MK[0]; }
    function mkPaint() {
      var c = mkSel(), dark = c[2] > 0.65, txt = dark ? 'oklch(0.2 0 0)' : 'oklch(0.98 0 0)', nm = $$('ay-ad').value.trim() || 'Stüdyo';
      $$('ay-mk-sw').innerHTML = MK.map(function (m) { return '<button type="button" role="radio" aria-checked="' + (m === c) + '" aria-label="' + m[0] + '" data-mk="' + m[0] + '" style="width:32px;height:32px;border-radius:999px;border:2px solid ' + (m === c ? 'var(--foreground)' : 'var(--border)') + ';background:' + m[1] + ';cursor:pointer;box-shadow:inset 0 0 0 2px var(--background)"></button>'; }).join('');
      $$('ay-mk-ch').textContent = c[0] + (dark ? ', düğme yazısı koyu seçilir' : ', düğme yazısı beyaz') + ' (okunabilir kontrast)';
      var logo = mkLogo ? '<img src="' + mkLogo + '" alt="" style="width:28px;height:28px;border-radius:6px;object-fit:cover;background:#fff">' : '<span style="width:28px;height:28px;border-radius:6px;background:' + txt + ';color:' + c[1] + ';display:grid;place-items:center;font-size:12px;font-weight:600">' + eh(nm.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('').toLocaleUpperCase('tr')) + '</span>';
      $$('ay-mk-pv').innerHTML = '<div style="border:1px solid var(--border);border-radius:10px;overflow:hidden"><div style="background:' + c[1] + ';color:' + txt + ';padding:12px 14px;display:flex;align-items:center;gap:10px">' + logo + '<b style="font-weight:600">' + eh(nm) + '</b></div><div style="padding:14px;display:grid;gap:10px"><span class="muted" style="font-size:13px">Üye sayfası ve e-posta başlığı böyle görünür.</span><span style="justify-self:start;background:' + c[1] + ';color:' + txt + ';padding:6px 12px;border-radius:8px;font-weight:500;font-size:13px">Rezervasyon yap</span></div></div>';
      $$('ay-mk-fn').textContent = $$('ay-mk-ln').value; $$('ay-mk-lx').hidden = !$$('ay-mk-ln').value;
      var w = $$('ay-mk-err'); w.hidden = !mkErr; w.querySelector('span').textContent = mkErr;
    }
    $$('ay-mk-sw').addEventListener('click', function (e) { var b = e.target.closest('[data-mk]'); if (!b) return; $$('ay-mk-col').value = b.getAttribute('data-mk'); $$('ay-mk-col').dispatchEvent(new Event('change', { bubbles: true })); });
    $$('ay-mk-file').addEventListener('change', function () {
      var f = this.files[0]; mkErr = ''; if (!f) return;
      if (['image/png', 'image/svg+xml', 'image/webp'].indexOf(f.type) < 0) mkErr = 'Logo PNG, SVG ya da WebP olmalı.';
      else if (f.size > 1048576) mkErr = 'Logo en fazla 1 MB olabilir.';
      if (mkErr) { this.value = ''; mkPaint(); $$('ay-marka').dispatchEvent(new Event('change', { bubbles: true })); return; }
      var r = new FileReader(); r.onload = function () { mkLogo = r.result; $$('ay-mk-ln').value = f.name; $$('ay-mk-ln').dispatchEvent(new Event('change', { bubbles: true })); mkPaint(); }; r.readAsDataURL(f);
    });
    $$('ay-mk-lx').addEventListener('click', function () { mkLogo = ''; mkErr = ''; $$('ay-mk-file').value = ''; $$('ay-mk-ln').value = ''; $$('ay-mk-ln').dispatchEvent(new Event('change', { bubbles: true })); mkPaint(); });
    $$('ay-genel').addEventListener('input', mkPaint);
    bind($$('ay-marka'), function () { return !mkErr; }, 'Marka kaydedildi', function () { mkSaved = mkLogo; });
    $$('ay-marka').querySelector('[data-cancel]').addEventListener('click', function () { mkErr = ''; mkLogo = $$('ay-mk-ln').value ? mkSaved : ''; mkPaint(); });
    mkPaint();

    /* Varsayılana sıfırlama (settings_reset_preview/apply): Rezervasyon */
    var KF = $$('ay-kural'), KDEF = snap(KF), resetFlag = false;
    $$('ay-reset').addEventListener('click', function () {
      var cur = snap(KF), lines = diffOf(KF, cur, KDEF);
      if (!lines.length) { tmDlg({ t: 'Varsayılana sıfırla', b: '<p class="muted">Rezervasyon kuralları zaten varsayılan değerlerde.</p>' }); return; }
      tmDlg({ t: 'Rezervasyon kurallarını sıfırla', b: '<p class="muted">Şu alanlar varsayılana döner. Mevcut rezervasyonlar etkilenmez, yalnız sonraki işlemlere uygulanır.</p><ul class="aff">' + lines.map(function (l) { return '<li><span class="ch" style="color:var(--foreground)">' + eh(l) + '</span></li>'; }).join('') + '</ul>', ok: lines.length + ' alanı sıfırla', danger: true, fn: function () {
        KF.querySelectorAll('input:not([readonly]),select').forEach(function (f, i) { if (f.type === 'checkbox') f.checked = KDEF[i] === 'true'; else f.value = KDEF[i]; });
        KF.dispatchEvent(new Event('change', { bubbles: true })); resetFlag = true; KF.dispatchEvent(new Event('submit', { cancelable: true }));
      } });
    });
    SHARED.resetNote = function () { var r = resetFlag; resetFlag = false; return r; };

    /* Politikalar (policy_publish): sürümlü yayın */
    var YN = [['1', 'Evet'], ['0', 'Hayır']];
    var POL = [
      { id: 'uyg', n: 'Uygunluk politikası', f: [['bos', 'Paketsiz üye derse katılabilir', YN], ['den', 'Deneme dersi kişi başı bir kez', YN], ['bor', 'Açık borçlu üyenin yeni rezervasyonu', [['block', 'Engellenir'], ['warn', 'Uyarıyla izin verilir'], ['allow', 'İzin verilir']]]], v: { bos: '0', den: '1', bor: 'warn' }, ver: 2, since: '1 Eki', h: [{ v: 2, at: '1 Eki', by: 'Ayşe Y.', ch: 'Açık borçlu üye: Engellenir → Uyarıyla izin verilir' }, { v: 1, at: '12 Eyl', by: 'Ayşe Y.', ch: 'İlk yayın' }] },
      { id: 'kat', n: 'Katılım politikası', f: [['gec', 'Ders başladıktan sonra katılım', [['0', 'Kabul edilmez'], ['10', '10 dakikaya kadar'], ['15', '15 dakikaya kadar'], ['99', 'Sınırsız']]], ['gel', 'Gelmedi işareti', [['bitis', 'Ders bitince'], ['15', 'Başlangıçtan 15 dakika sonra']]]], v: { gec: '10', gel: 'bitis' }, ver: 1, since: '12 Eyl', h: [{ v: 1, at: '12 Eyl', by: 'Ayşe Y.', ch: 'İlk yayın' }] },
      { id: 'neg', n: 'Negatif limit politikası', f: [['izin', 'Negatif hakka izin', YN], ['max', 'En fazla eksi hak', [['1', '1 hak'], ['2', '2 hak'], ['3', '3 hak']]]], v: { izin: '1', max: '1' }, ver: 3, since: '20 Eki', h: [{ v: 3, at: '20 Eki', by: 'Mehmet K.', ch: 'En fazla eksi hak: 2 hak → 1 hak' }, { v: 2, at: '2 Eki', by: 'Ayşe Y.', ch: 'Negatif hakka izin: Hayır → Evet' }, { v: 1, at: '12 Eyl', by: 'Ayşe Y.', ch: 'İlk yayın' }] },
      { id: 'tah', n: 'Tahsilat yöntemi politikası', f: [['nak', 'Nakit kabul edilir', YN], ['hav', 'Havale/EFT kabul edilir', YN], ['pos', 'POS ile kart kabul edilir', YN], ['vad', 'Taksit vadesi', [['0', 'Peşin'], ['7', '7 gün'], ['14', '14 gün'], ['30', '30 gün']]]], v: { nak: '1', hav: '1', pos: '0', vad: '0' }, ver: 1, since: '12 Eyl', h: [{ v: 1, at: '12 Eyl', by: 'Ayşe Y.', ch: 'İlk yayın' }] }
    ];
    function pText(p, k, val) { var f = p.f.filter(function (x) { return x[0] === k; })[0]; var o = f[2].filter(function (x) { return x[0] === val; })[0]; return o ? o[1] : val; }
    function pSum(p) { return p.f.map(function (f) { return f[1] + ': ' + pText(p, f[0], p.v[f[0]]); }).join(' · '); }
    function poRender() {
      $$('po-body').innerHTML = POL.map(function (p) { return '<tr><td><b style="font-weight:500">' + p.n + '</b></td><td class="tnum">v' + p.ver + '<span class="muted" style="display:block;font-size:12px">' + p.since + ' tarihinden beri</span></td><td class="muted" style="font-size:13px;max-width:28rem">' + eh(pSum(p)) + '</td><td class="r"><button type="button" class="btn outline sm" data-po="' + p.id + '">Yeni sürüm</button></td></tr>'; }).join('');
    }
    var poCur = null, poVal = null, poOp = null;
    function poDiff() { return poCur.f.filter(function (f) { return poVal[f[0]] !== poCur.v[f[0]]; }).map(function (f) { return f[1] + ': ' + pText(poCur, f[0], poCur.v[f[0]]) + ' → ' + pText(poCur, f[0], poVal[f[0]]); }); }
    function poPaint() {
      var d = poDiff();
      $$('po-eff').innerHTML = (d.length ? d.map(function (l) { return '<li><span class="ch" style="color:var(--foreground)">' + eh(l) + '</span></li>'; }).join('') + '<li><span class="ch">v' + (poCur.ver + 1) + ' hemen yürürlüğe girer. Mevcut rezervasyon ve satışlar önceki sürümle devam eder.</span></li>' : '<li><span class="ch">Değişiklik yok.</span></li>');
      $$('po-pub').disabled = !d.length;
    }
    function poOpen(id) {
      poOp = document.activeElement; poCur = POL.filter(function (p) { return p.id === id; })[0]; poVal = {}; Object.keys(poCur.v).forEach(function (k) { poVal[k] = poCur.v[k]; });
      $$('po-title').textContent = poCur.n; $$('po-sub').textContent = 'Yürürlükteki: v' + poCur.ver;
      $$('po-fields').innerHTML = poCur.f.map(function (f) { return '<div class="field"><label class="label" for="po-f-' + f[0] + '">' + f[1] + '</label><select class="select" id="po-f-' + f[0] + '" data-k="' + f[0] + '">' + f[2].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === poVal[f[0]] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>'; }).join('');
      $$('po-hist').innerHTML = poCur.h.map(function (h) { return '<li><div class="row-l"><span>v' + h.v + ' · ' + eh(h.ch) + '</span><span class="tnum muted">' + h.at + ', ' + eh(h.by) + '</span></div></li>'; }).join('');
      poPaint(); $$('po-sheet').hidden = false; $$('po-scrim').hidden = false; $$('po-fields').querySelector('select').focus(); swap($$('po-sheet'));
    }
    function poClose() { $$('po-sheet').hidden = true; $$('po-scrim').hidden = true; if (poOp) poOp.focus(); }
    $$('po-fields').addEventListener('change', function (e) { var k = e.target.getAttribute('data-k'); if (k) { poVal[k] = e.target.value; poPaint(); } });
    $$('po-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('po-pub').addEventListener('click', function () {
      if ($$('po-pub').disabled) return; var d = poDiff();
      tmDlg({ t: poCur.n + ': v' + (poCur.ver + 1) + ' yayınlansın mı', b: '<ul class="aff">' + d.map(function (l) { return '<li><span class="ch" style="color:var(--foreground)">' + eh(l) + '</span></li>'; }).join('') + '</ul><p class="note" style="margin:0"><i data-i="lock"></i><span>Önceki sürüm geçmişte kalır. Mevcut rezervasyon ve satışlar etkilenmez.</span></p>', ok: 'Yayınla', fn: function () {
        poCur.ver++; poCur.since = '4 Kas'; poCur.h.unshift({ v: poCur.ver, at: '4 Kas', by: 'Ayşe Y.', ch: d.join('; ') }); Object.keys(poVal).forEach(function (k) { poCur.v[k] = poVal[k]; });
        hist('Politikalar', [poCur.n + ' v' + poCur.ver + ' yayınlandı'].concat(d)); poClose(); poRender(); toast(poCur.n + ' v' + poCur.ver + ' yayınlandı');
      } });
    });
    $$('po-x').addEventListener('click', poClose); $$('po-cancel').addEventListener('click', poClose); $$('po-scrim').addEventListener('click', poClose);
    $$('po-body').addEventListener('click', function (e) { var b = e.target.closest('[data-po]'); if (b) poOpen(b.getAttribute('data-po')); });
    poRender();

    /* Şablonlar */
    var VARS = ['uye_adi', 'ders_adi', 'tarih', 'saat', 'kalan_hak', 'borc', 'bitis_tarihi', 'teklif_suresi', 'studyo_adi'];
    var SAMPLE = { uye_adi: 'Cem Demir', ders_adi: 'Salsa orta', tarih: 'Çar 4 Kas', saat: '19:00', kalan_hak: '2', borc: '₺450', bitis_tarihi: '30 Kasım', teklif_suresi: '15 dakika', studyo_adi: 'Örnek Dans Stüdyosu' };
    var TPLS = [
      { n: 'Paket bitiş hatırlatması', kind: 'Hatırlatma', must: false, on: true, s: 'Paketin {bitis_tarihi} tarihinde bitiyor', b: 'Merhaba {uye_adi}, paketin {bitis_tarihi} tarihinde sona erecek. Yenilemek için {studyo_adi} ekibine yazabilirsin.', req: [] },
      { n: 'Hak azaldı bildirimi', kind: 'Hatırlatma', must: false, on: true, s: 'Kalan hakkın: {kalan_hak}', b: 'Merhaba {uye_adi}, paketinde {kalan_hak} ders hakkın kaldı. Yeni dersler için paketini yenileyebilirsin.', req: [] },
      { n: 'Ders planı hatırlatması', kind: 'Hatırlatma', must: false, on: true, s: 'Bu hafta derse gelmeyi unutma', b: 'Merhaba {uye_adi}, bu hafta için yaklaşan bir rezervasyonun yok. {studyo_adi} programına göz atabilirsin.', req: [] },
      { n: 'Borç hatırlatması', kind: 'Hatırlatma', must: false, on: true, s: 'Açık bakiye hatırlatması', b: 'Merhaba {uye_adi}, {borc} tutarında açık bakiyen görünüyor. Ödeme için {studyo_adi} ekibiyle görüşebilirsin.', req: ['borc'] },
      { n: 'Yer teklifi', kind: 'İşlemsel', must: true, on: true, s: '{ders_adi} için yer açıldı', b: 'Merhaba {uye_adi}, {ders_adi} dersinde ({tarih} {saat}) yer açıldı. Teklif {teklif_suresi} geçerli, süre dolunca sıradaki üyeye geçer.', req: ['teklif_suresi'] },
      { n: 'Rezervasyon onayı', kind: 'İşlemsel', must: true, on: true, s: 'Rezervasyonun onaylandı', b: 'Merhaba {uye_adi}, {ders_adi} dersi için {tarih} {saat} rezervasyonun onaylandı.', req: ['ders_adi', 'tarih'] }
    ];
    SHARED.tpl = function () { return TPLS.filter(function (t) { return t.kind === 'Hatırlatma' && t.on; }).map(function (t) { return t.n; }); };
    SHARED.tplArchived = function (n) { var t = TPLS.filter(function (x) { return x.n === n; })[0]; return !!t && !t.on; };
    function tUse(n) { return SHARED.otUse ? SHARED.otUse(n) : []; }
    function tpRender() {
      $$('tp-body').innerHTML = TPLS.map(function (t) {
        var u = tUse(t.n); return '<tr><td><b style="font-weight:500">' + t.n + '</b></td><td>' + t.kind + (t.must ? '<span class="muted" style="display:block;font-size:12px">Zorunlu, kapatılamaz</span>' : '') + '</td><td>' + (t.on ? '<span class="badge ok">Yayında</span>' : '<span class="badge soft">Arşivde</span>') + '</td><td>' + (u.length ? eh(u.join(', ')) : '<span class="muted">Kullanılmıyor</span>') + '</td><td class="r"><button type="button" class="btn outline sm" data-tp="' + eh(t.n) + '">Düzenle</button></td></tr>';
      }).join('');
    }
    SHARED.tpRefresh = tpRender;
    var tpCur = null, tpOp = null;
    function tpRender2(txt) { return txt.replace(/\{(\w+)\}/g, function (m, k) { return SAMPLE[k] != null ? SAMPLE[k] : m; }); }
    function tpOpen(n) {
      tpOp = document.activeElement; tpCur = TPLS.filter(function (t) { return t.n === n; })[0];
      $$('tp-title').textContent = tpCur.n; $$('tp-sub').textContent = tpCur.kind + (tpCur.must ? ', zorunlu işlem bildirimi' : '') + ' · ' + (tpCur.on ? 'Yayında' : 'Arşivde');
      $$('tp-s').value = tpCur.s; $$('tp-b').value = tpCur.b;
      $$('tp-vars').innerHTML = '<span class="muted" style="font-size:12px;align-self:center">Değişken ekle:</span>' + VARS.map(function (v) { return '<button type="button" class="btn outline sm" data-v="' + v + '" style="height:26px;padding:0 8px;font-size:12px">{' + v + '}</button>'; }).join('');
      $$('tp-arch').textContent = tpCur.on ? 'Arşivle' : 'Yayına al'; $$('tp-arch').disabled = tpCur.must; $$('tp-arch').title = tpCur.must ? 'Zorunlu işlem şablonu arşivlenemez' : '';
      tpCheck(); $$('tp-sheet').hidden = false; $$('tp-scrim').hidden = false; $$('tp-s').focus(); swap($$('tp-sheet'));
    }
    function tpClose() { $$('tp-sheet').hidden = true; $$('tp-scrim').hidden = true; if (tpOp) tpOp.focus(); }
    function tpCheck() {
      var s = $$('tp-s').value.trim(), b = $$('tp-b').value.trim(), e = '', all = (s + ' ' + b).match(/\{[^}]*\}/g) || [];
      var bad = all.filter(function (x) { return VARS.indexOf(x.slice(1, -1)) < 0; });
      if (!s) e = 'Konu gerekli.'; else if (b.length < 10) e = 'Metin en az 10 karakter olmalı.';
      else if (bad.length) e = 'Bilinmeyen değişken: ' + bad[0] + '. Aşağıdaki listeden seç.';
      else { var miss = tpCur.req.filter(function (r) { return (s + ' ' + b).indexOf('{' + r + '}') < 0; }); if (miss.length) e = 'Bu şablonda {' + miss[0] + '} bulunmalı.'; }
      var w = $$('tp-err'); w.hidden = !e; w.querySelector('span').textContent = e;
      $$('tp-save').disabled = !!e || (s === tpCur.s && b === tpCur.b);
      $$('tp-pvs').textContent = tpRender2(s); $$('tp-pvb').textContent = tpRender2(b);
    }
    $$('tp-form').addEventListener('input', tpCheck); $$('tp-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('tp-vars').addEventListener('click', function (e) { var bt = e.target.closest('[data-v]'); if (!bt) return; var t = $$('tp-b'), p = t.selectionStart == null ? t.value.length : t.selectionStart, ins = '{' + bt.getAttribute('data-v') + '}'; t.value = t.value.slice(0, p) + ins + t.value.slice(t.selectionEnd == null ? p : t.selectionEnd); t.focus(); t.selectionStart = t.selectionEnd = p + ins.length; tpCheck(); });
    $$('tp-save').addEventListener('click', function () { if ($$('tp-save').disabled) return; tpCur.s = $$('tp-s').value.trim(); tpCur.b = $$('tp-b').value.trim(); hist('Şablonlar', [tpCur.n + ' metni güncellendi']); tpClose(); tpRender(); toast('Şablon kaydedildi'); });
    $$('tp-arch').addEventListener('click', function () {
      if ($$('tp-arch').disabled) return; var u = tUse(tpCur.n);
      if (tpCur.on && u.length) { tmDlg({ t: 'Arşivlenemez', b: '<p class="muted">Bu şablonu kullanan otomasyon var: ' + eh(u.join(', ')) + '. Önce otomasyondaki şablonu değiştir.</p>' }); return; }
      tmDlg({ t: tpCur.on ? 'Şablonu arşivle' : 'Şablonu yayına al', b: '<p class="muted">' + eh(tpCur.n) + (tpCur.on ? ' arşive alınır, yeni otomasyonlarda seçilemez.' : ' yeniden seçilebilir olur.') + '</p>', ok: tpCur.on ? 'Arşivle' : 'Yayına al', danger: tpCur.on, fn: function () { tpCur.on = !tpCur.on; hist('Şablonlar', [tpCur.n + (tpCur.on ? ' yayına alındı' : ' arşive alındı')]); tpClose(); tpRender(); toast(tpCur.on ? 'Şablon yayında' : 'Şablon arşivlendi'); } });
    });
    $$('tp-x').addEventListener('click', tpClose); $$('tp-cancel').addEventListener('click', tpClose); $$('tp-scrim').addEventListener('click', tpClose);
    $$('tp-body').addEventListener('click', function (e) { var b = e.target.closest('[data-tp]'); if (b) tpOpen(b.getAttribute('data-tp')); });
    tpRender(); histRender();

    /* Abonelik: plan değiştir, kart, fatura, iptal */
    var PLS = { baslangic: { n: 'Başlangıç', p: 490, mem: 100, sal: 1, adm: 1 }, studyo: { n: 'Stüdyo', p: 990, mem: 250, sal: 5, adm: 3 }, isletme: { n: 'İşletme', p: 1990, mem: 1250, sal: 15, adm: 10 } };
    var PO = ['baslangic', 'studyo', 'isletme'], SUB = { cur: 'studyo', pend: null, cancel: false, card: 'Visa •••• 4242', exp: '08/28' }, USE = { mem: 10, sal: 3 }, plCur = null, plOp = null;
    var INV = [['1 Kas', 990], ['1 Eki', 990], ['1 Eyl', 990]], plInv = [];
    function tl(n) { return '₺' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    
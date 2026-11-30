/* ---------- Stüdyo 2: kurulum, dersler ve salonlar, uygunluk, kapanışlar (kurgusal veri) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="studyo"]');
    var SD = SHARED.sd, TYPES = SD.TYPES, IN = SD.IN, S = SHARED.cal;
    var DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var TODAY = '2026-11-04'; function PMAX() { return SHARED.planHas && !SHARED.planHas('multiroom') ? 1 : 5; }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function pd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function wd(d) { return (d.getDay() + 6) % 7; }
    function fd(s) { var d = pd(s); return DAYS[wd(d)] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; }
    function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
    function tm(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
    function first(n) { var p = n.split(' '); return p[0] + ' ' + p[1][0] + '.'; }

    /* Veri: ders türü ve salon alanları bu modülde tamamlanır */
    var META = { 'Salsa başlangıç': [60, 14, ['Salon A']], 'Salsa orta': [60, 12, ['Salon A', 'Salon B']], 'Bachata başlangıç': [60, 12, ['Salon B', 'Salon A']], 'Bachata orta': [60, 12, ['Salon B']], 'Arjantin tango teknik': [60, 12, ['Salon A']], 'Pilates mat': [60, 10, ['Salon B']], 'Özel ders': [45, 1, ['Stüdyo C']] };
    TYPES.forEach(function (t) { var m = META[t.n]; t.len = m[0]; t.cap = m[1]; t.allow = m[2].slice(); t.on = true; });
    var ROOMS = [{ n: 'Salon A', cap: 16, kind: 'Grup dersi', on: true }, { n: 'Salon B', cap: 12, kind: 'Grup dersi', on: true }, { n: 'Stüdyo C', cap: 2, kind: 'Özel ders', on: true }];
    var AV = {};
    function mk(a) { return DAYS.map(function (d, i) { return a[i] || null; }); }
    AV[1] = mk([['14:00', '21:00'], null, ['14:00', '21:00'], ['17:00', '21:00']]);
    AV[2] = mk([['17:00', '21:00'], null, ['17:00', '21:00'], ['17:00', '21:00'], null, ['10:00', '14:00']]);
    AV[3] = mk([null, ['17:00', '21:00'], null, null, ['17:00', '21:00']]);
    AV[5] = mk([['10:00', '18:00'], ['10:00', '18:00'], ['10:00', '18:00'], ['10:00', '18:00'], ['10:00', '18:00'], ['10:00', '18:00']]);
    var CL = [
      { id: 1, k: 'studio', who: '', from: '2026-10-29', to: '2026-10-29', why: 'Resmi tatil', pol: 'cancel', past: true, aff: 4 },
      { id: 2, k: 'studio', who: '', from: '2026-11-10', to: '2026-11-10', why: 'Resmi tatil', pol: 'cancel' },
      { id: 3, k: 'room', who: 'Salon B', from: '2026-11-17', to: '2026-11-18', why: 'Bakım ya da tadilat', pol: 'cancel' },
      { id: 4, k: 'coach', who: 'Elif Kara', from: '2026-11-23', to: '2026-11-27', why: 'Yıllık izin', pol: 'keep' }
    ], nextCl = 5;

    function typeOf(t) { return TYPES.filter(function (x) { return t.indexOf(x.n) === 0; })[0]; }
    function coachOf(ses) { var ty = typeOf(ses.t); return ty ? IN.filter(function (e) { return e.on && e.d.indexOf(ty.n) > -1; }) : []; }
    function roomUse(n) { return TYPES.filter(function (t) { return t.salon === n; }); }
    function roomWeekly(n) { return SHARED.calAll().filter(function (o) { return !o.x && o.s.r === n; }).length; }
    function syncW() { TYPES.forEach(function (t) { t.w = SHARED.calAll().filter(function (o) { return !o.x && o.s.t.indexOf(t.n) === 0; }).length; }); }
    function activeRooms() { return ROOMS.filter(function (r) { return r.on; }); }

    /* Kurulum listesi */
    var tabsEl = $$('sd-tabs');
    function tab(n) {
      tabsEl.querySelectorAll('[role=tab]').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-sdtab') === n)); });
      view.querySelectorAll('[data-sdpanel]').forEach(function (p) { p.hidden = p.getAttribute('data-sdpanel') !== n; });
    }
    tabsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-sdtab]'); if (b) tab(b.getAttribute('data-sdtab')); });
    var hidden = false;
    function setup() {
      var act = IN.filter(function (e) { return e.on; }), miss = act.filter(function (e) { return !AV[e.id]; });
      var st = [
        ['Stüdyo bilgileri', 'Ad, adres, saat dilimi', true, 'ayarlar', 'Ayarlar'],
        ['Salon', activeRooms().length + ' açık salon', activeRooms().length > 0, 'tab:cls', 'Ekle'],
        ['Ders türleri', TYPES.filter(function (t) { return t.on; }).length + ' açık tür', TYPES.some(function (t) { return t.on; }), 'tab:cls', 'Ekle'],
        ['Eğitmen ve uygunluk', miss.length ? first(miss[0].n) + (miss.length > 1 ? ' ve ' + (miss.length - 1) + ' kişi' : '') + ' için uygunluk eksik' : act.length + ' aktif eğitmen', act.length > 0 && !miss.length, 'tab:av', 'Tamamla'],
        ['Paket', 'Üyelere satılan paketler', true, 'paketler', 'Paketler'],
        ['Belge', 'Sözleşme ve onay metinleri', true, 'belgeler', 'Belgeler'],
        ['İlk seans ya da seri', 'Programda açık seans var', true, 'program', 'Program'],
        ['Üye daveti', 'Davet gönderildi', true, 'uye-hesaplar', 'Davetler']
      ];
      var n = st.filter(function (x) { return x[2]; }).length, all = n === st.length;
      $$('su-n').textContent = n + ' / ' + st.length; $$('su-bar').style.width = (n / st.length * 100) + '%';
      $$('su-t').textContent = all ? 'Kurulum tamam' : 'Kurulum'; $$('su-s').textContent = all ? 'Stüdyo üyelere açılmaya hazır.' : 'Üyeleri almadan önce eksikleri tamamla.';
      $$('su-hide').hidden = !all; $$('sd-setup').hidden = all && hidden;
      $$('su-list').innerHTML = st.map(function (x) {
        var a = x[3].indexOf('tab:') === 0 ? '<button type="button" class="btn outline sm" data-tab="' + x[3].slice(4) + '">' + x[4] + '</button>' : '<a class="btn ' + (x[2] ? 'ghost' : 'outline') + ' sm" href="#' + x[3] + '">' + x[4] + '</a>';
        return '<li class="' + (x[2] ? 'ok' : '') + '"><span class="ck">' + (x[2] ? '<i data-i="check"></i>' : '') + '</span><span class="tx"><b>' + x[0] + '</b><small>' + esc(x[1]) + '</small></span>' + (x[2] ? '' : a) + '</li>';
      }).join('');
      swap($$('su-list'));
    }
    $$('su-list').addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) tab(b.getAttribute('data-tab')); });
    $$('su-hide').addEventListener('click', function () { hidden = true; setup(); });

    /* Ders türleri ve salonlar */
    function types() {
      $$('sd-types').innerHTML = TYPES.map(function (t, i) {
        return '<tr tabindex="0" data-i="' + i + '" class="' + (t.on ? '' : 'off') + '"><td>' + esc(t.n) + '</td><td class="tnum">' + t.len + ' dk</td><td class="r tnum">' + t.cap + '</td><td class="muted">' + t.salon + '</td><td class="muted">' + esc(SD.teachers(t)) + '</td><td class="r tnum">' + (t.on ? t.w : '<span class="muted">-</span>') + '</td><td>' + (t.on ? '<span class="badge">Açık</span>' : '<span class="badge soft">Kapalı</span>') + '</td></tr>';
      }).join('');
    }
    function rooms() {
      var on = activeRooms().length;
      var kp = SHARED.planKeep ? SHARED.planKeep() : null;
      $$('rm-plan').textContent = kp ? 'Başlangıç planında 1 salon çalışır' + (kp.s ? ': ' + kp.s : '') + '. Diğer salonların kayıtları korunur.' : ROOMS.length + ' / ' + PMAX() + ' salon kullanılıyor (plan sınırı).';
      $$('rm-add').disabled = !kp && ROOMS.length >= PMAX(); $$('rm-add').title = $$('rm-add').disabled ? 'Planın salon sınırına ulaştın' : '';
      $$('rm-body').innerHTML = ROOMS.map(function (r, i) {
        var u = roomUse(r.n).filter(function (t) { return t.on; }).map(function (t) { return t.n; });
        return '<tr tabindex="0" data-i="' + i + '" class="' + (r.on ? '' : 'off') + '"><td>' + esc(r.n) + '</td><td class="muted">' + r.kind + '</td><td class="r tnum">' + r.cap + '</td><td class="muted">' + (u.length ? esc(u.join(', ')) : '-') + '</td><td>' + (r.on ? '<span class="badge">Açık</span>' : '<span class="badge soft">Kapalı</span>') + '</td></tr>';
      }).join('');
      if (kp) [].forEach.call($$('rm-body').querySelectorAll('tr'), function (tr) { var n = tr.firstChild.textContent; if (kp.s ? n !== kp.s : tr.getAttribute('data-i') !== '0') { tr.classList.add('off'); tr.firstChild.insertAdjacentHTML('beforeend', ' <span class="badge soft">Planda kapalı</span>'); } });
    }
    SHARED.roomsRender = rooms;
    var mxs = null, mxBase = '';
    function mxInit() { mxs = {}; TYPES.forEach(function (t) { mxs[t.n] = t.allow.slice(); }); mxBase = JSON.stringify(mxs); }
    function matrix() {
      var rs = activeRooms();
      $$('mx').innerHTML = '<thead><tr><th>Ders</th>' + rs.map(function (r) { return '<th>' + esc(r.n) + '<br><small class="muted tnum" style="font-weight:400">' + r.cap + ' kişi</small></th>'; }).join('') + '</tr></thead><tbody>' +
        TYPES.filter(function (t) { return t.on; }).map(function (t) {
          return '<tr><td>' + esc(t.n) + '<br><small class="muted tnum">' + t.cap + ' kişi</small></td>' + rs.map(function (r) {
            var chk = (mxs[t.n] || []).indexOf(r.n) > -1, fit = t.cap <= r.cap, lock = chk && t.salon === r.n && t.w > 0;
            var why = !fit ? 'Kontenjan sığmıyor' : lock ? 'Haftada ' + t.w + ' seans bu salonda' : '';
            return '<td><input type="checkbox" data-t="' + esc(t.n) + '" data-r="' + esc(r.n) + '" aria-label="' + esc(t.n + ', ' + r.n) + '"' + (chk ? ' checked' : '') + (!fit || lock ? ' disabled' : '') + (why ? ' title="' + why + '"' : '') + '></td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody>';
      mxSync();
    }
    function mxSync() {
      var dirty = JSON.stringify(mxs) !== mxBase, bad = TYPES.filter(function (t) { return t.on && !(mxs[t.n] || []).length; })[0], s = $$('mx-s');
      s.textContent = bad ? bad.n + ' için en az bir salon seç' : dirty ? 'Kaydedilmemiş değişiklik var' : 'Değişiklik yok'; s.className = 'status' + (dirty ? ' dirty' : '');
      s.style.color = bad ? 'var(--destructive)' : ''; $$('mx-undo').disabled = !dirty; $$('mx-save').disabled = !dirty || !!bad;
    }
    $$('mx').addEventListener('change', function (e) {
      var c = e.target.closest('input'); if (!c) return; var a = mxs[c.getAttribute('data-t')], r = c.getAttribute('data-r'), i = a.indexOf(r);
      if (c.checked && i < 0) a.push(r); if (!c.checked && i > -1) a.splice(i, 1); mxSync();
    });
    $$('mx-undo').addEventListener('click', function () { mxInit(); matrix(); });
    $$('mx-save').addEventListener('click', function () { TYPES.forEach(function (t) { t.allow = mxs[t.n].slice(); }); mxInit(); matrix(); toast('Salon uyumu kaydedildi'); });

    /* Sağ çekmeceler: ortak açma/kapama */
    function drawer(p) {
      var sh = $$(p + '-sheet'), sc = $$(p + '-scrim'), op = null;
      function close() { sh.hidden = true; sc.hidden = true; if (op) op.focus(); }
      function open() { op = document.activeElement; sh.hidden = false; sc.hidden = false; }
      $$(p + '-x').addEventListener('click', close); $$(p + '-cancel').addEventListener('click', close); sc.addEventListener('click', close);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) close(); });
      swap(sh); return { open: open, close: close };
    }
    function rowKeys(tb, fn) {
      tb.addEventListener('click', function (e) { var tr = e.target.closest('tr[data-i]'); if (tr) fn(+tr.getAttribute('data-i')); });
      tb.addEventListener('keydown', function (e) { var tr = e.target.closest('tr[data-i]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); fn(+tr.getAttribute('data-i')); } });
    }
    function fail(id, msg, show) { var e = $$(id); e.hidden = !(msg && show); e.querySelector('span').textContent = msg || ''; }

    /* Ders türü çekmecesi */
    var ty = drawer('ty'), tcur = null, tbase = '';
    function tsig() { return [$$('ty-n').value.trim(), $$('ty-len').value, $$('ty-cap').value, $$('ty-room').value, $$('ty-on').checked].join('~'); }
    function tcheck() {
      var n = $$('ty-n').value.trim(), cap = +$$('ty-cap').value, r = ROOMS.filter(function (x) { return x.n === $$('ty-room').value; })[0], m = null;
      if (!n) m = 'Ders adı boş olamaz.';
      else if (TYPES.some(function (t) { return t !== tcur && t.n.toLocaleLowerCase('tr') === n.toLocaleLowerCase('tr'); })) m = 'Bu adda bir ders türü var.';
      else if (!(cap >= 1)) m = 'Kontenjan en az 1 olmalı.';
      else if (r && cap > r.cap) m = r.n + ' kontenjanı ' + r.cap + '. Bu ders için ' + cap + ' sığmaz.';
      else if (tcur && tcur.on && !$$('ty-on').checked && tcur.w > 0) m = 'Haftada ' + tcur.w + ' seans planlı. Kapatmadan önce seansları iptal et ya da başka türe taşı.';
      var ch = tsig() !== tbase; fail('ty-err', m, ch); $$('ty-save').disabled = !!m || !ch; return m;
    }
    function tOpen(t) {
      tcur = t || null; $$('ty-title').textContent = t ? t.n : 'Ders türü ekle';
      $$('ty-sub').textContent = t ? (t.w ? 'Haftada ' + t.w + ' seans planlı.' : 'Planlı seans yok.') : 'Süre ve kontenjan yeni seanslara varsayılan olur.';
      $$('ty-n').value = t ? t.n : ''; $$('ty-len').value = t ? t.len : 60; $$('ty-cap').value = t ? t.cap : 10;
      $$('ty-room').innerHTML = activeRooms().map(function (r) { return '<option' + (t && t.salon === r.n ? ' selected' : '') + '>' + esc(r.n) + '</option>'; }).join('');
      $$('ty-room-h').textContent = 'Seans eklerken değiştirilebilir.'; $$('ty-on').checked = t ? t.on : true; $$('ty-on-w').hidden = !t;
      $$('ty-save').textContent = t ? 'Kaydet' : 'Ders türünü ekle'; tbase = tsig(); $$('ty-err').hidden = true; $$('ty-save').disabled = true; ty.open(); $$('ty-n').focus();
    }
    $$('ty-form').addEventListener('input', tcheck); $$('ty-form').addEventListener('change', tcheck); $$('ty-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('ty-add').addEventListener('click', function () { tOpen(null); });
    rowKeys($$('sd-types'), function (i) { tOpen(TYPES[i]); });
    $$('ty-save').addEventListener('click', function () {
      if (tcheck() !== null) return; var v = { n: $$('ty-n').value.trim(), len: +$$('ty-len').value, cap: +$$('ty-cap').value, salon: $$('ty-room').value, on: $$('ty-on').checked };
      if (tcur) { Object.assign(tcur, v); if (tcur.allow.indexOf(v.salon) < 0) tcur.allow.push(v.salon); toast('Ders türü güncellendi'); }
      else { v.w = 0; v.allow = [v.salon]; TYPES.push(v); toast('Ders türü eklendi'); }
      ty.close(); refresh();
    });

    /* Salon çekmecesi */
    var rm = drawer('rm'), rcur = null, rbase = '';
    function rsig() { return [$$('rm-n').value.trim(), $$('rm-cap').value, $$('rm-kind').value, $$('rm-on').checked].join('~'); }
    function rcheck() {
      var n = $$('rm-n').value.trim(), cap = +$$('rm-cap').value, m = null;
      if (!n) m = 'Salon adı boş olamaz.';
      else if (ROOMS.some(function (r) { return r !== rcur && r.n.toLocaleLowerCase('tr') === n.toLocaleLowerCase('tr'); })) m = 'Bu adda bir salon var.';
      else if (!(cap >= 1)) m = 'Kontenjan en az 1 olmalı.';
      if (!m && rcur) {
        var big = TYPES.filter(function (t) { return t.on && t.allow.indexOf(rcur.n) > -1 && t.cap > cap; })[0];
        if (big) m = big.n + ' bu salonda ' + big.cap + ' kişiyle açılıyor. Kontenjan ' + big.cap + ' altına inemez.';
        else if (rcur.on && !$$('rm-on').checked && roomWeekly(rcur.n) > 0) m = rcur.n + ' salonunda haftada ' + roomWeekly(rcur.n) + ' seans var. Kapatmadan önce seansları başka salona taşı.';
      }
      var ch = rsig() !== rbase; fail('rm-err', m, ch); $$('rm-save').disabled = !!m || !ch; return m;
    }
    function rOpen(r) {
      rcur = r || null; $$('rm-title').textContent = r ? r.n : 'Salon ekle';
      $$('rm-sub').textContent = r ? (roomWeekly(r.n) ? 'Haftada ' + roomWeekly(r.n) + ' seans burada.' : 'Bu salonda planlı seans yok.') : ROOMS.length + ' / ' + PMAX() + ' salon kullanılıyor.';
      $$('rm-n').value = r ? r.n : ''; $$('rm-cap').value = r ? r.cap : 10; $$('rm-kind').value = r ? r.kind : 'Grup dersi'; $$('rm-on').checked = r ? r.on : true; $$('rm-on-w').hidden = !r;
      $$('rm-save').textContent = r ? 'Kaydet' : 'Salonu ekle'; rbase = rsig(); $$('rm-err').hidden = true; $$('rm-save').disabled = true; rm.open(); $$('rm-n').focus();
    }
    $$('rm-form').addEventListener('input', rcheck); $$('rm-form').addEventListener('change', rcheck); $$('rm-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('rm-add').addEventListener('click', function () { if (ROOMS.length < PMAX()) rOpen(null); });
    rowKeys($$('rm-body'), function (i) { rOpen(ROOMS[i]); });
    $$('rm-save').addEventListener('click', function () {
      if (rcheck() !== null) return; var v = { n: $$('rm-n').value.trim(), cap: +$$('rm-cap').value, kind: $$('rm-kind').value, on: $$('rm-on').checked };
      if (rcur) {
        var old = rcur.n; Object.assign(rcur, v);
        if (old !== v.n) TYPES.forEach(function (t) { if (t.salon === old) t.salon = v.n; t.allow = t.allow.map(function (a) { return a === old ? v.n : a; }); });
        toast('Salon güncellendi');
      } else { ROOMS.push(v); toast('Salon eklendi'); }
      rm.close(); refresh();
    });

    /* Eğitmen uygunluğu */
    var who = null, draft = null, abase = '';
    function avFill() {
      $$('av-who').innerHTML = IN.map(function (e) { return '<option value="' + e.id + '"' + (who === e.id ? ' selected' : '') + '>' + esc(e.n) + (e.on ? '' : ' (pasif)') + (e.on && !AV[e.id] ? ' - eksik' : '') + '</option>'; }).join('');
    }
    function avLoad(id) { who = id; var a = AV[id]; draft = a ? a.map(function (x) { return x ? x.slice() : null; }) : mk([]); abase = JSON.stringify(draft); avFill(); avRender(); }
    function avRender() {
      var e = IN.filter(function (x) { return x.id === who; })[0], off = !e.on;
      $$('av-off').hidden = !off; $$('av-copy').disabled = off;
      $$('av-days').innerHTML = DAYS.map(function (d, i) {
        var v = draft[i];
        return '<div class="av-r"><span>' + ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'][i] + '</span><input type="checkbox" class="switch" role="switch" data-d="' + i + '" aria-label="' + d + ' müsait"' + (v ? ' checked' : '') + (off ? ' disabled' : '') + '>' +
          (v ? '<span class="tm"><input class="input tnum" type="time" step="900" data-d="' + i + '" data-e="0" value="' + v[0] + '" aria-label="' + d + ' başlangıç"' + (off ? ' disabled' : '') + '><span class="muted">-</span><input class="input tnum" type="time" step="900" data-d="' + i + '" data-e="1" value="' + v[1] + '" aria-label="' + d + ' bitiş"' + (off ? ' disabled' : '') + '></span>' : '<span class="none">Müsait değil</span>') + '</div>';
      }).join('');
      avSync();
    }
    function avProblem() {
      for (var i = 0; i < 7; i++) { var v = draft[i]; if (v && (!v[0] || !v[1] || tm(v[1]) - tm(v[0]) < 30)) return DAYS[i] + ': bitiş başlangıçtan en az 30 dk sonra olmalı.'; }
      if (!draft.some(Boolean)) return 'En az bir gün müsait olmalı.'; return null;
    }
    function avSync() {
      var e = IN.filter(function (x) { return x.id === who; })[0], ch = JSON.stringify(draft) !== abase, p = e.on ? avProblem() : null, s = $$('av-s');
      s.textContent = ch ? (p || 'Kaydedilmemiş değişiklik var') : (!AV[who] && e.on ? 'Uygunluk henüz girilmedi' : 'Değişiklik yok'); s.className = 'status' + (ch && !p ? ' dirty' : ''); s.style.color = ch && p ? 'var(--destructive)' : '';
      $$('av-undo').disabled = !ch; $$('av-save').disabled = !ch || !!p || !e.on;
      var bad = [], tot = 0;
      S.forEach(function (x) {
        var ty = typeOf(x.t); if (!ty || e.d.indexOf(ty.n) < 0) return; tot++;
        var v = draft[x.d]; if (!v || x.s < tm(v[0]) || x.s + x.l > tm(v[1])) bad.push(x);
      });
      $$('av-eff').innerHTML = !e.on ? '<li><span class="ch">Pasif eğitmen seansa atanamaz.</span></li>' : bad.length ? bad.map(function (x) { return '<li><div class="row-l"><span>' + DAYS[x.d] + ' ' + hm(x.s) + ' · ' + esc(x.t) + '</span><span class="tnum muted">' + x.r + '</span></div><span class="ch">Uygunluk dışında kalıyor. Seans silinmez, programda uyarı görünür.</span></li>'; }).join('') : '<li><span class="ch">' + (tot ? tot + ' planlı seansın hepsi uygunluk içinde.' : 'Bu eğitmenin planlı seansı yok.') + '</span></li>';
    }
    $$('av-who').addEventListener('change', function () {
      var id = +$$('av-who').value; if (JSON.stringify(draft) !== abase) { avFill(); toast('Önce kaydet ya da geri al'); return; } avLoad(id);
    });
    $$('av-days').addEventListener('change', function (e) {
      var t = e.target, i = +t.getAttribute('data-d'); if (t.type === 'checkbox') draft[i] = t.checked ? ['10:00', '18:00'] : null; else draft[i][+t.getAttribute('data-e')] = t.value;
      if (t.type === 'checkbox') avRender(); else avSync();
    });
    $$('av-days').addEventListener('input', function (e) { var t = e.target; if (t.type === 'time') { draft[+t.getAttribute('data-d')][+t.getAttribute('data-e')] = t.value; avSync(); } });
    $$('av-copy').addEventListener('click', function () { var m = draft[0]; if (!m) { toast('Önce pazartesiyi aç'); return; } for (var i = 1; i < 5; i++) draft[i] = m.slice(); avRender(); });
    $$('av-undo').addEventListener('click', function () { avLoad(who); });
    $$('av-save').addEventListener('click', function () { if ($$('av-save').disabled) return; AV[who] = draft.map(function (x) { return x ? x.slice() : null; }); avLoad(who); refresh(); toast('Uygunluk kaydedildi'); });

    /* Kapanışlar */
    function affected(c) {
      var out = [], a = pd(c.from), b = pd(c.to), t0 = pd(TODAY);
      for (var d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) {
        if (d < t0) continue;
        S.forEach(function (x) {
          if (x.d !== wd(d) || x.x) return; var ok = c.k === 'studio' || (c.k === 'room' && x.r === c.who);
          if (c.k === 'coach') { var ty = typeOf(x.t), e = IN.filter(function (z) { return z.n === c.who; })[0]; ok = !!(ty && e && e.d.indexOf(ty.n) > -1); }
          if (ok) out.push({ x: x, date: iso(d), d: new Date(d) });
        });
      }
      return out.sort(function (p, q) { return p.date < q.date ? -1 : p.date > q.date ? 1 : p.x.s - q.x.s; });
    }
    function cancelList(list) { list.forEach(function (z) { var m = new Date(z.d); m.setDate(m.getDate() - wd(m)); m.setHours(0, 0, 0, 0); z.x.xs = z.x.xs || {}; z.x.xs[m.getTime()] = 1; }); }
    function scopeTxt(c) { return c.k === 'studio' ? 'Tüm stüdyo' : c.k === 'room' ? c.who : c.who + ' izni'; }
    function period(c) { return c.from === c.to ? fd(c.from) : fd(c.from) + ' - ' + fd(c.to); }
    function state(c) { return c.to < TODAY ? 'Geçti' : c.from <= TODAY ? 'Sürüyor' : 'Yaklaşan'; }
    function cls() {
      var sorted = CL.slice().sort(function (a, b) { return a.from < b.from ? 1 : -1; }).reverse();
      $$('cl-body').innerHTML = sorted.map(function (c) {
        var n = c.past ? c.aff : affected(c).length, st = state(c);
        return '<tr tabindex="0" data-i="' + c.id + '" class="' + (st === 'Geçti' ? 'off' : '') + '"><td class="tnum">' + period(c) + '</td><td>' + esc(scopeTxt(c)) + '</td><td class="muted">' + esc(c.why) + '</td><td class="r tnum">' + (n || '<span class="muted">-</span>') + '</td><td><span class="badge' + (st === 'Geçti' ? ' soft' : '') + '">' + st + '</span></td></tr>';
      }).join('');
      $$('cl-count').textContent = CL.filter(function (c) { return state(c) !== 'Geçti'; }).length + ' güncel kapanış, ' + CL.filter(function (c) { return state(c) === 'Geçti'; }).length + ' geçmiş';
    }
    var cd = drawer('cl'), ck = 'studio', cview = null, confirmDel = false;
    function cdraft() { return { k: ck, who: ck === 'studio' ? '' : $$('cl-who').value, from: $$('cl-from').value, to: $$('cl-to').value, why: $$('cl-why').value, pol: (document.querySelector('input[name=cl-p]:checked') || {}).value || 'cancel' }; }
    function ccheck() {
      var c = cdraft(), m = null;
      if (!c.from || !c.to) m = 'Başlangıç ve bitiş tarihini seç.';
      else if (c.to < c.from) m = 'Bitiş başlangıçtan önce olamaz.';
      else if (CL.some(function (o) { return !o.past && o.k === c.k && o.who === c.who && o.from <= c.to && c.from <= o.to; })) m = 'Bu kapsamda bu tarihlerde zaten bir kapanış var.';
      else if (!c.why) m = 'Neden seç.';
      var list = (c.from && c.to && c.to >= c.from) ? affected(c) : [], rez = list.reduce(function (a, z) { return a + z.x.h; }, 0);
      $$('cl-pol').hidden = !list.length;
      $$('cl-eff').innerHTML = (c.from && c.to && c.to >= c.from) ? (list.length ? '<li><div class="row-l"><span>' + list.length + ' seans etkilenir</span><span class="tnum muted">' + rez + ' rezervasyon</span></div><span class="ch">' + (c.pol === 'cancel' ? 'Seanslar iptal edilir, haklar iade edilir.' : 'Seanslar programda kalır, kapanış uyarısı gösterir.') + '</span></li>' + list.slice(0, 5).map(function (z) { return '<li><div class="row-l"><span>' + fd(z.date) + ' ' + hm(z.x.s) + ' · ' + esc(z.x.t) + '</span><span class="tnum muted">' + z.x.h + ' kişi</span></div></li>'; }).join('') + (list.length > 5 ? '<li><span class="ch tnum">ve ' + (list.length - 5) + ' seans daha</span></li>' : '') : '<li><span class="ch">Bu aralıkta etkilenen seans yok.</span></li>') + (c.k === 'coach' ? '<li><span class="ch">' + esc(c.who) + ' bu aralıkta seansa atanamaz.</span></li>' : c.k === 'room' ? '<li><span class="ch">' + esc(c.who) + ' bu aralıkta yeni seansa seçilemez.</span></li>' : '<li><span class="ch">Bu aralıkta yeni seans eklenemez.</span></li>') : '<li><span class="ch">Tarih seçince etki burada görünür.</span></li>';
      $$('cl-nd').textContent = list.length ? rez + ' üyeye e-posta gider' : 'Etkilenen üye yok'; $$('cl-notify').disabled = !list.length;
      var touched = c.from || c.to || c.why; fail('cl-err', m, !!touched && !!(c.from && c.to)); $$('cl-save').disabled = !!m; return { m: m, c: c, list: list };
    }
    function ckind(k) {
      ck = k; $$('cl-kind').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === k)); });
      $$('cl-who-w').hidden = k === 'studio';
      if (k === 'room') { $$('cl-who-l').textContent = 'Salon'; $$('cl-who').innerHTML = activeRooms().map(function (r) { return '<option>' + esc(r.n) + '</option>'; }).join(''); }
      if (k === 'coach') { $$('cl-who-l').textContent = 'Eğitmen'; $$('cl-who').innerHTML = IN.filter(function (e) { return e.on; }).map(function (e) { return '<option>' + esc(e.n) + '</option>'; }).join(''); }
      ccheck();
    }
    function cOpen(c) {
      cview = c || null; confirmDel = false; var det = !!c; $$('cl-new').hidden = det; $$('cl-det').hidden = !det; $$('cl-err').hidden = true;
      $$('cl-title').textContent = det ? scopeTxt(c) : 'Kapanış ekle'; $$('cl-sub').textContent = det ? period(c) : 'Seanslar bu aralıkta açılamaz.';
      var foot = $$('cl-foot');
      if (det) {
        var list = c.past ? [] : affected(c);
        $$('cl-facts').innerHTML = [['Kapsam', scopeTxt(c)], ['Dönem', period(c)], ['Neden', c.why], ['Seanslar', c.pol === 'cancel' ? 'İptal edildi' : 'Programda bırakıldı'], ['Durum', state(c)]].map(function (r) { return '<li><div class="row-l"><span>' + r[0] + '</span><span class="muted">' + esc(r[1]) + '</span></div></li>'; }).join('');
        $$('cl-aff').innerHTML = c.past ? '<li><span class="ch tnum">' + c.aff + ' seans bu kapanışta iptal edildi.</span></li>' : list.length ? list.map(function (z) { return '<li><div class="row-l"><span>' + fd(z.date) + ' ' + hm(z.x.s) + ' · ' + esc(z.x.t) + '</span><span class="tnum muted">' + z.x.h + ' kişi</span></div></li>'; }).join('') : '<li><span class="ch">Etkilenen seans yok.</span></li>';
        $$('cl-dnote').textContent = c.past ? 'Geçmiş kapanış değiştirilemez.' : 'Kapanışı kaldırınca tarih yeniden açılır. İptal edilen seanslar geri gelmez, gerekirse yeniden eklenir.';
        foot.innerHTML = '<button type="button" class="btn outline" id="cl-cancel">Kapat</button>' + (c.past ? '' : '<button type="button" class="btn danger" id="cl-del">Kapanışı kaldır</button>');
      } else {
        foot.innerHTML = '<button type="button" class="btn outline" id="cl-cancel">Vazgeç</button><button type="button" class="btn" id="cl-save" disabled>Kapanışı kaydet</button>';
        $$('cl-from').value = $$('cl-to').value = '2026-11-12'; $$('cl-why').value = ''; $$('cl-notify').checked = true; document.querySelector('input[name=cl-p][value=cancel]').checked = true; ckind('studio'); $$('cl-err').hidden = true;
      }
      $$('cl-cancel') && 0; cd.open();
    }
    $$('cl-foot').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'cl-cancel') cd.close();
      else if (b.id === 'cl-del') { if (!confirmDel) { confirmDel = true; b.textContent = 'Evet, kaldır'; fail('cl-err', 'Bu kapanış kaldırılacak. Emin misin?', true); } else { CL.splice(CL.indexOf(cview), 1); cd.close(); cls(); refresh(); toast('Kapanış kaldırıldı'); } }
      else if (b.id === 'cl-save') {
        var r = ccheck(); if (r.m) return; var c = r.c; c.id = nextCl++;
        if (c.pol === 'cancel') cancelList(r.list);
        CL.push(c); cd.close(); cls(); toast('Kapanış eklendi' + (r.list.length && $$('cl-notify').checked ? ', üyelere bildirim gitti' : ''));
      }
    });
    $$('cl-kind').addEventListener('click', function (e) { var b = e.target.closest('button[data-k]'); if (b) ckind(b.getAttribute('data-k')); });
    $$('cl-form').addEventListener('input', function () { if (!cview) ccheck(); }); $$('cl-form').addEventListener('change', function () { if (!cview) ccheck(); }); $$('cl-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $$('cl-add').addEventListener('click', function () { cOpen(null); });
    rowKeys($$('cl-body'), function (id) { cOpen(CL.filter(function (c) { return c.id === id; })[0]); });

    SHARED.coachFull = function (sh) { var e = IN.filter(function (x) { return first(x.n) === sh; })[0]; return e ? e.n : sh; };
    SHARED.sdTeaches = function (nm, t) { var ty = typeOf(t.replace(/ · Telafi$/, '')), e = IN.filter(function (x) { return x.n === nm; })[0]; return !ty || !e || e.d.indexOf(ty.n) > -1; };
    SHARED.sdWin = function (nm, d) { var e = IN.filter(function (x) { return x.n === nm; })[0]; if (!e || !AV[e.id]) return undefined; var v = AV[e.id][d]; return v ? [tm(v[0]), tm(v[1])] : null; };
    SHARED.sdLeave = function (nm, iso) { var c = CL.filter(function (x) { return !x.past && x.k === 'coach' && x.who === nm && x.from <= iso && iso <= x.to; })[0]; return c ? c.why : ''; };
    SHARED.sdIssue = function (nm, iso, st, l, room) {
      var lv = SHARED.sdLeave(nm, iso); if (lv) return nm.split(' ')[0] + ' izinli (' + lv + ').';
      var w = SHARED.sdWin(nm, wd(pd(iso)));
      if (w === null) return nm.split(' ')[0] + ' bu gün uygun değil.';
      if (w && (st < w[0] || st + l > w[1])) return nm.split(' ')[0] + ' uygunluğu ' + hm(w[0]) + ' - ' + hm(w[1]) + '.';
      var cl = CL.filter(function (x) { return !x.past && x.pol === 'keep' && (x.k === 'studio' || (x.k === 'room' && x.who === room)) && x.from <= iso && iso <= x.to; })[0];
      return cl ? (cl.k === 'studio' ? 'Stüdyo' : room) + ' kapalı (' + cl.why + ').' : '';
    };
    function refresh() { syncW(); SD.render(); types(); rooms(); mxInit(); matrix(); avFill(); setup(); cls(); if (who) avSync(); if (SHARED.calCoaches) SHARED.calCoaches(); }
    SHARED.sdSync = refresh;
    window.addEventListener('hashchange', function () { if (location.hash === '#studyo') refresh(); });
    SHARED.sdCls = function () { types(); rooms(); }; SHARED.sdSetup = setup;
    CL.forEach(function (c) { if (!c.past && c.pol === 'cancel') cancelList(affected(c)); });
    syncW(); if (SHARED.calCoaches) SHARED.calCoaches();
    mxInit(); matrix(); types(); rooms(); cls(); avLoad(IN.filter(function (e) { return e.on && !AV[e.id]; })[0].id); setup(); swap(view);
  })();

  
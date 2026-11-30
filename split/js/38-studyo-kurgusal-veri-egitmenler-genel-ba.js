/* ---------- Stüdyo (kurgusal veri; eğitmenler Genel bakış, salonlar Ders programı ile tutarlı) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var view = document.querySelector('[data-view="studyo"]');
    var TYPES = [
      { n: 'Salsa başlangıç', salon: 'Salon A', w: 3 }, { n: 'Salsa orta', salon: 'Salon A', w: 2 },
      { n: 'Bachata başlangıç', salon: 'Salon B', w: 2 }, { n: 'Bachata orta', salon: 'Salon B', w: 2 },
      { n: 'Arjantin tango teknik', salon: 'Salon A', w: 2 }, { n: 'Pilates mat', salon: 'Salon B', w: 2 },
      { n: 'Özel ders', salon: 'Stüdyo C', w: 3 }
    ];
    var IN = [
      { id: 1, n: 'Elif Kara', mail: 'elif.kara@ornek.test', on: true, pending: false, d: ['Salsa başlangıç', 'Arjantin tango teknik'] },
      { id: 2, n: 'Mert Aydın', mail: 'mert.aydin@ornek.test', on: true, pending: false, d: ['Bachata başlangıç', 'Salsa başlangıç'] },
      { id: 3, n: 'Kaan Sezer', mail: 'kaan.sezer@ornek.test', on: true, pending: false, d: ['Salsa orta', 'Bachata orta', 'Bachata başlangıç'] },
      { id: 4, n: 'Ceren Bulut', mail: 'ceren.bulut@ornek.test', on: true, pending: false, d: ['Pilates mat'] },
      { id: 5, n: 'Deniz Yıldırım', mail: 'deniz.yildirim@ornek.test', on: true, pending: false, d: ['Özel ders'] },
      { id: 6, n: 'Selma Ercan', mail: 'selma.ercan@ornek.test', on: false, pending: false, d: ['Salsa orta'] }
    ];
    var fil = 'all', cur = null, base = '', nextId = 7;
    SHARED.sd = { TYPES: TYPES, IN: IN, wk: wk, teachers: teachers, render: function () { render(); } };
    SHARED.sdRefresh = function () { if (SHARED.sdSync) SHARED.sdSync(); };
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function ini(n) { var p = n.trim().split(/\s+/); return ((p[0] || '')[0] + ((p[1] || '')[0] || '')).toLocaleUpperCase('tr'); }
    function sh(e) { var p = e.n.split(' '); return p[0] + ' ' + p[1][0] + '.'; }
    function wk(e) { return SHARED.calAll ? SHARED.calAll().filter(function (o) { return !o.x && SHARED.coachOf(o.s) === sh(e); }).length : 0; }
    function teachers(t) { return IN.filter(function (e) { return e.on && e.d.indexOf(t.n) > -1; }).map(function (e) { return e.n.split(' ')[0] + ' ' + e.n.split(' ')[1][0] + '.'; }).join(', ') || '-'; }
    function render() {
      var rows = IN.filter(function (e) { return fil === 'all' || (fil === 'on') === e.on; });
      $$('sd-body').innerHTML = rows.map(function (e) {
        return '<tr tabindex="0" data-id="' + e.id + '" class="' + (e.on ? '' : 'off') + '"><td><span class="who"><span class="avatar sm">' + ini(e.n) + '</span><span class="nm"><span>' + esc(e.n) + '</span><small>' + esc(e.mail) + '</small></span></span></td>' +
          '<td>' + e.d.map(function (d) { return '<span class="badge soft" style="margin:0 4px 4px 0">' + d + '</span>'; }).join('') + '</td><td class="r tnum">' + (e.pending || !e.on ? '<span class="muted">-</span>' : wk(e)) + '</td>' +
          '<td>' + (e.pending ? '<span class="badge">Davet bekliyor</span>' : e.on ? '<span class="badge">Aktif</span>' : '<span class="badge soft">Pasif</span>') + '</td></tr>';
      }).join('') || emptyRow(4, 'eğitmen');
      $$('sd-count').textContent = rows.length + ' eğitmen gösteriliyor, ' + IN.filter(function (e) { return e.on; }).length + ' aktif';
      var kp = SHARED.planKeep ? SHARED.planKeep() : null;
      if (kp) { $$('sd-count').textContent = 'Başlangıç planında 1 eğitmen çalışır' + (kp.c ? ': ' + kp.c : '') + '. Diğerlerinin kayıtları korunur.'; [].forEach.call($$('sd-body').querySelectorAll('tr'), function (tr) { var nm = tr.querySelector('.nm span'); if (nm && kp.c && nm.textContent !== kp.c) { tr.classList.add('off'); nm.insertAdjacentHTML('afterend', '<span class="badge soft" style="margin-left:6px">Planda kapalı</span>'); } }); }
      if (SHARED.sdCls) SHARED.sdCls(); if (SHARED.sdSetup) SHARED.sdSetup();
    }

    /* Çekmece: ekle ya da düzenle */
    var sheet = $$('sd-sheet'), scrim = $$('sd-scrim'), opener = null;
    function picked() { return Array.prototype.slice.call($$('sd-dersler').querySelectorAll('input:checked')).map(function (i) { return i.value; }); }
    function sig() { return [$$('sd-ad').value.trim(), $$('sd-posta').value.trim(), picked().join('|'), $$('sd-on').checked].join('~'); }
    function problem() {
      var e = cur;
      if (!picked().length) return 'En az bir ders seç.';
      if (e) {
        if (!$$('sd-ad').value.trim()) return 'Ad soyad boş olamaz.';
        if (!$$('sd-on').checked && e.on && wk(e) > 0) return e.n.split(' ')[0] + ' için haftada ' + wk(e) + ' seans planlı. Pasifleştirmeden önce seansları başka eğitmene ver.';
      } else if (!/^\S+@\S+\.\S+$/.test($$('sd-posta').value.trim())) return '';
      return null;
    }
    function sync() {
      var p = problem(), er = $$('sd-err');
      var show = p && (cur || sig() !== base); er.hidden = !show; er.querySelector('span').textContent = show ? p : '';
      $$('sd-save').disabled = p !== null || (cur && sig() === base);
    }
    function open(e) {
      opener = document.activeElement; cur = e || null;
      $$('sd-title').textContent = e ? e.n : 'Eğitmen ekle';
      $$('sd-sub').textContent = e ? (e.pending ? 'Davet gönderildi, eğitmen kabul edince aktif olur.' : 'Haftada ' + wk(e) + ' seansı var.') : 'Davet e-postayla gider. Eğitmen adını ve diğer bilgilerini kendisi tamamlar.';
      $$('sd-f-ad').hidden = !e; $$('sd-f-on').hidden = !e || e.pending;
      $$('sd-ad').value = e ? e.n : ''; $$('sd-posta').value = e ? e.mail : ''; $$('sd-posta').readOnly = !!e;
      $$('sd-posta-h').textContent = e ? 'Yalnızca eğitmenin kendisi değiştirir' : '';
      $$('sd-dersler').innerHTML = '<legend class="label">Verdiği dersler</legend>' + TYPES.filter(function (t) { return t.on !== false; }).map(function (t, i) {
        return '<label class="opt"><input type="checkbox" value="' + t.n + '"' + (e && e.d.indexOf(t.n) > -1 ? ' checked' : '') + '><span><b>' + t.n + '</b><small>' + t.salon + '</small></span></label>';
      }).join('');
      $$('sd-on').checked = e ? e.on : true; $$('sd-save').textContent = e ? 'Değişiklikleri kaydet' : 'Daveti gönder';
      base = sig(); sync(); sheet.hidden = false; scrim.hidden = false; (e ? $$('sd-ad') : $$('sd-posta')).focus();
    }
    function close() { sheet.hidden = true; scrim.hidden = true; if (opener) opener.focus(); }
    $$('sd-add').addEventListener('click', function () { open(null); });
    $$('sd-x').addEventListener('click', close); $$('sd-cancel').addEventListener('click', close); scrim.addEventListener('click', close);
    $$('sd-form').addEventListener('input', sync); $$('sd-form').addEventListener('change', sync); $$('sd-form').addEventListener('submit', function (e) { e.preventDefault(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) close(); });
    $$('sd-save').addEventListener('click', function () {
      if ($$('sd-save').disabled) return;
      if (cur) { cur.n = $$('sd-ad').value.trim(); cur.d = picked(); cur.on = $$('sd-on').checked; close(); render(); toast('Eğitmen güncellendi'); }
      else {
        var m = $$('sd-posta').value.trim(), nm = m.split('@')[0].split('.').map(function (s) { return s.charAt(0).toLocaleUpperCase('tr') + s.slice(1); }).join(' ');
        IN.push({ id: nextId++, n: nm, mail: m, on: false, pending: true, d: picked() }); close(); render(); toast('Davet gönderildi, ' + m);
      }
    });
    $$('sd-body').addEventListener('click', function (e) { var tr = e.target.closest('tr[data-id]'); if (tr) open(IN.filter(function (x) { return x.id === +tr.getAttribute('data-id'); })[0]); });
    $$('sd-body').addEventListener('keydown', function (e) { var tr = e.target.closest('tr[data-id]'); if (!tr || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); open(IN.filter(function (x) { return x.id === +tr.getAttribute('data-id'); })[0]); });
    $$('sd-filter').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return; fil = b.getAttribute('data-f');
      $$('sd-filter').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render();
    });
    render(); swap($$('sd-sheet')); swap(view);
  })();

  
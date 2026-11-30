/* ----- Seans iptali ve telafi (Seans detayı) ----- */
      let done = false;
      const sess = () => S.filter((x) => x.id === 'f')[0];
      const WK = mon(new Date(2026, 10, 4));
      function members() { return stu.filter((s) => s.on && s.next === 'Çar 14:30'); }
      function effect() {
        const tel = g('sc-tel').checked, mv = tel && g('sc-move').querySelector('input:checked').value === 'move';
        const d = dOf(g('sc-date').value), st = mins(g('sc-time').value);
        let err = '';
        if (tel) err = check(d, st, 60, g('sc-room').value, 'Elif K.', 'Arjantin tango teknik');
        const closed = /kapandı/i.test(g('att-badge').textContent);
        g('sc-tel-w').hidden = !tel; g('sc-block').hidden = !closed;
        const rows = [
          ['Seans', 'İptal edildi', 'Programda üstü çizili görünür, kaydı silinmez.'],
          ['Rezervasyonlar', mv ? '8 kayıt telafiye taşınır' : '8 kayıt iptal edilir', mv ? 'Hak ayrılmış kalır, üye isterse iptal eder.' : 'Ayrılmış haklar iade edilir (süreli haklarda değişiklik yok).'],
          ['Telafi', tel && !err ? lab(d) + ', ' + hm(st) + ' - ' + hm(st + 60) : tel ? 'Planlanamıyor' : 'Yok', tel ? (err || 'Aynı ders, ' + g('sc-room').value + ', Elif K.') : 'Üyeler yeni bir seansa kendisi kayıt olur.'],
          ['Bildirim', g('sc-notify').checked ? '8 üyeye e-posta' : 'Gönderilmez', g('sc-notify').checked ? 'Neden ve telafi bilgisi yazılır.' : 'Üyeler seansın iptalini kendisi görür.']
        ];
        g('sc-eff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        const eb = g('sc-err'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('sc-ok').disabled = !!err || closed || !g('sc-why').value || done;
      }
      let scOpener = null;
      function openC() { scOpener = document.activeElement; g('sc-why').value = ''; g('sc-note').value = ''; effect(); g('sc-sheet').hidden = false; g('sc-scrim').hidden = false; g('sc-why').focus(); }
      function closeC() { g('sc-sheet').hidden = true; g('sc-scrim').hidden = true; if (scOpener && document.contains(scOpener)) scOpener.focus(); }
      g('sc-open').addEventListener('click', openC);
      g('sc-form').addEventListener('input', effect); g('sc-form').addEventListener('change', effect);
      g('sc-x').addEventListener('click', closeC); g('sc-cancel').addEventListener('click', closeC); g('sc-scrim').addEventListener('click', closeC);
      g('sc-ok').addEventListener('click', () => {
        if (g('sc-ok').disabled) return;
        const tel = g('sc-tel').checked, mv = tel && g('sc-move').querySelector('input:checked').value === 'move', d = dOf(g('sc-date').value), st = mins(g('sc-time').value), why = g('sc-why').value;
        const f = sess(); f.xs = f.xs || {}; f.xs[WK.getTime()] = 1;
        if (tel) S.push({ id: 'n' + (++seq), once: mon(d).getTime(), d: idx(d), s: st, l: 60, t: 'Arjantin tango teknik · Telafi', r: g('sc-room').value, h: mv ? 8 : 0, c: 12, coach: 'Elif K.' });
        members().forEach((s) => {
          const r = s.rez.filter((x) => x.r === 'up' && x.c === 'Arjantin tango teknik')[0]; if (!r) return;
          if (mv) { r.d = DN[idx(d)] + ', ' + d.getDate() + ' ' + MN[d.getMonth()].slice(0, 3) + ' ' + hm(st); s.next = DN[idx(d)] + ' ' + hm(st); }
          else { r.r = 'cancelled'; r.y = ''; s.next = ''; if (s.k === 'c') { s.rs = Math.max(0, s.rs - 1); s.av += 1; } }
        });
        done = true; closeC();
        /* Seans detayı */
        const v = document.querySelector('[data-view="seans"]');
        const b = v.querySelector('.badges .badge'); b.textContent = 'İptal edildi'; b.className = 'badge bad';
        ['att-start', 'edit-open', 'ap-open', 'sc-open', 'att-badge', 'wl-add', 'wl-demo'].forEach((id) => { const el = g(id); if (el) el.hidden = true; });
        const note = document.createElement('div'); note.className = 'card'; note.setAttribute('data-sc-note', '1'); note.style.marginBottom = '16px';
        note.innerHTML = '<div class="card-c"><div class="ib-sent" style="border:0;padding:0"><i data-i="ban" style="color:var(--destructive)"></i><div><b style="font-weight:500">Seans iptal edildi: ' + esc(why) + '</b><p class="muted">' + (mv ? '8 rezervasyon ' + lab(d) + ' ' + hm(st) + ' telafi seansına taşındı.' : tel ? '8 rezervasyon iptal edildi, haklar iade edildi. Telafi: ' + lab(d) + ' ' + hm(st) + '.' : '8 rezervasyon iptal edildi, haklar iade edildi.') + (g('sc-notify').checked ? ' Üyelere bildirim gönderildi.' : '') + '</p><p style="margin-top:8px"><a class="btn outline sm" href="#program" data-goto="' + d.getTime() + '">Programda gör</a></p></div></div></div>';
        v.querySelector('.page-head').after(note); swap(note);
        const sl = document.querySelector('[data-view="genel-bakis"] .slot.next');
        if (sl) { sl.querySelector('h3').style.textDecoration = 'line-through'; const bd = sl.querySelector('.badge'); bd.textContent = 'İptal edildi'; bd.className = 'badge soft'; }
        anchor = new Date(TODAY); render(); renderList(); dock(); if (location.hash === '#uye') profile();
        toast('Seans iptal edildi' + (tel ? ', telafi planlandı' : ''));
      });
      document.addEventListener('click', (e) => { const a = e.target.closest('[data-goto]'); if (a) { anchor = new Date(+a.getAttribute('data-goto')); setTimeout(render, 0); } });
      document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!g('sc-sheet').hidden) closeC(); else if (!g('sa-sheet').hidden) closeA(); });
    })();
    /* kaydet / geri al */
    var mvd = document.getElementById('mv-dlg'), mvs = document.getElementById('mv-scrim');
    function closeMv() { mvd.hidden = true; mvs.hidden = true; }
    document.getElementById('sb-undo').addEventListener('click', function () { pending = {}; render(); toast('Değişiklikler geri alındı'); });
    document.getElementById('sb-save').addEventListener('click', function (ev) {
      var k0 = Object.keys(pending)[0];
      if (SHARED.next409 && k0 && SHARED.conflict && !ev.__go) {
        SHARED.next409 = false; var p0 = pending[k0], s0 = S.filter(function (x) { return x.id === k0.split('@')[0]; })[0];
        SHARED.conflict({ who: 'Mehmet K.', at: '14:18', mine: DN[p0.d] + ' ' + hm(p0.s), theirs: DN[p0.d] + ' ' + hm(p0.s + 60), load: function () { pending = {}; render(); toast('Son sürüm yüklendi, değişikliğin atıldı'); }, over: function () { var e2 = new Event('click'); e2.__go = true; document.getElementById('sb-save').dispatchEvent(e2); } });
        return;
      }
      var wk = mon(anchor), aff = 0;
      document.getElementById('mv-list').innerHTML = Object.keys(pending).map(function (k) {
        var s = S.filter(function (x) { return x.id === k.split('@')[0]; })[0], p = pending[k], o = saved[k] || { d: s.d, s: s.s, l: s.l }; aff += s.h;
        return '<li><div><b style="font-weight:500">' + s.t + '</b><p class="s">' + s.r + ' · ' + s.h + ' üye</p></div><span class="tnum" style="text-align:right">' + DN[o.d] + ' ' + hm(o.s) + '<span class="arrow"> → </span>' + DN[p.d] + ' ' + hm(p.s) + (p.l !== o.l ? '<br><span class="muted">Süre ' + o.l + ' → ' + p.l + ' dk</span>' : '') + '</span></li>';
      }).join('');
      document.getElementById('mv-aff').textContent = aff + ' üyenin rezervasyonu etkilenir';
      mvd.hidden = false; mvs.hidden = false; document.getElementById('mv-ok').focus();
    });
    document.getElementById('mv-cancel').addEventListener('click', closeMv); mvs.addEventListener('click', closeMv);
    document.getElementById('mv-ok').addEventListener('click', function () {
      var n = Object.keys(pending).length, nt = document.getElementById('mv-notify').checked;
      Object.keys(pending).forEach(function (k) { saved[k] = pending[k]; }); pending = {}; closeMv(); render();
      if (SHARED.audit) SHARED.audit('Program', 'Seans değişikliği kaydedildi', n + ' seans', 'ok', nt ? 'Üyelere bildirildi' : ''); toast(n + ' seans kaydedildi' + (nt ? ', üyelere bildirim gönderildi' : ''));
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mvd.hidden) closeMv(); });
    
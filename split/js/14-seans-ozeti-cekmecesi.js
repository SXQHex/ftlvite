/* ----- Seans özeti çekmecesi ----- */
      const sheet = g('oc-sheet'), scrim = g('oc-scrim');
      const TLAB = { view: 'Seans', edit: 'Seansı düzenle', cancel: 'Seansı iptal et', coach: 'Eğitmeni değiştir', ro: 'Sabit grup' };
      function openOcc(el) {
        const s = S.filter((x) => x.id === el.getAttribute('data-id'))[0]; if (!s) return;
        const wk = wkOf(el);
        if (s.id === 'f' && wk.getTime() === WK0.getTime()) { location.hash = 'seans'; return; }
        const e = eff(s, wk), day = addD(wk, e.d);
        cur = { s: s, wk: wk, e: e, day: day, x: isX(s, wk), past: isPast(day, { s: e.s, l: e.l }) };
        opener = document.activeElement; step = 'view'; paint(); sheet.hidden = false; scrim.hidden = false; g('oc-x').focus();
      }
      SHARED.openOcc = openOcc;
      function close() { sheet.hidden = true; scrim.hidden = true; if (opener && document.contains(opener)) opener.focus(); }
      function foot(html) { g('oc-foot').innerHTML = html; }
      function paint() {
        const { s, wk, e, day } = cur, room = rOf(s, wk), cap = cOf(s, wk);
        ['view', 'edit', 'cancel', 'coach', 'ro'].forEach((p) => { g('oc-p-' + p).hidden = p !== step; });
        g('oc-title').textContent = step === 'view' ? s.t : TLAB[step];
        g('oc-sub').textContent = (step === 'view' ? '' : s.t + ' · ') + lab(day) + ', ' + hm(e.s) + ' - ' + hm(e.s + e.l) + ' · ' + room;
        if (step === 'view') {
          g('oc-badges').innerHTML = (cur.x ? '<span class="badge bad">İptal edildi</span>' : cur.past ? '<span class="badge soft">Geçmiş</span>' : '<span class="badge">Planlandı</span>') + '<span class="badge soft">' + esc(seriesText(s, wk)) + '</span>';
          const rows = [['Kontenjan', s.h + ' / ' + cap, cap - s.h > 0 ? (cap - s.h) + ' yer boş' : 'Dolu'], ['Eğitmen', coAt(s, wk), 'Dersi veren'], ['Salon', room, 'Oda sınırı ' + ROOMS[room]]];
          if (!s.once) rows.push(['Seri', 'Her ' + DN[e.d] + ' ' + hm(e.s), s.until != null ? 'Son seans ' + lab(addD(new Date(s.until), e.d)) : 'Bitiş tarihi yok']);
          g('oc-facts').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
          g('oc-vnote').textContent = cur.x ? 'Bu seans iptal edildi, kaydı silinmedi.' : cur.past ? 'Geçmiş seans değiştirilemez.' : s.once ? 'Tek seans. Düzenleme yalnız bu seansı etkiler.' : 'Yalnız bu seansı ya da bu seanstan sonraki seansları değiştirebilirsin.';
          const pend = !!pending[key(s, wk)], ro = !s.once && !s.p && !cur.x && !cur.past;
          g('oc-roster').hidden = !ro;
          if (ro) {
            const gl = grpOf(s);
            g('oc-ro-ul').innerHTML = gl.length ? gl.map((n) => '<li><div class="ro-l"><span>' + esc(n) + '</span><button type="button" class="btn ghost sm" data-ro-rm="' + esc(n) + '">Çıkar</button></div><span class="ch">Her hafta otomatik rezervasyon</span></li>').join('') : '<li><span class="ch">Sabit grup üyesi yok. Üye atarsan her hafta bu seansa otomatik yer ayrılır.</span></li>';
            g('oc-ro-add').disabled = s.h >= cap; g('oc-ro-add').title = s.h >= cap ? 'Kontenjan dolu' : '';
          }
          if (pend && !cur.x && !cur.past) g('oc-vnote').textContent = 'Bu seansta kaydedilmemiş bir taşıma var. Eğitmeni değiştirmeden önce kaydet ya da geri al.';
          foot(cur.x || cur.past ? '<button type="button" class="btn outline" id="oc-close">Kapat</button>' : '<button type="button" class="btn ghost" id="oc-cancel-go" style="margin-right:auto;color:var(--destructive)">İptal et</button><button type="button" class="btn outline" id="oc-co-go"' + (pend ? ' disabled' : '') + '>Eğitmeni değiştir</button><button type="button" class="btn" id="oc-edit-go">Düzenle</button>');
        } else if (step === 'edit') {
          g('oc-d').innerHTML = DN.map((d, i) => '<option value="' + i + '"' + (i === e.d ? ' selected' : '') + '>' + d + '</option>').join('');
          g('oc-s').value = hm(e.s);
          g('oc-l').innerHTML = [30, 45, 60, 75, 90, 120].map((v) => '<option value="' + v + '"' + (v === e.l ? ' selected' : '') + '>' + v + ' dk</option>').join('');
          g('oc-r').innerHTML = Object.keys(ROOMS).map((r) => '<option' + (r === room ? ' selected' : '') + '>' + r + '</option>').join('');
          g('oc-c').value = cap; g('oc-notify').checked = true;
          g('oc-scope-w').hidden = !!s.once; g('oc-scope').querySelector('input[value="one"]').checked = true;
          g('oc-sc-h').textContent = 'Seri bu seanstan itibaren yeni gün, saat ve salonla devam eder. Önceki seanslar değişmez.';
          foot('<button type="button" class="btn outline" id="oc-back">Geri</button><button type="button" class="btn" id="oc-save" disabled>Değişikliği kaydet</button>'); editEff();
        } else if (step === 'coach') {
          const curN = SH(FULLN(coAt(s, wk))) , names = SHARED.sd.IN.filter((x) => x.on && SH(x.n) !== coAt(s, wk));
          g('oc-co').innerHTML = names.map((x) => '<option value="' + esc(x.n) + '">' + esc(x.n) + (x.d.indexOf((typeOfT(s.t) || {}).n) > -1 ? '' : ' (dersi vermiyor)') + '</option>').join('');
          g('oc-co-h').textContent = 'Şu an: ' + FULLN(coAt(s, wk)) + '. Yalnız aktif eğitmenler listelenir.';
          g('oc-cw').value = ''; g('oc-conotify').checked = true; g('oc-cs-w').hidden = !!s.once; g('oc-cs').querySelector('input[value="one"]').checked = true;
          foot('<button type="button" class="btn outline" id="oc-back">Geri</button><button type="button" class="btn" id="oc-co-save" disabled>Eğitmeni değiştir</button>'); coEff();
        } else if (step === 'ro') {
          roPaint();
        } else {
          g('oc-why').value = ''; g('oc-cnote').value = ''; g('oc-cnotify').checked = true; g('oc-tel').checked = false;
          g('oc-cscope-w').hidden = !!s.once; g('oc-cscope').querySelector('input[value="one"]').checked = true;
          g('oc-td').value = '2026-11-' + (day.getDate() + 3 > 30 ? '30' : ('0' + (day.getDate() + 3)).slice(-2)); g('oc-tt').value = hm(e.s);
          g('oc-tr').innerHTML = Object.keys(ROOMS).map((r) => '<option' + (r === room ? ' selected' : '') + '>' + r + '</option>').join('');
          foot('<button type="button" class="btn outline" id="oc-back">Geri</button><button type="button" class="btn danger" id="oc-cok" disabled>Seansı iptal et</button>'); cancelEff();
        }
        swap(sheet);
      }
      const FULLN = (sh) => SHARED.coachFull(sh);
      const typeOfT = (t) => SHARED.sd.TYPES.filter((x) => typeBase(t).indexOf(x.n) === 0)[0];
      /* Eğitmen değiştirme */
      function coEff() {
        const { s, wk, e, day } = cur, scope = s.once ? 'one' : sc('oc-cs'), nm = g('oc-co').value, why = g('oc-cw').value, curN = FULLN(coAt(s, wk));
        let err = '';
        if (!nm) err = 'Bu dersi verebilecek başka aktif eğitmen yok.';
        else if (!SHARED.sdTeaches(nm, s.t)) err = nm.split(' ')[0] + ' bu dersi vermiyor. Stüdyo > Eğitmenler bölümünde ders listesine ekle.';
        const ws = nm ? weeksOf(s, wk, scope).slice(0, 12) : [];
        if (!err) for (const w of ws) {
          const d2 = addD(w, e.d), iso = isoOf(d2), room = rOf(s, w);
          if (isPast(d2, { s: e.s, l: e.l })) continue;
          const m = SHARED.sdIssue(nm, iso, e.s, e.l, room); if (m) { err = lab(d2) + ': ' + m; break; }
          for (const o of S) {
            if (o === s || !live(o, w) || isX(o, w) || coAt(o, w) !== SH(nm)) continue;
            const ee = eff(o, w); if (ee.d === e.d && ee.s < e.s + e.l && e.s < ee.s + ee.l) { err = lab(d2) + ' ' + hm(Math.max(ee.s, e.s)) + ': ' + nm.split(' ')[0] + ' aynı saatte ' + o.t + ' veriyor.'; break; }
          }
          if (err) break;
        }
        const n = weeksOf(s, wk, scope).length;
        const rows = [['Eğitmen', SH(curN) + ' → ' + (nm ? SH(nm) : '-'), scope === 'one' ? lab(day) + ' seansı için.' : s.until != null ? 'Bu seanstan itibaren ' + n + ' seans.' : 'Bu seanstan itibaren tüm haftalar. Seri iki parçaya ayrılır.'],
          ['Uygunluk', err ? 'Sorun var' : 'Uygun', err ? 'Aşağıdaki uyarıyı gider.' : 'Uygunluk, izin ve çakışma kontrol edildi.'],
          ['Program', 'Değişmez', 'Gün, saat, salon ve ' + s.h + ' rezervasyon aynı kalır.'],
          ['Bildirim', g('oc-conotify').checked ? s.h + ' üyeye e-posta' : 'Gönderilmez', g('oc-conotify').checked ? 'Yeni eğitmen adı iletilir.' : 'Üyeler değişikliği kendisi görür.']];
        g('oc-coeff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        const eb = g('oc-coerr'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('oc-co-save').disabled = !!err || !why; return { nm: nm, scope: scope, why: why };
      }
      g('oc-p-coach').addEventListener('input', () => coEff()); g('oc-p-coach').addEventListener('change', () => coEff());
      function setCoach(s, wk, sh, scope) {
        const t = wk.getTime();
        if (s.once) { s.coach = sh; return; }
        if (scope === 'one') { const k = key(s, wk); ovr[k] = Object.assign({}, ovr[k], { coach: sh }); return; }
        Object.keys(ovr).forEach((k) => { const p = k.split('@'); if (p[0] === s.id && +p[1] >= t && ovr[k].coach) delete ovr[k].coach; });
        applyChange(s, wk, { d: s.d, s: s.s, l: s.l, r: s.r, c: s.c, coach: sh }, 'fol');
      }
      /* Sabit grup */
      const roBlocks = (m, s) => {
        const b = [], nm = m.n;
        if (!m.on) b.push('Üye pasif.'); if (m.term || m.ended) b.push('Hakkı kapanmış.');
        if (grpOf(s).indexOf(nm) > -1) b.push('Zaten bu grupta.');
        if (m.debt > 0) b.push('Açık borç ₺' + m.debt + '.');
        const fz = SHARED.frozen ? SHARED.frozen(nm) : null; if (fz) b.push('Hak donduruldu.');
        const d = SHARED.pendingDocs ? SHARED.pendingDocs(nm, 'Rezervasyon') : []; if (d.length) b.push('Belge kabul bekliyor: ' + d.join(', ') + '.');
        if (m.k === 'c' && m.av < RO_N) b.push('Hak yetmiyor: ' + RO_N + ' seans için ' + m.av + ' hak var.');
        return b;
      };
      function roPaint() {
        const { s, wk, e, day } = cur, ro = cur.ro, add = ro.mode === 'add', cap = cOf(s, wk);
        g('oc-title').textContent = add ? 'Sabit gruba üye ekle' : 'Gruptan çıkar';
        g('oc-ro-list').hidden = !add; g('oc-ro-why-w').hidden = add; g('oc-ro-why').value = '';
        if (add) g('oc-ro-list').innerHTML = '<legend class="label">Üye</legend>' + stu.map((m) => { const b = roBlocks(m, s); return '<label class="opt" style="' + (b.length ? 'opacity:.6' : '') + '"><input type="radio" name="oc-ro" value="' + esc(m.n) + '"' + (b.length ? ' disabled' : '') + '><span><b>' + esc(m.n) + '</b><small>' + (m.k === 'c' ? m.pkg + ', ' + m.av + ' hak' : m.pkg) + (b.length ? ' · ' + esc(b[0]) : '') + '</small></span></label>'; }).join('');
        foot('<button type="button" class="btn outline" id="oc-back">Geri</button><button type="button" class="' + (add ? 'btn' : 'btn danger') + '" id="oc-ro-save" disabled>' + (add ? 'Sabit gruba ekle' : 'Gruptan çıkar') + '</button>'); roEff();
      }
      function roEff() {
        const { s, wk, e, day } = cur, ro = cur.ro, add = ro.mode === 'add', cap = cOf(s, wk); let nm = ro.name, err = '', rows = [], ok = false;
        if (add) { const r = document.querySelector('input[name="oc-ro"]:checked'); nm = r ? r.value : ''; if (s.h >= cap) err = 'Kontenjan dolu (' + s.h + ' / ' + cap + ').'; }
        const m = nm ? stuOf(nm) : null;
        if (add) {
          if (m) { rows = [['Sabit grup', m.n, 'Her ' + DN[e.d] + ' ' + hm(e.s) + ' seansına bu seanstan itibaren otomatik yer ayrılır.'], ['Rezervasyon', RO_N + ' seans', 'Önümüzdeki ' + RO_N + ' haftanın seansı için rezervasyon açılır, sonrası haftalık yenilenir.'], ['Hak', m.k === 'c' ? RO_N + ' ders ayrılır' : 'Sınırsız', m.k === 'c' ? 'Kullanılabilir hak ' + m.av + ' → ' + (m.av - RO_N) + '.' : 'Süreli hak, ders sayısı düşmez.'], ['Kontenjan', (s.h + 1) + ' / ' + cap, 'Bu seans ve sonraki seanslar.']]; ok = !err; }
          else rows = [['Sabit grup', '-', 'Eklenecek üyeyi seç.']];
        } else {
          rows = [['Sabit grup', nm, 'Yaklaşan ' + RO_N + ' seanstaki rezervasyonu iptal edilir.'], ['Hak', m && m.k === 'c' ? RO_N + ' ders iade' : 'Değişmez', 'Ayrılmış haklar üyeye geri döner.'], ['Kontenjan', (s.h - 1) + ' / ' + cap, 'Boşalan yer rezervasyona açılır.']]; ok = !!g('oc-ro-why').value;
        }
        rows.push(['Bildirim', g('oc-ro-notify').checked ? '1 üyeye e-posta' : 'Gönderilmez', '']);
        g('oc-ro-eff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span>' + (x[2] ? '<span class="ch">' + esc(x[2]) + '</span>' : '') + '</li>').join('');
        const eb = g('oc-ro-err'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('oc-ro-save').disabled = !ok || !!err; return { nm: nm, m: m };
      }
      g('oc-p-ro').addEventListener('input', () => roEff()); g('oc-p-ro').addEventListener('change', () => roEff());
      g('oc-p-view').addEventListener('click', (ev) => {
        const a = ev.target.closest('#oc-ro-add'), r = ev.target.closest('[data-ro-rm]');
        if (a && !a.disabled) { cur.ro = { mode: 'add' }; step = 'ro'; paint(); }
        else if (r) { cur.ro = { mode: 'rm', name: r.getAttribute('data-ro-rm') }; step = 'ro'; paint(); }
      });
      /* Düzenleme etkisi */
      const sc = (name) => { const r = document.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : 'one'; };
      function chOf() { return { d: +g('oc-d').value, s: mins(g('oc-s').value), l: +g('oc-l').value, r: g('oc-r').value, c: +g('oc-c').value }; }
      function editEff() {
        const { s, wk, e, day } = cur, ch = chOf(), scope = s.once ? 'one' : sc('oc-sc'), room = rOf(s, wk), cap = cOf(s, wk);
        const changed = ch.d !== e.d || ch.s !== e.s || ch.l !== e.l || ch.r !== room || ch.c !== cap;
        let err = '';
        if (isNaN(ch.s) || ch.s < H0 * 60 || ch.s + ch.l > H1 * 60) err = 'Seans 08:00 - 22:00 arasında olmalı.';
        else if (!ch.c || ch.c < s.h) err = 'Kontenjan ayrılmış ' + s.h + ' yerin altına inemez.';
        else if (ch.c > ROOMS[ch.r]) err = ch.r + ' oda sınırı ' + ROOMS[ch.r] + '. Kontenjan bunu aşamaz.';
        else if (changed) err = clash(s, wk, scope, ch);
        const ws = weeksOf(s, wk, scope), last = ws[ws.length - 1];
        const span = scope === 'one' ? lab(day) + ' (1 seans)' : s.until != null ? lab(addD(wk, ch.d)) + ' ve sonrası, ' + ws.length + ' seans' : 'Bu seans ve sonraki tüm haftalar';
        const rows = [['Kapsam', span, scope === 'one' ? 'Seri aynı kalır, yalnız bu seans farklı olur.' : 'Seri iki parçaya ayrılır, bu seanstan sonrası yeni değerleri alır.'],
          ['Yeni zaman', DN[ch.d] + ' ' + (isNaN(ch.s) ? '-' : hm(ch.s) + ' - ' + hm(ch.s + ch.l)) + ' · ' + ch.r, changed ? 'Önceki: ' + DN[e.d] + ' ' + hm(e.s) + ' - ' + hm(e.s + e.l) + ' · ' + room : 'Henüz değişiklik yok.'],
          ['Üyeler', s.h + ' rezervasyon', scope === 'one' ? 'Bu seanstaki rezervasyonlar yeni saate taşınır.' : 'Bu ve sonraki seanslardaki rezervasyonlar yeni saate taşınır.']];
        g('oc-eff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        const eb = g('oc-err'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('oc-save').disabled = !changed || !!err; return { ch: ch, scope: scope, last: last };
      }
      function cancelEff() {
        const { s, wk, e, day } = cur, scope = s.once ? 'one' : sc('oc-csc'), tel = g('oc-tel').checked && scope === 'one';
        g('oc-tel-w').hidden = !tel; g('oc-tel-sw').hidden = scope !== 'one';
        let err = '';
        const td = dOf(g('oc-td').value), tt = mins(g('oc-tt').value);
        if (tel) err = isNaN(td) || isNaN(tt) ? 'Telafi tarihini ve saatini gir.' : tt < H0 * 60 || tt + e.l > H1 * 60 ? 'Telafi 08:00 - 22:00 arasında olmalı.' : clash(Object.assign({}, s, { id: '_tel' }), mon(td), 'one', { d: idx(td), s: tt, l: e.l, r: g('oc-tr').value });
        const ws = weeksOf(s, wk, scope);
        const rows = scope === 'one'
          ? [['Seans', 'İptal edilir', lab(day) + ' seansı programda üstü çizili kalır. Seri devam eder.'], ['Rezervasyonlar', s.h + ' kayıt', tel ? 'Telafi seansına taşınır, hak ayrılmış kalır.' : 'İptal edilir, ayrılmış haklar iade edilir.']]
          : [['Seri', 'Bu seanstan itibaren biter', s.until != null ? ws.length + ' seans iptal edilir.' : 'Sonraki tüm haftalar iptal edilir. Önceki seanslar kalır.'], ['Rezervasyonlar', s.h + ' + sonrakiler', 'İptal edilir, ayrılmış haklar iade edilir.']];
        if (tel) rows.push(['Telafi', isNaN(td) ? '-' : lab(td) + ', ' + hm(tt) + ' - ' + hm(tt + e.l), err || g('oc-tr').value + ', ' + coachOf(s)]);
        rows.push(['Bildirim', g('oc-cnotify').checked ? s.h + ' üyeye e-posta' : 'Gönderilmez', g('oc-cnotify').checked ? 'Neden ve varsa telafi bilgisi yazılır.' : 'Üyeler iptali kendisi görür.']);
        g('oc-ceff').innerHTML = rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        const eb = g('oc-cerr'); eb.hidden = !err; eb.querySelector('span').textContent = err;
        g('oc-cok').textContent = scope === 'one' ? 'Seansı iptal et' : 'Seriyi bu seanstan itibaren bitir';
        g('oc-cok').disabled = !!err || !g('oc-why').value;
      }
      g('oc-p-edit').addEventListener('input', () => editEff()); g('oc-p-edit').addEventListener('change', () => editEff());
      g('oc-p-cancel').addEventListener('input', cancelEff); g('oc-p-cancel').addEventListener('change', cancelEff);
      g('oc-foot').addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return; const id = b.id, { s, wk, e, day } = cur;
        if (id === 'oc-close') close();
        else if (id === 'oc-edit-go') { step = 'edit'; paint(); g('oc-s').focus(); }
        else if (id === 'oc-cancel-go') { step = 'cancel'; paint(); g('oc-why').focus(); }
        else if (id === 'oc-co-go') { step = 'coach'; paint(); g('oc-co').focus(); }
        else if (id === 'oc-co-save') {
          const r = coEff(); if (g('oc-co-save').disabled) return;
          setCoach(s, wk, SH(r.nm), r.scope); close(); render(); SHARED.sdRefresh && SHARED.sdRefresh();
          toast('Eğitmen ' + SH(r.nm) + ' oldu' + (r.scope === 'one' ? ', yalnız ' + lab(day) + ' seansı' : ', bu ve sonraki seanslar') + (g('oc-conotify').checked ? ', üyelere bildirim gönderildi' : ''));
        } else if (id === 'oc-ro-save') {
          const r = roEff(); if (g('oc-ro-save').disabled) return; const gl = grpOf(s), m = r.m, ty = typeBase(s.t);
          if (cur.ro.mode === 'add') {
            gl.push(m.n); s.h++;
            if (m.k === 'c') { m.rs += RO_N; m.av -= RO_N; }
            m.rez.unshift({ d: DN[e.d] + ', ' + day.getDate() + ' ' + MN[day.getMonth()].slice(0, 3) + ' ' + hm(e.s), c: ty, r: 'up', y: 'wait' }); if (!m.next) m.next = DN[e.d] + ' ' + hm(e.s);
            toast(m.n + ' sabit gruba eklendi, ' + RO_N + ' seans için yer ayrıldı');
          } else {
            const nm = cur.ro.name, mm = stuOf(nm); gl.splice(gl.indexOf(nm), 1); s.h = Math.max(0, s.h - 1);
            if (mm) { mm.rez.forEach((x) => { if (x.r === 'up' && x.c === ty) { x.r = 'cancelled'; x.y = ''; if (mm.k === 'c') { mm.rs = Math.max(0, mm.rs - 1); mm.av += 1; } } }); }
            toast(nm + ' gruptan çıkarıldı, haklar iade edildi');
          }
          SHARED.refreshMembers && SHARED.refreshMembers(); step = 'view'; paint(); render();
        }
        else if (id === 'oc-back') { step = 'view'; paint(); }
        else if (id === 'oc-save') {
          const r = editEff(); if (g('oc-save').disabled) return;
          applyChange(s, wk, r.ch, r.scope); anchor = new Date(addD(wk, r.ch.d)); close(); render();
          toast((r.scope === 'one' ? 'Yalnız ' + lab(day) + ' seansı değişti' : 'Bu ve sonraki seanslar güncellendi') + (g('oc-notify').checked ? ', üyelere bildirim gönderildi' : ''));
        } else if (id === 'oc-cok') {
          const scope = s.once ? 'one' : sc('oc-csc'), tel = g('oc-tel').checked && scope === 'one', why = g('oc-why').value;
          if (scope === 'one') {
            s.xs = s.xs || {}; s.xs[wk.getTime()] = 1;
            if (tel) { const td = dOf(g('oc-td').value); S.push({ id: 'o' + (++seq2), once: mon(td).getTime(), d: idx(td), s: mins(g('oc-tt').value), l: e.l, t: s.t.replace(/ · Telafi$/, '') + ' · Telafi', r: g('oc-tr').value, h: s.h, c: cOf(s, wk), p: s.p, coach: coachOf(s) }); }
          } else endSeries(s, wk);
          close(); render();
          toast(scope === 'one' ? lab(day) + ' seansı iptal edildi' + (tel ? ', telafi planlandı' : '') : 'Seri ' + lab(day) + ' seansından itibaren bitirildi');
        }
      });
      g('oc-x').addEventListener('click', close); scrim.addEventListener('click', close);
      document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !sheet.hidden) close(); });

      
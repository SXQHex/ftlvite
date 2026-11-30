/* ---- Ortak başvuru kutusu ---- */
    const APPS = [
      { id: 1, n: 'Nilay Çakır', mail: 'nilay.cakir@ornek.test', tel: '+90 533 100 30 01', int: 'Salsa', msg: 'Hiç dans etmedim, hafta içi akşam grubu var mı?', at: '3 Kas 21:14', cons: 'İletişim izni verildi', consAt: '3 Kas 21:14 · form sürüm 2', match: null, st: 'open' },
      { id: 2, n: 'Nilay Çakır', mail: 'nilay.cakir@ornek.test', tel: '+90 533 100 30 01', int: 'Bachata', msg: 'Bachata başlangıç saatlerini de öğrenebilir miyim?', at: '4 Kas 09:02', cons: 'İletişim izni verildi', consAt: '4 Kas 09:02 · form sürüm 2', match: null, prev: 1, st: 'open' },
      { id: 3, n: 'C. Demir', mail: '', tel: '+90 533 100 10 01', int: 'Özel ders', msg: 'Özel ders için müsaitlik var mı?', at: '4 Kas 08:40', cons: 'İletişim izni verildi', consAt: '4 Kas 08:40 · form sürüm 2', match: { t: 'm', id: 1, n: 'Cem Demir', why: 'Telefon numarası Cem Demir kaydıyla aynı' }, st: 'open' },
      { id: 4, n: 'asdf', mail: 'x@x', tel: '', int: 'Henüz bilmiyor', msg: 'test', at: '2 Kas 03:11', cons: 'İletişim izni verilmedi', consAt: '', match: null, st: 'open', noc: true },
      { id: 5, n: 'Gizem Özkan', mail: 'gizem.ozkan@ornek.test', tel: '+90 533 100 20 04', int: 'Salsa', msg: 'Salsa başlangıç grubu', at: '3 Kas 20:30', cons: 'İletişim izni verildi', consAt: '3 Kas 20:30 · form sürüm 2', st: 'lead', res: 'Aday olarak alındı: Gizem Özkan' }
    ];
    const appOpenN = () => APPS.filter((a) => a.st === 'open').length;
    function suggest(a) {
      if (a.prev) { const p = APPS.filter((x) => x.id === a.prev)[0]; if (p && p.lid) { const l = LEADS.filter((x) => x.id === p.lid)[0]; return { t: 'l', id: l.id, n: l.n, why: 'Aynı kişinin önceki başvurusu aday olarak alındı' }; } }
      return a.match;
    }
    function baRender() {
      const rows = APPS.filter((a) => (bfil === 'open') === (a.st === 'open'));
      g('lt-n-apps').textContent = appOpenN(); g('ba-s').textContent = bfil === 'open' ? appOpenN() + ' açık başvuru' : rows.length + ' tamamlanan';
      g('ba-body').innerHTML = rows.map((a) => {
        const sg = suggest(a), pv = a.prev && !(sg && sg.t === 'l');
        return '<tr tabindex="0" data-ba="' + a.id + '"><td><span class="who"><span class="avatar sm">' + esc(initials(a.n)) + '</span><span class="nm"><span>' + esc(a.n) + '</span><small>' + esc(a.mail || a.tel) + '</small></span></span></td><td>' + a.int + '</td><td class="tnum muted">' + a.at + '</td><td>' + (a.noc ? '<span class="badge bad">İzin yok</span>' : '<span class="badge ok">İzin var</span>') + '</td><td>' + (a.st !== 'open' ? '<span class="muted">' + esc(a.res) + '</span>' : sg ? '<span class="badge solid">Eşleşme önerisi</span>' : pv ? '<span class="badge">Aynı kişinin ikinci başvurusu</span>' : '<span class="muted">-</span>') + '</td></tr>';
      }).join('') || '<tr><td colspan="5" class="muted" style="padding:32px 0;text-align:center">Açık başvuru yok.</td></tr>';
    }
    SHARED.appAdd = (a) => {
      const open = APPS.filter((x) => x.st === 'open');
      if (open.some((x) => (a.mail && x.mail === a.mail) || (a.tel && x.tel === a.tel))) return 'dup';
      const m = stu.filter((s) => (a.mail && s.mail === a.mail) || (a.tel && s.tel === a.tel))[0];
      APPS.unshift(Object.assign({ id: APPS.reduce((n, x) => Math.max(n, x.id), 0) + 1, match: m ? { t: 'm', id: m.id, n: m.n, why: (a.mail && m.mail === a.mail ? 'E-posta' : 'Telefon numarası') + ' ' + m.n + ' kaydıyla aynı' } : null, st: 'open' }, a));
      lbAll(); return 'ok';
    };
    g('ba-f').addEventListener('click', (e) => { const b = e.target.closest('button[data-f]'); if (!b) return; bfil = b.getAttribute('data-f'); g('ba-f').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); baRender(); });
    const baS = g('ba-sheet'), baSc = g('ba-scrim'); let baCur = null, baOp = null;
    function baCheck() {
      const a = baCur, act = segV('ba-act'), sg = suggest(a); let ok = false;
      g('ba-m-w').hidden = act !== 'link'; g('ba-why-w').hidden = act !== 'close';
      const nBtn = g('ba-act').querySelector('[data-v=new]'); nBtn.disabled = !!a.noc; if (a.noc && act === 'new') { segSet('ba-act', 'close'); return baCheck(); }
      let rows = [];
      if (act === 'new') { ok = true; rows = [['Aday', 'Yeni aday oluşur', 'Kaynak Web formu, aşama Yeni, sorumlu Ayşe Y.'], ['Takip', 'Ara, deneme dersi öner', 'Bugün, ' + 'Ayşe Y.'], ['Başvuru', 'Kapanır', 'Başvuru ayrı kayıt olarak adayın geçmişinde kalır.']]; }
      else if (act === 'link') { ok = !!g('ba-m').value; const v = g('ba-m').value, isL = v[0] === 'l', rec = isL ? LEADS.filter((l) => l.id === +v.slice(1))[0] : byId(+v.slice(1)); rows = [[isL ? 'Aday' : 'Üye', rec ? rec.n : '-', isL ? 'Aday kaydı değişmez, başvuru geçmişe eklenir.' : 'Üyenin ad, e-posta ve telefon bilgisi değişmez. Bu bilgileri yalnızca üyenin kendisi düzenler.'], ['Aday kaydı', 'Açılmaz', 'Mükerrer kayıt oluşmaz.'], ['Takip', 'Başvuru mesajı için takip planlanır', 'Bugün, Ayşe Y.']]; }
      else { ok = !!g('ba-why').value; rows = [['Başvuru', 'Kapanır', 'Silinmez, Tamamlanan sekmesinde kalır.'], ['Kişi kaydı', 'Oluşmaz', 'Hiçbir aday ya da üye kaydı değişmez.']]; }
      g('ba-eff').innerHTML = rows.map((r) => '<li><span class="row-l"><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></span><span class="ch">' + esc(r[2]) + '</span></li>').join(''); g('ba-ok').disabled = !ok;
    }
    function baOpen(a) {
      baOp = document.activeElement; baCur = a; const sg = suggest(a);
      g('ba-title').textContent = a.n; g('ba-sub').textContent = 'Başvuru #' + a.id + ' · ' + a.at;
      g('ba-facts').innerHTML = [['E-posta', a.mail || '-', ''], ['Telefon', a.tel || '-', ''], ['İlgi', a.int, ''], ['Mesaj', 'İletildi', a.msg], ['Onay kanıtı', a.cons, a.consAt || 'Kanıt kaydı yok']].map((r) => '<li><span class="row-l"><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></span>' + (r[2] ? '<span class="ch">' + esc(r[2]) + '</span>' : '') + '</li>').join('');
      const w = g('ba-warn'); const msgs = []; if (a.noc) msgs.push('İletişim izni yok. Başvuru aday olarak alınamaz, yalnızca kapatılabilir.'); if (sg) msgs.push(sg.why + '. Bu yalnızca öneridir, kayıtlar otomatik birleşmez.'); if (a.prev && !(sg && sg.t === 'l')) msgs.push('Aynı kişinin önceki başvurusu henüz işlenmedi. Bu başvuru ayrı geçmiş olarak durur.');
      w.hidden = !msgs.length; w.querySelector('span').textContent = msgs.join(' ');
      g('ba-m').innerHTML = '<optgroup label="Üyeler">' + stu.map((s) => '<option value="m' + s.id + '"' + (sg && sg.t === 'm' && sg.id === s.id ? ' selected' : '') + '>' + esc(s.n) + '</option>').join('') + '</optgroup><optgroup label="Adaylar">' + LEADS.map((l) => '<option value="l' + l.id + '"' + (sg && sg.t === 'l' && sg.id === l.id ? ' selected' : '') + '>' + esc(l.n) + '</option>').join('') + '</optgroup>';
      g('ba-why').value = ''; const done = a.st !== 'open'; g('ba-act-w').hidden = done; g('ba-eff').parentNode.hidden = done; g('ba-ok').hidden = done; g('ba-cancel').textContent = done ? 'Kapat' : 'Vazgeç';
      segSet('ba-act', a.noc ? 'close' : sg ? 'link' : 'new'); baCheck(); baS.hidden = false; baSc.hidden = false; g('ba-x').focus(); swap(baS);
    }
    function baClose() { baS.hidden = true; baSc.hidden = true; if (baOp && document.contains(baOp)) baOp.focus(); }
    g('ba-act').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; segSet('ba-act', b.getAttribute('data-v')); baCheck(); });
    g('ba-form').addEventListener('change', baCheck); g('ba-form').addEventListener('submit', (e) => e.preventDefault());
    g('ba-x').addEventListener('click', baClose); g('ba-cancel').addEventListener('click', baClose); baSc.addEventListener('click', baClose);
    g('ba-ok').addEventListener('click', () => {
      if (g('ba-ok').disabled) return; const a = baCur, act = segV('ba-act');
      if (act === 'new') {
        const nl = { id: LEADS.length + 1, n: a.n, a: initials(a.n), mail: a.mail, tel: a.tel, src: 'Web formu', int: a.int, st: 'new', next: 'Ara, deneme dersi öner', due: BASE, owner: 'Ayşe Y.', note: a.msg, hist: [['4 Kas', 'Herkese açık sayfadan başvurdu: ' + a.int]] };
        LEADS.unshift(nl); tkAdd(L(nl.id), 'Arama', nl.next, BASE, 'Ayşe Y.'); a.st = 'lead'; a.lid = nl.id; a.res = 'Aday olarak alındı: ' + a.n; toast(a.n + ' aday olarak alındı, bugün için takip oluştu');
      } else if (act === 'link') {
        const v = g('ba-m').value, isL = v[0] === 'l', rec = isL ? LEADS.filter((l) => l.id === +v.slice(1))[0] : byId(+v.slice(1));
        if (isL) rec.hist.unshift(['4 Kas', 'Yeni başvuru: ' + a.int + ' · ' + a.msg]); tkAdd(isL ? L(rec.id) : M(rec.id), 'Arama', 'Başvuru mesajını yanıtla: ' + a.int, BASE, 'Ayşe Y.'); if (isL) lbDerive(rec);
        a.st = 'linked'; a.res = (isL ? 'Adayla' : 'Üyeyle') + ' eşleştirildi: ' + rec.n; toast('Başvuru ' + rec.n + ' ile eşleştirildi');
      } else { a.st = 'closed'; a.res = 'Kapatıldı: ' + g('ba-why').value; toast('Başvuru kapatıldı'); }
      baClose(); ldRender();
    });
    g('ba-body').addEventListener('click', (e) => { const tr = e.target.closest('tr[data-ba]'); if (tr) baOpen(APPS.filter((x) => x.id === +tr.getAttribute('data-ba'))[0]); });
    g('ba-body').addEventListener('keydown', (e) => { const tr = e.target.closest('tr[data-ba]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); baOpen(APPS.filter((x) => x.id === +tr.getAttribute('data-ba'))[0]); } });

    
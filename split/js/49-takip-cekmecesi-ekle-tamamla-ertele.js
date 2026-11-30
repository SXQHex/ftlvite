/* ---- Takip çekmecesi: ekle, tamamla, ertele ---- */
    const tkS = g('tk-sheet'), tkSc = g('tk-scrim'); let tkMode = 'add', tkT = null, tkW = null, tkOp = null;
    const segV = (id) => g(id).querySelector('[aria-pressed="true"]').getAttribute('data-v');
    const segSet = (id, v) => g(id).querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === v)));
    const dnum = (id) => +g(id).value.slice(8);
    function tkWhoOpts(sel) {
      return '<optgroup label="Adaylar">' + LEADS.filter((l) => OPEN.indexOf(l.st) > -1).map((l) => '<option value="l' + l.id + '"' + (sel === 'l' + l.id ? ' selected' : '') + '>' + esc(l.n) + '</option>').join('') + '</optgroup><optgroup label="Üyeler">' + stu.filter((s) => s.on).map((s) => '<option value="m' + s.id + '"' + (sel === 'm' + s.id ? ' selected' : '') + '>' + esc(s.n) + '</option>').join('') + '</optgroup>';
    }
    const whoFromVal = (v) => v[0] === 'l' ? L(+v.slice(1)) : M(+v.slice(1));
    function tkOpen(mode, t, who, text) {
      tkOp = document.activeElement; tkMode = mode; tkT = t; tkW = who;
      const rec = t ? whoRec(t) : null, isDone = mode === 'done', isSn = mode === 'snooze';
      g('tk-title').textContent = mode === 'add' ? 'Takip ekle' : isDone ? 'Takibi tamamla' : 'Takibi ertele';
      g('tk-sub').textContent = rec ? rec.n : 'Kişi için tarihli bir takip planla.';
      g('tk-who-w').hidden = mode !== 'add' || !!who; g('tk-done-w').hidden = !isDone; g('tk-main').hidden = isDone;
      g('tk-kind-l').parentNode.hidden = isSn; g('tk-text-l').parentNode.hidden = isSn; g('tk-own-w').hidden = isSn;
      g('tk-who').innerHTML = tkWhoOpts(who ? (who.t === 'l' ? 'l' + who.id : 'm' + who.sid) : '');
      g('tk-ok').textContent = mode === 'add' ? 'Takibi kaydet' : isDone ? 'Tamamla' : 'Ertele';
      segSet('tk-kind', t ? t.kind : 'Arama'); g('tk-text').value = mode === 'add' ? (text || '') : t.text; g('tk-due').value = dstr(mode === 'add' ? BASE + 1 : isSn ? Math.min(30, t.due + 1 > BASE ? t.due + 1 : BASE + 1) : t.due); g('tk-own').value = t ? t.owner : 'Ayşe Y.';
      g('tk-res').value = ''; g('tk-nx').checked = false;
      g('tk-due-l').textContent = isSn ? 'Yeni tarih' : 'Ne zaman';
      if (isDone) {
        g('tk-cur').innerHTML = '<li><span class="row-l"><span>' + esc(t.text) + '</span><span class="tnum muted">' + dayName(t.due) + '</span></span><span class="ch">' + t.kind + ' · ' + esc(t.owner) + '</span></li>';
        const need = t.who.t === 'l' && OPEN.indexOf(rec.st) > -1 && openTasks(rec).length === 1;
        g('tk-nx-w').hidden = false; g('tk-nx').checked = need; g('tk-nx').disabled = need; g('tk-nx-h').textContent = need ? 'Aday açık olduğu için zorunlu. Başka planlı takip yok.' : 'Aynı kişi için bir sonraki adımı hemen planla.';
        g('tk-text').value = ''; g('tk-due').value = dstr(BASE + 2); segSet('tk-kind', 'Arama');
      } else g('tk-nx-w').hidden = true;
      tkCheck(); tkS.hidden = false; tkSc.hidden = false; (isDone ? g('tk-res') : mode === 'add' && !who ? g('tk-who') : isSn ? g('tk-due') : g('tk-text')).focus(); swap(tkS);
    }
    function tkCheck() {
      const rows = []; let err = '', ok = false;
      const showMain = tkMode === 'add' || (tkMode === 'done' && g('tk-nx').checked);
      g('tk-main').hidden = tkMode === 'done' ? !g('tk-nx').checked : false;
      if (tkMode === 'snooze') g('tk-main').hidden = false;
      const due = dnum('tk-due'), text = g('tk-text').value.trim(), ymd = g('tk-due').value;
      const w = tkMode === 'add' ? (tkW || whoFromVal(g('tk-who').value || 'l4')) : tkT.who, rec = w.t === 'l' ? LEADS.filter((l) => l.id === w.id)[0] : byId(w.sid);
      if (tkMode === 'add') {
        if (!ymd || due < BASE) err = 'Tarih bugünden önce olamaz.'; ok = !!text && !err;
        const o = w.t === 'l' ? openTasks(rec)[0] : null;
        rows.push(['Takip', text ? text + ' · ' + dayName(due) : '-', g('tk-kind') ? segV('tk-kind') + ', sorumlu ' + g('tk-own').value : '']);
        if (w.t === 'l') rows.push(['Aday kartı', !o || due < o.due ? 'Sonraki adım olur' : 'Sonraki adım değişmez', !o || due < o.due ? 'Karttaki tarih ' + dayName(due) + ' olur.' : 'Önce ' + dayName(o.due) + ' tarihli takip yapılır.']);
      } else if (tkMode === 'done') {
        ok = !!g('tk-res').value.trim(); const nx = g('tk-nx').checked;
        if (nx) { if (!ymd || due < BASE) err = 'Sonraki takip tarihi bugünden önce olamaz.'; else if (!text) ok = false; }
        rows.push(['Takip', 'Tamamlanır', 'Sonuç adayın ya da üyenin geçmişine yazılır.']);
        rows.push(['Sonraki takip', nx && text ? text + ' · ' + dayName(due) : 'Planlanmadı', w.t === 'l' && !nx && openTasks(rec).length === 1 ? 'Dikkat: aday takipsiz kalır.' : '']);
        ok = ok && !err;
      } else {
        if (!ymd || due < BASE) err = 'Tarih bugünden önce olamaz.'; else if (due === tkT.due) err = 'Farklı bir tarih seç.';
        ok = !err; rows.push(['Takip', dayName(tkT.due) + ' → ' + dayName(due), tkT.due < BASE && due >= BASE ? 'Gecikme kapanır.' : 'Sorumlu aynı kalır.']);
      }
      g('tk-eff').innerHTML = rows.map((r) => '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + esc(r[1]) + '</b></span>' + (r[2] ? '<span class="ch">' + esc(r[2]) + '</span>' : '') + '</li>').join('');
      const er = g('tk-err'); er.hidden = !err; er.querySelector('span').textContent = err; g('tk-ok').disabled = !ok;
    }
    function tkClose() { tkS.hidden = true; tkSc.hidden = true; if (tkOp && document.contains(tkOp)) tkOp.focus(); }
    g('tk-form').addEventListener('input', tkCheck); g('tk-form').addEventListener('change', tkCheck); g('tk-form').addEventListener('submit', (e) => e.preventDefault());
    g('tk-kind').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { segSet('tk-kind', b.getAttribute('data-v')); tkCheck(); } });
    g('tk-x').addEventListener('click', tkClose); g('tk-cancel').addEventListener('click', tkClose); tkSc.addEventListener('click', tkClose);
    g('tk-ok').addEventListener('click', () => {
      if (g('tk-ok').disabled) return;
      const due = dnum('tk-due'), text = g('tk-text').value.trim(), kind = segV('tk-kind'), own = g('tk-own').value;
      if (tkMode === 'add') {
        const w = tkW || whoFromVal(g('tk-who').value), rec = w.t === 'l' ? LEADS.filter((l) => l.id === w.id)[0] : byId(w.sid);
        tkAdd(w, kind, text, due, own); if (w.t === 'l') { rec.hist.unshift(['4 Kas', 'Takip planlandı: ' + text + ' (' + dayName(due) + ')']); lbDerive(rec); }
        toast('Takip eklendi, ' + dayName(due));
      } else if (tkMode === 'done') {
        const t = tkT, rec = whoRec(t); t.done = true; t.res = g('tk-res').value.trim(); t.at = BASE;
        if (t.who.t === 'l') rec.hist.unshift(['4 Kas', t.kind + ': ' + t.res]);
        if (g('tk-nx').checked) { tkAdd(t.who, kind, text, due, own); if (t.who.t === 'l') rec.hist.unshift(['4 Kas', 'Takip planlandı: ' + text + ' (' + dayName(due) + ')']); }
        if (t.who.t === 'l') lbDerive(rec); toast('Takip tamamlandı' + (g('tk-nx').checked ? ', sonraki takip planlandı' : ''));
      } else {
        const t = tkT, rec = whoRec(t), was = t.due; t.due = due; if (t.who.t === 'l') { rec.hist.unshift(['4 Kas', 'Takip ertelendi: ' + dayName(was) + ' → ' + dayName(due)]); lbDerive(rec); } toast('Takip ertelendi, ' + dayName(due));
      }
      tkClose(); ldRender(); if (!sheet.hidden && ldCur && ldStep === 'edit') ldPaint();
    });

    
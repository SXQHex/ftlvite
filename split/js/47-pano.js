/* ---- Pano ---- */
    function cardHtml(l) {
      const op = OPEN.indexOf(l.st) > -1, nt = openTasks(l), chips = ['<span class="badge soft">' + l.int + '</span>'];
      if (l.st === 'trial' && l.trial) chips.push('<span class="badge">Deneme ' + esc(trialShort(l.trial)) + '</span>');
      if (l.offer && l.offer.st === 'sent') chips.push('<span class="badge solid">Teklif gönderildi</span>');
      if (l.offer && l.offer.st === 'req') chips.push('<span class="badge solid">Kayıt onayı bekliyor</span>');
      if (op && !nt.length) chips.push('<span class="badge bad">Takip planı yok</span>');
      const sub = op ? (l.next ? dueHtml(l) : '<span class="kb-sub">Sonraki adım yok</span>') : l.st === 'lost' ? '<span class="kb-sub">Neden: ' + esc(l.lost) + '</span>' : '<span class="kb-sub">' + esc(l.next || 'Davet gönderildi') + '</span>';
      return '<div class="kb-card' + (op ? '' : ' static') + '" ' + (op ? 'draggable="true" ' : '') + 'tabindex="0" data-id="' + l.id + '" aria-label="' + esc(l.n) + ', ' + ST[l.st] + '. ' + (op ? 'Alt ve ok tuşlarıyla aşama değiştir.' : '') + '"><div class="kb-top"><span class="avatar sm">' + l.a + '</span><b>' + esc(l.n) + '</b><span class="kb-own" title="Sorumlu: ' + esc(l.owner) + '">' + initials(l.owner) + '</span></div><div class="kb-chips">' + chips.join('') + '</div>' + sub + '</div>';
    }
    function lbRender() {
      g('lb-board').innerHTML = COLS.map((k) => {
        const ls = LEADS.filter((l) => l.st === k && (!lown || l.owner === lown)), late = ls.filter((l) => OPEN.indexOf(k) > -1 && l.due && l.due < BASE).length;
        return '<div class="kb-col' + (OPEN.indexOf(k) > -1 ? '' : ' closed') + '" data-col="' + k + '" aria-label="' + ST[k] + ', ' + ls.length + ' aday"><div class="kb-h"><span>' + ST[k] + '</span>' + (late ? '<span class="badge bad tnum">' + late + ' gecikmiş</span>' : '') + '<span class="pill-n tnum n">' + ls.length + '</span></div><div class="kb-cards">' + (ls.map(cardHtml).join('') || '<p class="kb-empty">Bu aşamada aday yok.</p>') + '</div></div>';
      }).join('');
      swap(g('lb-board'));
    }
    const lbCard = (id) => LEADS.filter((l) => l.id === id)[0];
    function lbMove(l, to) {
      const from = l.st; if (from === to) return;
      if (OPEN.indexOf(from) === -1) { toast(from === 'won' ? 'Üye olan aday geri taşınamaz.' : 'Kaybedilen aday önce Yeniden aç ile açılmalı.'); return; }
      const say = (m) => { g('lb-msg').textContent = m; };
      if (to === 'new' || to === 'talk') {
        const go = () => { l.st = to; if (from === 'trial') { l.trial = ''; l.offer = null; } l.hist.unshift(['4 Kas', 'Aşama: ' + ST[from] + ' → ' + ST[to]]); ldRender(); say(l.n + ' ' + ST[to] + ' aşamasına taşındı.'); toast(l.n + ': ' + ST[to]); };
        if (from === 'trial') dlgOpen({ t: 'Deneme kaydı iptal olsun mu?', b: '<p>' + esc(l.n) + ' için ayrılan deneme yeri (' + esc(l.trial) + ') serbest kalır. Aday ' + ST[to] + ' aşamasına döner.</p>', ok: 'Kaydı iptal et ve taşı', cb: go }); else go();
      } else if (to === 'trial') {
        if (l.offer && l.offer.st === 'sent') { toast('Teklif gönderildi. Aday kabul edince kaydı onaylayabilirsin.'); say('Teklif aday yanıtını bekliyor.'); return; }
        ldOpen(l); ldStep = l.offer && l.offer.st === 'req' ? 'conf' : 'offer'; ldPaint();
      } else if (to === 'done') {
        if (from !== 'trial') { toast('Önce deneme dersi planlanmalı.'); say('Deneme yapıldı aşamasına yalnızca Deneme planlı adaylar geçer.'); return; }
        dlgOpen({ t: 'Deneme dersine geldi mi?', b: '<p>' + esc(l.n) + ' için ' + esc(l.trial) + ' dersi.</p><ul class="aff"><li><span class="row-l"><span>Aşama</span><b>Deneme yapıldı</b></span></li><li><span class="row-l"><span>Takip</span><b>Yarın aranır</b></span><span class="ch">Paket teklifi için takip görevi oluşur.</span></li></ul>', ok: 'Geldi', cb: () => { l.st = 'done'; TASKS.forEach((t) => { if (!t.done && t.who.t === 'l' && t.who.id === l.id && t.text === 'Deneme dersi') { t.done = true; t.res = 'Denemeye geldi'; t.at = BASE; } }); l.hist.unshift(['4 Kas', 'Deneme dersine geldi: ' + l.trial.split(' ').slice(4).join(' ')]); tkAdd(L(l.id), 'Arama', 'Deneme sonrası görüş, paket öner', BASE + 1, l.owner); lbDerive(l); ldRender(); say(l.n + ' denemeye geldi, yarın için takip oluştu.'); toast('Deneme yapıldı olarak işaretlendi'); } });
      } else if (to === 'won') { ldOpen(l); ldStep = 'conv'; ldPaint(); }
      else if (to === 'lost') { ldOpen(l); ldStep = 'lose'; ldPaint(); g('ld-why').focus(); }
    }
    const lb = g('lb-board');
    lb.addEventListener('click', (e) => { const c = e.target.closest('.kb-card'); if (c) ldOpen(lbCard(+c.getAttribute('data-id'))); });
    lb.addEventListener('dragstart', (e) => { const c = e.target.closest('.kb-card'); if (!c || c.classList.contains('static')) { e.preventDefault(); return; } dragId = +c.getAttribute('data-id'); c.classList.add('drag'); e.dataTransfer.setData('text/plain', String(dragId)); e.dataTransfer.effectAllowed = 'move'; });
    lb.addEventListener('dragend', () => { dragId = 0; lb.querySelectorAll('.drag,.over').forEach((x) => x.classList.remove('drag', 'over')); });
    lb.addEventListener('dragover', (e) => { const c = e.target.closest('.kb-col'); if (!c || !dragId) return; e.preventDefault(); lb.querySelectorAll('.over').forEach((x) => { if (x !== c) x.classList.remove('over'); }); c.classList.add('over'); });
    lb.addEventListener('drop', (e) => { const c = e.target.closest('.kb-col'); if (!c || !dragId) return; e.preventDefault(); const id = dragId; dragId = 0; c.classList.remove('over'); lbMove(lbCard(id), c.getAttribute('data-col')); });
    lb.addEventListener('keydown', (e) => {
      const c = e.target.closest('.kb-card'); if (!c) return;
      if (e.key === 'Enter' && !e.altKey) { ldOpen(lbCard(+c.getAttribute('data-id'))); return; }
      if (e.altKey && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !c.classList.contains('static')) {
        e.preventDefault(); const l = lbCard(+c.getAttribute('data-id')), i = COLS.indexOf(l.st) + (e.key === 'ArrowRight' ? 1 : -1);
        if (i >= 0 && i < COLS.length) { const id = l.id; lbMove(l, COLS[i]); const n = lb.querySelector('.kb-card[data-id="' + id + '"]'); if (n) n.focus(); }
      }
    });
    g('lb-own').addEventListener('change', () => { lown = g('lb-own').value; lbRender(); });

    
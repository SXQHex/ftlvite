/* ---- Deneme teklifi ve kayıt onayı ---- */
    const DISC = { 0: 'Yok', 100: 'İlk pakette ₺100', 200: 'İlk pakette ₺200' };
    function ofCheck() {
      const l = ldCur, d = +g('ld-of-d').value, why = g('ld-of-w').value.trim(); g('ld-of-w-w').hidden = !d;
      let err = ''; if (!l.mail) err = 'Teklif e-postayla gider. Önce adayın e-posta adresini ekle.'; else if (d && !why) err = 'İndirim için gerekçe yaz.';
      g('ld-of-eff').innerHTML = [['Teklif', 'E-postayla gider', (l.mail || 'E-posta yok') + ' adresine ' + g('ld-of-v').value + ' gün geçerli bağlantı gönderilir.'], ['Kontenjan', 'Yer ayrılmaz', 'Aday kaydı onaylayınca ve sen onaylayınca 1 yer ayrılır.'], ['İndirim', DISC[d], d ? 'Yalnızca bu adayın ilk paketine, tek kullanımlık. Yeni indirim kuralı oluşturmaz.' : 'Teklifte indirim yok.'], ['Takip', 'Yanıt takibi planlanır', dayName(BASE + 3) + ', ' + l.owner]].map((r) => '<li><span class="row-l"><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></span><span class="ch">' + esc(r[2]) + '</span></li>').join('');
      const er = g('ld-of-err'); er.hidden = !err; er.querySelector('span').textContent = err; const b = g('ld-osend'); if (b) b.disabled = !!err;
    }
    g('ld-p-offer').addEventListener('input', ofCheck); g('ld-p-offer').addEventListener('change', ofCheck);
    function offerPaint() {
      const l = ldCur; g('ld-title').textContent = 'Deneme teklifi'; g('ld-sub').textContent = l.n;
      g('ld-of-s').innerHTML = TRIALS.map((t) => '<option>' + t[0] + ' (' + tfree(t) + ')</option>').join(''); g('ld-of-v').value = '3'; g('ld-of-d').value = '0'; g('ld-of-w').value = '';
      g('ld-foot').innerHTML = '<button type="button" class="btn outline" id="ld-back">Geri</button><button type="button" class="btn" id="ld-osend" disabled>Teklifi gönder</button>'; ofCheck();
    }
    function confPaint() {
      const l = ldCur, o = l.offer;
      g('ld-title').textContent = 'Deneme kaydını onayla'; g('ld-sub').textContent = l.n;
      g('ld-cf-o').innerHTML = '<li><span class="row-l"><span>Ders</span><b>' + esc(trialShort(o.s)) + '</b></span><span class="ch">' + esc(o.s.split(' ').slice(4).join(' ')) + '</span></li><li><span class="row-l"><span>İndirim</span><b>' + DISC[o.d] + '</b></span>' + (o.w ? '<span class="ch">' + esc(o.w) + '</span>' : '') + '</li>';
      g('ld-cf-eff').innerHTML = [['Kontenjan', '1 yer ayrılır', TRIALS.filter((t) => t[0] === o.s)[0] ? tfree(TRIALS.filter((t) => t[0] === o.s)[0]) + ', onaydan sonra 1 azalır.' : ''], ['Aşama', 'Deneme planlı', 'Aday kartı Deneme planlı sütununa geçer.'], ['Satış', 'Oluşmaz', 'Deneme kaydı üyelik, satış ya da tahsilat değildir. Dönüşüm ayrıca onaylanır.']].map((r) => '<li><span class="row-l"><span>' + r[0] + '</span><b>' + r[1] + '</b></span><span class="ch">' + esc(r[2]) + '</span></li>').join('');
      g('ld-foot').innerHTML = '<button type="button" class="btn outline" id="ld-back">Geri</button><button type="button" class="btn" id="ld-ocok">Deneme kaydını onayla</button>';
    }
    function offerBlock(l) {
      const w = g('ld-offer-w'), isNew = !l, op = !isNew && OPEN.indexOf(l.st) > -1; w.hidden = !op; if (!op) return;
      const o = l.offer, rows = [], acts = [];
      if (l.st === 'trial' && l.trial) rows.push(['Deneme kaydı', 'Onaylandı', l.trial]);
      else if (o && o.st === 'sent') { rows.push(['Teklif', 'Gönderildi, yanıt bekleniyor', trialShort(o.s) + ', ' + o.v + ' gün geçerli' + (o.d ? ', ' + DISC[o.d] : '')]); acts.push('<button type="button" class="btn outline sm" id="ld-oacc">Önizleme: aday teklifi kabul etti</button>'); }
      else if (o && o.st === 'req') { rows.push(['Teklif', 'Aday kabul etti, onayın bekleniyor', trialShort(o.s) + (o.d ? ', ' + DISC[o.d] : '')]); acts.push('<button type="button" class="btn sm" id="ld-oconf">Deneme kaydını onayla</button>'); }
      else { rows.push(['Teklif', 'Yok', 'Deneme dersi teklifi gönderilmedi.']); acts.push('<button type="button" class="btn outline sm" id="ld-ogo">Deneme teklifi gönder</button>'); }
      g('ld-offer').innerHTML = rows.map((r) => '<li><span class="row-l"><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></span><span class="ch">' + esc(r[2]) + '</span></li>').join(''); g('ld-offer-a').innerHTML = acts.join('');
    }
    function taskBlock(l) {
      const w = g('ld-tk-w'), isNew = !l; w.hidden = isNew; if (isNew) return;
      const open = openTasks(l), done = TASKS.filter((t) => t.done && t.who.t === 'l' && t.who.id === l.id).sort((a, b) => b.at - a.at), isOpen = OPEN.indexOf(l.st) > -1;
      g('ld-tk-add').hidden = !isOpen;
      g('ld-tk').innerHTML = (open.map((t) => '<li><span class="row-l"><span><span class="badge soft">' + t.kind + '</span> ' + esc(t.text) + '</span><span class="tnum ' + (t.due < BASE ? 'due-late' : 'muted') + '">' + dueFull(t.due) + '</span></span><span class="ch">' + esc(t.owner) + ' · <button type="button" class="btn ghost sm" data-tkd="' + t.id + '" style="height:22px;padding:0 6px">Tamamla</button><button type="button" class="btn ghost sm" data-tks="' + t.id + '" style="height:22px;padding:0 6px">Ertele</button></span></li>').join('') +
        done.map((t) => '<li><span class="row-l"><span class="muted"><span class="badge soft">' + t.kind + '</span> ' + esc(t.text) + '</span><span class="tnum muted">' + dayName(t.at) + '</span></span><span class="ch">Yapıldı: ' + esc(t.res) + '</span></li>').join('')) || '<li><span class="ch">Planlı takip yok.</span></li>';
    }
    g('ld-p-edit').addEventListener('click', (e) => {
      const l = ldCur, b = e.target.closest('button'); if (!b || !l) return;
      if (b.id === 'ld-tk-add') tkOpen('add', null, L(l.id));
      else if (b.hasAttribute('data-tkd')) tkOpen('done', TASKS.filter((t) => t.id === +b.getAttribute('data-tkd'))[0]);
      else if (b.hasAttribute('data-tks')) tkOpen('snooze', TASKS.filter((t) => t.id === +b.getAttribute('data-tks'))[0]);
      else if (b.id === 'ld-ogo') { ldStep = 'offer'; ldPaint(); }
      else if (b.id === 'ld-oacc') { l.offer.st = 'req'; l.hist.unshift(['4 Kas', 'Aday deneme teklifini kabul etti']); ldRender(); ldPaint(); toast('Aday teklifi kabul etti, onayın bekleniyor'); }
      else if (b.id === 'ld-oconf') { ldStep = 'conf'; ldPaint(); }
    });
    g('ld-foot').addEventListener('click', (e) => {
      const id = e.target.id, l = ldCur; if (!id || e.target.disabled) return;
      if (id === 'ld-osend') {
        const d = +g('ld-of-d').value, s = g('ld-of-s').value.replace(/ \([^)]*\)$/, '');
        l.offer = { s: s, v: +g('ld-of-v').value, d: d, w: d ? g('ld-of-w').value.trim() : '', st: 'sent' }; l.hist.unshift(['4 Kas', 'Deneme teklifi gönderildi: ' + trialShort(s) + (d ? ', ' + DISC[d] : '')]);
        tkAdd(L(l.id), 'Arama', 'Deneme teklifinin yanıtını sor', BASE + 3, l.owner); lbDerive(l); ldStep = 'edit'; ldRender(); ldPaint(); toast('Teklif gönderildi, ' + dayName(BASE + 3) + ' için takip oluştu');
      } else if (id === 'ld-ocok') {
        const o = l.offer; l.st = 'trial'; l.trial = o.s; o.st = 'ok'; l.hist.unshift(['4 Kas', 'Deneme kaydı onaylandı: ' + o.s]); TASKS.forEach((t) => { if (!t.done && t.who.t === 'l' && t.who.id === l.id && /yanıtını sor|deneme dersi öner/.test(t.text)) { t.done = true; t.res = 'Aday teklifi kabul etti'; t.at = BASE; } });
        tkAdd(L(l.id), 'Yüz yüze', 'Deneme dersi', +o.s.split(' ')[1] || BASE, l.owner); lbDerive(l); ldStep = 'edit'; ldClose(); ldRender(); toast('Deneme kaydı onaylandı, 1 yer ayrıldı');
      }
    });

    
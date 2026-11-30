/* ---- Takipler ---- */
    function taskRow(t) {
      const r = whoRec(t), isL = t.who.t === 'l', name = isL ? r.n : r.n, sub = isL ? 'Aday · ' + ST[r.st] : 'Üye · ' + (r.pkg || '');
      return '<tr data-tk="' + t.id + '"><td><span class="who"><span class="avatar sm">' + (isL ? r.a : r.a) + '</span><span class="nm"><span>' + esc(name) + '</span><small>' + esc(sub) + '</small></span></span></td><td><span class="nm"><span>' + esc(t.text) + '</span><small>' + t.kind + '</small></span></td><td class="tnum"><span class="' + (t.due < BASE ? 'due-late' : t.due === BASE ? 'due-today' : '') + '">' + dueFull(t.due) + '</span></td><td class="muted">' + esc(t.owner) + '</td><td class="act"><button type="button" class="btn outline sm" data-tkd="' + t.id + '">Tamamla</button> <button type="button" class="btn ghost sm" data-tks="' + t.id + '">Ertele</button></td></tr>';
    }
    const renewals = () => stu.filter((s) => s.on && !s.nopkg && ((s.k === 'c' && s.av != null && s.av <= 2) || (s.k === 't' && /Kas|Ara/.test(s.until || '') && s.until.indexOf('Ara') === -1)));
    const idle = () => stu.filter((s) => !s.on || (s.on && !s.next && !s.debt));
    const mReason = (s, kind) => kind === 'r' ? (s.k === 'c' ? s.av + ' hak kaldı, ' + s.per.split(' - ')[1] + '\'e kadar' : s.until + '\'de biter') : (!s.on ? 'Pasif, ' + lastIn(s) + ' geldi' : 'Planlı ders yok, ' + lastIn(s) + ' geldi');
    function mRow(s, kind) {
      const pend = TASKS.filter((t) => !t.done && t.who.t === 'm' && t.who.sid === s.id)[0];
      return '<li><span class="row-l"><span><b style="font-weight:500">' + esc(s.n) + '</b></span><span class="tnum muted">' + (pend ? 'Takip ' + dayName(pend.due) : '') + '</span></span><span class="ch">' + esc(mReason(s, kind)) + (pend ? '' : ' · <button type="button" class="btn ghost sm" data-mtk="' + s.id + '" data-mk="' + kind + '" style="height:22px;padding:0 6px">Takip ekle</button>') + '</span></li>';
    }
    function ltRender() {
      const live = TASKS.filter((t) => !t.done && taskLive(t) && (!townF || t.owner === townF)).sort((a, b) => a.due - b.due);
      const G = [['Gecikmiş', live.filter((t) => t.due < BASE), 'bad'], ['Bugün', live.filter((t) => t.due === BASE)], ['Bu hafta', live.filter((t) => t.due > BASE && t.due <= BASE + 6)], ['Daha sonra', live.filter((t) => t.due > BASE + 6)]];
      const done = TASKS.filter((t) => t.done && taskLive(t)).sort((a, b) => b.at - a.at).slice(0, 4);
      g('lt-s').textContent = live.length + ' açık takip';
      g('lt-body').innerHTML = G.filter((x) => x[1].length).map((x) => '<div class="tk-g"><h3>' + x[0] + '<span class="badge ' + (x[2] || 'soft') + ' tnum">' + x[1].length + '</span></h3><div class="table-wrap"><table class="list static" style="min-width:42rem"><tbody>' + x[1].map(taskRow).join('') + '</tbody></table></div></div>').join('') || '<p class="muted" style="padding:24px 0;text-align:center">Açık takip yok.</p>';
      g('lt-body').innerHTML += '<div class="tk-two"><div class="card"><div class="card-h"><h2>Yenileme yaklaşan üyeler</h2><p>Hakkı azalan ya da süresi bitmek üzere.</p></div><div class="card-c"><ul class="aff" style="margin-top:0">' + (renewals().map((s) => mRow(s, 'r')).join('') || '<li><span class="ch">Yok</span></li>') + '</ul></div></div><div class="card"><div class="card-h"><h2>Hareketsiz üyeler</h2><p>Planlı dersi olmayan ya da pasif.</p></div><div class="card-c"><ul class="aff" style="margin-top:0">' + (idle().map((s) => mRow(s, 'i')).join('') || '<li><span class="ch">Yok</span></li>') + '</ul></div></div></div>' +
        (done.length ? '<div class="tk-g"><h3>Son tamamlananlar</h3><ul class="aff">' + done.map((t) => '<li><span class="row-l"><span>' + esc(whoRec(t).n) + ' · ' + esc(t.text) + '</span><span class="tnum muted">' + dayName(t.at) + '</span></span><span class="ch">' + esc(t.res) + '</span></li>').join('') + '</ul></div>' : '');
      swap(g('lt-body'));
    }
    g('lt-own').addEventListener('change', () => { townF = g('lt-own').value; ltRender(); });
    g('lt-body').addEventListener('click', (e) => {
      const d = e.target.closest('[data-tkd]'), s = e.target.closest('[data-tks]'), m = e.target.closest('[data-mtk]'), tr = e.target.closest('tr[data-tk]');
      if (d) tkOpen('done', TASKS.filter((t) => t.id === +d.getAttribute('data-tkd'))[0]);
      else if (s) tkOpen('snooze', TASKS.filter((t) => t.id === +s.getAttribute('data-tks'))[0]);
      else if (m) tkOpen('add', null, M(+m.getAttribute('data-mtk')), m.getAttribute('data-mk') === 'r' ? 'Paket yenileme teklifini ilet' : 'Neden gelmediğini sor');
      else if (tr) { const t = TASKS.filter((x) => x.id === +tr.getAttribute('data-tk'))[0]; if (t.who.t === 'l') ldOpen(whoRec(t)); }
    });
    g('lt-add').addEventListener('click', () => tkOpen('add', null, null));

    
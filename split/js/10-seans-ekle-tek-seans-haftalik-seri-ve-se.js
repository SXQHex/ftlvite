/* ---------- Seans ekle (tek seans, haftalık seri) ve seans iptali + telafi ---------- */
    (function () {
      const g = (id) => document.getElementById(id);
      const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const TY = [
        { n: 'Salsa başlangıç', r: 'Salon A', c: 'Elif K.', l: 90, cap: 14 }, { n: 'Salsa orta', r: 'Salon A', c: 'Kaan S.', l: 60, cap: 12 },
        { n: 'Bachata başlangıç', r: 'Salon B', c: 'Mert A.', l: 60, cap: 12 }, { n: 'Bachata orta', r: 'Salon B', c: 'Kaan S.', l: 60, cap: 12 },
        { n: 'Arjantin tango teknik', r: 'Salon A', c: 'Elif K.', l: 60, cap: 12 }, { n: 'Pilates mat', r: 'Salon B', c: 'Ceren B.', l: 60, cap: 10 },
        { n: 'Özel ders', r: 'Stüdyo C', c: 'Deniz Y.', l: 45, cap: 1 }
      ];
      const DAY = 864e5;
      const dOf = (v) => new Date(v + 'T00:00:00');
      const idx = (d) => (d.getDay() + 6) % 7;
      const lab = (d) => DN[idx(d)] + ' ' + d.getDate() + ' ' + MN[d.getMonth()].slice(0, 3);
      const mins = (v) => { const p = (v || '').split(':'); return p.length === 2 ? +p[0] * 60 + +p[1] : NaN; };
      let seq = 0, mode = 'series', opener = null;
      function live2(s, wk) { return live(s, wk) && !isX(s, wk); }
      /* Bir gün, saat ve salon için çakışma ve kural denetimi; hata metni döner */
      function check(date, st, len, room, coach, type) {
        if (isNaN(st) || isNaN(date)) return 'Tarih ve saati gir.';
        if (st < H0 * 60 || st + len > H1 * 60) return 'Seans 08:00 - 22:00 arasında olmalı.';
        if (date < TODAY || (same(date, TODAY) && st <= NOW)) return lab(date) + ' geçmişte kaldı.';
        if (type === 'Özel ders' && (st < 600 || st + len > 1080)) return coach + ' bu saatte uygun değil (uygunluk 10:00 - 18:00).';
        const wk = mon(date), d = idx(date);
        const rOf = (o) => (ovr[key(o, wk)] || {}).r || o.r;
        const hit = S.filter((o) => { if (!live2(o, wk)) return false; const e = eff(o, wk); return e.d === d && rOf(o) === room && e.s < st + len && st < e.s + e.l; })[0];
        if (hit) return room + ', ' + lab(date) + ' ' + hm(eff(hit, wk).s) + ': ' + hit.t + ' ile çakışıyor.';
        return '';
      }
      function ty() { return TY.filter((t) => t.n === g('sa-type').value)[0]; }
      function gen() {
        const t = ty(), st = mins(g('sa-time').value), len = +g('sa-len').value, room = g('sa-room').value, start = dOf(g('sa-date').value), out = [];
        if (isNaN(start)) return { list: [], err: 'İlk seans tarihini seç.' };
        if (mode === 'one') out.push({ date: start, d: idx(start) });
        else {
          const n = +g('sa-weeks').value, days = Array.prototype.slice.call(g('sa-days').querySelectorAll('[aria-pressed="true"]')).map((b) => +b.getAttribute('data-d'));
          if (!days.length) return { list: [], err: 'En az bir gün seç.' };
          days.forEach((d) => { const first = addD(start, (d - idx(start) + 7) % 7); for (let k = 0; k < n; k++) out.push({ date: addD(first, 7 * k), d: d }); });
          out.sort((a, b) => a.date - b.date);
        }
        let err = '';
        out.forEach((o) => { o.err = check(o.date, st, len, room, t.c, t.n); if (o.err && !err) err = o.err; });
        const cap = +g('sa-cap').value, max = ROOMS[room];
        if (!err && (!cap || cap < 1)) err = 'Kontenjan en az 1 olmalı.';
        if (!err && cap > max) err = room + ' oda sınırı ' + max + '. Kontenjan bunu aşamaz.';
        return { list: out, err: err, st: st, len: len, room: room, cap: cap, t: t };
      }
      function paint() {
        const t = ty(), r = gen(), st = r.st, len = +g('sa-len').value;
        g('sa-coach').innerHTML = '<option>' + t.c + '</option>';
        g('sa-cap-h').textContent = 'Oda sınırı ' + ROOMS[g('sa-room').value];
        g('sa-weeks-w').hidden = mode === 'one'; g('sa-days-w').hidden = mode === 'one';
        g('sa-date-l').textContent = mode === 'one' ? 'Tarih' : 'İlk seans';
        g('sa-mode-h').textContent = mode === 'one' ? 'Programda yalnız bir kez görünür.' : 'Her hafta aynı gün ve saatte açılan sabit grup.';
        g('sa-title').textContent = mode === 'one' ? 'Tek seans ekle' : 'Seri oluştur';
        const n = r.list.length;
        g('sa-prev-t').textContent = 'Oluşacak seanslar (' + n + ')';
        const show = r.list.slice(0, 5).map((o) => '<li><span class="row-l"><span class="tnum">' + lab(o.date) + ', ' + hm(st) + ' - ' + hm(st + len) + '</span><b class="' + (o.err ? 'debt' : 'muted') + '" style="font-weight:500">' + (o.err ? 'Çakışıyor' : g('sa-room').value) + '</b></span></li>').join('');
        g('sa-prev').innerHTML = (show || '<li class="muted">Henüz seans yok.</li>') + (n > 5 ? '<li class="muted">ve ' + (n - 5) + ' seans daha</li>' : '');
        const bad = r.list.filter((o) => o.err).length;
        const eb = g('sa-err'); eb.hidden = !r.err; eb.querySelector('span').textContent = r.err + (bad > 1 ? ' Toplam ' + bad + ' seansta sorun var.' : '');
        g('sa-ok').disabled = !!r.err || !n; g('sa-ok').textContent = mode === 'one' ? 'Seansı oluştur' : 'Seriyi oluştur (' + n + ' seans)';
      }
      function openA() {
        opener = document.activeElement; mode = 'series';
        g('sa-type').innerHTML = TY.map((t) => '<option>' + t.n + '</option>').join(''); g('sa-type').value = 'Pilates mat';
        g('sa-days').innerHTML = DN.map((d, i) => '<button type="button" data-d="' + i + '" aria-pressed="' + (i === 3) + '">' + d + '</button>').join('');
        g('sa-mode').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === mode)));
        fillType(); g('sa-sheet').hidden = false; g('sa-scrim').hidden = false; g('sa-type').focus();
      }
      function fillType() { const t = ty(); g('sa-room').value = t.r; g('sa-len').value = String(t.l); g('sa-cap').value = t.cap; paint(); }
      function closeA() { g('sa-sheet').hidden = true; g('sa-scrim').hidden = true; if (opener && document.contains(opener)) opener.focus(); }
      g('sa-type').addEventListener('change', fillType);
      g('sa-form').addEventListener('input', paint); g('sa-form').addEventListener('change', paint);
      g('sa-mode').addEventListener('click', (e) => { const b = e.target.closest('button[data-m]'); if (!b) return; mode = b.getAttribute('data-m'); g('sa-mode').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); paint(); });
      g('sa-days').addEventListener('click', (e) => { const b = e.target.closest('button[data-d]'); if (!b) return; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); paint(); });
      g('sa-ok').addEventListener('click', () => {
        const r = gen(); if (r.err || !r.list.length) return;
        const t = r.t, n = mode === 'one' ? 1 : +g('sa-weeks').value, byDay = {};
        r.list.forEach((o) => { (byDay[o.d] = byDay[o.d] || []).push(o); });
        Object.keys(byDay).forEach((d) => {
          const first = byDay[d][0].date, base = { id: 'n' + (++seq), d: +d, s: r.st, l: r.len, t: t.n, r: r.room, h: 0, c: r.cap, p: t.n === 'Özel ders' ? 1 : 0, coach: t.c };
          if (mode === 'one') base.once = mon(first).getTime(); else { base.first = mon(first).getTime(); base.total = n; base.from = mon(first).getTime(); base.until = addD(mon(first), 7 * (n - 1)).getTime(); }
          S.push(base);
        });
        anchor = new Date(r.list[0].date); closeA(); render();
        toast(mode === 'one' ? 'Seans oluşturuldu: ' + lab(r.list[0].date) + ' ' + hm(r.st) : 'Seri oluşturuldu: ' + r.list.length + ' seans, ' + t.n);
      });
      g('sa-x').addEventListener('click', closeA); g('sa-cancel').addEventListener('click', closeA); g('sa-scrim').addEventListener('click', closeA);
      g('cal-add').addEventListener('click', openA);

      
/* ----- Ortak: etkilenen haftalar ve çakışma denetimi ----- */
      function weeksOf(s, wk, scope) {
        if (scope === 'one' || s.once) return [wk];
        const end = s.until != null ? s.until : wk.getTime() + 11 * 7 * DMS, out = [];
        for (let t = wk.getTime(); t <= end; t += 7 * DMS) out.push(new Date(t));
        return out;
      }
      function clash(s, wk, scope, ch) {
        for (const w of weeksOf(s, wk, scope)) {
          const day = addD(w, ch.d);
          if (isPast(day, { s: ch.s, l: ch.l })) return lab(day) + ' geçmişte kaldı.';
          for (const o of S) {
            if (o === s || !live(o, w) || isX(o, w)) continue;
            const e = eff(o, w);
            if (e.d === ch.d && rOf(o, w) === ch.r && e.s < ch.s + ch.l && ch.s < e.s + e.l) return ch.r + ', ' + lab(day) + ' ' + hm(Math.max(e.s, ch.s)) + ': ' + o.t + ' ile çakışıyor.';
          }
        }
        return '';
      }
      function rekey(obj, oldId, newId, t) {
        Object.keys(obj).forEach((k) => { const p = k.split('@'); if (p[0] === oldId && +p[1] >= t) { obj[newId + '@' + p[1]] = obj[k]; delete obj[k]; } });
      }
      /* Değişikliği uygula: yalnız bu seans ya da bu ve sonraki seanslar (seri bölünür) */
      function applyChange(s, wk, ch, scope) {
        const t = wk.getTime(), k = key(s, wk);
        if (s.once) { s.d = ch.d; s.s = ch.s; s.l = ch.l; s.r = ch.r; s.c = ch.c; if (ch.coach) s.coach = ch.coach; delete pending[k]; delete saved[k]; return; }
        if (scope === 'one') { saved[k] = { d: ch.d, s: ch.s, l: ch.l }; delete pending[k]; ovr[k] = Object.assign({}, ovr[k], { r: ch.r, c: ch.c }); return; }
        if (s.from != null && t <= s.from) { s.d = ch.d; s.s = ch.s; s.l = ch.l; s.r = ch.r; s.c = ch.c; if (ch.coach) s.coach = ch.coach; delete pending[k]; delete saved[k]; delete ovr[k]; return; }
        const nid = 'o' + (++seq2), clone = Object.assign({}, s, { id: nid, from: t, d: ch.d, s: ch.s, l: ch.l, r: ch.r, c: ch.c, coach: ch.coach || s.coach, grp: (s.grp || []).slice(), xs: {} });
        Object.keys(s.xs || {}).forEach((x) => { if (+x >= t) { clone.xs[x] = 1; delete s.xs[x]; } });
        [saved, pending, ovr].forEach((o) => rekey(o, s.id, nid, t));
        delete saved[nid + '@' + t]; delete pending[nid + '@' + t]; delete ovr[nid + '@' + t];
        s.until = t - 7 * DMS; S.push(clone);
      }
      function endSeries(s, wk) {
        const t = wk.getTime(); s.until = t - 7 * DMS;
        if (s.total && s.first != null) s.total = Math.max(0, Math.round((t - s.first) / (7 * DMS)));
        if (s.from != null && s.until < s.from) S.splice(S.indexOf(s), 1);
      }
      function seriesText(s, wk) {
        if (s.once) return 'Tek seans';
        if (s.total && s.first != null) return 'Haftalık seri · ' + (Math.round((wk.getTime() - s.first) / (7 * DMS)) + 1) + ' / ' + (s.total);
        return 'Haftalık seri · süresiz';
      }

      
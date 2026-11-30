/* ---------- Seans özeti: seri içinde tek seans değiştirme, kapsam seçimi, seri iptali ---------- */
    (function () {
      const g = (id) => document.getElementById(id);
      const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const DMS = 864e5, WK0 = mon(new Date(2026, 10, 4));
      const dOf = (v) => new Date(v + 'T00:00:00');
      const idx = (d) => (d.getDay() + 6) % 7;
      const lab = (d) => DN[idx(d)] + ' ' + d.getDate() + ' ' + MN[d.getMonth()].slice(0, 3);
      const mins = (v) => { const p = (v || '').split(':'); return p.length === 2 ? +p[0] * 60 + +p[1] : NaN; };
      const rOf = (s, wk) => (ovr[key(s, wk)] || {}).r || s.r;
      const cOf = (s, wk) => (ovr[key(s, wk)] || {}).c || s.c;
      const COACH = { 'Salsa başlangıç': 'Elif K.', 'Salsa orta': 'Kaan S.', 'Bachata başlangıç': 'Mert A.', 'Bachata orta': 'Kaan S.', 'Arjantin tango teknik': 'Elif K.', 'Pilates mat': 'Ceren B.', 'Hafta sonu atölyesi': 'Mert A.' };
      const coachOf = (s) => s.coach || COACH[s.t.replace(/ · Telafi$/, '')] || (s.p ? 'Deniz Y.' : '-');
      SHARED.coachOf = coachOf;
      const SH = (n) => { const p = n.split(' '); return p[0] + ' ' + p[1][0] + '.'; };
      const coAt = (s, wk) => coachOf(ovrS(s, wk));
      const isoOf = (d) => d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      const typeBase = (t) => t.replace(/ · Telafi$/, '');
      const grpOf = (s) => s.grp || (s.grp = []);
      const stuOf = (n) => stu.filter((x) => x.n === n)[0];
      const RO_N = 4;
      let cur = null, step = 'view', opener = null, seq2 = 0;

      
import { $, SHARED, emptyRow } from './kabuk.js';


  /* ---------- Üyeler (kurgusal veri) ---------- */
  var stu = [
    { id: 1, n: 'Cem Demir', a: 'CD', on: true, k: 't', until: '30 Kas', next: 'Çar 14:30', debt: 0, pkg: 'Aylık sınırsız', per: '1 - 30 Kasım' },
    { id: 2, n: 'Selin Aksoy', a: 'SA', on: true, k: 'c', tot: 8, av: 5, rs: 1, cn: 2, next: 'Çar 14:30', debt: 0, pkg: '8 derslik paket', per: '1 Eki - 31 Ara' },
    { id: 3, n: 'Burak Kaya', a: 'BK', on: true, k: 'c', tot: 12, av: 9, rs: 1, cn: 2, next: 'Çar 14:30', debt: 0, pkg: '12 derslik paket', per: '15 Eki - 15 Oca' },
    { id: 4, n: 'Merve Tan', a: 'MT', on: true, k: 't', until: '30 Kas', next: 'Sal 19:00', debt: 0, pkg: 'Aylık sınırsız', per: '1 - 30 Kasım' },
    { id: 5, n: 'Onur Çelik', a: 'OÇ', on: true, k: 'c', tot: 8, av: 2, rs: 1, cn: 5, next: 'Çar 14:30', debt: 0, pkg: '8 derslik paket', per: '20 Eyl - 20 Ara' },
    { id: 6, n: 'Derya Sönmez', a: 'DS', on: true, k: 'c', tot: 12, av: 7, rs: 1, cn: 4, next: 'Çar 18:30', debt: 0, pkg: '12 derslik paket', per: '5 Eki - 5 Oca' },
    { id: 7, n: 'Ece Mutlu', a: 'EM', on: true, k: 't', until: '15 Ara', next: 'Çar 14:30', debt: 0, pkg: 'Aylık sınırsız', per: '15 Kas - 15 Ara' },
    { id: 8, n: 'Kerem Zorlu', a: 'KZ', on: true, k: 'c', tot: 8, av: 4, rs: 0, cn: 4, next: '', debt: 450, pkg: '8 derslik paket', per: '1 Eki - 31 Ara' },
    { id: 9, n: 'Nehir Gür', a: 'NG', on: true, k: 'c', tot: 12, av: 10, rs: 2, cn: 0, next: 'Sal 19:00', debt: 0, pkg: '12 derslik paket', per: '30 Eki - 30 Oca' },
    { id: 10, n: 'Aylin Polat', a: 'AP', on: false, k: 'c', tot: 8, av: 0, rs: 0, cn: 8, next: '', debt: 0, pkg: '8 derslik paket', per: '1 Haz - 1 Eyl' },
    { id: 11, n: 'Emre Vural', a: 'EV', on: false, k: 't', until: '30 Eki', next: '', debt: 0, pkg: 'Aylık sınırsız', per: '1 - 30 Ekim', ended: true },
    { id: 12, n: 'Tolga Yıldız', a: 'TY', on: true, k: 'c', tot: 8, av: 6, rs: 0, cn: 2, next: '', debt: 0, pkg: '8 derslik paket', per: '12 Eki - 12 Oca' }
  ];
  var DAY = { Pzt: '9 Kas', Sal: '10 Kas', 'Çar': '4 Kas' };
  var TL = function (n) { return '₺' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  stu.forEach(function (s) {
    var f = s.n.split(' ');
    s.mail = (f[0] + '.' + f[1]).toLowerCase().replace(/ç/g, 'c').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ü/g, 'u').replace(/ğ/g, 'g') + '@ornek.test';
    s.tel = '+90 532 000 00 ' + (s.id < 10 ? '0' + s.id : s.id); s.verified = s.id % 4 !== 0;
    s.joined = ['12 Eyl 2025', '3 Mar 2026', '20 Haz 2025'][s.id % 3];
    s.start = s.k === 't' ? '1 ' + s.per.split(' ').pop() : s.per.split(' - ')[0];
    s.price = s.k === 'c' ? s.tot * 150 : 1500;
    s.rez = [];
    if (s.next) { var p = s.next.split(' '); s.rez.push({ d: p[0] + ', ' + DAY[p[0]] + ' ' + p[1], c: 'Arjantin tango teknik', r: 'up', y: 'wait' }); }
    s.rez.push({ d: 'Pzt, 26 Eki 18:30', c: 'Bachata başlangıç', r: 'done', y: 'att' });
    s.rez.push({ d: 'Pzt, 19 Eki 14:30', c: 'Arjantin tango teknik', r: 'done', y: 'att' });
    s.rez.push({ d: 'Çar, 14 Eki 19:00', c: 'Salsa orta', r: 'done', y: s.id % 4 === 0 ? 'no' : 'att' });
    s.rez.push({ d: 'Pzt, 12 Eki 14:30', c: 'Arjantin tango teknik', r: 'cancelled', y: '' });
    s.rez.push({ d: 'Pzt, 5 Eki 18:30', c: 'Bachata başlangıç', r: 'done', y: 'att' });
    s.pay = [{ d: s.start, t: 'Paket satışı', m: s.pkg, a: s.price }];
    if (s.price - s.debt > 0) s.pay.unshift({ d: s.start, t: 'Tahsilat', m: 'Nakit', a: -(s.price - s.debt) });
    s.past = s.id % 3 === 0 ? [{ n: '8 derslik paket', per: '1 Haz - 1 Eyl', note: '8 / 8 kullanıldı' }] : [];
  });
  var fil = 'all', sel = 2;
  function hakCell(s) {
    if (s.k === 't') return '<span class="' + (s.ended ? 'muted' : '') + '">' + (s.ended ? 'Süresi doldu' : 'Süreli, ' + s.until + '\'e kadar') + '</span>';
    return '<span class="minibar tnum"><span class="bar"><i style="width:' + Math.round(s.av / s.tot * 100) + '%"></i></span>' + s.av + ' / ' + s.tot + (s.av <= 2 && s.on ? ' <span class="badge" style="margin-left:4px">Az kaldı</span>' : '') + '</span>';
  }
  function badgeOn(s) { return s.on ? '<span class="badge">Aktif</span>' : '<span class="badge soft">Pasif</span>'; }
  function renderList() {
    var q = $('st-search').value.trim().toLocaleLowerCase('tr');
    var rows = stu.filter(function (s) { return (fil === 'all' || (fil === 'on') === s.on) && s.n.toLocaleLowerCase('tr').indexOf(q) > -1; });
    $('st-body').innerHTML = rows.map(function (s) {
      return '<tr tabindex="0" data-id="' + s.id + '" aria-selected="' + (sel === s.id) + '"><td><span class="who"><span class="avatar sm">' + s.a + '</span><span class="nm"><span>' + s.n + '</span><small>' + s.mail + '</small></span></span></td>' +
        '<td>' + badgeOn(s) + '</td><td>' + hakCell(s) + '</td><td class="tnum ' + (s.next ? '' : 'muted') + '">' + (s.next || '-') + '</td><td class="tnum">' + (s.debt ? '<span class="debt">' + TL(s.debt) + '</span>' : '<span class="muted">-</span>') + '</td></tr>';
    }).join('') || emptyRow(5, 'üye');
    $('st-count').textContent = rows.length + ' üye gösteriliyor, ' + stu.filter(function (s) { return s.on; }).length + (SHARED.memGhost ? SHARED.memGhost() : 0) + ' / ' + (SHARED.memLimit ? SHARED.memLimit() : 250) + ' aktif';
  }
  function cur() { return stu.filter(function (x) { return x.id === sel; })[0] || stu[1]; }
  function dock() {
    var s = cur(), d = $('dock');
    d.innerHTML = '<div class="card-c"><div class="who-l"><span class="avatar lg">' + s.a + '</span><div><h2>' + s.n + '</h2><div class="badges" style="margin-top:4px">' + badgeOn(s) + '</div></div></div>' +
      '<dl><dt>Hak</dt><dd>' + s.pkg + (s.k === 'c' ? ', ' + s.av + ' hak kaldı' : '') + '</dd><dt>Sıradaki</dt><dd class="tnum">' + (s.next || '-') + '</dd><dt>Borç</dt><dd class="tnum">' + (s.debt ? '<span class="debt">' + TL(s.debt) + '</span>' : '-') + '</dd><dt>E-posta</dt><dd>' + s.mail + '</dd></dl></div>' +
      '<div class="card-f"><button type="button" class="btn outline sm" data-act="alloc">Hak tahsis et</button><a class="btn sm" href="#uye">Profili aç</a></div>';
  }
  function select(id) { sel = id; renderList(); dock(); }
  SHARED.selectMember = select;
  $('st-body').addEventListener('click', function (e) {
    var tr = e.target.closest('tr[data-id]'); if (!tr) return;
    select(+tr.getAttribute('data-id'));
    if (window.matchMedia('(max-width: 1180px)').matches) location.hash = 'uye';
  });
  $('st-body').addEventListener('keydown', function (e) {
    var tr = e.target.closest('tr[data-id]'); if (!tr || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault(); select(+tr.getAttribute('data-id')); var r = document.querySelector('tr[data-id="' + sel + '"]'); if (r) r.focus();
  });
  $('st-search').addEventListener('input', renderList);
  $('st-filter').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return; fil = b.getAttribute('data-f');
    $('st-filter').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); renderList();
  });
  renderList(); dock();

export { TL, badgeOn, cur, dock, renderList, select, stu };

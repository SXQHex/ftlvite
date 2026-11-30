/* ---------- Üye profili ---------- */
  var RB = { up: '<span class="badge">Kesin</span>', done: '<span class="badge soft">Tamamlandı</span>', cancelled: '<span class="badge soft">İptal edildi</span>' };
  var YB = { att: '<span class="badge ok">Geldi</span>', no: '<span class="badge bad">Gelmedi</span>', wait: '<span class="badge soft">Bekliyor</span>', '': '<span class="muted">-</span>' };
  var rf = 'all';
  function kpi(l, v, sub, cls) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum ' + (cls || '') + '">' + v + '</b><span class="sub">' + sub + '</span></div>'; }
  function rezRows(s) {
    return s.rez.filter(function (r) { return rf === 'all' || (rf === 'up') === (r.r === 'up'); }).map(function (r) {
      var hak = s.k === 't' ? '<span class="muted">-</span>' : r.r === 'cancelled' ? '<span class="muted">İade +1</span>' : r.r === 'up' ? '<span class="muted">Ayrıldı</span>' : '-1';
      return '<tr><td><span class="nm"><span>' + r.c + '</span><small class="tnum">' + r.d + '</small></span></td><td>' + RB[r.r] + '</td><td>' + YB[r.y] + '</td><td class="tnum">' + hak + '</td><td class="act">' + (r.r === 'up' ? '<button type="button" class="btn ghost sm" data-act="rcancel">İptal et</button>' : '') + '</td></tr>';
    }).join('') || '<tr><td colspan="5" class="muted" style="text-align:center;padding:28px 0">Kayıt yok.</td></tr>';
  }
  function profile() {
    var s = cur();
    $('pf-head').innerHTML = '<div class="pf-head"><span class="avatar">' + s.a + '</span><div class="grow"><h1>' + s.n + '</h1><div class="badges">' + badgeOn(s) + '<span class="badge soft">Üye: ' + s.joined + '</span></div></div>' +
      '<div class="page-actions">' + (s.on ? '<button type="button" class="btn" data-act="alloc"><i data-i="plus"></i>Paket / hak tahsis et</button><button type="button" class="btn outline" data-act="collect"><i data-i="card"></i>Tahsilat al</button><button type="button" class="btn ghost" id="pf-off">Pasifleştir</button>' : '<button type="button" class="btn" id="pf-on">Üyeyi etkinleştir</button>') + '</div></div>';
    var done = s.rez.filter(function (r) { return r.r === 'done'; }), att = done.filter(function (r) { return r.y === 'att'; }).length;
    $('pf-kpi').innerHTML =
      kpi('Kullanılabilir hak', s.k === 'c' ? s.av + '<small> / ' + s.tot + '</small>' : s.ended ? '0' : 'Sınırsız', fzState(s) === 'active' ? 'Donduruldu, ' + fdI(s.fz.to) + '\'e kadar' : s.k === 'c' ? s.cn + ' ders kullanıldı' : s.ended ? (s.term ? 'Sonlandırıldı' : 'Süre doldu') : s.until + '\'e kadar') +
      kpi('Yaklaşan rezervasyon', String(s.rez.filter(function (r) { return r.r === 'up'; }).length), s.next ? 'Sıradaki: ' + s.next : 'Rezervasyon yok') +
      kpi('Açık borç', s.debt ? TL(s.debt) : '₺0', s.debt ? 'Tahsilat bekliyor' : 'Borç yok', s.debt ? 'debt' : '') +
      kpi('Son 90 gün yoklama', att + '<small> / ' + done.length + '</small>', att + ' geldi, ' + (done.length - att) + ' gelmedi');
    /* Haklar */
    var ent, fz = fzState(s), live = s.on && !s.ended && !s.term && (s.k === 't' || s.av > 0);
    var bdg = s.term ? '<span class="badge soft">Sonlandırıldı</span>' : fz === 'active' ? '<span class="badge">Donduruldu</span>' : fz === 'plan' ? '<span class="badge soft">Dondurma planlı</span>' : '';
    var acts = '';
    if (live) acts = fz ? '<button type="button" class="btn ghost sm" data-act="unfreeze">' + (fz === 'plan' ? 'Dondurmayı iptal et' : 'Dondurmayı bitir') + '</button>' : (frzRule(s).on ? '<button type="button" class="btn ghost sm" data-act="freeze">Dondur</button>' : '') + '<button type="button" class="btn ghost sm" data-act="extend">Süreyi uzat</button>' + (s.k === 'c' ? '<button type="button" class="btn ghost sm" data-act="adjust">Hakkı düzelt</button>' : '');
    if (live) acts += '<button type="button" class="btn ghost sm" data-act="terminate" style="color:var(--destructive)">Sonlandır</button>';
    var fzNote = s.fz ? '<p class="note" style="margin:8px 0 0"><i data-i="lock"></i><span class="tnum">' + (fz === 'plan' ? 'Dondurma planlı: ' : 'Donduruldu: ') + fdI(s.fz.from) + ' - ' + fdI(s.fz.to) + ' (' + s.fz.days + ' gün). Bu sürede rezervasyon yapılamaz. Bitiş ' + s.fz.days + ' gün uzatıldı.</span></p>' : '';
    var crNote = s.cr ? '<p class="note" style="margin:8px 0 0"><i data-i="card"></i><span class="tnum">Alacak ' + TL(s.cr) + '. İade ya da mahsup Finans > Alacaklar üzerinden yapılır.</span></p>' : '';
    if (s.k === 'c') {
      var w = function (n) { return (n / s.tot * 100) + '%'; }, open = live;
      ent = '<div class="ent"><div class="ent-h"><div><b>' + s.pkg + '</b><span class="muted tnum"> · ' + s.per + '</span></div><div class="ent-r">' + (bdg || '<span class="badge ' + (open ? 'ok' : 'soft') + '">' + (open ? 'Etkin' : 'Kapandı') + '</span>') + '</div></div>' + (acts ? '<div class="ent-acts">' + acts + '</div>' : '') +
        '<div class="split-bar" role="img" aria-label="' + s.av + ' kullanılabilir, ' + s.rs + ' ayrılmış, ' + s.cn + ' kullanılmış"><i class="av" style="width:' + w(s.av) + '"></i><i class="rs" style="width:' + w(s.rs) + '"></i><i class="cn" style="width:' + w(s.cn) + '"></i></div>' +
        '<div class="ent-n tnum"><span><b>' + s.av + '</b> kullanılabilir</span><span><b>' + s.rs + '</b> ayrılmış</span><span><b>' + s.cn + '</b> kullanılmış</span></div>' + fzNote + crNote + '</div>';
    } else {
      ent = '<div class="ent"><div class="ent-h"><div><b>' + s.pkg + '</b><span class="muted tnum"> · ' + s.per + '</span></div><div class="ent-r">' + (bdg || '<span class="badge ' + (s.ended ? 'soft' : 'ok') + '">' + (s.ended ? 'Süresi doldu' : 'Etkin') + '</span>') + '</div></div>' + (acts ? '<div class="ent-acts">' + acts + '</div>' : '') + '<div class="ent-n"><span>Ders sayısı sınırı yok</span></div>' + fzNote + crNote + '</div>';
    }
    $('pf-haklar').innerHTML = '<div class="pn-h"><h2>Mevcut haklar</h2>' + (s.on ? '<span style="display:flex;gap:8px"><button type="button" class="btn outline sm" data-act="renew">Paketi yenile</button>' + (live && !fz ? '<button type="button" class="btn outline sm" data-act="change">Paketi değiştir</button>' : '') + '</span>' : '') + '</div><div class="pn-b">' + ent + '</div>' + negCard(s) + ledgerCard(s) +
      (s.past.length ? '<div class="pn-h"><h2>Geçmiş haklar</h2></div><ul class="lines">' + s.past.map(function (p) { return '<li><div><b style="font-weight:500">' + p.n + '</b><p class="s tnum">' + p.per + '</p></div><span class="muted">' + p.note + '</span></li>'; }).join('') + '</ul>' : '');
    /* Rezervasyon ve yoklama */
    $('pf-rez').innerHTML = '<div class="pn-h"><h2>Rezervasyon ve yoklama geçmişi</h2><div class="seg sm" role="group" aria-label="Filtre" id="rf"><button type="button" data-rf="all" aria-pressed="' + (rf === 'all') + '">Tümü</button><button type="button" data-rf="up" aria-pressed="' + (rf === 'up') + '">Yaklaşan</button><button type="button" data-rf="past" aria-pressed="' + (rf === 'past') + '">Geçmiş</button></div></div>' +
      '<div class="table-wrap" style="padding:0 20px 8px"><table class="list static"><thead><tr><th>Ders</th><th>Rezervasyon</th><th>Yoklama</th><th>Hak</th><th></th></tr></thead><tbody>' + rezRows(s) + '</tbody></table></div>';
    /* Ödemeler */
    $('pf-odeme').innerHTML = '<div class="pn-h"><h2>Ödeme kayıtları</h2>' + (s.on ? '<button type="button" class="btn outline sm" data-act="collect">Tahsilat al</button>' : '') + '</div>' +
      '<div class="table-wrap" style="padding:0 20px 8px"><table class="list static"><thead><tr><th>Tarih</th><th>İşlem</th><th>Yöntem / kalem</th><th class="r">Tutar</th></tr></thead><tbody>' +
      s.pay.map(function (p) { return '<tr><td class="tnum">' + p.d + '</td><td>' + p.t + '</td><td class="muted">' + p.m + '</td><td class="r tnum ' + (p.a < 0 ? 'pos' : '') + '">' + (p.a < 0 ? '-' : '') + TL(Math.abs(p.a)) + '</td></tr>'; }).join('') +
      '</tbody><tfoot><tr><td colspan="3">Açık borç</td><td class="r tnum">' + (s.debt ? '<span class="debt">' + TL(s.debt) + '</span>' : '₺0') + '</td></tr></tfoot></table></div>';
    /* Yan: bilgi amaçlı kişi bilgileri */
    $('pf-side').innerHTML = '<div class="card"><div class="card-h"><h2>Kişi bilgileri</h2></div><div class="card-c">' +
      '<div class="cv"><div><span class="k">E-posta</span>' + s.mail + '</div><span class="badge ' + (s.verified ? 'ok' : 'soft') + '">' + (s.verified ? 'Doğrulandı' : 'Doğrulanmadı') + '</span></div>' +
      '<div class="cv"><div><span class="k">Telefon</span><span class="tnum">' + s.tel + '</span></div><span class="badge soft">Doğrulanmadı</span></div>' +
      '<p class="note"><i data-i="lock"></i>Bu bilgileri yalnızca üyenin kendisi değiştirebilir.</p></div></div>' +
      (function () { var ic = SHARED.icsOf ? SHARED.icsOf(s.n) : { on: false }; return '<div class="card"><div class="card-h"><h2>Takvim bağlantısı</h2></div><div class="card-c"><div class="cv"><div><span class="k">Durum</span><span id="pf-ics">' + (ic.on ? ic.at + ' tarihinde oluşturuldu' : 'Bağlantı yok') + '</span></div><span class="badge ' + (ic.on ? 'ok' : 'soft') + '">' + (ic.on ? 'Etkin' : 'Yok') + '</span></div><p class="note"><i data-i="lock"></i>Bağlantıyı yalnızca üyenin kendisi oluşturur, yeniler ve kapatır.</p></div></div>'; })();
    swap($('pf-head')); swap($('pf-side'));
  }
  function panelRerender() { profile(); renderList(); dock(); }
  SHARED.refreshMembers = function () { panelRerender(); };
  SHARED.memberAdd = function (o) {
    var id = Math.max.apply(null, stu.map(function (x) { return x.id; })) + 1, mail = (o.mail || '').trim();
    var nm = (o.n || '').trim() || mail.split('@')[0].replace(/[._-]+/g, ' ').replace(/(^|\s)\S/g, function (c) { return c.toLocaleUpperCase('tr'); });
    var f = nm.split(' '), m = { id: id, n: nm, a: (f[0][0] + (f[1] ? f[1][0] : '')).toLocaleUpperCase('tr'), on: true, k: 'c', tot: 0, av: 0, rs: 0, cn: 0, next: '', debt: 0, pkg: 'Paket yok', per: '-', mail: mail, tel: o.tel || '', verified: false, joined: '4 Kas 2026', start: '', rez: [], pay: [], past: [], price: 0, nopkg: true };
    stu.push(m); if (SHARED.accSet) SHARED.accSet(id, 'invited'); renderList(); return m;
  };
  SHARED.memVoid = function (name, a, why) { var m = stu.filter(function (x) { return x.n === name; })[0]; if (!m) return; m.debt = (m.debt || 0) + a; m.pay.unshift({ d: '4 Kas', t: 'Tahsilat iptali', m: 'Gerekçe: ' + why, a: a }); renderList(); };
  SHARED.dropMember = function (id) { var i = stu.map(function (x) { return x.id; }).indexOf(id); if (i > -1) stu.splice(i, 1); renderList(); };
  SHARED.stu = function () { return stu; };
  SHARED.pkgAct = function (n) { return stu.filter(function (x) { return x.on && !x.ended && x.pkg === n; }).length; };
  document.querySelectorAll('[data-ptab]').forEach(function (t) {
    t.addEventListener('click', function () {
      document.querySelectorAll('[data-ptab]').forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
      document.querySelectorAll('[data-ppanel]').forEach(function (p) { p.hidden = p.getAttribute('data-ppanel') !== t.getAttribute('data-ptab'); });
    });
  });
  window.addEventListener('hashchange', function () { if (location.hash === '#uye') profile(); });
  if (location.hash === '#uye') profile();

  
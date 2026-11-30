/* ---------- Veri ---------- */
    const LEADS = [
      { id: 1, n: 'Yusuf Arslan', mail: 'yusuf.arslan@ornek.test', tel: '+90 533 100 20 01', src: 'Instagram', int: 'Bachata', st: 'won', next: 'Davet kabulünü bekle', due: 10, owner: 'Ayşe Y.', note: '', hist: [['3 Kas', 'Üyelik daveti gönderildi'], ['31 Eki', 'Deneme dersine geldi: Bachata başlangıç'], ['27 Eki', 'Instagram mesajıyla ulaştı']] },
      { id: 2, n: 'Ceren Baydar', mail: 'ceren.baydar@ornek.test', tel: '+90 533 100 20 02', src: 'Web formu', int: 'Salsa', st: 'won', next: 'Davet kabulünü bekle', due: 4, owner: 'Ayşe Y.', note: '', hist: [['28 Eki', 'Üyelik daveti gönderildi'], ['26 Eki', 'Deneme dersine geldi: Salsa başlangıç'], ['22 Eki', 'Web formunu doldurdu']] },
      { id: 3, n: 'Barış Ekin', mail: 'baris.ekin@ornek.test', tel: '', src: 'Tavsiye', int: 'Tango', st: 'done', next: 'Daveti yeniden gönder', due: 5, owner: 'Elif K.', note: 'Davet süresi doldu, paket fiyatını sormuştu.', hist: [['20 Eki', 'Üyelik daveti gönderildi, süresi doldu'], ['17 Eki', 'Deneme dersine geldi: Arjantin tango teknik']] },
      { id: 4, n: 'Gizem Özkan', mail: 'gizem.ozkan@ornek.test', tel: '+90 533 100 20 04', src: 'Instagram', int: 'Salsa', st: 'new', next: 'Ara, deneme dersi öner', due: 4, owner: 'Ayşe Y.', note: 'Hiç dans etmemiş, grup dersi istiyor.', hist: [['3 Kas', 'Instagram mesajıyla ulaştı']] },
      { id: 5, n: 'Ali Rıza Demir', mail: '', tel: '+90 533 100 20 05', src: 'Yürüyerek', int: 'Tango', st: 'talk', next: 'WhatsApp ile programı gönder', due: 3, owner: 'Elif K.', note: 'Hafta içi akşam gelebiliyor.', hist: [['2 Kas', 'Stüdyoya uğradı, program bırakıldı'], ['1 Kas', 'Yürüyerek geldi']] },
      { id: 6, n: 'Pelin Yaman', mail: 'pelin.yaman@ornek.test', tel: '', src: 'Web formu', int: 'Bachata', st: 'trial', trial: 'Per 5 Kas 19:00 Bachata başlangıç', next: 'Deneme dersi', due: 5, owner: 'Ayşe Y.', note: '', hist: [['2 Kas', 'Deneme dersi planlandı: Per 5 Kas 19:00'], ['30 Eki', 'Web formunu doldurdu']] },
      { id: 7, n: 'Mert Kaplan', mail: 'mert.kaplan@ornek.test', tel: '+90 533 100 20 07', src: 'Tavsiye', int: 'Salsa', st: 'trial', trial: 'Çar 4 Kas 19:00 Salsa başlangıç', next: 'Deneme dersi', due: 4, owner: 'Elif K.', note: 'Cem Demir tavsiye etti.', hist: [['1 Kas', 'Deneme dersi planlandı: Çar 4 Kas 19:00'], ['30 Eki', 'Cem Demir tavsiye etti']] },
      { id: 8, n: 'Sena Türk', mail: 'sena.turk@ornek.test', tel: '+90 533 100 20 08', src: 'Instagram', int: 'Tango', st: 'done', next: 'Paket teklifini gönder', due: 3, owner: 'Ayşe Y.', note: '8 derslik paketle ilgileniyor.', hist: [['1 Kas', 'Deneme dersine geldi: Arjantin tango teknik'], ['28 Eki', 'Deneme dersi planlandı']] },
      { id: 9, n: 'Hakan Şen', mail: 'hakan.sen@ornek.test', tel: '', src: 'Web formu', int: 'Bachata', st: 'lost', lost: 'Fiyat', next: '', due: 0, owner: 'Elif K.', note: '', hist: [['29 Eki', 'Kapandı: Fiyat'], ['24 Eki', 'Web formunu doldurdu']] },
      { id: 10, n: 'Duygu Eren', mail: '', tel: '+90 533 100 20 10', src: 'Instagram', int: 'Salsa', st: 'new', next: 'Ara, deneme dersi öner', due: 5, owner: 'Ayşe Y.', note: '', hist: [['4 Kas', 'Instagram mesajıyla ulaştı']] }
    ];
    LEADS.forEach((l) => { l.a = l.n.split(' ').map((w) => w[0]).slice(0, 2).join('').toLocaleUpperCase('tr'); });
    const ST = { new: 'Yeni', talk: 'İletişimde', trial: 'Deneme planlı', done: 'Deneme yapıldı', won: 'Üye oldu', lost: 'Kaybedildi' };
    const OPEN = ['new', 'talk', 'trial', 'done'];
    const STB = { new: 'badge solid', talk: 'badge', trial: 'badge', done: 'badge', won: 'badge ok', lost: 'badge soft' };
    const SRC = ['Instagram', 'Web formu', 'Tavsiye', 'Yürüyerek', 'Diğer'];
    SHARED.crmStats = () => ({ fn: [['Yeni aday', LEADS.length], ['Deneme dersi', LEADS.filter((l) => ['trial', 'done', 'won'].indexOf(l.st) > -1).length], ['Üye oldu', LEADS.filter((l) => l.st === 'won').length]], src: SRC.map((k) => [k, LEADS.filter((l) => l.src === k).length]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]) });
    const INT = ['Bachata', 'Salsa', 'Tango', 'Özel ders', 'Henüz bilmiyor'];
    const tfree = (t) => Math.max(0, parseInt(t[1], 10) - LEADS.filter((l) => l.st === 'trial' && l.trial === t[0]).length) + ' yer boş';
    const TRIALS = [['Çar 4 Kas 18:30 Bachata başlangıç', '3 yer boş'], ['Çar 4 Kas 19:00 Salsa başlangıç', '9 yer boş'], ['Per 5 Kas 19:00 Bachata başlangıç', '4 yer boş'], ['Cum 6 Kas 19:00 Salsa başlangıç', '7 yer boş']];
    const LOSS = ['Fiyat', 'Zamanı uymadı', 'Başka stüdyo', 'Yanıt vermedi', 'Diğer'];

    const INV = [
      { id: 1, mail: 'yusuf.arslan@ornek.test', kind: 'Yeni üye', lead: 1, sent: '3 Kas', exp: 10, st: 'pend', n: 0 },
      { id: 2, mail: 'ceren.baydar@ornek.test', kind: 'Yeni üye', lead: 2, sent: '28 Eki', exp: 4, st: 'pend', n: 2 },
      { id: 3, mail: 'kerem.zorlu@ornek.test', kind: 'Hesap bağlama', who: 'Kerem Zorlu', sid: 8, sent: '1 Kas', exp: 8, st: 'pend', n: 0 },
      { id: 4, mail: 'baris.ekin@ornek.test', kind: 'Yeni üye', lead: 3, sent: '20 Eki', expTxt: '27 Eki', st: 'exp', n: 1 },
      { id: 5, mail: 'tolga.yildiz@ornek.test', kind: 'Yeni üye', who: 'Tolga Yıldız', sent: '12 Eki', expTxt: '19 Eki', acc: '13 Eki', st: 'acc', n: 0 },
      { id: 6, mail: 'selim.ay@ornek.test', kind: 'Yeni üye', sent: '14 Eki', expTxt: '21 Eki', st: 'cx', n: 0 }
    ];
    const ACC = {};
    stu.forEach((s) => { ACC[s.id] = s.id === 8 ? 'invited' : s.id === 11 ? 'none' : 'linked'; });
    SHARED.accSet = (id, v) => { ACC[id] = v; };
    const LAST = ['Bugün', 'Dün', '3 gün önce', '2 hafta önce'];
    const lastIn = (s) => (s.id === 10 ? '5 ay önce' : LAST[s.id % 4]);

    /* ======================= Davetler ve hesaplar ======================= */
    let ifil = 'open', afil = 'all', uhTab = 'inv';
    const INVB = { pend: '<span class="badge">Bekliyor</span>', exp: '<span class="badge soft">Süresi doldu</span>', acc: '<span class="badge ok"><i data-i="check"></i>Kabul etti</span>', cx: '<span class="badge soft">İptal edildi</span>' };
    const expText = (i) => (i.exp ? i.exp + ' Kas' : i.expTxt);
    function left(i) {
      if (i.st !== 'pend') return '<span class="muted">-</span>';
      const d = i.exp - BASE;
      return d <= 0 ? '<span class="due-late">Bugün sona eriyor</span>' : '<span>' + d + ' gün kaldı</span>';
    }
    function invCount() { return INV.filter((i) => i.st === 'pend' || i.st === 'exp').length; }
    function uhKpi() {
      const linked = stu.filter((s) => ACC[s.id] === 'linked').length;
      g('uh-kpi').innerHTML =
        kpiHtml('Hesabı bağlı üye', linked + '<small> / ' + stu.length + '</small>', 'Giriş yapabilir') +
        kpiHtml('Bekleyen davet', INV.filter((i) => i.st === 'pend').length, 'Henüz kabul edilmedi') +
        kpiHtml('Süresi dolan', INV.filter((i) => i.st === 'exp').length, 'Yeniden gönderilebilir') +
        kpiHtml('Hesabı olmayan üye', stu.filter((s) => ACC[s.id] !== 'linked').length, 'Bağlama daveti gerekir');
      g('uh-n-inv').textContent = invCount();
      g('uh-n-acc').textContent = stu.filter((s) => ACC[s.id] !== 'linked').length;
    }
    function who(i) {
      if (i.kind === 'Hesap bağlama') return '<span class="nm"><span>' + esc(i.mail) + '</span><small>Hesap bağlama · ' + esc(i.who) + '</small></span>';
      const l = i.lead ? LEADS.filter((x) => x.id === i.lead)[0] : null;
      return '<span class="nm"><span>' + esc(i.mail) + '</span><small>Yeni üye' + (l ? ' · aday: ' + esc(l.n) : i.who ? ' · ' + esc(i.who) : '') + '</small></span>';
    }
    function invRows() {
      const rows = INV.filter((i) => ifil === 'all' || (ifil === 'open') === (i.st === 'pend' || i.st === 'exp'));
      g('uh-ibody').innerHTML = rows.map((i) => {
        const live = i.st === 'pend' || i.st === 'exp', maxed = i.n >= 3;
        return '<tr data-id="' + i.id + '"><td>' + who(i) + '</td><td class="tnum">' + i.sent + (i.n ? '<span class="pk-sub-p">' + i.n + ' kez yeniden gönderildi</span>' : '') + '</td><td class="tnum">' + expText(i) + '<span class="pk-sub-p">' + left(i) + '</span></td><td>' + INVB[i.st] + '</td><td class="act">' +
          (live ? '<span class="uh-act"><button type="button" class="btn ghost sm" data-act="resend"' + (maxed ? ' disabled title="En çok 3 kez yeniden gönderilir"' : '') + '>Yeniden gönder</button><button type="button" class="btn ghost icon sm" data-act="copy" aria-label="Davet bağlantısını kopyala" title="Bağlantıyı kopyala"><i data-i="copy"></i></button><button type="button" class="btn ghost sm" data-act="cancel">İptal et</button></span>' : '') + '</td></tr>';
      }).join('') || '<tr><td colspan="5" class="muted" style="padding:32px 0;text-align:center">Bu süzgece uygun davet yok.</td></tr>';
      swap(g('uh-ibody'));
    }
    const ACB = { linked: '<span class="badge ok"><i data-i="check"></i>Bağlı</span>', invited: '<span class="badge">Davet bekliyor</span>', none: '<span class="badge soft">Hesap yok</span>' };
    function accRows() {
      const q = g('uh-asearch').value.trim().toLocaleLowerCase('tr');
      const rows = stu.filter((s) => s.n.toLocaleLowerCase('tr').indexOf(q) > -1 && (afil === 'all' || (afil === 'linked') === (ACC[s.id] === 'linked')));
      g('uh-abody').innerHTML = rows.map((s) => {
        const a = ACC[s.id];
        const act = a === 'linked' ? '<button type="button" class="btn ghost sm" data-act="unlink">Bağlantıyı kaldır</button>' :
          a === 'invited' ? '<button type="button" class="btn ghost sm" data-act="relink">Daveti yeniden gönder</button>' :
            '<button type="button" class="btn outline sm" data-act="link">Bağlama daveti gönder</button>';
        return '<tr data-sid="' + s.id + '"><td><span class="who"><span class="avatar sm">' + s.a + '</span><span class="nm"><span>' + esc(s.n) + (s.on ? '' : ' <span class="badge soft" style="margin-left:4px">Pasif</span>') + '</span><small>' + esc(s.mail) + '</small></span></span></td><td>' + ACB[a] + '</td><td class="tnum ' + (a === 'linked' ? '' : 'muted') + '">' + (a === 'linked' ? s.joined : '-') + '</td><td class="tnum ' + (a === 'linked' ? '' : 'muted') + '">' + (a === 'linked' ? lastIn(s) : '-') + '</td><td class="act">' + act + '</td></tr>';
      }).join('') || emptyRow(5, 'üye');
      swap(g('uh-abody'));
    }
    function uhRender() { uhKpi(); invRows(); accRows(); }
    function sendInvite(i) { i.sent = '4 Kas'; i.exp = BASE + 7; i.expTxt = ''; i.n += 1; i.st = 'pend'; }
    g('uh-ibody').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-act]'); if (!b || b.disabled) return;
      const i = INV.filter((x) => x.id === +b.closest('tr').getAttribute('data-id'))[0];
      const act = b.getAttribute('data-act');
      if (act === 'resend') { sendInvite(i); uhRender(); toast('Davet ' + i.mail + ' adresine yeniden gönderildi'); }
      else if (act === 'copy') {
        const link = 'https://app.ornek.test/davet/' + (1000 + i.id * 37);
        const done = () => toast('Davet bağlantısı kopyalandı');
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, () => toast('Kopyalanamadı. Bağlantı: ' + link)); else toast('Bağlantı: ' + link);
      } else if (act === 'cancel') {
        dlgOpen({ t: 'Daveti iptal et', b: '<p><b>' + esc(i.mail) + '</b> adresine giden davet bağlantısı hemen çalışmaz olur. Kişi yeniden davet edilebilir.</p>', ok: 'Daveti iptal et', danger: true, cb: () => { i.st = 'cx'; i.exp = null; i.expTxt = '4 Kas'; uhRender(); toast('Davet iptal edildi'); } });
      }
    });
    g('uh-abody').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-act]'); if (!b) return;
      const s = byId(+b.closest('tr').getAttribute('data-sid')), act = b.getAttribute('data-act');
      if (act === 'unlink') {
        const up = s.rez.filter((r) => r.r === 'up').length;
        dlgOpen({ t: s.n + ' hesabının bağlantısını kaldır', why: true, ok: 'Bağlantıyı kaldır', danger: true,
          b: '<p>Üye giriş yapamaz ve kendi başına rezervasyon yapamaz. Kayıt, haklar ve ödemeler olduğu gibi kalır.</p><p>' + (up ? 'Yaklaşan ' + up + ' rezervasyon geçerli kalır, yönetici yönetir.' : 'Yaklaşan rezervasyon yok.') + ' Üye yeniden bağlanmak için davet almalıdır.</p>',
          cb: () => { ACC[s.id] = 'none'; uhRender(); toast(s.n + ' hesabının bağlantısı kaldırıldı'); } });
      } else if (act === 'link') {
        INV.unshift({ id: INV.length + 20, mail: s.mail, kind: 'Hesap bağlama', who: s.n, sid: s.id, sent: '4 Kas', exp: BASE + 7, st: 'pend', n: 0 });
        ACC[s.id] = 'invited'; uhRender(); toast('Bağlama daveti ' + s.mail + ' adresine gönderildi');
      } else if (act === 'relink') {
        const i = INV.filter((x) => x.sid === s.id && (x.st === 'pend' || x.st === 'exp'))[0];
        if (i && i.n >= 3) { toast('Bu davet en çok 3 kez yeniden gönderilir'); return; }
        if (i) sendInvite(i); uhRender(); toast('Davet yeniden gönderildi');
      }
    });
    g('uh-ifilter').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-f]'); if (!b) return; ifil = b.getAttribute('data-f');
      g('uh-ifilter').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); invRows();
    });
    g('uh-afilter').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-f]'); if (!b) return; afil = b.getAttribute('data-f');
      g('uh-afilter').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); accRows();
    });
    g('uh-asearch').addEventListener('input', accRows);
    document.querySelectorAll('[data-uhtab]').forEach((t) => t.addEventListener('click', () => {
      uhTab = t.getAttribute('data-uhtab');
      document.querySelectorAll('[data-uhtab]').forEach((x) => x.setAttribute('aria-selected', String(x === t)));
      document.querySelectorAll('[data-uhpanel]').forEach((p) => { p.hidden = p.getAttribute('data-uhpanel') !== uhTab; });
    }));
    g('uh-new').addEventListener('click', () => g('st-add').click());

    /* ======================= Kişi birleştirme ======================= */
    function rec(s, by, mailOverride) {
      return { n: s.n, sid: s.id, mail: mailOverride || s.mail, tel: s.tel, acct: ACC[s.id] === 'linked', by: by, st: s.on ? 'Aktif' : 'Pasif',
        hak: s.pkg + (s.k === 'c' ? ', ' + s.av + ' hak kaldı' : ''), rez: s.rez.length, pay: s.pay.length, debt: s.debt, docs: 'Tümü kabul' };
    }
    const MG = [
      { id: 1, st: 'open', why: 'Aynı telefon, aynı ad ve soyad', dupRez: 'Çar 4 Kas 14:30 Arjantin tango teknik',
        r: [rec(byId(2), 'Kendisi, 3 Mar 2026'), { n: 'Selin Aksoy', mail: '', tel: byId(2).tel, acct: false, by: 'Yönetici, 20 Eki 2026', st: 'Pasif', hak: 'Deneme dersi, 1 hak kaldı', rez: 1, pay: 1, debt: 0, docs: 'Kabul yok' }] },
      { id: 2, st: 'open', why: 'Aynı ad ve soyad, benzer e-posta',
        r: [rec(byId(1), 'Kendisi, 12 Eyl 2025'), { n: 'Cem Demir', mail: 'cem.d@ornek.test', tel: '+90 535 111 22 33', acct: false, by: 'Yönetici, 2 Kas 2026', st: 'Pasif', hak: 'Deneme dersi, 0 hak kaldı', rez: 1, pay: 1, debt: 150, docs: 'Kabul yok' }] },
      { id: 3, st: 'open', why: 'Aynı ad ve soyad, aynı telefon',
        r: [rec(byId(4), 'Kendisi, 20 Haz 2025'), { n: 'Merve Tan', mail: 'merve.tan2@ornek.test', tel: byId(4).tel, acct: true, by: 'Kendisi, 14 Eki 2026', st: 'Aktif', hak: '12 derslik paket, 12 hak kaldı', rez: 2, pay: 1, debt: 0, docs: 'Tümü kabul' }] }
    ];
    MG[2].r[1].st = 'Pasif';
    MG.forEach((p) => {
      p.keep = 0; p.reason = ''; p.okc = false;
      const D = p.r[1], id = Math.max.apply(null, stu.map((x) => x.id)) + 1;
      stu.push({ id: id, n: D.n, a: D.n.split(' ').map((w) => w[0]).join(''), on: false, k: 'c', tot: 1, av: 0, rs: 0, cn: 0, next: '', debt: D.debt, pkg: D.hak.split(',')[0], per: '-', mail: D.mail, tel: D.tel, verified: false, joined: '2 Kas 2026', start: '', rez: [], pay: [], past: [], price: 0, nopkg: true, dup: p.id });
      ACC[id] = D.acct ? 'linked' : 'none'; D.sid = id;
    });
    if (SHARED.refreshMembers) SHARED.refreshMembers();
    let mfil = 'open', msel = 1;
    const mcur = () => MG.filter((p) => p.id === msel)[0];
    const mshown = () => MG.filter((p) => (mfil === 'open') === (p.st === 'open'));
    const FV = {
      n: (r) => esc(r.n), mail: (r) => (r.mail ? esc(r.mail) : '<span class="muted">Yok</span>'), tel: (r) => '<span class="tnum">' + esc(r.tel) + '</span>',
      acct: (r) => (r.acct ? '<span class="badge ok">Bağlı</span>' : '<span class="badge soft">Yok</span>'), by: (r) => esc(r.by), st: (r) => esc(r.st), hak: (r) => esc(r.hak),
      rez: (r) => r.rez + ' kayıt', pay: (r) => r.pay + ' kayıt', debt: (r) => (r.debt ? '<span class="debt">' + TL(r.debt) + '</span>' : '₺0'), docs: (r) => esc(r.docs)
    };
    const CMP = [['Ad soyad', 'n'], ['E-posta', 'mail'], ['Telefon', 'tel'], ['Hesap', 'acct'], ['Kaydı açan', 'by'], ['Durum', 'st'], ['Hak', 'hak'], ['Rezervasyon', 'rez'], ['Ödemeler', 'pay'], ['Açık borç', 'debt'], ['Belge kabulü', 'docs']];
    function impact(p) {
      const K = p.r[p.keep], D = p.r[1 - p.keep], kn = 'Kayıt ' + (p.keep + 1), rows = [];
      const blocked = K.acct && D.acct ? 'İki kaydın da hesabı bağlı. Önce birinin bağlantısını Davetler ve hesaplar sayfasından kaldır.' : '';
      rows.push(['Haklar', D.hak + ' ' + kn + ' kaydına taşınır', 'Ayrı hak kalemi olarak görünür, süreleri değişmez.']);
      rows.push(['Rezervasyon ve yoklama', D.rez + ' kayıt taşınır', p.dupRez ? 'İki kayıtta da ' + p.dupRez + ' var. Tek rezervasyon kalır, fazla ayrılan 1 hak iade edilir.' : 'Geçmiş yoklamalar olduğu gibi kalır.']);
      rows.push(['Ödemeler', D.pay + ' kayıt taşınır', D.debt ? 'Açık borç ' + TL(D.debt) + ', ' + kn + ' borcuna eklenir.' : 'Taşınan kayıtlarda açık borç yok.']);
      rows.push(['Belge kabulleri', 'Korunur', 'Aynı belgede en yeni kabul geçerli olur.']);
      rows.push(['Hesap', K.acct ? 'Değişmez' : D.acct ? 'Hesap ' + kn + ' kaydına bağlanır' : 'İki kayıtta da hesap yok', K.acct ? 'Üye aynı hesapla girmeye devam eder.' : D.acct ? 'Üye aynı e-postayla girmeye devam eder.' : 'Üye daha sonra davetle hesap açar.']);
      rows.push(['Kişi bilgileri', 'Aktarılmaz', 'Silinen kaydın e-posta ve telefonu kalan kayda eklenmez. Bunları yalnızca üyenin kendisi ekler.']);
      return { rows: rows, blocked: blocked };
    }
    function mgList() {
      const rows = mshown();
      g('mg-list').innerHTML = rows.map((p) => '<button type="button" class="mg-item" role="option" data-id="' + p.id + '" aria-selected="' + (p.id === msel) + '"><span class="pair"><span class="avatar sm">' + esc(p.r[0].n.split(' ').map((w) => w[0]).join('')) + '</span>' + esc(p.r[0].n) + '</span><small>' + (p.st === 'open' ? esc(p.why) : p.st === 'done' ? 'Birleştirildi' : 'Kopya değil') + '</small><small>' + (p.st === 'open' ? 'Kayıt 1 ' + (p.r[0].acct ? 'hesaplı' : 'hesapsız') + ', Kayıt 2 ' + (p.r[1].acct ? 'hesaplı' : 'hesapsız') : '') + '</small></button>').join('') ||
        '<p class="muted" style="padding:28px 20px;text-align:center">' + (mfil === 'open' ? 'Bekleyen öneri yok.' : 'Tamamlanan birleştirme yok.') + '</p>';
      g('mg-count').textContent = MG.filter((p) => p.st === 'open').length + ' bekleyen öneri';
      const b = g('mg-badge'); if (b) { b.textContent = MG.filter((p) => p.st === 'open').length; b.hidden = !MG.some((p) => p.st === 'open'); }
    }
    function mgCheck() {
      const p = mcur(); if (!p || p.st !== 'open') return;
      const imp = impact(p), ok = !imp.blocked && p.reason.trim() && p.okc;
      const btn = g('mg-go'); if (btn) btn.disabled = !ok;
    }
    function mgDetail() {
      const el = g('mg-detail'), p = mcur();
      if (!p || (mfil === 'open') !== (p.st === 'open')) {
        const first = mshown()[0];
        if (first) { msel = first.id; return mgDetail(); }
        el.innerHTML = '<div class="card"><div class="card-c muted" style="padding:40px 20px;text-align:center">' + (mfil === 'open' ? 'Birleştirilecek kayıt kalmadı.' : 'Henüz tamamlanan işlem yok.') + '</div></div>'; return;
      }
      if (p.st !== 'open') {
        el.innerHTML = '<div class="card"><div class="card-c" style="display:grid;gap:12px"><div class="ib-sent"><i data-i="' + (p.st === 'done' ? 'check' : 'x') + '"></i><div>' + esc(p.res) + '</div></div>' +
          (p.st === 'done' && p.r[p.keep].sid ? '<div><a class="btn outline sm" href="#uye" data-open="' + p.r[p.keep].sid + '">Üye profilini aç</a></div>' : '') + '</div></div>';
        swap(el); return;
      }
      const imp = impact(p), K = p.r[p.keep];
      el.innerHTML =
        '<div class="card"><div class="card-h"><h2>' + esc(p.r[0].n) + ' için iki kayıt</h2><p>' + esc(p.why) + '. Hangisinin kalacağını seç.</p></div><div class="card-c" style="display:grid;gap:14px">' +
        '<fieldset class="scope" id="mg-keep">' + p.r.map((r, i) => '<label class="opt"><input type="radio" name="mg-keep" value="' + i + '"' + (p.keep === i ? ' checked' : '') + '><span><b>Kayıt ' + (i + 1) + ' kalsın</b><small>' + (r.acct ? 'Hesabı bağlı' : 'Hesabı yok') + ', ' + esc(r.by) + '</small></span></label>').join('') + '</fieldset>' +
        '<div class="table-wrap"><table class="list static cmp" style="min-width:32rem"><thead><tr><th></th><th class="' + (p.keep === 0 ? 'keep' : '') + '">Kayıt 1' + (p.keep === 0 ? ' <span class="badge ok" style="margin-left:4px">Kalacak</span>' : '') + '</th><th class="' + (p.keep === 1 ? 'keep' : '') + '">Kayıt 2' + (p.keep === 1 ? ' <span class="badge ok" style="margin-left:4px">Kalacak</span>' : '') + '</th></tr></thead><tbody>' +
        CMP.map((c) => '<tr class="' + (FV[c[1]](p.r[0]) !== FV[c[1]](p.r[1]) ? 'df' : '') + '"><td>' + c[0] + '</td><td>' + FV[c[1]](p.r[0]) + '</td><td>' + FV[c[1]](p.r[1]) + '</td></tr>').join('') +
        '</tbody></table></div></div></div>' +
        '<div class="card"><div class="card-h"><h2>Birleştirince</h2><p>Kayıt ' + (2 - p.keep) + ' silinir, içindekiler Kayıt ' + (p.keep + 1) + ' kaydına taşınır.</p></div><div class="card-c" style="display:grid;gap:12px">' +
        '<ul class="aff" style="margin-top:0">' + imp.rows.map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b class="tnum">' + esc(x[1]) + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('') + '</ul>' +
        (imp.blocked ? '<p class="mg-warn"><i data-i="ban"></i><span>' + esc(imp.blocked) + '</span></p>' : '') +
        '<div class="field"><label class="label" for="mg-why">Gerekçe<span class="hint">Zorunlu, kayıt geçmişine yazılır</span></label><textarea class="input" id="mg-why" rows="2" placeholder="Örn. Aynı kişi, yönetici kaydı yanlışlıkla ikinci kez açılmış">' + esc(p.reason) + '</textarea></div>' +
        '<label class="opt"><input type="checkbox" id="mg-ok"' + (p.okc ? ' checked' : '') + '><span><b>Etkiyi okudum</b><small>Birleştirme geri alınamaz. Kayıt geçmişinde "Birleştirildi" izi kalır.</small></span></label></div>' +
        '<div class="card-f"><button type="button" class="btn ghost" id="mg-no">Kopya değil</button><button type="button" class="btn" id="mg-go" disabled>Kayıtları birleştir</button></div></div>';
      swap(el); mgCheck();
    }
    function mgAll() { mgList(); mgDetail(); }
    g('mg-list').addEventListener('click', (e) => { const b = e.target.closest('.mg-item'); if (!b) return; msel = +b.getAttribute('data-id'); mgAll(); });
    g('mg-filter').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-f]'); if (!b) return; mfil = b.getAttribute('data-f');
      g('mg-filter').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = mshown()[0]; if (f) msel = f.id; mgAll();
    });
    g('mg-detail').addEventListener('change', (e) => {
      const p = mcur();
      if (e.target.name === 'mg-keep') { p.keep = +e.target.value; p.okc = false; mgDetail(); }
      else if (e.target.id === 'mg-ok') { p.okc = e.target.checked; mgCheck(); }
    });
    g('mg-detail').addEventListener('input', (e) => { if (e.target.id === 'mg-why') { mcur().reason = e.target.value; mgCheck(); } });
    g('mg-detail').addEventListener('click', (e) => {
      const p = mcur(), open = e.target.closest('[data-open]');
      if (open) { select(+open.getAttribute('data-open')); return; }
      if (e.target.id === 'mg-go' && !e.target.disabled) {
        const K = p.r[p.keep], D = p.r[1 - p.keep];
        p.st = 'done'; p.res = 'Birleştirildi: Kayıt ' + (2 - p.keep) + ' silindi, ' + D.hak + ', ' + D.rez + ' rezervasyon ve ' + D.pay + ' ödeme kaydı Kayıt ' + (p.keep + 1) + ' kaydına taşındı.' + (D.debt ? ' Açık borç ' + TL(D.debt) + ' kalan kayda eklendi.' : '');
        const dupS = stu.filter((x) => x.dup === p.id)[0], orig = byId(p.r[0].sid);
        if (dupS && orig) { orig.debt = (orig.debt || 0) + (dupS.debt || 0); if (dupS.debt && SHARED.finDebt) SHARED.finDebt(orig.n, dupS.debt, 'Kopya kaydın borcu birleştirmeyle taşındı'); if (p.keep === 1) { if (dupS.mail) orig.mail = dupS.mail; orig.tel = dupS.tel; } stu.splice(stu.indexOf(dupS), 1); delete ACC[dupS.id]; p.r[p.keep].sid = orig.id; if (SHARED.refreshMembers) SHARED.refreshMembers(); }
        if (SHARED.audit) SHARED.audit('Üyeler', 'Kişi kayıtları birleştirildi', p.r[0].n, 'ok', 'Kayıt ' + (2 - p.keep) + ' silindi · Gerekçe: ' + p.reason.trim());
        const f = mshown()[0]; if (f) msel = f.id; mgAll(); toast('Kayıtlar birleştirildi');
      } else if (e.target.id === 'mg-no') {
        dlgOpen({ t: 'Bu iki kayıt farklı kişiler mi?', b: '<p>Bu öneri bir daha gösterilmez. Gerekirse Tamamlanan sekmesinden görürsün.</p>', ok: 'Kopya değil', cb: () => { p.st = 'no'; p.res = 'Kopya değil olarak işaretlendi. Bu iki kayıt bir daha önerilmeyecek.'; const f = mshown()[0]; if (f) msel = f.id; mgAll(); toast('Öneri kapatıldı'); } });
      }
    });

    /* ======================= Adaylar ======================= */
    let lfil = 'all', ldCur = null, ldStep = 'edit', ldSnap = '', ldOpener = null;
    const openLeads = () => LEADS.filter((l) => OPEN.indexOf(l.st) > -1);
    const needsAction = (l) => OPEN.indexOf(l.st) > -1 && l.due && l.due <= BASE;
    function dueHtml(l) {
      if (!l.next) return '<span class="muted">-</span>';
      if (OPEN.indexOf(l.st) === -1) return '<span class="muted">' + esc(l.next) + '</span>';
      const cls = l.due < BASE ? 'due-late' : l.due === BASE ? 'due-today' : 'muted';
      return '<span class="nm"><span>' + esc(l.next) + '</span><small class="' + (l.due < BASE ? 'due-late' : '') + ' tnum">' + (l.due < BASE ? 'Gecikti, ' : l.due === BASE ? 'Bugün, ' : '') + dayName(l.due) + '</small></span>';
    }
    function ldRender() {
      const won = LEADS.filter((l) => l.st === 'won').length;
      g('ld-kpi').innerHTML =
        kpiHtml('Açık aday', openLeads().length, 'Takip ediliyor') +
        kpiHtml('Bugün yapılacak', LEADS.filter((l) => OPEN.indexOf(l.st) > -1 && l.due === BASE).length, 'Arama ya da deneme dersi') +
        kpiHtml('Takibi gecikmiş', LEADS.filter((l) => OPEN.indexOf(l.st) > -1 && l.due < BASE).length, 'Sonraki adım tarihi geçti', LEADS.some((l) => OPEN.indexOf(l.st) > -1 && l.due < BASE) ? 'due-late' : '') +
        kpiHtml('Son 30 gün üye olan', won + '<small> / ' + LEADS.length + '</small>', '%' + Math.round(won / LEADS.length * 100) + ' dönüşüm');
      const cells = [['all', 'Tümü', LEADS.length]].concat(Object.keys(ST).map((k) => [k, ST[k], LEADS.filter((l) => l.st === k).length]));
      g('ld-fn').innerHTML = cells.map((c) => '<button type="button" data-f="' + c[0] + '" aria-pressed="' + (lfil === c[0]) + '"><span class="l">' + c[1] + '</span><b class="tnum">' + c[2] + '</b></button>').join('');
      const q = g('ld-search').value.trim().toLocaleLowerCase('tr');
      const rows = LEADS.filter((l) => (lfil === 'all' || l.st === lfil) && l.n.toLocaleLowerCase('tr').indexOf(q) > -1);
      g('ld-body').innerHTML = rows.map((l) =>
        '<tr tabindex="0" data-id="' + l.id + '"><td><span class="who"><span class="avatar sm">' + l.a + '</span><span class="nm"><span>' + esc(l.n) + '</span><small>' + esc(l.mail || l.tel) + '</small></span></span></td><td class="muted">' + l.src + '</td><td>' + l.int + '</td><td><span class="' + STB[l.st] + '">' + (l.st === 'won' ? '<i data-i="check"></i>' : '') + ST[l.st] + '</span>' + (l.st === 'trial' ? '<span class="pk-sub-p tnum">' + esc(l.trial) + '</span>' : l.st === 'lost' ? '<span class="pk-sub-p">' + esc(l.lost) + '</span>' : '') + '</td><td>' + dueHtml(l) + '</td></tr>'
      ).join('') || '<tr><td colspan="5" class="muted" style="padding:32px 0;text-align:center">Bu süzgece uygun aday yok.</td></tr>';
      g('ld-count').textContent = rows.length + ' aday gösteriliyor'; lbAll();
      const c = document.querySelector('[data-route="adaylar"] .count'); if (c) { const n = LEADS.filter(needsAction).length + appOpenN(); c.textContent = n; c.hidden = !n; }
      swap(view('adaylar'));
    }
    /* Çekmece */
    const sheet = g('ld-sheet'), scrim = g('ld-scrim');
    const opts = (arr, sel) => arr.map((o) => '<option' + (o === sel ? ' selected' : '') + '>' + o + '</option>').join('');
    const ldVals = () => JSON.stringify(['ld-n', 'ld-mail', 'ld-tel', 'ld-src', 'ld-int', 'ld-st', 'ld-trial', 'ld-next', 'ld-due', 'ld-note'].map((i) => g(i).value.trim()));
    function ldPaint() {
      const l = ldCur, isNew = !l, closed = !isNew && OPEN.indexOf(l.st) === -1;
      ['edit', 'conv', 'lose', 'offer', 'conf'].forEach((p) => { g('ld-p-' + p).hidden = p !== ldStep; });
      g('ld-err').hidden = true;
      if (ldStep === 'edit') {
        g('ld-title').textContent = isNew ? 'Aday ekle' : l.n;
        g('ld-sub').textContent = isNew ? 'Üye olmadan önce ilgilenen kişi' : ST[l.st] + ' · ' + l.src + ' · ' + l.owner;
        g('ld-n').value = isNew ? '' : l.n; g('ld-mail').value = isNew ? '' : l.mail; g('ld-tel').value = isNew ? '' : l.tel;
        g('ld-src').innerHTML = opts(SRC, isNew ? 'Instagram' : l.src); g('ld-int').innerHTML = opts(INT, isNew ? 'Henüz bilmiyor' : l.int);
        g('ld-st').innerHTML = (closed ? Object.keys(ST) : OPEN.filter((k) => k === 'new' || k === 'talk' || k === (isNew ? 'new' : l.st))).map((k) => '<option value="' + k + '"' + (k === (isNew ? 'new' : l.st) ? ' selected' : '') + '>' + ST[k] + '</option>').join('');
        g('ld-trial').innerHTML = TRIALS.map((t) => '<option>' + t[0] + ' (' + tfree(t) + ')</option>').join('');
        if (!isNew && l.trial) { const m = TRIALS.filter((t) => t[0] === l.trial)[0]; g('ld-trial').value = m ? m[0] + ' (' + tfree(m) + ')' : g('ld-trial').value; }
        g('ld-next').value = isNew ? '' : l.next; g('ld-due').value = !isNew && l.due ? '2026-11-' + pad(l.due) : ''; g('ld-note').value = isNew ? '' : l.note;
        ['ld-n', 'ld-mail', 'ld-tel', 'ld-src', 'ld-int', 'ld-st', 'ld-trial', 'ld-next', 'ld-due', 'ld-note'].forEach((i) => { g(i).disabled = closed; });
        g('ld-trial-w').hidden = g('ld-st').value !== 'trial';
        g('ld-hist-w').hidden = isNew;
        g('ld-hist').innerHTML = isNew ? '' : l.hist.map((h) => '<li><span class="row-l"><span>' + esc(h[1]) + '</span><span class="muted tnum">' + h[0] + '</span></span></li>').join('');
        g('ld-hint').hidden = !isNew; offerBlock(l); taskBlock(l);
        ldSnap = ldVals();
        g('ld-foot').innerHTML = isNew ? '<button type="button" class="btn outline" id="ld-cancel">Vazgeç</button><button type="button" class="btn" id="ld-create" disabled>Aday ekle</button>' :
          closed ? (l.st === 'lost' ? '<button type="button" class="btn ghost" id="ld-reopen" style="margin-right:auto">Yeniden aç</button>' : '<a class="btn ghost" href="#uye-hesaplar" id="ld-toinv" style="margin-right:auto">Davetlere git</a>') + '<button type="button" class="btn outline" id="ld-cancel">Kapat</button>' :
            '<button type="button" class="btn ghost" id="ld-lose" style="margin-right:auto;color:var(--destructive)">Kaybedildi</button><button type="button" class="btn outline" id="ld-conv">Üyeliğe çevir</button><button type="button" class="btn" id="ld-save" disabled>Kaydet</button>';
        ldCheck();
      } else if (ldStep === 'conv') {
        g('ld-title').textContent = 'Üyeliğe çevir'; g('ld-sub').textContent = l.n;
        g('ld-cmail').value = l.mail; g('ld-cmail-w').hidden = !!l.mail;
        g('ld-conv-l').innerHTML = [['Davet', 'E-postayla gider', (l.mail || 'Adres yazılınca') + ' adresine 7 gün geçerli bağlantı gönderilir.'], ['Hesap', 'Aday kendisi açar', 'Bilgilerini (ad, e-posta, telefon) yalnızca kendisi yönetir.'], ['Aday kaydı', 'Üye oldu olarak kapanır', 'Davet kabul edilince Üyeler listesine düşer. Hak tahsisi sonra yapılır.']]
          .map((x) => '<li><span class="row-l"><span>' + x[0] + '</span><b>' + x[1] + '</b></span><span class="ch">' + esc(x[2]) + '</span></li>').join('');
        g('ld-foot').innerHTML = '<button type="button" class="btn outline" id="ld-back">Geri</button><button type="button" class="btn" id="ld-send"' + (l.mail ? '' : ' disabled') + '>Daveti gönder</button>';
      } else if (ldStep === 'lose') {
        g('ld-title').textContent = 'Adayı kapat'; g('ld-sub').textContent = l.n;
        g('ld-why').innerHTML = '<option value="">Neden seç</option>' + LOSS.map((o) => '<option>' + o + '</option>').join(''); g('ld-lnote').value = '';
        g('ld-foot').innerHTML = '<button type="button" class="btn outline" id="ld-back">Geri</button><button type="button" class="btn" id="ld-lsend" disabled>Kaybedildi olarak kapat</button>';
      } else if (ldStep === 'offer') offerPaint();
      else confPaint();
      swap(sheet);
    }
    function ldCheck() {
      if (ldStep !== 'edit') return;
      const isNew = !ldCur, n = g('ld-n').value.trim(), mail = g('ld-mail').value.trim(), tel = g('ld-tel').value.trim(), st = g('ld-st').value;
      let err = '';
      if (mail) {
        const m = stu.filter((s) => s.mail === mail.toLocaleLowerCase('tr'))[0];
        if (m) err = 'Bu e-posta ' + m.n + ' üyesine ait. Üye olan kişi aday olarak eklenemez.';
        else if (mail.indexOf('@') < 1) err = 'E-posta adresi geçerli görünmüyor.';
      }
      if (!err && st !== 'won' && st !== 'lost' && !g('ld-due').value) err = 'Sonraki adım için bir tarih seç.';
      const eb = g('ld-err'); eb.hidden = !err; eb.querySelector('span').textContent = err;
      const valid = !!n && (!!mail || !!tel) && !err, dirty = ldVals() !== ldSnap;
      const c = g('ld-create'), s = g('ld-save');
      if (c) c.disabled = !valid; if (s) s.disabled = !valid || !dirty;
    }
    function ldOpen(l) { ldOpener = document.activeElement; ldCur = l; ldStep = 'edit'; ldPaint(); sheet.hidden = false; scrim.hidden = false; g('ld-x').focus(); }
    function ldClose() { sheet.hidden = true; scrim.hidden = true; if (ldOpener && document.contains(ldOpener)) ldOpener.focus(); }
    g('ld-form').addEventListener('input', (e) => { if (e.target.id === 'ld-st') g('ld-trial-w').hidden = e.target.value !== 'trial'; ldCheck(); });
    g('ld-cmail').addEventListener('input', () => { const s = g('ld-send'); if (s) s.disabled = g('ld-cmail').value.indexOf('@') < 1; });
    g('ld-why').addEventListener('change', () => { const b = g('ld-lsend'); if (b) b.disabled = !g('ld-why').value; });
    g('ld-foot').addEventListener('click', (e) => {
      const id = e.target.id, l = ldCur; if (!id || e.target.disabled) return;
      if (id === 'ld-cancel') ldClose();
      else if (id === 'ld-back') { ldStep = 'edit'; ldPaint(); }
      else if (id === 'ld-conv') { ldStep = 'conv'; ldPaint(); }
      else if (id === 'ld-lose') { ldStep = 'lose'; ldPaint(); g('ld-why').focus(); }
      else if (id === 'ld-reopen') { l.st = 'talk'; l.lost = ''; l.next = 'Yeniden ara'; l.due = BASE + 1; lbPrimary(l); l.hist.unshift(['4 Kas', 'Yeniden açıldı']); ldClose(); ldRender(); toast(l.n + ' yeniden açıldı'); }
      else if (id === 'ld-create') {
        const n = g('ld-n').value.trim(), nl = { id: LEADS.length + 1, n: n, a: n.split(' ').map((w) => w[0]).slice(0, 2).join('').toLocaleUpperCase('tr'), mail: g('ld-mail').value.trim(), tel: g('ld-tel').value.trim(), src: g('ld-src').value, int: g('ld-int').value, st: 'new', next: g('ld-next').value.trim() || 'Ara, deneme dersi öner', due: +g('ld-due').value.slice(8), owner: 'Ayşe Y.', note: g('ld-note').value.trim(), hist: [['4 Kas', 'Aday eklendi (' + g('ld-src').value + ')']] };
        if (g('ld-st').value !== 'new') { nl.st = g('ld-st').value; }
        LEADS.unshift(nl); lbPrimary(nl); lfil = 'all'; ldClose(); ldRender(); toast(n + ' aday olarak eklendi');
      } else if (id === 'ld-save') {
        const was = l.st, st = g('ld-st').value;
        l.n = g('ld-n').value.trim(); l.mail = g('ld-mail').value.trim(); l.tel = g('ld-tel').value.trim(); l.src = g('ld-src').value; l.int = g('ld-int').value; l.next = g('ld-next').value.trim(); l.due = +g('ld-due').value.slice(8); l.note = g('ld-note').value.trim(); l.st = st;
        l.a = l.n.split(' ').map((w) => w[0]).slice(0, 2).join('').toLocaleUpperCase('tr');
        lbPrimary(l);
        if (st === 'trial') { l.trial = g('ld-trial').value.replace(/ \([^)]*\)$/, ''); } else if (was === 'trial') { l.trial = ''; l.offer = null; }
        if (st !== was) l.hist.unshift(['4 Kas', st === 'trial' ? 'Deneme dersi planlandı: ' + l.trial : 'Aşama: ' + ST[was] + ' → ' + ST[st]]);
        ldClose(); ldRender(); toast('Aday güncellendi' + (st === 'trial' && st !== was ? ', deneme dersi için 1 yer ayrıldı' : ''));
      } else if (id === 'ld-send') {
        l.mail = l.mail || g('ld-cmail').value.trim(); l.st = 'won'; l.next = 'Davet kabulünü bekle'; l.due = BASE + 7; l.hist.unshift(['4 Kas', 'Üyelik daveti gönderildi']);
        INV.unshift({ id: INV.length + 40, mail: l.mail, kind: 'Yeni üye', lead: l.id, sent: '4 Kas', exp: BASE + 7, st: 'pend', n: 0 });
        ldClose(); ldRender(); uhRender(); toast('Davet gönderildi, ' + l.n + ' Üye oldu olarak işaretlendi');
      } else if (id === 'ld-lsend') {
        l.st = 'lost'; l.lost = g('ld-why').value; l.next = ''; l.due = 0; l.hist.unshift(['4 Kas', 'Kapandı: ' + l.lost + (g('ld-lnote').value.trim() ? ' (' + g('ld-lnote').value.trim() + ')' : '')]);
        ldClose(); ldRender(); toast(l.n + ' kapatıldı');
      }
    });
    g('ld-x').addEventListener('click', ldClose); scrim.addEventListener('click', ldClose);
    g('ld-add').addEventListener('click', () => ldOpen(null));
    g('ld-search').addEventListener('input', ldRender);
    g('ld-fn').addEventListener('click', (e) => { const b = e.target.closest('button[data-f]'); if (!b) return; lfil = b.getAttribute('data-f'); ltab = 'list'; ldRender(); });
    const rowOpen = (e) => { const tr = e.target.closest('tr[data-id]'); if (tr) ldOpen(LEADS.filter((x) => x.id === +tr.getAttribute('data-id'))[0]); };
    g('ld-body').addEventListener('click', rowOpen);
    g('ld-body').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rowOpen(e); } });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!g('uh-dlg').hidden) dlgClose(); else if (!sheet.hidden) ldClose();
    });

    /* ======================= A5: Pano, takipler, deneme teklifi, ortak başvuru kutusu ======================= */
    const TASKS = []; let tkSeq = 1;
    const tkAdd = (who, kind, text, due, owner, extra) => { const t = Object.assign({ id: tkSeq++, who: who, kind: kind, text: text, due: due, owner: owner, done: false, res: '', at: 0 }, extra || {}); TASKS.push(t); return t; };
    const L = (id) => ({ t: 'l', id: id }), M = (sid) => ({ t: 'm', sid: sid });
    tkAdd(L(4), 'Arama', 'Ara, deneme dersi öner', 4, 'Ayşe Y.');
    tkAdd(L(5), 'WhatsApp', 'WhatsApp ile programı gönder', 3, 'Elif K.');
    tkAdd(L(6), 'Yüz yüze', 'Deneme dersi', 5, 'Ayşe Y.');
    tkAdd(L(7), 'Yüz yüze', 'Deneme dersi', 4, 'Elif K.');
    tkAdd(L(8), 'E-posta', 'Paket teklifini gönder', 3, 'Ayşe Y.');
    tkAdd(L(8), 'Arama', '8 derslik paket sorusunu yanıtla', 6, 'Ayşe Y.');
    tkAdd(L(3), 'Arama', 'Daveti yeniden gönder', 5, 'Elif K.');
    tkAdd(L(10), 'Arama', 'Ara, deneme dersi öner', 5, 'Ayşe Y.');
    tkAdd(L(6), 'WhatsApp', 'Deneme saatini onayla', 2, 'Ayşe Y.', { done: true, res: 'Per 19:00 uygun, onayladı', at: 2 });
    tkAdd(L(3), 'Arama', 'Deneme sonrası görüşme', 18, 'Elif K.', { done: true, res: 'Paket fiyatını sordu', at: 18 });
    tkAdd(M(5), 'Arama', 'Paket yenileme teklifini ilet (2 hak kaldı)', 6, 'Ayşe Y.');
    tkAdd(M(8), 'Arama', 'Açık borç için tahsilat hatırlat', 3, 'Elif K.');
    const whoRec = (t) => t.who.t === 'l' ? LEADS.filter((l) => l.id === t.who.id)[0] : byId(t.who.sid);
    const taskLive = (t) => t.who.t === 'm' || OPEN.indexOf(whoRec(t).st) > -1;
    const openTasks = (l) => TASKS.filter((t) => !t.done && t.who.t === 'l' && t.who.id === l.id).sort((a, b) => a.due - b.due);
    const lbDerive = (l) => { const o = openTasks(l)[0]; l.next = o ? o.text : ''; l.due = o ? o.due : 0; };
    const lbPrimary = (l) => {
      const o = openTasks(l)[0];
      if (l.next && l.due) { if (o) { o.text = l.next; o.due = l.due; } else tkAdd(L(l.id), 'Arama', l.next, l.due, l.owner); }
      lbDerive(l);
    };
    const dueFull = (n) => (n < BASE ? 'Gecikti, ' : n === BASE ? 'Bugün, ' : '') + dayName(n);
    const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toLocaleUpperCase('tr');
    const dstr = (n) => '2026-11-' + pad(n);

    let ltab = 'board', lown = '', townF = '', bfil = 'open', dragId = 0;
    const COLS = ['new', 'talk', 'trial', 'done', 'won', 'lost'];
    const trialShort = (s) => s.split(' ').slice(0, 4).join(' ');

    
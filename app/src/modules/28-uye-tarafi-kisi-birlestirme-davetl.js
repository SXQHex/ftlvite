import { SHARED, emptyRow, swap, toast } from './kabuk.js';
import { TL, select, stu } from './uyeler.js';
(function () {
    const g = (id) => document.getElementById(id);
    const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    const BASE = 4; /* Çarşamba 4 Kasım, tüm sayfalarla aynı gün */
    const DOW = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    const dayName = (n) => DOW[(n - 1) % 7] + ' ' + n + ' Kas';
    const pad = (n) => (n < 10 ? '0' : '') + n;
    const byId = (id) => stu.filter((x) => x.id === id)[0];
    const kpiHtml = (l, v, sub, cls) => '<div class="card kpi"><span class="l">' + l + '</span><b class="tnum ' + (cls || '') + '">' + v + '</b><span class="sub">' + sub + '</span></div>';
    const view = (n) => document.querySelector('[data-view="' + n + '"]');

    /* ---------- Ortak onay diyaloğu ---------- */
    let dlgCb = null, dlgOpener = null;
    function dlgOpen(o) {
      dlgOpener = document.activeElement; dlgCb = o.cb;
      g('uh-dt').textContent = o.t; g('uh-db').innerHTML = o.b;
      g('uh-why-w').hidden = !o.why; g('uh-why').value = '';
      const ok = g('uh-dok'); ok.textContent = o.ok; ok.className = 'btn' + (o.danger ? ' danger' : ''); ok.disabled = !!o.why;
      g('uh-dlg').hidden = false; g('uh-dscrim').hidden = false;
      (o.why ? g('uh-why') : g('uh-dcancel')).focus();
    }
    function dlgClose() { g('uh-dlg').hidden = true; g('uh-dscrim').hidden = true; dlgCb = null; if (dlgOpener && document.contains(dlgOpener)) dlgOpener.focus(); }
    g('uh-why').addEventListener('input', () => { g('uh-dok').disabled = !g('uh-why').value.trim(); });
    g('uh-dcancel').addEventListener('click', dlgClose); g('uh-dscrim').addEventListener('click', dlgClose);
    g('uh-dok').addEventListener('click', () => { if (g('uh-dok').disabled) return; const cb = dlgCb, why = g('uh-why').value.trim(); dlgClose(); if (cb) cb(why); });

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

    /* ---- Ortak başvuru kutusu ---- */
    const APPS = [
      { id: 1, n: 'Nilay Çakır', mail: 'nilay.cakir@ornek.test', tel: '+90 533 100 30 01', int: 'Salsa', msg: 'Hiç dans etmedim, hafta içi akşam grubu var mı?', at: '3 Kas 21:14', cons: 'İletişim izni verildi', consAt: '3 Kas 21:14 · form sürüm 2', match: null, st: 'open' },
      { id: 2, n: 'Nilay Çakır', mail: 'nilay.cakir@ornek.test', tel: '+90 533 100 30 01', int: 'Bachata', msg: 'Bachata başlangıç saatlerini de öğrenebilir miyim?', at: '4 Kas 09:02', cons: 'İletişim izni verildi', consAt: '4 Kas 09:02 · form sürüm 2', match: null, prev: 1, st: 'open' },
      { id: 3, n: 'C. Demir', mail: '', tel: '+90 533 100 10 01', int: 'Özel ders', msg: 'Özel ders için müsaitlik var mı?', at: '4 Kas 08:40', cons: 'İletişim izni verildi', consAt: '4 Kas 08:40 · form sürüm 2', match: { t: 'm', id: 1, n: 'Cem Demir', why: 'Telefon numarası Cem Demir kaydıyla aynı' }, st: 'open' },
      { id: 4, n: 'asdf', mail: 'x@x', tel: '', int: 'Henüz bilmiyor', msg: 'test', at: '2 Kas 03:11', cons: 'İletişim izni verilmedi', consAt: '', match: null, st: 'open', noc: true },
      { id: 5, n: 'Gizem Özkan', mail: 'gizem.ozkan@ornek.test', tel: '+90 533 100 20 04', int: 'Salsa', msg: 'Salsa başlangıç grubu', at: '3 Kas 20:30', cons: 'İletişim izni verildi', consAt: '3 Kas 20:30 · form sürüm 2', st: 'lead', res: 'Aday olarak alındı: Gizem Özkan' }
    ];
    const appOpenN = () => APPS.filter((a) => a.st === 'open').length;
    function suggest(a) {
      if (a.prev) { const p = APPS.filter((x) => x.id === a.prev)[0]; if (p && p.lid) { const l = LEADS.filter((x) => x.id === p.lid)[0]; return { t: 'l', id: l.id, n: l.n, why: 'Aynı kişinin önceki başvurusu aday olarak alındı' }; } }
      return a.match;
    }
    function baRender() {
      const rows = APPS.filter((a) => (bfil === 'open') === (a.st === 'open'));
      g('lt-n-apps').textContent = appOpenN(); g('ba-s').textContent = bfil === 'open' ? appOpenN() + ' açık başvuru' : rows.length + ' tamamlanan';
      g('ba-body').innerHTML = rows.map((a) => {
        const sg = suggest(a), pv = a.prev && !(sg && sg.t === 'l');
        return '<tr tabindex="0" data-ba="' + a.id + '"><td><span class="who"><span class="avatar sm">' + esc(initials(a.n)) + '</span><span class="nm"><span>' + esc(a.n) + '</span><small>' + esc(a.mail || a.tel) + '</small></span></span></td><td>' + a.int + '</td><td class="tnum muted">' + a.at + '</td><td>' + (a.noc ? '<span class="badge bad">İzin yok</span>' : '<span class="badge ok">İzin var</span>') + '</td><td>' + (a.st !== 'open' ? '<span class="muted">' + esc(a.res) + '</span>' : sg ? '<span class="badge solid">Eşleşme önerisi</span>' : pv ? '<span class="badge">Aynı kişinin ikinci başvurusu</span>' : '<span class="muted">-</span>') + '</td></tr>';
      }).join('') || '<tr><td colspan="5" class="muted" style="padding:32px 0;text-align:center">Açık başvuru yok.</td></tr>';
    }
    SHARED.appAdd = (a) => {
      const open = APPS.filter((x) => x.st === 'open');
      if (open.some((x) => (a.mail && x.mail === a.mail) || (a.tel && x.tel === a.tel))) return 'dup';
      const m = stu.filter((s) => (a.mail && s.mail === a.mail) || (a.tel && s.tel === a.tel))[0];
      APPS.unshift(Object.assign({ id: APPS.reduce((n, x) => Math.max(n, x.id), 0) + 1, match: m ? { t: 'm', id: m.id, n: m.n, why: (a.mail && m.mail === a.mail ? 'E-posta' : 'Telefon numarası') + ' ' + m.n + ' kaydıyla aynı' } : null, st: 'open' }, a));
      lbAll(); return 'ok';
    };
    g('ba-f').addEventListener('click', (e) => { const b = e.target.closest('button[data-f]'); if (!b) return; bfil = b.getAttribute('data-f'); g('ba-f').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); baRender(); });
    const baS = g('ba-sheet'), baSc = g('ba-scrim'); let baCur = null, baOp = null;
    function baCheck() {
      const a = baCur, act = segV('ba-act'), sg = suggest(a); let ok = false;
      g('ba-m-w').hidden = act !== 'link'; g('ba-why-w').hidden = act !== 'close';
      const nBtn = g('ba-act').querySelector('[data-v=new]'); nBtn.disabled = !!a.noc; if (a.noc && act === 'new') { segSet('ba-act', 'close'); return baCheck(); }
      let rows = [];
      if (act === 'new') { ok = true; rows = [['Aday', 'Yeni aday oluşur', 'Kaynak Web formu, aşama Yeni, sorumlu Ayşe Y.'], ['Takip', 'Ara, deneme dersi öner', 'Bugün, ' + 'Ayşe Y.'], ['Başvuru', 'Kapanır', 'Başvuru ayrı kayıt olarak adayın geçmişinde kalır.']]; }
      else if (act === 'link') { ok = !!g('ba-m').value; const v = g('ba-m').value, isL = v[0] === 'l', rec = isL ? LEADS.filter((l) => l.id === +v.slice(1))[0] : byId(+v.slice(1)); rows = [[isL ? 'Aday' : 'Üye', rec ? rec.n : '-', isL ? 'Aday kaydı değişmez, başvuru geçmişe eklenir.' : 'Üyenin ad, e-posta ve telefon bilgisi değişmez. Bu bilgileri yalnızca üyenin kendisi düzenler.'], ['Aday kaydı', 'Açılmaz', 'Mükerrer kayıt oluşmaz.'], ['Takip', 'Başvuru mesajı için takip planlanır', 'Bugün, Ayşe Y.']]; }
      else { ok = !!g('ba-why').value; rows = [['Başvuru', 'Kapanır', 'Silinmez, Tamamlanan sekmesinde kalır.'], ['Kişi kaydı', 'Oluşmaz', 'Hiçbir aday ya da üye kaydı değişmez.']]; }
      g('ba-eff').innerHTML = rows.map((r) => '<li><span class="row-l"><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></span><span class="ch">' + esc(r[2]) + '</span></li>').join(''); g('ba-ok').disabled = !ok;
    }
    function baOpen(a) {
      baOp = document.activeElement; baCur = a; const sg = suggest(a);
      g('ba-title').textContent = a.n; g('ba-sub').textContent = 'Başvuru #' + a.id + ' · ' + a.at;
      g('ba-facts').innerHTML = [['E-posta', a.mail || '-', ''], ['Telefon', a.tel || '-', ''], ['İlgi', a.int, ''], ['Mesaj', 'İletildi', a.msg], ['Onay kanıtı', a.cons, a.consAt || 'Kanıt kaydı yok']].map((r) => '<li><span class="row-l"><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></span>' + (r[2] ? '<span class="ch">' + esc(r[2]) + '</span>' : '') + '</li>').join('');
      const w = g('ba-warn'); const msgs = []; if (a.noc) msgs.push('İletişim izni yok. Başvuru aday olarak alınamaz, yalnızca kapatılabilir.'); if (sg) msgs.push(sg.why + '. Bu yalnızca öneridir, kayıtlar otomatik birleşmez.'); if (a.prev && !(sg && sg.t === 'l')) msgs.push('Aynı kişinin önceki başvurusu henüz işlenmedi. Bu başvuru ayrı geçmiş olarak durur.');
      w.hidden = !msgs.length; w.querySelector('span').textContent = msgs.join(' ');
      g('ba-m').innerHTML = '<optgroup label="Üyeler">' + stu.map((s) => '<option value="m' + s.id + '"' + (sg && sg.t === 'm' && sg.id === s.id ? ' selected' : '') + '>' + esc(s.n) + '</option>').join('') + '</optgroup><optgroup label="Adaylar">' + LEADS.map((l) => '<option value="l' + l.id + '"' + (sg && sg.t === 'l' && sg.id === l.id ? ' selected' : '') + '>' + esc(l.n) + '</option>').join('') + '</optgroup>';
      g('ba-why').value = ''; const done = a.st !== 'open'; g('ba-act-w').hidden = done; g('ba-eff').parentNode.hidden = done; g('ba-ok').hidden = done; g('ba-cancel').textContent = done ? 'Kapat' : 'Vazgeç';
      segSet('ba-act', a.noc ? 'close' : sg ? 'link' : 'new'); baCheck(); baS.hidden = false; baSc.hidden = false; g('ba-x').focus(); swap(baS);
    }
    function baClose() { baS.hidden = true; baSc.hidden = true; if (baOp && document.contains(baOp)) baOp.focus(); }
    g('ba-act').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; segSet('ba-act', b.getAttribute('data-v')); baCheck(); });
    g('ba-form').addEventListener('change', baCheck); g('ba-form').addEventListener('submit', (e) => e.preventDefault());
    g('ba-x').addEventListener('click', baClose); g('ba-cancel').addEventListener('click', baClose); baSc.addEventListener('click', baClose);
    g('ba-ok').addEventListener('click', () => {
      if (g('ba-ok').disabled) return; const a = baCur, act = segV('ba-act');
      if (act === 'new') {
        const nl = { id: LEADS.length + 1, n: a.n, a: initials(a.n), mail: a.mail, tel: a.tel, src: 'Web formu', int: a.int, st: 'new', next: 'Ara, deneme dersi öner', due: BASE, owner: 'Ayşe Y.', note: a.msg, hist: [['4 Kas', 'Herkese açık sayfadan başvurdu: ' + a.int]] };
        LEADS.unshift(nl); tkAdd(L(nl.id), 'Arama', nl.next, BASE, 'Ayşe Y.'); a.st = 'lead'; a.lid = nl.id; a.res = 'Aday olarak alındı: ' + a.n; toast(a.n + ' aday olarak alındı, bugün için takip oluştu');
      } else if (act === 'link') {
        const v = g('ba-m').value, isL = v[0] === 'l', rec = isL ? LEADS.filter((l) => l.id === +v.slice(1))[0] : byId(+v.slice(1));
        if (isL) rec.hist.unshift(['4 Kas', 'Yeni başvuru: ' + a.int + ' · ' + a.msg]); tkAdd(isL ? L(rec.id) : M(rec.id), 'Arama', 'Başvuru mesajını yanıtla: ' + a.int, BASE, 'Ayşe Y.'); if (isL) lbDerive(rec);
        a.st = 'linked'; a.res = (isL ? 'Adayla' : 'Üyeyle') + ' eşleştirildi: ' + rec.n; toast('Başvuru ' + rec.n + ' ile eşleştirildi');
      } else { a.st = 'closed'; a.res = 'Kapatıldı: ' + g('ba-why').value; toast('Başvuru kapatıldı'); }
      baClose(); ldRender();
    });
    g('ba-body').addEventListener('click', (e) => { const tr = e.target.closest('tr[data-ba]'); if (tr) baOpen(APPS.filter((x) => x.id === +tr.getAttribute('data-ba'))[0]); });
    g('ba-body').addEventListener('keydown', (e) => { const tr = e.target.closest('tr[data-ba]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); baOpen(APPS.filter((x) => x.id === +tr.getAttribute('data-ba'))[0]); } });

    /* ---- Sekmeler ve ortak yenileme ---- */
    SHARED.taskAdd = function (sid, text, owner) {
      if (TASKS.some((t) => !t.done && t.who.t === 'm' && t.who.sid === sid && t.text === text)) return false;
      tkAdd(M(sid), 'Arama', text, BASE + 3, owner); lbAll(); return true;
    };
    function lbAll() {
      g('lt-n-tasks').textContent = TASKS.filter((t) => !t.done && taskLive(t)).length;
      g('lt-tabs').querySelectorAll('[role=tab]').forEach((b) => b.setAttribute('aria-selected', String(b.getAttribute('data-lt') === ltab)));
      view('adaylar').querySelectorAll('[data-lp]').forEach((p) => { p.hidden = p.getAttribute('data-lp') !== ltab; });
      lbRender(); ltRender(); baRender();
    }
    g('lt-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-lt]'); if (b) { ltab = b.getAttribute('data-lt'); lbAll(); } });
    document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!tkS.hidden) tkClose(); else if (!baS.hidden) baClose(); });

    uhRender(); mgAll(); ldRender(); swap(g('uh-dlg')); swap(sheet); swap(g('tk-sheet')); swap(g('ba-sheet'));
  })();

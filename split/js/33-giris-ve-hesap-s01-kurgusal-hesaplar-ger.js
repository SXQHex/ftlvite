/* ---------- Giriş ve hesap (S01): kurgusal hesaplar, gerçek kimlik doğrulama yok ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var ACC = { 'ayse@ornek.test': { pw: 'Parola123!', role: 'admin', n: 'Ayşe Yılmaz', ver: true, mfa: false }, 'elif.kara@ornek.test': { pw: 'Parola123!', role: 'egt', n: 'Elif Kara', ver: true, mfa: false }, 'selin.aksoy@ornek.test': { pw: 'Parola123!', role: 'uye', n: 'Selin Aksoy', ver: true, mfa: false }, 'yeni@ornek.test': { pw: 'Parola123!', role: 'admin', n: 'Yeni Kullanıcı', ver: false, mfa: false }, 'cok@ornek.test': { pw: 'Parola123!', role: 'admin', n: 'Murat Yıldız', ver: true, mfa: false, orgs: [{ n: 'Ritim Dans Stüdyosu', r: 'Yönetici', role: 'admin', ctr: ['Merkez şube', 'Kadıköy şube'] }, { n: 'Kadıköy Salsa Evi', r: 'Eğitmen', role: 'egt', ctr: ['Merkez'] }, { n: 'Boğaz Tango Kulübü', r: 'Yönetici', role: 'admin', ctr: ['Merkez'], hold: 'Abonelik ödemesi bekliyor, stüdyo yöneticisi çözene kadar açılmaz.' }] }, 'erisim@ornek.test': { pw: 'Parola123!', role: 'admin', n: 'Gizem Aras', ver: true, mfa: false, orgs: [] } };
    (SHARED.renamers = SHARED.renamers || []).push(function (o, n) { Object.keys(ACC).forEach(function (k) { if (ACC[k].n === o) ACC[k].n = n; }); });
    var CUR = 'ayse@ornek.test', FAIL = {}, MFAF = 0, PEND = null, VMAIL = '', RESET = null, RC = [], RCUSED = {}, CLK = 31, flash = '';
    var SEC = [['Giriş', 'Chrome, Windows', '4 Kas 08:12'], ['Parola değişti', 'Chrome, Windows', '4 Ağu 10:40'], ['Giriş', 'Safari, iPhone', '4 Kas 12:20'], ['Oturum açıldı, yeni cihaz', 'Firefox, macOS', '23 Eki 09:05']];
    function secAdd(t, dev) { SEC.unshift([t, dev || 'Chrome, Windows', '4 Kas 14:' + String(20 + CLK++ % 40).padStart(2, '0')]); secRender(); }
    SHARED.secAll = function () { return SEC; };
    function secRender() { $$('ac-hist').innerHTML = '<ul class="lines" style="padding:0">' + SEC.slice(0, 8).map(function (x) { return '<li><div><b style="font-weight:500">' + x[0] + '</b><p class="s">' + x[1] + ' · IP 88.231.•••.12</p></div><span class="muted tnum">' + x[2] + '</span></li>'; }).join('') + '</ul>'; }
    function mailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
    function rules(inp, ul) { var v = $$(inp).value, ok = { len: v.length >= 10, let: /[A-Za-z]/.test(v) && /\d/.test(v) }; $$(ul).querySelectorAll('li').forEach(function (li) { li.setAttribute('data-ok', ok[li.getAttribute('data-r')] ? '1' : '0'); }); return ok.len && ok.let; }
    function msg(id, t) { var e = $$(id); e.textContent = t || ''; e.hidden = !t; }
    function go(h) { location.hash = '#' + h; }
    var KS = 1, KD = {};
    function ksShow() {
      var T = [['Stüdyonu tanıt', 'Üyelerin ve ziyaretçilerin göreceği bilgiler. Sonra Ayarlar\'dan değiştirebilirsin.'], ['İlk salon ve ders', 'Programı kurmak için bir salon ve bir ders türü yeter.'], ['Hazırsın', 'Özeti kontrol et, panele geç.']];
      document.querySelectorAll('[data-ks]').forEach(function (d) { d.hidden = +d.getAttribute('data-ks') !== KS; });
      $$('ax-kp').textContent = 'Adım ' + KS + ' / 3'; $$('ax-kh').textContent = T[KS - 1][0]; $$('ax-kl').textContent = T[KS - 1][1]; $$('ax-kb').style.width = Math.round(KS / 3 * 100) + '%';
      $$('ax-kback').hidden = KS === 1; $$('ax-kgo').textContent = KS === 3 ? 'Panele geç' : 'Devam'; $$('ax-kskip').hidden = KS === 3;
      if (KS === 3) $$('ax-ks').innerHTML = [['Stüdyo', KD.n || 'Adlandırılmadı', KD.c || '-'], ['Salon', KD.r || 'Salon A', 'Kapasite ' + (KD.k || 16)], ['Ders türü', KD.i || 'Sonra eklenir', 'Programda ilk seansı sen eklersin.']].map(function (x) { return '<li><span class="row-l"><span>' + x[0] + '</span><b>' + x[1].replace(/</g, '&lt;') + '</b></span><span class="ch">' + x[2].replace(/</g, '&lt;') + '</span></li>'; }).join('');
    }
    function ksEnter(skip) {
      var a = ACC[CUR]; if (a) a.setup = false;
      if (KD.n) { $$('ay-ad').value = KD.n; var n = document.querySelector('.studio-txt b'); if (n) n.textContent = KD.n; }
      if (KD.c) { $$('ay-sube').value = KD.c; var sm = document.querySelector('.studio-txt small'); if (sm) sm.textContent = KD.c; }
      if (KD.t) $$('ay-tel').value = KD.t;
      if (SHARED.setupAdd) SHARED.setupAdd(KD.n || (a ? a.n + ' stüdyosu' : 'Adsız stüdyo'), CUR, KD.c);
      if (SHARED.audit) SHARED.audit('Ayarlar', skip ? 'Kurulum sihirbazı atlandı' : 'Kurulum sihirbazı tamamlandı', KD.n || 'Stüdyo', 'ok', skip ? 'Varsayılan bilgiler' : 'Stüdyo, salon, ders türü', '', a ? a.n : 'Yönetici');
      toast(skip ? 'Kurulumu Ayarlar\'dan tamamlayabilirsin' : 'Kurulum tamamlandı'); SHARED.roleTo('admin');
    }
    $$('ax-kf').addEventListener('submit', function (e) {
      e.preventDefault();
      if (KS === 1) { var n = $$('ax-kn').value.trim(); msg('ax-kn-h', n.length < 2 ? 'Stüdyonun adını yaz.' : ''); if (n.length < 2) return; KD.n = n; KD.c = $$('ax-kc').value.trim(); KD.t = $$('ax-kt').value.trim(); KS = 2; ksShow(); return; }
      if (KS === 2) { var r = $$('ax-kr').value.trim(), k = +$$('ax-kk').value.replace(/\D/g, ''); msg('ax-kr-h', r ? '' : 'Salon adını yaz.'); msg('ax-kk-h', k >= 1 && k <= 50 ? '' : '1 ile 50 arasında bir sayı yaz.'); if (!r || !(k >= 1 && k <= 50)) return; KD.r = r; KD.k = k; KD.i = $$('ax-ki').value; KS = 3; ksShow(); return; }
      ksEnter(false);
    });
    $$('ax-kback').addEventListener('click', function () { KS = Math.max(1, KS - 1); ksShow(); });
    $$('ax-kskip').addEventListener('click', function () { ksEnter(true); });
    /* Stüdyo ve merkez seçimi: birden fazla organizasyonda üyelik, hiç erişim yok durumu */
    var alO = null;
    function alShow() {
      var a = ACC[CUR], L = a.orgs || []; alO = null;
      $$('ax-al-1').hidden = !L.length; $$('ax-al-2').hidden = true; $$('ax-al-0').hidden = !!L.length; $$('ax-al-go').disabled = true; msg('ax-al-h', '');
      $$('ax-al-l').innerHTML = '<legend class="label">Stüdyo</legend>' + L.map(function (o, i) { return '<label class="opt' + (o.hold ? ' ap-off' : '') + '"><input type="radio" name="ax-al" value="' + i + '"' + (o.hold ? ' disabled' : '') + '><span><b>' + o.n + '</b><small>' + (o.hold ? o.hold : o.r + (o.ctr.length > 1 ? ', ' + o.ctr.length + ' merkez' : '')) + '</small></span></label>'; }).join('');
      go('a-alan');
    }
    function alEnter(o, c) {
      var a = ACC[CUR]; var n = document.querySelector('.studio-txt b'); if (n) n.textContent = o.n; var sm = document.querySelector('.studio-txt small'); if (sm) sm.textContent = c;
      if (SHARED.audit) SHARED.audit('Hesap', 'Stüdyo seçildi', o.n + ' · ' + c, 'ok', o.r, '', a.n);
      toast(o.n + ', ' + c); SHARED.roleTo(o.role);
    }
    $$('ax-al-l').addEventListener('change', function () { $$('ax-al-go').disabled = !$$('ax-al-l').querySelector('input:checked'); });
    $$('ax-alf').addEventListener('submit', function (e) {
      e.preventDefault(); var i = $$('ax-al-l').querySelector('input:checked'); if (!i) { msg('ax-al-h', 'Bir stüdyo seç.'); return; }
      alO = ACC[CUR].orgs[+i.value];
      if (alO.ctr.length === 1) { alEnter(alO, alO.ctr[0]); return; }
      $$('ax-al-1').hidden = true; $$('ax-al-2').hidden = false; $$('ax-al-t2').textContent = alO.n + ': merkez seç'; $$('ax-al-go2').disabled = true;
      $$('ax-al-c').innerHTML = '<legend class="label">Merkez</legend>' + alO.ctr.map(function (c, k) { return '<label class="opt"><input type="radio" name="ax-ac" value="' + k + '"><span><b>' + c + '</b></span></label>'; }).join('');
    });
    $$('ax-al-c').addEventListener('change', function () { $$('ax-al-go2').disabled = false; });
    $$('ax-alf2').addEventListener('submit', function (e) { e.preventDefault(); var i = $$('ax-al-c').querySelector('input:checked'); if (i) alEnter(alO, alO.ctr[+i.value]); });
    $$('ax-al-back').addEventListener('click', function () { $$('ax-al-1').hidden = false; $$('ax-al-2').hidden = true; });
    $$('ax-al-ask').addEventListener('click', function () { toast('Stüdyoya haber verildi'); });
    function done(email) {
      var a = ACC[email]; CUR = email; FAIL[email] = 0; MFAF = 0; PEND = null; secAdd('Giriş', 'Chrome, Windows'); $$('ax-lp').value = '';
      if (a.setup) { KS = 1; go('a-kurulum'); toast('Hesabın hazır, stüdyonu kuralım'); return; }
      if (a.orgs && a.orgs.length !== 1) { alShow(); return; }
      toast('Hoş geldin, ' + a.n.split(' ')[0]); SHARED.roleTo(a.role);
    }
    /* Giriş */
    $$('ax-lf').addEventListener('submit', function (e) {
      e.preventDefault(); var em = $$('ax-le').value.trim().toLowerCase(), pw = $$('ax-lp').value; msg('ax-lerr', ''); msg('ax-le-h', ''); msg('ax-lp-h', '');
      var bad = false; if (!mailOk(em)) { msg('ax-le-h', 'Geçerli bir e-posta yaz.'); bad = true; } if (!pw) { msg('ax-lp-h', 'Parolanı yaz.'); bad = true; } if (bad) return;
      if ((FAIL[em] || 0) >= 5) { msg('ax-lerr', 'Çok fazla hatalı deneme. 15 dakika sonra tekrar dene ya da parolanı sıfırla.'); return; }
      var a = ACC[em]; if (!a || a.pw !== pw) { FAIL[em] = (FAIL[em] || 0) + 1; msg('ax-lerr', 'E-posta ya da parola hatalı.'); $$('ax-lp').select(); return; }
      if (!a.ver) { VMAIL = em; go('a-dogrula'); return; }
      if (a.mfa) { PEND = em; MFAF = 0; go('a-mfa'); return; }
      done(em);
    });
    $$('ax-goog').addEventListener('click', function () { toast('Google ile giriş önizlemede yok. Hesap bağlıysa buradan devam eder.'); });
    /* Kayıt */
    $$('ax-sp').addEventListener('input', function () { rules('ax-sp', 'ax-sr'); });
    $$('ax-sf').addEventListener('submit', function (e) {
      e.preventDefault(); var n = $$('ax-sn').value.trim(), em = $$('ax-se').value.trim().toLowerCase(), bad = false;
      msg('ax-sn-h', n.indexOf(' ') < 1 ? 'Adını ve soyadını yaz.' : ''); msg('ax-se-h', mailOk(em) ? '' : 'Geçerli bir e-posta yaz.'); msg('ax-sc-h', $$('ax-sc').checked ? '' : 'Devam etmek için onay gerekli.');
      if (n.indexOf(' ') < 1 || !mailOk(em) || !$$('ax-sc').checked || !rules('ax-sp', 'ax-sr')) { if (!rules('ax-sp', 'ax-sr')) $$('ax-sp').focus(); return; }
      if (!ACC[em]) ACC[em] = { pw: $$('ax-sp').value, role: 'admin', n: n, ver: false, mfa: false, setup: true };
      VMAIL = em; $$('ax-sp').value = ''; go('a-dogrula');
    });
    /* E-posta doğrulama (hesap var olsa da olmasa da aynı sonuç) */
    var tm = null;
    function vState() {
      clearInterval(tm); $$('ax-v1').hidden = false; $$('ax-v2').hidden = true; $$('ax-v-p').textContent = (VMAIL || 'yeni@ornek.test') + ' adresine doğrulama bağlantısı gönderdik. Gelmediyse istenmeyenler klasörüne de bak.';
      var left = 20; $$('ax-vre').disabled = true; $$('ax-vst').textContent = 'Yeniden göndermek için ' + left + ' sn bekle.';
      tm = setInterval(function () { left--; if (left <= 0) { clearInterval(tm); $$('ax-vre').disabled = false; $$('ax-vst').textContent = ''; } else $$('ax-vst').textContent = 'Yeniden göndermek için ' + left + ' sn bekle.'; }, 1000);
    }
    $$('ax-vre').addEventListener('click', function () { toast('Doğrulama bağlantısı yeniden gönderildi'); vState(); });
    $$('ax-vopen').addEventListener('click', function () { var a = ACC[VMAIL]; if (a) a.ver = true; clearInterval(tm); $$('ax-v1').hidden = true; $$('ax-v2').hidden = false; });
    /* Parola kurtarma */
    $$('ax-pf').addEventListener('submit', function (e) {
      e.preventDefault(); var em = $$('ax-pe').value.trim().toLowerCase(); if (!mailOk(em)) { msg('ax-pe-h', 'Geçerli bir e-posta yaz.'); return; } msg('ax-pe-h', '');
      RESET = ACC[em] ? em : null; $$('ax-p1').hidden = true; $$('ax-p2').hidden = false; $$('ax-p2-p').textContent = em + ' kayıtlıysa sıfırlama bağlantısı gönderdik. Bağlantı 30 dakika geçerlidir.';
    });
    $$('ax-popen').addEventListener('click', function () { if (!RESET) { toast('Bu adres kayıtlı değil, e-posta gitmedi (önizleme)'); return; } go('a-yeni-parola'); });
    $$('ax-np').addEventListener('input', function () { rules('ax-np', 'ax-nr'); });
    $$('ax-nf').addEventListener('submit', function (e) {
      e.preventDefault(); var ok = rules('ax-np', 'ax-nr'), same = $$('ax-np').value === $$('ax-np2').value; msg('ax-np2-h', same ? '' : 'Parolalar aynı olmalı.'); if (!ok || !same || !RESET) return;
      ACC[RESET].pw = $$('ax-np').value; FAIL[RESET] = 0; CUR = RESET; secAdd('Parola sıfırlandı', 'Chrome, Windows'); $$('ax-np').value = $$('ax-np2').value = ''; flash = 'Parolan güncellendi, diğer oturumlar kapatıldı. Yeni parolayla giriş yap.'; RESET = null; go('a-giris');
    });
    /* İki adımlı doğrulama (giriş) */
    var rcMode = false;
    $$('ax-mrc').addEventListener('click', function () { rcMode = !rcMode; $$('ax-mc').value = ''; $$('ax-mc').maxLength = rcMode ? 9 : 6; $$('ax-mc-l').textContent = rcMode ? 'Kurtarma kodu' : 'Doğrulama kodu'; $$('ax-mrc').textContent = rcMode ? 'Uygulama kodu kullan' : 'Kurtarma kodu kullan'; $$('ax-m-p').textContent = rcMode ? 'Kurtarma kodlarından birini yaz. Her kod bir kez çalışır.' : 'Doğrulama uygulamandaki 6 haneli kodu yaz.'; msg('ax-mc-h', ''); });
    $$('ax-mf').addEventListener('submit', function (e) {
      e.preventDefault(); var v = $$('ax-mc').value.trim().toUpperCase(); if (!PEND) { go('a-giris'); return; }
      var okc = rcMode ? ((RC.indexOf(v) > -1 || v === 'ABCD-1234') && !RCUSED[v]) : v === '123456';
      if (okc) { if (rcMode) { RCUSED[v] = 1; toast('Kurtarma kodu kullanıldı, yenisini oluşturmayı düşün'); } done(PEND); return; }
      MFAF++; if (MFAF >= 5) { PEND = null; flash = 'Çok fazla hatalı kod. Yeniden giriş yap.'; go('a-giris'); return; } msg('ax-mc-h', 'Kod geçersiz ya da süresi doldu.');
    });
    /* Davet kabulü */
    $$('ax-dp').addEventListener('input', function () { rules('ax-dp', 'ax-dr'); });
    $$('ax-df').addEventListener('submit', function (e) {
      e.preventDefault(); var n = $$('ax-dn').value.trim(); msg('ax-dn-h', n.indexOf(' ') < 1 ? 'Adını ve soyadını yaz.' : ''); msg('ax-dc-h', $$('ax-dc').checked ? '' : 'Devam etmek için onay gerekli.');
      if (n.indexOf(' ') < 1 || !$$('ax-dc').checked || !rules('ax-dp', 'ax-dr')) return;
      ACC['elif.kara@ornek.test'].pw = $$('ax-dp').value; $$('ax-dp').value = ''; flash = 'Davet kabul edildi. elif.kara@ornek.test ile giriş yap.'; go('a-giris');
    });
    $$('ax-dnew').addEventListener('click', function () { toast('Stüdyo yöneticisine yeni davet isteği gitti'); });
    $$('ax-back').addEventListener('click', function () { SHARED.roleTo('admin'); });
    SHARED.authRender = function (name) {
      document.querySelectorAll('#authshell .view').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== name; });
      if (name === 'a-giris') { msg('ax-lerr', ''); $$('ax-flash').hidden = !flash; $$('ax-flash').textContent = flash; flash = ''; }
      if (name === 'a-dogrula') vState();
      if (name === 'a-kurulum') { if (!ACC[CUR] || !ACC[CUR].setup) { go('a-giris'); return; } ksShow(); }
      if (name === 'a-parola') { $$('ax-p1').hidden = false; $$('ax-p2').hidden = true; }
      if (name === 'a-mfa') { rcMode = false; $$('ax-mc').value = ''; $$('ax-mc').maxLength = 6; $$('ax-mc-l').textContent = 'Doğrulama kodu'; $$('ax-mrc').textContent = 'Kurtarma kodu kullan'; $$('ax-m-p').textContent = 'Doğrulama uygulamandaki 6 haneli kodu yaz.'; msg('ax-mc-h', ''); if (!PEND) { go('a-giris'); return; } }
      if (name === 'a-yeni-parola' && !RESET) { go('a-parola'); return; }
      swap($$('authshell'));
    };
    /* Çekmece */
    var ax = null, axOp = null;
    function axOpen(o) { ax = o; axOp = document.activeElement; $$('ax-t').textContent = o.t; $$('ax-sub').textContent = o.sub || ''; $$('ax-b').innerHTML = o.body; $$('ax-ok').textContent = o.ok; $$('ax-ok').className = 'btn' + (o.danger ? ' danger' : ''); $$('ax-ok').hidden = !o.ok; $$('ax-cancel').hidden = false; $$('ax-cancel').textContent = o.no || 'Vazgeç'; $$('ax-sheet').hidden = $$('ax-scrim').hidden = false; swap($$('ax-sheet')); if (o.chk) o.chk(); else $$('ax-ok').disabled = false; ($$('ax-sheet').querySelector('input') || $$('ax-ok')).focus(); }
    function axClose() { $$('ax-sheet').hidden = $$('ax-scrim').hidden = true; ax = null; if (axOp && axOp.focus && document.contains(axOp)) axOp.focus(); }
    $$('ax-x').addEventListener('click', axClose); $$('ax-cancel').addEventListener('click', axClose); $$('ax-scrim').addEventListener('click', axClose);
    $$('ax-ok').addEventListener('click', function () { if (!$$('ax-ok').disabled && ax && ax.onOk) ax.onOk(); });
    $$('ax-sheet').addEventListener('input', function () { if (ax && ax.chk) ax.chk(); }); $$('ax-sheet').addEventListener('change', function () { if (ax && ax.chk) ax.chk(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$$('ax-sheet').hidden) axClose(); });
    function fld(id, l, t, ac) { return '<div class="field"><label class="label" for="' + id + '">' + l + '</label><input class="input" id="' + id + '" type="' + (t || 'text') + '"' + (ac ? ' autocomplete="' + ac + '"' : '') + '><span class="hint ax-err" id="' + id + '-h"></span></div>'; }
    function rulesHtml(id) { return '<ul class="ax-rules" id="' + id + '"><li data-r="len">En az 10 karakter</li><li data-r="let">Harf ve rakam içerir</li></ul>'; }
    /* Hesabım: parola */
    $$('ac-pw').addEventListener('click', function () {
      axOpen({ t: 'Parolayı değiştir', sub: 'Değişince diğer cihazlardaki oturumlar kapanır', ok: 'Parolayı değiştir', body: fld('ap-c', 'Mevcut parola', 'password', 'current-password') + fld('ap-n', 'Yeni parola', 'password', 'new-password') + rulesHtml('ap-r') + fld('ap-n2', 'Yeni parola tekrar', 'password', 'new-password'),
        chk: function () { var a = $$('ap-c').value, ok = rules('ap-n', 'ap-r'), same = $$('ap-n').value === $$('ap-n2').value; $$('ap-n2-h').textContent = $$('ap-n2').value && !same ? 'Parolalar aynı olmalı.' : ''; $$('ap-c-h').textContent = ''; $$('ax-ok').disabled = !(a && ok && same); },
        onOk: function () { if ($$('ap-c').value !== ACC[CUR].pw) { $$('ap-c-h').textContent = 'Mevcut parola hatalı.'; return; } ACC[CUR].pw = $$('ap-n').value; document.querySelectorAll('tr[data-sess]').forEach(function (r) { r.remove(); }); axClose(); secAdd('Parola değişti'); toast('Parolan değişti, diğer oturumlar kapatıldı'); } });
    });
    /* Hesabım: iki adımlı doğrulama */
    function mfaRender() { var on = ACC[CUR].mfa; $$('ac-mfa-b').textContent = on ? 'Açık' : 'Kapalı'; $$('ac-mfa-b').className = 'badge ' + (on ? 'ok' : 'soft'); $$('ac-mfa').textContent = on ? 'Kapat' : 'Kur'; }
    function qr() { var s = '', i, j; for (i = 0; i < 17; i++) for (j = 0; j < 17; j++) { var f = (i < 5 && j < 5) || (i < 5 && j > 11) || (i > 11 && j < 5); if (f ? (i % 4 === 0 || j % 4 === 0 || (i === 2 && j % 4 === 2) || (i % 4 === 2 && j === 2)) : ((i * 7 + j * 13 + i * j) % 5 < 2)) s += '<rect x="' + j + '" y="' + i + '" width="1" height="1"/>'; } return '<svg class="ax-qr" viewBox="0 0 17 17" role="img" aria-label="Kurulum için QR kodu (önizlemede örnek)" fill="#111">' + s + '</svg>'; }
    $$('ac-mfa').addEventListener('click', function () {
      if (ACC[CUR].mfa) { axOpen({ t: 'İki adımı kapat', sub: 'Hesabın yalnız parolayla korunur', ok: 'İki adımı kapat', danger: true, body: '<p class="note" role="alert"><i data-i="lock"></i><span>Kapatınca girişte kod sorulmaz. Kurtarma kodların geçersiz olur.</span></p>' + fld('am-p', 'Parolanı yaz', 'password', 'current-password'), chk: function () { $$('ax-ok').disabled = !$$('am-p').value; $$('am-p-h').textContent = ''; }, onOk: function () { if ($$('am-p').value !== ACC[CUR].pw) { $$('am-p-h').textContent = 'Parola hatalı.'; return; } ACC[CUR].mfa = false; RC = []; axClose(); mfaRender(); secAdd('İki adım kapatıldı'); toast('İki adımlı doğrulama kapatıldı'); } }); return; }
      var key = 'JBSW Y3DP EHPK 3PXP';
      axOpen({ t: 'İki adımlı doğrulamayı kur', sub: 'Adım 1 / 2 · Uygulamayı bağla', ok: 'Kodu doğrula', body: '<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start">' + qr() + '<div style="flex:1;min-width:10rem"><p class="muted" style="margin:0 0 8px">Doğrulama uygulamasıyla QR kodu tara ya da anahtarı elle gir.</p><code class="tnum" style="display:block;padding:8px;border:1px solid var(--border);border-radius:6px;word-break:break-all">' + key + '</code></div></div><div style="margin-top:16px">' + fld('am-c', 'Uygulamadaki 6 haneli kod', 'text', 'one-time-code') + '</div>',
        chk: function () { $$('am-c-h').textContent = ''; $$('ax-ok').disabled = !/^\d{6}$/.test($$('am-c').value.trim()); },
        onOk: function () { if ($$('am-c').value.trim() !== '123456') { $$('am-c-h').textContent = 'Kod geçersiz. Önizleme kodu 123456.'; return; }
          RC = ['K4M9-2XQ7', 'T8VH-5RZC', 'W3NJ-6BPD', 'Y7GF-1LSA', 'C2QX-9MTE', 'H5RB-4KWN', 'P6DZ-8JVU', 'F1SA-3YGH']; ACC[CUR].mfa = true; mfaRender(); secAdd('İki adım açıldı');
          $$('ax-t').textContent = 'Kurtarma kodların'; $$('ax-sub').textContent = 'Adım 2 / 2 · Telefonunu kaybedersen bu kodlarla girersin'; $$('ax-ok').textContent = 'Bitir'; $$('ax-cancel').hidden = true;
          $$('ax-b').innerHTML = '<div class="ax-codes" id="am-codes">' + RC.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div><div style="display:flex;gap:8px;margin:12px 0"><button type="button" class="btn outline sm" id="am-cp">Kopyala</button></div><label class="opt"><input type="checkbox" id="am-ack"><span><b>Kodları güvenli bir yere kaydettim</b><small>Her kod bir kez çalışır, bu ekran bir daha gösterilmez.</small></span></label>';
          $$('ax-ok').disabled = true; ax.chk = function () { $$('ax-ok').disabled = !$$('am-ack').checked; }; ax.onOk = function () { $$('ax-cancel').hidden = false; axClose(); toast('İki adımlı doğrulama açıldı'); };
          $$('am-cp').onclick = function () { try { navigator.clipboard.writeText(RC.join('\n')).then(function () { toast('Kodlar kopyalandı'); }, function () { toast('Kopyalanamadı, kodları elle yaz'); }); } catch (er) { toast('Kopyalanamadı, kodları elle yaz'); } }; } });
    });
    /* Hesabı sil: yönetici (stüdyo sahibi) engeli */
    $$('ac-del').addEventListener('click', function () {
      axOpen({ t: 'Hesabı sil', sub: 'Önce etkileri görürsün', ok: '', no: 'Kapat', body: '<ul class="aff"><li><span class="row-l"><span>Stüdyo sahipliği</span><b class="tnum">Engel</b></span><span class="ch">Stüdyonun tek sahibisin. Silmek için önce sahipliği başka bir yöneticiye devret ya da stüdyoyu kapat.</span></li><li><span class="row-l"><span>Kişisel bilgilerin</span><b class="tnum">Silinir</b></span><span class="ch">Ad, e-posta, telefon, fotoğraf.</span></li><li><span class="row-l"><span>Yaptığın işlemler</span><b class="tnum">Kalır</b></span><span class="ch">Denetim kayıtlarında "Silinmiş kullanıcı" olarak görünür.</span></li></ul><p class="note" role="note"><i data-i="lock"></i><span>Sahiplik devri ve stüdyo kapatma Ayarlar > Ekip ve Faz C kapsamındadır.</span></p>' });
    });
    /* Hesabım: oturumlar, çıkış */
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-kill]'); if (!b) return; var r = b.closest('tr'); secAdd('Oturum kapatıldı: ' + r.getAttribute('data-sess')); r.remove(); toast('Oturum kapatıldı'); });
    function out() { secAdd('Çıkış'); PEND = null; SHARED.roleTo('auth'); }
    $$('ac-out').addEventListener('click', out); $$('mk-out').addEventListener('click', out);
    /* Üye: hesabı sil (account_delete_preview/apply) */
    $$('mk-del').addEventListener('click', function () {
      var s = SHARED.stu().filter(function (x) { return x.n === 'Selin Aksoy'; })[0] || {}, up = (s.rez || []).filter(function (r) { return r.r === 'up'; }).length, debt = s.debt || 0, blocked = debt > 0;
      axOpen({ t: 'Hesabı sil', sub: 'Önce etkileri görürsün', ok: blocked ? '' : 'Hesabı sil', danger: true, no: blocked ? 'Kapat' : 'Vazgeç',
        body: '<ul class="aff">' + (blocked ? '<li><span class="row-l"><span>Açık borç</span><b class="tnum">₺' + debt + '</b></span><span class="ch">Önce stüdyoyla borcunu kapat.</span></li>' : '') + '<li><span class="row-l"><span>Yaklaşan rezervasyon</span><b class="tnum">' + up + '</b></span><span class="ch">' + (up ? 'Hepsi iptal olur, haklar iade edilir.' : 'Yok.') + '</span></li><li><span class="row-l"><span>Kalan hak</span><b class="tnum">' + (s.k === 'c' ? s.av + ' ders' : 'Süreli') + '</b></span><span class="ch">Silinince kullanılamaz, iade edilmez.</span></li><li><span class="row-l"><span>Kişisel bilgilerin</span><b class="tnum">Silinir</b></span><span class="ch">Mali kayıtlar stüdyoda yasal süre boyunca kalır.</span></li></ul>' + (blocked ? '' : '<div style="margin-top:12px">' + fld('ad-t', 'Onaylamak için SİL yaz', 'text') + fld('ad-p', 'Parolan', 'password', 'current-password') + '</div>'),
        chk: function () { if ($$('ad-t')) { $$('ad-t-h').textContent = ''; $$('ad-p-h').textContent = ''; $$('ax-ok').disabled = !($$('ad-t').value.trim().toLocaleUpperCase('tr') === 'SİL' && $$('ad-p').value); } },
        onOk: function () { if ($$('ad-p').value !== ACC['selin.aksoy@ornek.test'].pw) { $$('ad-p-h').textContent = 'Parola hatalı.'; return; } axClose(); SHARED.roleTo('auth'); go('a-silindi'); toast('Hesap silindi (önizlemede kayıt silinmez)'); } });
    });
    mfaRender(); secRender();
  })();

  
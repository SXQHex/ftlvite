/* ---------- Ortak durumlar (yükleme, boş, hata, çakışma, limit, erişim) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    function st(o) { return '<div class="state' + (o.bad ? ' bad' : '') + '" role="' + (o.bad ? 'alert' : 'status') + '"><span class="st-i">' + ic(o.i) + '</span><' + (o.h || 'h2') + '>' + o.t + '</' + (o.h || 'h2') + '><p>' + o.p + '</p>' + (o.code ? '<code>' + o.code + '</code>' : '') + (o.a ? '<div class="st-a">' + o.a + '</div>' : '') + '</div>'; }
    window.__stateShow = function (kind, name, actor) {
      document.querySelectorAll('section.view').forEach(function (v) { v.hidden = true; }); $$('sx-body').parentNode.hidden = false;
      var t = titles[name] || name, o;
      if (kind === '404') o = { i: 'search', t: 'Sayfa bulunamadı', p: '#' + name + ' adresinde bir sayfa yok. Bağlantı eski ya da yanlış olabilir.', a: '<a class="btn" href="#genel-bakis">Genel bakışa dön</a><a class="btn outline" href="#yardim">Yardım</a>' };
      else if (kind === 'plan') o = { i: 'lock', t: t + ' mevcut planında yok', p: SHARED.lockText(actor), a: '<button type="button" class="btn" id="sx-up">Planı yükselt</button><a class="btn outline" href="#genel-bakis">Genel bakışa dön</a>' };
      else if (actor) o = { i: 'lock', t: 'Bu sayfaya erişimi yok', p: actor + ' kişisinin izinlerinde <b>' + t + '</b> sayfası yok. İzinleri Ayarlar > Ekip > İzin matrisinden değiştirebilirsin.', a: '<a class="btn" href="#genel-bakis">Genel bakışa dön</a>' };
      else o = { i: 'lock', t: 'Bu sayfaya erişimin yok', p: 'Eğitmen rolünde <b>' + t + '</b> sayfası yok. Erişim gerekiyorsa stüdyo yöneticisine yaz.', a: '<a class="btn" href="#egt-bugun">Bugünkü derslerime dön</a><a class="btn outline" href="#yardim">Yardım</a>' };
      $$('sx-body').innerHTML = '<div class="card">' + st(o) + '</div>'; swap($$('sx-body'));
      document.getElementById('crumb').textContent = kind === '404' ? 'Sayfa bulunamadı' : kind === 'plan' ? 'Planında yok' : 'Erişim yok'; var up = $$('sx-up'); if (up) up.onclick = function () { SHARED.lockDlg(actor); }; document.querySelectorAll('[data-route]').forEach(function (a) { a.removeAttribute('aria-current'); });
    };
    var sk = '<div style="padding:20px;display:grid;gap:12px"><div class="sk" style="width:40%"></div><div class="sk"></div><div class="sk" style="width:85%"></div><div class="sk" style="width:60%"></div></div>';
    var CAT = [
      ['Yükleniyor', 'Liste ya da kart verisi gelirken. Boş görünüm yerine iskelet; 400 ms altında gösterilmez.', sk, '<button type="button" class="btn outline sm" data-sd="load">Yeniden yükle</button> <button type="button" class="btn outline sm" data-sd="pg-load">Üyeler listesinde dene</button>'],
      ['Boş: henüz kayıt yok', 'İlk kullanım. Ne olduğunu söyler, tek birincil eylem sunar.', st({ i: 'users', h: 'h3', t: 'Henüz üye yok', p: 'İlk üyeni davet et ya da üye listeni CSV ile içe aktar.', a: '<a class="btn sm" href="#uyeler">Üye davet et</a>' }), ''],
      ['Boş: filtre sonucu yok', 'Filtre ya da arama hiçbir şey bulmadığında. Kayıt olmadığını değil, filtrenin dar olduğunu söyler.', st({ i: 'search', h: 'h3', t: 'Bu filtreye uyan kayıt yok', p: 'Filtreleri değiştir ya da temizle.', a: '<button type="button" class="btn outline sm" data-sd="clr">Filtreleri temizle</button>' }), ''],
      ['Hata: sunucu', 'İşlem başarısız ya da veri yüklenemedi. Ne olduğunu, tekrar denenebilir mi ve işlem kimliğini söyler.', st({ i: 'x', h: 'h3', bad: true, t: 'Liste yüklenemedi', p: 'Sunucuya ulaşılamadı. Girdiğin hiçbir şey kaybolmadı.', code: 'İşlem kimliği OP-7F3A-21', a: '<button type="button" class="btn outline sm" data-sd="retry">Tekrar dene</button>' }), '<button type="button" class="btn outline sm" data-sd="pg-err">Üyeler listesinde dene</button>'],
      ['Çevrimdışı', 'Bağlantı kesilince üst çubukta çıkar. Kaydet düğmeleri kapanmaz, hata verirse yukarıdaki durum anlatır.', st({ i: 'zap', h: 'h3', t: 'Bağlantı yok', p: 'Bağlantı gelince değişiklikler tekrar denenebilir. Gerçek kesintide bu çubuk kendiliğinden açılır.', a: '<button type="button" class="btn outline sm" data-sd="off">Çubuğu göster</button>' }), ''],
      ['Sürüm çakışması (409)', 'Başkası aynı kaydı kaydetmişse. Sessizce üzerine yazılmaz; iki değer yan yana gösterilir.', st({ i: 'merge', h: 'h3', t: 'Kayıt başka biri tarafından değiştirildi', p: 'Kaydederken sürüm uyuşmadı. Seçimini sen yaparsın.', a: '<button type="button" class="btn outline sm" data-sd="conf">Çakışmayı aç</button>' }), '<button type="button" class="btn outline sm" data-sd="pg-409">Programda dene: sonraki kayıt çakışsın</button>'],
      ['Plan limiti', 'Plan sınırına ulaşınca eylem kapanır, nedeni ve çıkış yolu yazılır.', st({ i: 'package', h: 'h3', t: 'Aktif üye limiti doldu', p: 'Stüdyo planında 250 aktif üye var, şu an 250 / 250. Üyeleri pasifleştir ya da planı yükselt.', a: '<button type="button" class="btn sm" data-sd="plan">Limiti doldur (demo)</button><a class="btn outline sm" href="#uyeler">Üyelere git</a>' }), ''],
      ['Yetkisiz erişim (403)', 'Rolün sayfayı görmeye yetmiyorsa. Eğitmen rolünde bir yönetim sayfasına gidilince bu çıkar.', st({ i: 'lock', h: 'h3', t: 'Bu sayfaya erişimin yok', p: 'Eğitmen rolünde Finans sayfası yok.', a: '<button type="button" class="btn outline sm" data-sd="403">Eğitmen olarak dene</button>' }), ''],
      ['Kapalı erişim', 'Abonelik sona erince ya da hesap askıdayken. Panel salt okunur, veriler saklanır.', st({ i: 'ban', h: 'h3', t: 'Panel salt okunur', p: 'Aboneliğin sona erdi. Görüntüleyebilir ve dışa aktarabilirsin, değişiklik yapamazsın.', a: '<button type="button" class="btn outline sm" data-sd="ro">Üst çubuğu göster</button>' }), ''],
      ['Sayfa bulunamadı (404)', 'Adres yanlış ya da kayıt silinmişse.', st({ i: 'search', h: 'h3', t: 'Sayfa bulunamadı', p: 'Bağlantı eski ya da yanlış olabilir.', a: '<button type="button" class="btn outline sm" data-sd="404">Gerçek ekranı aç</button>' }), ''],
      ['Onay süresi doldu', 'Önizleme geçerlilik süresini aşınca. Onay verilemez, önizleme yenilenir.', st({ i: 'clock', h: 'h3', t: 'Onay süresi doldu', p: 'Önizleme 15 dk geçerliydi. Kayıtlar değişmiş olabilir, önizlemeyi yenileyip tekrar onayla.', a: '<a class="btn outline sm" href="#denetim">İşlemlere git</a>' }), ''],
      ['Tekrar gönderim: tek sonuç', 'Aynı işlem iki kez gönderilince ikinci kez yapılmaz, ilk sonuç gösterilir.', st({ i: 'check', h: 'h3', t: 'Bu işlem zaten alındı', p: 'Tahsilat 14:21 saatinde kaydedildi. İkinci bir kayıt oluşturulmadı.', a: '<button type="button" class="btn sm" data-sd="dup">Çift gönderim dene</button>' }), '']
    ];
    var holders = {};
    function renderCat() { $$('st-cat').innerHTML = CAT.map(function (c, i) { return '<div class="card"><div class="card-h"><h2>' + c[0] + '</h2><p>' + c[1] + '</p></div><div class="card-c" id="sc' + i + '">' + c[2] + (c[3] ? '<div style="padding:0 20px 16px">' + c[3] + '</div>' : '') + '</div></div>'; }).join(''); swap($$('st-cat')); }
    renderCat();
    var dupAt = 0, dupN = 0;
    function dlgOpen() { $$('st-dlg').hidden = $$('st-scrim').hidden = false; $$('st-load').focus(); }
    function dlgClose() { $$('st-dlg').hidden = $$('st-scrim').hidden = true; }
    $$('st-scrim').addEventListener('click', dlgClose); $$('st-load').addEventListener('click', function () { dlgClose(); toast('Son sürüm yüklendi, farkı gözden geçir'); }); $$('st-over').addEventListener('click', function () { dlgClose(); toast('Değişikliğin kaydedildi, öncekinin üzerine yazıldı'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$$('st-dlg').hidden) dlgClose(); });
    $$('st-cat').addEventListener('click', function (e) {
      var b = e.target.closest('[data-sd]'); if (!b) return; var k = b.getAttribute('data-sd'), card = b.closest('.card-c'), orig = card.innerHTML;
      if (k === 'load') { card.innerHTML = sk; setTimeout(function () { card.innerHTML = '<div style="padding:20px"><b style="font-weight:500">Yüklendi</b><p class="muted" style="margin:4px 0 0">3 satır geldi.</p></div>'; setTimeout(function () { card.innerHTML = sk + '<div style="padding:0 20px 16px"><button type="button" class="btn outline sm" data-sd="load">Yeniden yükle</button></div>'; }, 1400); }, 1300); }
      if (k === 'clr') toast('Filtreler temizlendi');
      if (k === 'retry') { card.innerHTML = sk; setTimeout(function () { card.innerHTML = '<div style="padding:20px"><b style="font-weight:500">Liste yüklendi</b><p class="muted" style="margin:4px 0 0">İkinci denemede başarılı oldu.</p></div>'; setTimeout(function () { card.innerHTML = orig; swap(card); }, 1600); }, 1000); }
      if (k === 'off') { $$('off-bar').hidden = false; setTimeout(function () { $$('off-bar').hidden = true; }, 3500); }
      if (k === 'conf') dlgOpen();
      if (k === 'plan') { var gh = SHARED.memGhost(); SHARED.planGhost(gh ? 0 : SHARED.memLimit() - SHARED.stu().filter(function (x) { return x.on; }).length); b.textContent = gh ? 'Limiti doldur (demo)' : 'Limiti boşalt (demo)'; toast(gh ? 'Demo kaydı kaldırıldı' : 'Demo: aktif üye ' + SHARED.memActive() + ' / ' + SHARED.memLimit()); }
      if (k === '403') { SHARED.roleTo('egt'); location.hash = '#finans'; }
      if (k === 'ro') { $$('ro-bar').hidden = false; document.body.setAttribute('data-ro', '1'); toast('Panel salt okunur, değişiklik düğmeleri kapandı'); }
      if (k === 'pg-load' || k === 'pg-err') { SHARED.simLoad = k === 'pg-load' ? 'load' : 'err'; toast('Üyeler sayfasına geçiliyor'); location.hash = '#uyeler'; }
      if (k === 'pg-409') { SHARED.next409 = true; toast('Program sayfasında değiştirip Kaydet de, sonraki kayıt çakışır'); location.hash = '#program'; }
      if (k === '404') location.hash = '#bu-sayfa-yok';
      if (k === 'dup') { var now = Date.now(); dupN++; if (now - dupAt < 2000) { toast('Bu işlem zaten alındı, ikinci kayıt oluşturulmadı'); } else { toast('Tahsilat kaydedildi'); } dupAt = now; }
    });
    $$('ro-off').addEventListener('click', function () { $$('ro-bar').hidden = true; document.body.removeAttribute('data-ro'); });
    function memFill() { SHARED.simLoad = ''; if (SHARED.refreshMembers) SHARED.refreshMembers(); }
    function memSk() { $$('st-body').innerHTML = '<tr><td colspan="9" style="padding:0">' + sk + '</td></tr>'; }
    function memErr() { $$('st-body').innerHTML = '<tr><td colspan="9"><div style="padding:28px 16px;text-align:center"><b style="font-weight:500">Liste yüklenemedi</b><p class="muted" style="margin:6px 0 2px">Sunucuya ulaşılamadı. Girdiğin hiçbir şey kaybolmadı.</p><p class="muted tnum" style="margin:0 0 12px;font-size:12px">İşlem kimliği OP-7F3A-21</p><button type="button" class="btn outline sm" id="st-retry">Tekrar dene</button></div></td></tr>'; $$('st-retry').onclick = function () { memSk(); setTimeout(function () { memFill(); toast('Liste ikinci denemede yüklendi'); }, 900); }; }
    window.addEventListener('hashchange', function () { if (location.hash !== '#uyeler' || !SHARED.simLoad) return; setTimeout(function () { if (SHARED.simLoad === 'load') { memSk(); setTimeout(memFill, 1100); } else { var k = SHARED.simLoad; memErr(); SHARED.simLoad = ''; } }, 0); });
    $$('st-load').addEventListener('click', function () { if (SHARED.onConf) { var f = SHARED.onConf; SHARED.onConf = null; f.load(); } }); $$('st-over').addEventListener('click', function () { if (SHARED.onConf) { var f = SHARED.onConf; SHARED.onConf = null; f.over(); } });
    SHARED.conflict = function (o) { $$('st-dlg').querySelector('.card-h p').textContent = 'Sen düzenlerken ' + o.who + ' aynı kaydı kaydetti (' + o.at + ').'; var li = $$('st-dlg').querySelectorAll('.aff li'); li[0].querySelector('b').textContent = o.mine; li[1].querySelector('.row-l span').textContent = o.who + ' değişikliği'; li[1].querySelector('b').textContent = o.theirs; li[1].querySelector('.ch').textContent = 'Başlangıç saati, ' + o.at; SHARED.onConf = o; dlgOpen(); };
    window.addEventListener('offline', function () { $$('off-bar').hidden = false; }); window.addEventListener('online', function () { $$('off-bar').hidden = true; toast('Bağlantı geri geldi'); });
  })();

  
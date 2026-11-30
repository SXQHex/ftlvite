/* ---------- Organizasyon yaşam döngüsü (C5): sahiplik devri, kapatma, silme. Kurgusal veri ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var root = $$('org-root'); if (!root) return;
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function aud(a, o, d) { if (SHARED.audit) SHARED.audit('Organizasyon', a, o, 'ok', d || ''); }
    var SUSP = null, ORG = 'Ritim Dans Stüdyosu', OWNER = 'Ayşe Y.', ACT = 'Ayşe Y.', TR = null, CLOSED = null, DEL = null, EXP = null, VAL = null, FRESH = false;
    var STEPS = ['Üyeler ve kişi kayıtları', 'Finans ve ödeme kayıtları', 'Takvim ve rezervasyonlar', 'Yüklenen dosyalar', 'Abonelik ve fatura'];
    function biz() { return SHARED.planHas && SHARED.planHas('multicenter'); }
    function team() { return (SHARED.teamNames ? SHARED.teamNames() : ['Ayşe Y.', 'Mehmet K.']); }
    function form(t, body, val, ok, fn, danger) { VAL = val; SHARED.dlg({ t: t, b: body, ok: ok, dis: true, danger: danger, fn: function () { VAL = null; fn(); } }); }
    function chk() { if (VAL && $$('tm-dok') && $$('org-q')) $$('tm-dok').disabled = !VAL(); }
    $$('tm-dlg').addEventListener('input', chk); $$('tm-dlg').addEventListener('change', chk);
    function deny(t, b) { SHARED.dlg({ t: t, b: '<p class="muted">' + b + '</p>' }); }
    function bar() {
      var b = $$('org-bar'); if (!b) { document.body.insertAdjacentHTML('beforeend', '<div id="org-bar" class="pvbar" role="status" hidden style="position:sticky;top:0;z-index:30"><span id="org-bar-t"></span></div>'); b = $$('org-bar'); }
      document.body.classList.toggle('org-closed', !!(CLOSED || DEL || SUSP)); b.hidden = !CLOSED && !DEL && !SUSP; $$('org-bar-t').textContent = SUSP ? 'Organizasyon platform tarafından askıya alındı. Gerekçe: ' + SUSP.why + '. Veriler korunuyor, yeni işlemler kapalı. Yeniden açmak için destek ekibiyle iletişime geç.' : DEL ? (DEL.st === 'done' ? 'Organizasyon silindi.' : 'Organizasyon siliniyor. Yeni kayıt ve değişiklik kapalı.') : CLOSED ? 'Organizasyon kapalı. Veriler korunuyor, yeni rezervasyon, satış ve davet kapalı. Yeniden açma: Ayarlar > Organizasyon.' : '';
    }
    function sel() { return '<select class="select" id="org-a" aria-label="İşlemi yapan kişi" style="width:12rem;height:32px">' + team().map(function (n) { return '<option' + (n === ACT ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select>'; }
    function imp() {
      var items = [], open = SHARED.settleOpen ? SHARED.settleOpen() : 0;
      items.push(['Yaklaşan seanslar', '14 seans', 'Rezervasyon alınmaz, üyelere iptal bildirimi gider.']);
      items.push(['Bekleyen talepler', '3 talep', 'Gelen kutusunda cevapsız kalır.']);
      items.push(['Abonelik', SHARED.planUI ? 'Yenileme durur' : '', 'Dönem sonuna kadar plan geçerli, yenilenmez. Ücret iadesi yapılmaz.']);
      if (biz()) { items.push(['Merkezler', SHARED.centers().filter(function (c) { return c.on; }).length + ' merkez', 'Tüm merkezler birlikte kapanır. Tek merkez kapatmak için Merkezler sayfasını kullan.']); items.push(['Merkezler arası hesaplaşma', open + ' açık kayıt', open ? 'Açık hareket ve bekleyen talepler kapanmadan kapatılamaz.' : 'Açık kayıt yok.']); }
      return { items: items, block: biz() && open > 0 };
    }
    function R() {
      var h = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="muted" style="font-size:13px">İşlemi yapan</span>' + sel() + '<span class="status">' + (ACT === OWNER ? 'Sahip' : 'Yönetici') + '</span></div>';
      /* sahiplik */
      h += '<div class="card"><div class="card-h"><h2>Sahiplik</h2><p>Organizasyonun tek bir Sahibi vardır. Sahip abonelik, kapatma ve silme kararlarını verir.</p></div><div class="card-c"><ul class="aff"><li><span class="row-l"><span>Şu anki Sahip</span><b>' + esc(OWNER) + '</b></span></li>' +
        (TR ? '<li><span class="row-l"><span>Bekleyen devir</span><b>' + esc(TR.to) + '</b></span><span class="ch">' + esc(TR.by) + ' gönderdi, kabul bekleniyor. Süre: 7 gün (11 Kas). Kabul edilene kadar yetki sende kalır.</span></li>' : '') + '</ul><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' +
        (TR ? '<button type="button" class="btn outline sm" id="org-tx">Devri geri çek</button><button type="button" class="btn ghost sm" id="org-ta">Alıcı kabul etti (demo)</button>' : '<button type="button" class="btn outline sm" id="org-tn">Sahipliği devret</button>') + '</div></div></div>';
      /* kapat */
      var I = imp();
      h += '<div class="card"><div class="card-h"><h2>' + (CLOSED ? 'Organizasyon kapalı' : 'Organizasyonu kapat') + '</h2><p>' + (CLOSED ? CLOSED.at + ' tarihinde ' + esc(CLOSED.by) + ' kapattı. Gerekçe: ' + esc(CLOSED.why) + '. Veriler saklanıyor, yeniden açılabilir.' : 'Kapatma geri alınabilir. Veriler silinmez, yeni işlem durur.') + '</p></div><div class="card-c">';
      if (!CLOSED) h += '<ul class="aff">' + I.items.map(function (i) { return '<li><span class="row-l"><span>' + i[0] + '</span><b class="tnum">' + i[1] + '</b></span><span class="ch">' + i[2] + '</span></li>'; }).join('') + '</ul>' + (I.block ? '<p class="mg-warn" id="org-cb"><i data-i="ban"></i><span>Merkezler arası açık hesaplaşma var. Merkezler > Hesaplaşma sekmesinde kapat, sonra organizasyonu kapat.</span></p>' : '') + '<div style="margin-top:12px"><button type="button" class="btn outline" id="org-cl"' + ((DEL || SUSP) ? ' disabled' : '') + '>Kapatmayı önizle</button></div>';
      else h += '<ul class="aff"><li><span class="row-l"><span>Yeniden açma koşulu</span><b>Aktif abonelik</b></span><span class="ch">Abonelik dönemi bitmişse yeniden açarken ödeme bildirimi gerekir. Kapalı kalma süresi: en fazla 90 gün, sonra silme planlanır.</span></li></ul><div style="margin-top:12px"><button type="button" class="btn" id="org-ro"' + (DEL ? ' disabled' : '') + '>Yeniden aç</button></div>';
      h += '</div></div>';
      /* sil */
      h += '<div class="card"><div class="card-h"><h2>Organizasyonu sil</h2><p>Kalıcıdır, geri alınamaz. Önce verini dışa aktar. Silme için yakın zamanda parola doğrulaması gerekir.</p></div><div class="card-c">';
      if (!DEL) {
        h += '<ul class="aff"><li><span class="row-l"><span>Dışa aktarma</span><b>' + (EXP ? 'Hazır' : 'Hazırlanmadı') + '</b></span><span class="ch">' + (EXP ? '<a href="#" id="org-ex-l" class="link">ritim-export-2026-11-04.zip</a> bağlantısı 7 gün geçerli. Bağlantıyı bilen indirir, paylaşma.' : 'Üye, finans ve takvim kayıtları CSV olarak hazırlanır.') + '</span></li></ul><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn outline sm" id="org-ep">' + (EXP ? 'Yeniden hazırla' : 'Dışa aktarma hazırla') + '</button><button type="button" class="btn danger" id="org-dl">Silmeyi önizle</button></div>';
      } else {
        var lab = { running: ['', 'Devam ediyor'], partial: ['bad', 'Kısmen tamamlandı'], retry: ['soft', 'Yeniden deneme bekliyor'], done: ['soft', 'Tamamlandı'] }[DEL.st];
        h += '<p style="margin:0 0 8px"><span class="badge ' + lab[0] + '">' + lab[1] + '</span> <span class="muted" style="font-size:13px">' + (DEL.st === 'done' ? 'Tüm adımlar bitti, organizasyon silindi.' : 'Bu durum tamamlandı sayılmaz. Veriler tamamen silinmedi.') + '</span></p><ul class="aff">' + STEPS.map(function (s, i) { var st = DEL.s[i]; return '<li><span class="row-l"><span>' + s + '</span><b>' + { ok: 'Silindi', fail: 'Hata', wait: 'Sırada', retry: 'Yeniden denenecek' }[st] + '</b></span></li>'; }).join('') + '</ul><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' + (DEL.st === 'partial' ? '<button type="button" class="btn outline sm" id="org-rt">Yeniden dene</button>' : '') + (DEL.st === 'retry' ? '<button type="button" class="btn ghost sm" id="org-rs">Deneme zamanı geldi (demo)</button>' : '') + (DEL.st === 'done' ? '<button type="button" class="btn ghost sm" id="org-rr">Demoyu sıfırla</button>' : '') + '</div>';
      }
      h += '</div></div><div class="card"><div class="card-h"><h2>Platform operatörü</h2><p>SaaS operatör ekibinin konsolu müşteri ekranı değildir.</p></div><div class="card-c"><button type="button" class="btn outline sm" id="org-op">Konsol önizlemesini aç</button></div></div>';
      root.innerHTML = h; if (window.swapIcons) window.swapIcons(root); else if (typeof swap === 'function') swap(root); bar();
    }
    function fresh(ok) { /* taze yetki: parola */
      if (FRESH) { ok(); return; }
      form('Parolanı doğrula', '<input type="hidden" id="org-q"><p class="muted">Bu işlem için yakın zamanda doğrulama gerekir. Doğrulama 10 dakika geçerli.</p><div class="field"><label class="label" for="org-pw">Parola</label><input class="input" id="org-pw" type="password" autocomplete="off"></div>', function () { return $$('org-pw').value.length >= 6; }, 'Doğrula', function () { FRESH = true; ok(); });
    }
    SHARED.orgSusp = function (v) { SUSP = v; if (root) R(); };
    function ownerOnly(what) { if (ACT !== OWNER) { deny('Yetkin yok', esc(ACT) + ' Sahip değil. ' + what + ' yalnızca Sahip yapar. Organizasyon yöneticisi olmak yetmez.'); return false; } return true; }
    root.addEventListener('change', function (e) { if (e.target.id === 'org-a') { ACT = e.target.value; R(); } });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var id = b.id;
      if (id === 'org-tn') { if (!ownerOnly('Sahipliği devretmeyi')) return; var c = team().filter(function (n) { return n !== OWNER; });
        fresh(function () { form('Sahipliği devret', '<input type="hidden" id="org-q"><p class="muted">Alıcı kabul edene kadar Sahip sensin. Kabulden sonra sen Yönetici olursun, abonelik ve silme yetkisi alıcıya geçer.</p><div class="field"><label class="label" for="org-to">Yeni Sahip</label><select class="select" id="org-to"><option value="">Seç</option>' + c.map(function (n) { return '<option>' + esc(n) + '</option>'; }).join('') + '</select></div><div class="field"><label class="label" for="org-nm">Onay için organizasyon adını yaz</label><input class="input" id="org-nm" autocomplete="off" placeholder="' + esc(ORG) + '"></div>', function () { return !!$$('org-to').value && $$('org-nm').value.trim() === ORG; }, 'Devri gönder', function () { TR = { to: $$('org-to').value, by: ACT }; aud('Sahiplik devri gönderildi', ORG, ACT + ' → ' + TR.to); toast('Devir gönderildi, ' + TR.to + ' kabul etmeli'); R(); }); }); }
      else if (id === 'org-tx') { if (!ownerOnly('Devri geri çekmeyi')) return; TR = null; aud('Sahiplik devri geri çekildi', ORG, ACT); toast('Devir geri çekildi'); R(); }
      else if (id === 'org-ta') { var o = OWNER; OWNER = TR.to; if (SHARED.ownerSet) SHARED.ownerSet(OWNER); aud('Sahiplik devredildi', ORG, o + ' → ' + OWNER); toast(OWNER + ' artık Sahip. ' + o + ' Yönetici'); ACT = OWNER; TR = null; FRESH = false; R(); }
      else if (id === 'org-cl') { if (!ownerOnly('Organizasyonu kapatmayı')) return; var I = imp(); if (I.block) { R(); return; }
        form('Organizasyon kapatılsın mı?', '<input type="hidden" id="org-q"><ul class="aff">' + I.items.map(function (i) { return '<li><span class="row-l"><span>' + i[0] + '</span><b>' + i[1] + '</b></span></li>'; }).join('') + '</ul><div class="field"><label class="label" for="org-w">Gerekçe<span class="hint">Zorunlu</span></label><input class="input" id="org-w" autocomplete="off"></div><div class="field"><label class="label" for="org-nm">Onay için organizasyon adını yaz</label><input class="input" id="org-nm" autocomplete="off" placeholder="' + esc(ORG) + '"></div>', function () { return !!$$('org-w').value.trim() && $$('org-nm').value.trim() === ORG; }, 'Kapat', function () { CLOSED = { by: ACT, at: '4 Kas', why: $$('org-w').value.trim() }; aud('Organizasyon kapatıldı', ORG, CLOSED.why); toast('Organizasyon kapatıldı'); R(); }, true); }
      else if (id === 'org-ro') { if (!ownerOnly('Yeniden açmayı')) return; SHARED.dlg({ t: 'Organizasyon yeniden açılsın mı?', b: '<p class="muted">Rezervasyon, satış ve davetler yeniden açılır. İptal edilen seanslar geri gelmez.</p>', ok: 'Yeniden aç', fn: function () { CLOSED = null; aud('Organizasyon yeniden açıldı', ORG, ACT); toast('Organizasyon yeniden açıldı'); R(); } }); }
      else if (id === 'org-ep') { b.disabled = true; b.textContent = 'Hazırlanıyor…'; setTimeout(function () { EXP = true; aud('Dışa aktarma hazırlandı', ORG, ''); toast('Dışa aktarma hazır'); R(); }, 600); }
      else if (id === 'org-dl') { if (!ownerOnly('Silmeyi')) return; if (!EXP) { deny('Önce dışa aktar', 'Silmeden önce verinin dışa aktarması hazır olmalı. Silinen veri geri getirilemez.'); return; } if (!CLOSED) { deny('Önce kapat', 'Silme, kapalı organizasyonda başlar. Önce organizasyonu kapat.'); return; }
        fresh(function () { form('Organizasyon kalıcı silinsin mi?', '<input type="hidden" id="org-q"><p class="mg-warn"><i data-i="ban"></i><span>Geri alınamaz. ' + STEPS.length + ' adımda silinir, bir adım hata verirse durum tamamlandı sayılmaz.</span></p><ul class="aff"><li><span class="row-l"><span>Üye</span><b class="tnum">' + (SHARED.orgActive ? SHARED.orgActive() : 0) + ' aktif</b></span></li><li><span class="row-l"><span>Dışa aktarma</span><b>Hazır</b></span></li></ul><div class="field"><label class="label" for="org-nm">Onay için organizasyon adını yaz</label><input class="input" id="org-nm" autocomplete="off" placeholder="' + esc(ORG) + '"></div>', function () { return $$('org-nm').value.trim() === ORG; }, 'Kalıcı sil', function () { DEL = { st: 'running', s: ['wait', 'wait', 'wait', 'wait', 'wait'] }; R(); var n = 0, t = setInterval(function () { if (n < 3) { DEL.s[n++] = 'ok'; R(); } else { clearInterval(t); DEL.s[3] = 'fail'; DEL.st = 'partial'; aud('Silme kısmen tamamlandı', ORG, '4. adım hata'); toast('Silme kısmen tamamlandı'); R(); } }, 350); }, true); }); }
      else if (id === 'org-rt') { DEL.s[3] = 'retry'; DEL.st = 'retry'; toast('Yeniden deneme sıraya alındı'); R(); }
      else if (id === 'org-rs') { DEL.s[3] = 'ok'; DEL.s[4] = 'ok'; DEL.st = 'done'; aud('Organizasyon silindi', ORG, ''); toast('Organizasyon silindi'); R(); }
      else if (id === 'org-op') { location.hash = '#o-organizasyonlar'; }
      else if (id === 'org-rr') { DEL = null; CLOSED = null; EXP = null; OWNER = 'Ayşe Y.'; ACT = OWNER; FRESH = false; R(); }
    });
    var pt = document.querySelector('[data-stab="org"]'); if (pt) pt.addEventListener('click', R);
    R();
  })();

  
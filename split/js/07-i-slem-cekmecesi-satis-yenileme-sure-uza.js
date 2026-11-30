/* ---------- İşlem çekmecesi: satış, yenileme, süre uzatma, hak düzeltme, negatif limit, tahsilat ---------- */
  var sh3 = $('sheet3'), sc3 = $('sheet3-scrim'), op3 = null, mode = '', PK = [
    { id: 'p8', n: '8 derslik paket', p: 1200, c: 8, days: 90, d: '3 ay geçerli' },
    { id: 'p12', n: '12 derslik paket', p: 1800, c: 12, days: 90, d: '3 ay geçerli' },
    { id: 'pt', n: 'Aylık sınırsız', p: 1500, c: 0, days: 30, d: '30 gün, ders sayısı sınırsız' }
  ], MN = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'], TODAY_ISO = '2026-11-04';
  function fmt(dt) { return dt.getDate() + ' ' + MN[dt.getMonth()] + ' ' + dt.getFullYear(); }
  function short(dt) { return dt.getDate() + ' ' + MN[dt.getMonth()]; }
  function pEnd(str) {
    var m = /(\d{1,2})\s+([^\s\d]+)\s*$/.exec(str || ''); if (!m) return null;
    var mi = MN.indexOf(m[2].slice(0, 3)); if (mi < 0) return null;
    return new Date(mi <= 4 ? 2027 : 2026, mi, +m[1]);
  }
  function addDays(dt, n) { var d = new Date(dt); d.setDate(d.getDate() + n); return d; }
  function pkOf(s) { return PK.filter(function (p) { return p.n === s.pkg; })[0] || PK[0]; }
  function escH(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function pI(x) { return new Date(x + 'T00:00:00'); }
  function dI(dt) { return dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2) + '-' + ('0' + dt.getDate()).slice(-2); }
  function fdI(x) { return short(pI(x)); }
  function fzState(s) { return !s.fz ? '' : s.fz.from <= TODAY_ISO ? 'active' : 'plan'; }
  function upRez(s) { return s.rez.filter(function (r) { return r.r === 'up'; }); }
  function rezIn(s, a, b) { return upRez(s).filter(function (r) { var m = /(\d{1,2})\s+Kas/.exec(r.d); if (!m) return false; var x = '2026-11-' + ('0' + m[1]).slice(-2); return x >= a && x <= b; }); }
  function unusedOf(s) {
    var cp = pkOf(s);
    if (s.k === 'c') return { v: Math.round(s.av * (cp.p / (cp.c || 1))), t: s.av + ' kullanılabilir ders × ' + TL(Math.round(cp.p / (cp.c || 1))) };
    var en = pEnd(s.until), n = en ? Math.max(0, Math.round((en - pI(TODAY_ISO)) / 864e5)) : 0;
    return { v: Math.round(cp.p * Math.min(n, 30) / 30), t: n + ' gün kalan süre' };
  }
  SHARED.frozen = function (name) { var m = stu.filter(function (x) { return x.n === name; })[0]; return m && fzState(m) === 'active' ? m.fz : null; };
  function negOf(s) { if (!s.neg) { var k = pkOf(s); s.neg = { lim: 0, used: 0, unit: (SHARED.pkgNv && SHARED.pkgNv(s.pkg)) || Math.round(k.p / (k.c || 1)) }; } return s.neg; }
  function frzRule(s) { return SHARED.pkgFreeze ? SHARED.pkgFreeze(s.pkg) : { on: true, max: 30 }; }
  function ledgerOf(s) {
    if (!s.led) { s.led = [{ d: (s.per || '').split(' - ')[0], t: 'Paket tahsisi: ' + s.pkg, n: '+' + s.tot }]; if (s.cn > 0) s.led.unshift({ d: 'Toplam', t: 'Yoklaması kapanan dersler', n: '-' + s.cn }); }
    return s.led;
  }
  function negCard(s) {
    if (s.k !== 'c' || s.term) return ''; var n = negOf(s);
    return '<div class="pn-h"><h2>Negatif limit</h2>' + (s.on ? '<button type="button" class="btn ghost sm" data-act="neg">Düzenle</button>' : '') + '</div><div class="pn-b"><div class="ent-n tnum"><span><b>' + n.lim + '</b> ders limit' + (n.lim ? '' : ', kapalı') + '</span><span><b>' + n.used + '</b> kullanıldı</span><span><b>' + TL(n.unit) + '</b> ders değeri</span></div></div>';
  }
  function ledgerCard(s) {
    if (s.k !== 'c') return '';
    return '<div class="pn-h"><h2>Hak hareketleri</h2></div><ul class="lines">' + ledgerOf(s).map(function (x) { return '<li><div><b style="font-weight:500">' + escH(x.t) + '</b><p class="s tnum">' + x.d + '</p></div><span class="tnum">' + x.n + '</span></li>'; }).join('') + '</ul>';
  }
  function effList(rows) { return rows.map(function (r) { return '<li><span class="row-l"><span>' + r[0] + '</span><b class="tnum">' + r[1] + '</b></span>' + (r[2] ? '<span class="ch">' + r[2] + '</span>' : '') + '</li>'; }).join(''); }
  var EFF = '<div><p class="sub">Etki</p><ul class="aff" id="s3-eff"></ul></div><p class="note" id="s3-err" style="color:var(--destructive)" hidden></p>';
  function whyField() { return '<div class="field"><label class="label" for="s3-why">Gerekçe<span class="hint">Zorunlu</span></label><textarea class="input" id="s3-why" rows="2" placeholder="Örn. Telafi dersi"></textarea><span class="hint">Kayıt geçmişe düşer.</span></div>'; }
  function closeS3() { sh3.hidden = true; sc3.hidden = true; if (op3) op3.focus(); }
  function saleBody(m) {
    var s = cur(), cp = pkOf(s);
    return '<fieldset class="scope"><legend class="label">Paket</legend>' + PK.map(function (p) { var chk = m === 'renew' ? p.id === cp.id : p.id === 'p8'; return '<label class="opt"><input type="radio" name="pk" value="' + p.id + '"' + (chk ? ' checked' : '') + '><span><b>' + p.n + '</b><small>' + TL(p.p) + ' · ' + p.d + '</small></span></label>'; }).join('') + '</fieldset>' +
      (m === 'renew' ? '<div class="field"><span class="label">Başlangıç</span><div class="seg" role="group" aria-label="Başlangıç" id="s3-when"><button type="button" aria-pressed="true" data-w="after">Mevcut hakkın bitiminden sonra</button><button type="button" aria-pressed="false" data-w="now">Bugün</button></div></div>'
        : '<div class="field"><label class="label" for="s3-start">Başlangıç<span class="hint">Geçmiş ya da ileri tarih seçebilirsin</span></label><input class="input tnum" id="s3-start" type="date" value="' + TODAY_ISO + '"></div>') +
      '<fieldset class="scope"><legend class="label">Ödeme</legend><label class="opt"><input type="radio" name="pay" value="now" checked><span><b>Şimdi tahsil et</b><small>Tahsilat kaydı oluşturulur</small></span></label><label class="opt"><input type="radio" name="pay" value="debt"><span><b>Borç olarak kaydet</b><small>Tutar açık borca eklenir</small></span></label></fieldset>' + EFF;
  }
  function openS3(m) {
    var s = cur(); mode = m; op3 = document.activeElement; var b = $('s3-body');
    if (s.k === 'c') ledgerOf(s);
    if (m === 'alloc' || m === 'renew') {
      $('s3-title').textContent = m === 'alloc' ? 'Paket / hak tahsis et' : 'Paketi yenile'; $('s3-sub').textContent = m === 'alloc' ? s.n + ' için yeni hak oluştur.' : s.n + ' · mevcut: ' + s.pkg; $('s3-ok').textContent = m === 'alloc' ? 'Tahsis et' : 'Yenile';
      b.innerHTML = saleBody(m);
    } else if (m === 'freeze') {
      $('s3-title').textContent = 'Hakkı dondur'; $('s3-sub').textContent = s.n + ' · ' + s.pkg + ', bitiş ' + (s.k === 't' ? s.until : (s.per || '').split(' - ')[1]); $('s3-ok').textContent = 'Dondur';
      b.innerHTML = '<div class="form-grid two-col"><div class="field"><label class="label" for="s3-f1">Başlangıç</label><input class="input tnum" id="s3-f1" type="date" min="' + TODAY_ISO + '" value="' + TODAY_ISO + '"></div><div class="field"><label class="label" for="s3-f2">Bitiş<span class="hint">Dahil</span></label><input class="input tnum" id="s3-f2" type="date" min="' + TODAY_ISO + '" value="' + dI(addDays(pI(TODAY_ISO), 13)) + '"></div></div>' +
        '<fieldset class="scope"><legend class="label">Aralıktaki rezervasyonlar</legend><label class="opt"><input type="radio" name="rz" value="cancel" checked><span><b>İptal et</b><small>Hak iade edilir, üyeye bildirim gider</small></span></label><label class="opt"><input type="radio" name="rz" value="keep"><span><b>Kesin kalsın</b><small>Hak ayrılmış kalır, üye kendisi iptal eder</small></span></label></fieldset>' + whyField() + '<span class="hint">En fazla ' + frzRule(s).max + ' gün (paket kuralı). Dondurma süreyi, dondurulan gün kadar uzatır.</span>' + EFF;
    } else if (m === 'unfreeze') {
      var pl = fzState(s) === 'plan';
      $('s3-title').textContent = pl ? 'Dondurmayı iptal et' : 'Dondurmayı bitir'; $('s3-sub').textContent = s.n + ' · ' + fdI(s.fz.from) + ' - ' + fdI(s.fz.to) + ' (' + s.fz.days + ' gün)'; $('s3-ok').textContent = pl ? 'Dondurmayı iptal et' : 'Dondurmayı bitir';
      b.innerHTML = EFF;
    } else if (m === 'change') {
      $('s3-title').textContent = 'Paketi değiştir'; $('s3-sub').textContent = s.n + ' · mevcut: ' + s.pkg; $('s3-ok').textContent = 'Paketi değiştir';
      b.innerHTML = '<fieldset class="scope"><legend class="label">Yeni paket</legend>' + PK.filter(function (p) { return p.n !== s.pkg; }).map(function (p, i) { return '<label class="opt"><input type="radio" name="pk" value="' + p.id + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + p.n + '</b><small>' + TL(p.p) + ' · ' + p.d + '</small></span></label>'; }).join('') + '</fieldset>' +
        '<fieldset class="scope" id="ch-pay"><legend class="label">Fark ödemesi</legend><label class="opt"><input type="radio" name="pay" value="now" checked><span><b>Şimdi tahsil et</b><small>Tahsilat kaydı oluşturulur</small></span></label><label class="opt"><input type="radio" name="pay" value="debt"><span><b>Borç olarak kaydet</b><small>Tutar açık borca eklenir</small></span></label></fieldset>' + whyField() + EFF;
    } else if (m === 'terminate') {
      $('s3-title').textContent = 'Hakkı sonlandır'; $('s3-sub').textContent = s.n + ' · ' + s.pkg; $('s3-ok').textContent = 'Hakkı sonlandır';
      b.innerHTML = '<fieldset class="scope"><legend class="label">Kalan değer</legend><label class="opt"><input type="radio" name="tv" value="credit" checked><span><b>Alacak olarak yaz</b><small>İade ya da mahsup sonra yapılır</small></span></label><label class="opt"><input type="radio" name="tv" value="void"><span><b>Yazma</b><small>Kalan değer için iade yok</small></span></label></fieldset>' + whyField() +
        '<label class="opt" id="tm-ck-w"><input type="checkbox" id="tm-ck"><span><b>Yaklaşan rezervasyonlar iptal olur</b><small>Bunu onaylıyorum</small></span></label>' + EFF;
    } else if (m === 'collect') {
      $('s3-title').textContent = 'Tahsilat al'; $('s3-sub').textContent = s.n + (s.debt ? ' · açık borç ' + TL(s.debt) : ' · açık borç yok'); $('s3-ok').textContent = 'Tahsilatı kaydet';
      b.innerHTML = '<div class="field"><label class="label" for="s3-amt">Tutar (₺)</label><input class="input tnum" id="s3-amt" inputmode="numeric" value="' + (s.debt || '') + '"></div>' +
        '<div class="field"><span class="label">Yöntem</span><div class="seg" role="group" aria-label="Yöntem" id="s3-m"><button type="button" aria-pressed="true">Nakit</button><button type="button" aria-pressed="false">Kart</button><button type="button" aria-pressed="false">Havale</button></div></div>' +
        '<div class="field"><label class="label" for="s3-note">Not<span class="hint">İsteğe bağlı</span></label><input class="input" id="s3-note"></div>';
    } else if (m === 'extend') {
      $('s3-title').textContent = 'Süreyi uzat'; $('s3-sub').textContent = s.n + ' · ' + s.pkg + ', bitiş ' + (s.k === 't' ? s.until : (s.per || '').split(' - ')[1]); $('s3-ok').textContent = 'Süreyi uzat';
      b.innerHTML = '<div class="field"><label class="label" for="s3-days">Uzatma<span class="hint">gün, en çok 90</span></label><input class="input tnum" id="s3-days" inputmode="numeric" value="14" style="max-width:6rem"></div>' + whyField() + EFF;
    } else if (m === 'neg') {
      var n = negOf(s);
      $('s3-title').textContent = 'Negatif limit'; $('s3-sub').textContent = s.n + ' · hakkı bitince ek rezervasyon izni'; $('s3-ok').textContent = 'Limiti kaydet';
      b.innerHTML = '<div class="form-grid two-col"><div class="field"><label class="label" for="s3-lim">Limit<span class="hint">ders, 0 kapalı</span></label><input class="input tnum" id="s3-lim" inputmode="numeric" value="' + n.lim + '"></div>' +
        '<div class="field"><label class="label" for="s3-unit">Ders değeri<span class="hint">₺</span></label><input class="input tnum" id="s3-unit" inputmode="numeric" value="' + n.unit + '"></div></div>' + whyField() + '<span class="hint">Üst sınırı organizasyon politikası belirler.</span>' + EFF;
    } else {
      $('s3-title').textContent = 'Hakkı düzelt'; $('s3-sub').textContent = s.n + ' · ' + s.pkg + ', şu an ' + s.av + ' hak'; $('s3-ok').textContent = 'Düzeltmeyi kaydet';
      b.innerHTML = '<div class="field"><span class="label">İşlem</span><div class="seg" role="group" aria-label="İşlem" id="s3-m"><button type="button" aria-pressed="true">Hak ekle</button><button type="button" aria-pressed="false">Hak çıkar</button></div></div>' +
        '<div class="field"><label class="label" for="s3-n">Ders sayısı</label><input class="input tnum" id="s3-n" inputmode="numeric" value="1" style="max-width:6rem"></div>' + whyField() + EFF;
    }
    $('s3-ok').className = 'btn' + (m === 'terminate' ? ' danger' : '');
    sh3.hidden = false; sc3.hidden = false;
    if (m === 'collect') $('s3-ok').disabled = false; else upd();
    var f = b.querySelector('input:not([type=radio]),textarea'); if (f) f.focus();
  }
  function upd() {
    var s = cur(), b = $('s3-body'), rows = [], block = '', ok = true;
    var chk = function (n) { var e = b.querySelector('input[name="' + n + '"]:checked'); return e ? e.value : ''; };
    var why = function () { return !!$('s3-why').value.trim(); };
    if (mode === 'alloc' || mode === 'renew') {
      var p = PK.filter(function (x) { return x.id === chk('pk'); })[0], pay = chk('pay'), up = s.rez.filter(function (r) { return r.r === 'up'; }).length, geç = '';
      if (mode === 'alloc') {
        var st = new Date($('s3-start').value + 'T00:00:00');
        if (isNaN(st)) { ok = false; geç = 'Başlangıç tarihini seç.'; }
        else { geç = fmt(st) + ' - ' + fmt(addDays(st, p.days)); }
        rows.push(['Hak', p.c ? '+' + p.c + ' ders' : 'Sınırsız', geç]);
        if (!isNaN(st)) { var td = new Date(TODAY_ISO + 'T00:00:00'); if (st < td) rows.push(['Başlangıç', 'Geçmişte', 'Geçerlilik buna göre kısalır.']); else if (st > td) rows.push(['Başlangıç', 'İleride', 'Hak o tarihe kadar kullanılamaz.']); }
      } else {
        var after = $('s3-when').querySelector('[aria-pressed="true"]').getAttribute('data-w') === 'after';
        rows.push(['Hak', p.c ? '+' + p.c + ' ders' : 'Sınırsız', (after ? 'Mevcut hakkın bitiminden başlar, ' : 'Bugünden başlar, ') + p.d + '.']);
      }
      rows.push(['Ödeme', pay === 'debt' ? '+' + TL(p.p) + ' borç' : TL(p.p) + ' tahsilat', pay === 'debt' ? 'Açık borç ' + TL(s.debt) + ' → ' + TL(s.debt + p.p) : 'Tahsilat kaydı oluşur, açık borç değişmez.']);
      rows.push(['Rezervasyon', up + ' kesin', 'Mevcut rezervasyonlar aynen kalır.']);
      var miss = SHARED.pendingDocs ? SHARED.pendingDocs(s.n, 'Satış') : [];
      if (miss.length) { ok = false; rows.push(['Kabul bekleyen belge', String(miss.length), miss.join(', ') + '. Üye kendisi kabul edene kadar satış tamamlanamaz.']); block = 'Satış tamamlanamıyor: ' + miss.length + ' belgenin kabulü bekleniyor. Durumu <a href="#belgeler" style="text-decoration:underline">Belgeler</a> sayfasında izleyebilirsin.'; }
      else rows.push(['Gerekli belgeler', 'Tamam', 'Üye satış için gereken belgeleri kabul etmiş.']);
    } else if (mode === 'freeze') {
      var f1 = $('s3-f1').value, f2 = $('s3-f2').value, fok = !!f1 && !!f2 && f2 >= f1 && f1 >= TODAY_ISO, fdays = fok ? Math.round((pI(f2) - pI(f1)) / 864e5) + 1 : 0, pol = chk('rz');
      if (!f1 || !f2) block = 'Başlangıç ve bitiş tarihini seç.'; else if (f2 < f1) block = 'Bitiş başlangıçtan önce olamaz.'; else if (f1 < TODAY_ISO) block = 'Başlangıç geçmişte olamaz.'; else if (fdays > frzRule(s).max) { fok = false; block = 'Bu paket en fazla ' + frzRule(s).max + ' gün dondurmaya izin veriyor.'; }
      var en0 = pEnd(s.k === 't' ? s.until : (s.per || '').split(' - ')[1]), hit = fok ? rezIn(s, f1, f2) : [];
      rows.push(['Dondurma', fok ? fdays + ' gün' : '-', fok ? fdI(f1) + ' - ' + fdI(f2) + '. Bu sürede rezervasyon yapılamaz.' : '']);
      rows.push(['Bitiş', en0 && fok ? fmt(en0) + ' → ' + fmt(addDays(en0, fdays)) : '-', 'Süre dondurulan gün kadar uzar.']);
      rows.push(['Rezervasyon', hit.length + ' etkilenir', hit.length ? (pol === 'cancel' ? 'İptal edilir, hak iade edilir, üyeye bildirim gider.' : 'Kesin kalır, hak ayrılmış kalır.') : 'Bu aralıkta rezervasyon yok.']);
      if (s.k === 'c') rows.push(['Hak', s.av + ' kullanılabilir', 'Dondurma süresince değişmez.']);
      ok = fok && fdays <= frzRule(s).max && why();
    } else if (mode === 'unfreeze') {
      var plan = fzState(s) === 'plan', usedD = plan ? 0 : Math.round((pI(TODAY_ISO) - pI(s.fz.from)) / 864e5) + 1, back = s.fz.days - usedD, en1 = pEnd(s.k === 't' ? s.until : (s.per || '').split(' - ')[1]);
      rows.push(['Dondurma', plan ? 'İptal' : usedD + ' / ' + s.fz.days + ' gün', plan ? 'Başlamadan kaldırılır.' : 'Bugün biter, hak yeniden kullanılabilir.']);
      rows.push(['Bitiş', en1 ? fmt(en1) + ' → ' + fmt(addDays(en1, -back)) : '-', back ? 'Kullanılmayan ' + back + ' gün geri alınır.' : 'Değişmez.']);
      ok = true;
    } else if (mode === 'change') {
      var np = PK.filter(function (x) { return x.id === chk('pk'); })[0], un = unusedOf(s), fark = np.p - un.v, payc = chk('pay'), upn = upRez(s).length;
      rows.push(['Paket', s.pkg + ' → ' + np.n, 'Eski paket bugün kapanır, geçmiş haklara düşer.']);
      rows.push(['Kalan değer', TL(un.v), un.t + '.']);
      rows.push([fark > 0 ? 'Ödenecek fark' : 'Alacak', TL(Math.abs(fark)), fark > 0 ? (payc === 'debt' ? 'Açık borç ' + TL(s.debt) + ' → ' + TL(s.debt + fark) : 'Tahsilat kaydı oluşur.') : fark < 0 ? 'Alacak olarak yazılır, iade ya da mahsup sonra yapılır.' : 'Fark yok.']);
      rows.push(['Yeni hak', np.c ? np.c + ' ders' : 'Sınırsız', np.d + '.']);
      rows.push(['Rezervasyon', upn + ' kesin', 'Aynen kalır, yeni hakka bağlanır.']);
      $('ch-pay').hidden = fark <= 0;
      var missC = SHARED.pendingDocs ? SHARED.pendingDocs(s.n, 'Satış') : [];
      ok = why();
      if (missC.length) { ok = false; rows.push(['Kabul bekleyen belge', String(missC.length), missC.join(', ') + '.']); block = 'Paket değişimi tamamlanamıyor: ' + missC.length + ' belgenin kabulü bekleniyor. Durumu <a href="#belgeler" style="text-decoration:underline">Belgeler</a> sayfasında izleyebilirsin.'; }
    } else if (mode === 'terminate') {
      var u2 = unusedOf(s), upt = upRez(s).length, tv = chk('tv');
      rows.push(['Hak', s.k === 'c' ? s.av + ' ders kapanır' : 'Süre bugün biter', 'Geri alınamaz. Gerekirse yeni paket tahsis edilir.']);
      rows.push(['Kalan değer', TL(u2.v), tv === 'credit' ? 'Alacak olarak yazılır, iade ya da mahsup sonra yapılır.' : 'Yazılmaz, iade yok.']);
      rows.push(['Rezervasyon', upt + ' iptal olur', upt ? 'Üyeye bildirim gider.' : 'Yaklaşan rezervasyon yok.']);
      if (s.debt) rows.push(['Açık borç', TL(s.debt), 'Silinmez, tahsilat beklemeye devam eder.']);
      $('tm-ck-w').hidden = !upt; ok = why() && (!upt || $('tm-ck').checked);
    } else if (mode === 'extend') {
      var dd = Math.round(+$('s3-days').value), en = pEnd(s.k === 't' ? s.until : (s.per || '').split(' - ')[1]), dok = dd > 0 && dd <= 90;
      rows.push(['Bitiş', en && dok ? fmt(en) + ' → ' + fmt(addDays(en, dd)) : '-', 'Ders sayısı ve diğer koşullar değişmez.']);
      ok = dok && why(); if (!dok) block = 'Uzatma 1 ile 90 gün arasında olmalı.';
    } else if (mode === 'neg') {
      var n = negOf(s), lim = Math.round(+$('s3-lim').value), unit = Math.round(+$('s3-unit').value);
      var lok = lim >= 0 && lim <= 3 && unit > 0 && lim >= n.used;
      rows.push(['Negatif limit', n.lim + ' → ' + (lim >= 0 ? lim : '-') + ' ders', lim > 0 ? 'Hakkı bitince en fazla ' + lim + ' ders daha rezerve edebilir.' : 'Negatif rezervasyon kapalı olur.']);
      rows.push(['Ders değeri', TL(n.unit) + ' → ' + TL(unit > 0 ? unit : 0), 'Kullanılan negatif ders bu değerle izlenir.']);
      ok = lok && why() && (lim !== n.lim || unit !== n.unit);
      if (lim < 0 || lim > 3) block = 'Limit 0 ile 3 ders arasında olmalı (örnek üst sınır).'; else if (lim < n.used) block = 'Kullanılan negatif ders (' + n.used + ') limitin üstünde.';
    } else if (mode === 'adjust') {
      var c = Math.round(+$('s3-n').value), add = $('s3-m').querySelector('[aria-pressed="true"]').textContent === 'Hak ekle', aft = s.av + (add ? c : -c);
      rows.push(['Kullanılabilir hak', s.av + ' → ' + (c > 0 ? aft : '-'), 'Toplam hak ' + s.tot + ' → ' + (c > 0 ? s.tot + (add ? c : -c) : '-')]);
      ok = c > 0 && why() && aft >= 0; if (c > 0 && aft < 0) block = 'Çıkarılacak hak kullanılabilir haktan fazla olamaz.';
    }
    $('s3-eff').innerHTML = effList(rows);
    var er = $('s3-err'); er.hidden = !block; er.innerHTML = block;
    $('s3-ok').disabled = !ok;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-act]'); if (!a) return; var t = a.getAttribute('data-act');
    if (t === 'alloc' || t === 'collect' || t === 'adjust' || t === 'renew' || t === 'extend' || t === 'neg' || t === 'freeze' || t === 'unfreeze' || t === 'change' || t === 'terminate') openS3(t);
    if (t === 'rcancel') toast('Rezervasyon iptal edildi, hak iade edilir');
    var rfb = e.target.closest('[data-rf]'); if (rfb) { rf = rfb.getAttribute('data-rf'); profile(); document.querySelector('[data-ptab="rez"]').click(); }
  });
  document.addEventListener('click', function (e) {
    var rfb = e.target.closest('[data-rf]'); if (rfb) { rf = rfb.getAttribute('data-rf'); profile(); document.querySelector('[data-ptab="rez"]').click(); }
    var mb = e.target.closest('#s3-m button, #s3-when button'); if (mb) { mb.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === mb)); }); if (mode !== 'collect') upd(); }
  });
  $('s3-body').addEventListener('input', function () { if (mode !== 'collect') upd(); });
  $('s3-body').addEventListener('change', function () { if (mode !== 'collect') upd(); });
  $('s3-x').addEventListener('click', closeS3); $('s3-cancel').addEventListener('click', closeS3); sc3.addEventListener('click', closeS3);
  $('s3-ok').addEventListener('click', function () {
    var s = cur(); if ($('s3-ok').disabled) return;
    if (mode === 'collect') {
      var v = Math.round(+$('s3-amt').value); if (!(v > 0)) { toast('Geçerli bir tutar gir'); return; }
      var m = $('s3-m').querySelector('[aria-pressed="true"]').textContent;
      s.pay.unshift({ d: '4 Kas', t: 'Tahsilat', m: m, a: -v }); s.debt = Math.max(0, s.debt - v); if (SHARED.finPay) SHARED.finPay({ n: s.n, a: v, m: m }); closeS3(); panelRerender(); toast('Tahsilat kaydedildi'); if (SHARED.audit) SHARED.audit('Finans', 'Tahsilat kaydedildi', s.n + ' · ' + SHARED.tl(v), 'ok', 'Yöntem: ' + m.toLowerCase() + ' · Üye paneli');
    } else if (mode === 'alloc' || mode === 'renew') {
      var b = $('s3-body'), p = PK.filter(function (x) { return x.id === b.querySelector('input[name="pk"]:checked').value; })[0], pay = b.querySelector('input[name="pay"]:checked').value, led = ledgerOf(s);
      var st = mode === 'alloc' ? new Date($('s3-start').value + 'T00:00:00') : new Date(TODAY_ISO + 'T00:00:00'), en = addDays(st, p.days);
      if (p.c) {
        if (s.k === 'c') { var was = s.av; s.tot += p.c; s.av += p.c; if (was <= 0) { s.pkg = p.n; s.per = short(st) + ' - ' + short(en); } }
        else { s.past.unshift({ n: s.pkg, per: s.per, note: 'Süresi doldu' }); s.k = 'c'; s.pkg = p.n; s.tot = p.c; s.av = p.c; s.rs = 0; s.cn = 0; s.per = short(st) + ' - ' + short(en); delete s.until; s.ended = false; }
        led.unshift({ d: '4 Kas', t: (mode === 'renew' ? 'Yenileme: ' : 'Paket tahsisi: ') + p.n, n: '+' + p.c });
      } else {
        var base = s.k === 't' && !s.ended && mode === 'renew' ? pEnd(s.until) || st : st;
        s.k = 't'; s.pkg = p.n; s.ended = false; s.until = short(addDays(base, p.days)); s.per = short(st) + ' - ' + short(addDays(base, p.days));
      }
      s.pay.unshift({ d: '4 Kas', t: mode === 'renew' ? 'Yenileme' : 'Satış', m: p.n, a: p.p });
      if (pay === 'now') s.pay.unshift({ d: '4 Kas', t: 'Tahsilat', m: 'Nakit', a: -p.p }); else s.debt += p.p;
      closeS3(); panelRerender(); toast(mode === 'renew' ? 'Paket yenilendi' : 'Hak tahsis edildi');
    } else if (mode === 'freeze') {
      var g1 = $('s3-f1').value, g2 = $('s3-f2').value, gd = Math.round((pI(g2) - pI(g1)) / 864e5) + 1, gp = $('s3-body').querySelector('input[name="rz"]:checked').value, gw = $('s3-why').value.trim();
      var ge = pEnd(s.k === 't' ? s.until : s.per.split(' - ')[1]), gn = gp === 'cancel' ? rezIn(s, g1, g2) : [];
      s.fz = { from: g1, to: g2, days: gd, why: gw };
      if (ge) { var gx = addDays(ge, gd); if (s.k === 't') s.until = short(gx); s.per = s.per.split(' - ')[0] + ' - ' + short(gx); }
      gn.forEach(function (r) { r.r = 'cancelled'; r.y = ''; if (s.k === 'c') { s.rs = Math.max(0, s.rs - 1); s.av += 1; } });
      if (gn.length && s.next && gn.some(function (r) { return r.d.indexOf(s.next.split(' ')[1]) > -1; })) s.next = '';
      if (s.k === 'c') ledgerOf(s).unshift({ d: '4 Kas', t: 'Dondurma: ' + gw, n: '+' + gd + ' gün' });
      closeS3(); panelRerender(); toast(g1 > TODAY_ISO ? 'Dondurma planlandı' : 'Hak donduruldu'); if (SHARED.audit) SHARED.audit('Üyeler', g1 > TODAY_ISO ? 'Dondurma planlandı' : 'Hak donduruldu', s.n, 'ok', gd + ' gün');
    } else if (mode === 'unfreeze') {
      var pl2 = fzState(s) === 'plan', us = pl2 ? 0 : Math.round((pI(TODAY_ISO) - pI(s.fz.from)) / 864e5) + 1, bk = s.fz.days - us, ge2 = pEnd(s.k === 't' ? s.until : s.per.split(' - ')[1]);
      if (ge2 && bk) { var gx2 = addDays(ge2, -bk); if (s.k === 't') s.until = short(gx2); s.per = s.per.split(' - ')[0] + ' - ' + short(gx2); }
      if (s.k === 'c') ledgerOf(s).unshift({ d: '4 Kas', t: pl2 ? 'Dondurma iptal edildi' : 'Dondurma bitti (' + us + ' gün)', n: bk ? '-' + bk + ' gün' : '0 gün' });
      s.fz = null; closeS3(); panelRerender(); toast(pl2 ? 'Dondurma iptal edildi' : 'Dondurma bitti');
    } else if (mode === 'change') {
      var cb = $('s3-body'), cn = PK.filter(function (x) { return x.id === cb.querySelector('input[name="pk"]:checked').value; })[0], cu = unusedOf(s), cf = cn.p - cu.v, cpay = cb.querySelector('input[name="pay"]:checked').value, cw = $('s3-why').value.trim(), old = s.pkg;
      var cs = new Date(TODAY_ISO + 'T00:00:00'), ce = addDays(cs, cn.days);
      s.past.unshift({ n: old, per: s.per, note: 'Paket değiştirildi' });
      if (cn.c) { s.k = 'c'; s.pkg = cn.n; s.tot = cn.c; s.rs = Math.min(s.rs || 0, cn.c); s.av = cn.c - s.rs; s.cn = 0; s.per = short(cs) + ' - ' + short(ce); delete s.until; s.led = [{ d: '4 Kas', t: 'Paket değişimi: ' + old + ' → ' + cn.n + ' (' + cw + ')', n: '+' + cn.c }]; delete s.neg; }
      else { s.k = 't'; s.pkg = cn.n; s.until = short(ce); s.per = short(cs) + ' - ' + short(ce); delete s.tot; delete s.av; delete s.led; }
      s.ended = false; s.term = false; s.price = cn.p;
      if (cf > 0) { s.pay.unshift({ d: '4 Kas', t: 'Paket değişimi', m: cn.n, a: cf }); if (cpay === 'now') s.pay.unshift({ d: '4 Kas', t: 'Tahsilat', m: 'Nakit', a: -cf }); else s.debt += cf; }
      else if (cf < 0) s.cr = (s.cr || 0) - cf;
      closeS3(); panelRerender(); toast('Paket değiştirildi');
    } else if (mode === 'terminate') {
      var tb = $('s3-body'), tcr = tb.querySelector('input[name="tv"]:checked').value, tw = $('s3-why').value.trim(), tu = unusedOf(s);
      s.past.unshift({ n: s.pkg, per: s.per, note: 'Sonlandırıldı' });
      if (s.k === 'c') { ledgerOf(s).unshift({ d: '4 Kas', t: 'Sonlandırma: ' + tw, n: '-' + s.av }); s.av = 0; s.rs = 0; } else s.ended = true;
      s.term = true; s.fz = null;
      upRez(s).forEach(function (r) { r.r = 'cancelled'; r.y = ''; }); s.next = '';
      if (tcr === 'credit' && tu.v) s.cr = (s.cr || 0) + tu.v;
      closeS3(); panelRerender(); toast('Hak sonlandırıldı');
    } else if (mode === 'extend') {
      var dd = Math.round(+$('s3-days').value), en2 = pEnd(s.k === 't' ? s.until : s.per.split(' - ')[1]);
      if (en2) { var ne = addDays(en2, dd); if (s.k === 't') s.until = short(ne); s.per = s.per.split(' - ')[0] + ' - ' + short(ne); }
      if (s.k === 'c') ledgerOf(s).unshift({ d: '4 Kas', t: 'Süre uzatma: ' + $('s3-why').value.trim(), n: '+' + dd + ' gün' });
      closeS3(); panelRerender(); toast('Süre uzatıldı');
    } else if (mode === 'neg') {
      var ng = negOf(s); ng.lim = Math.round(+$('s3-lim').value); ng.unit = Math.round(+$('s3-unit').value); closeS3(); panelRerender(); toast('Negatif limit kaydedildi');
    } else {
      var c = Math.round(+$('s3-n').value), add = $('s3-m').querySelector('[aria-pressed="true"]').textContent === 'Hak ekle', sg = add ? 1 : -1;
      s.av += sg * c; s.tot += sg * c; ledgerOf(s).unshift({ d: '4 Kas', t: 'Hak düzeltme: ' + $('s3-why').value.trim(), n: (add ? '+' : '-') + c });
      closeS3(); panelRerender(); toast('Hak düzeltmesi kaydedildi'); if (SHARED.audit) SHARED.audit('Üyeler', 'Hak düzeltildi', s.n, 'ok', (add ? '+' : '-') + c + ' hak · Gerekçe: ' + $('s3-why').value.trim());
    }
  });

  
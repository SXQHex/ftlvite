/* ---------- Herkese açık sayfa (kurgusal veri). Yönetimden önizlenir, başvurular Adaylar > Başvurular'a düşer ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var TODAY = new Date(2026, 10, 4), NOW = 14 * 60 + 20;
    var DN = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], DL = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'], MN = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function pad(n) { return ('0' + n).slice(-2); }
    function hm(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
    function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
    function dow(d) { return (d.getDay() + 6) % 7; }
    function fd(d) { return d.getDate() + ' ' + MN[d.getMonth()]; }
    function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
    function money(n) { return '₺' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function cfg() { return SHARED.pubCfg(); }
    function sess() { return SHARED.cal.filter(function (x) { return !x.once && !x.from && !x.p; }); }
    var done = false;

    function head() {
      $$('pb-name').textContent = $$('ay-ad').value.trim(); var n = $$('ay-ad').value.trim().split(' '); $$('pb-logo').textContent = (n[0][0] + (n[1] ? n[1][0] : '')).toLocaleUpperCase('tr');
      $$('pb-sub').textContent = $$('ay-sube').value.trim() + ' · ' + $$('ay-tel').value.trim();
    }
    function takvim() {
      var c = cfg(), fil = $$('pt-fil').value, h = '', any = false, types = [];
      sess().forEach(function (s) { if (types.indexOf(s.t) < 0) types.push(s.t); });
      if ($$('pt-fil').options.length === 1) types.sort().forEach(function (t) { var o = document.createElement('option'); o.value = o.textContent = t; $$('pt-fil').appendChild(o); });
      $$('pt-fil-w').hidden = !c.ders;
      $$('pt-p').textContent = $$('ay-adres').value.trim();
      if (c.ders) {
        for (var i = 0; i < 14; i++) {
          var d = addD(TODAY, i), ss = sess().filter(function (s) { return s.d === dow(d) && (!fil || s.t === fil) && (i > 0 || s.s + s.l > NOW); }).sort(function (a, b) { return a.s - b.s; });
          if (!ss.length) continue; any = true;
          h += '<p class="pday">' + (i === 0 ? 'Bugün' : DL[dow(d)]) + ', ' + fd(d) + '</p><div class="card"><ul class="timeline">' + ss.map(function (s) {
            var l = s.c - s.h, b = s.x ? '<span class="badge soft">İptal edildi</span>' : l <= 0 ? '<span class="badge soft">Dolu</span>' : '<span class="badge">' + (c.yer === 'sayi' ? l + ' yer' : 'Müsait') + '</span>';
            return '<li class="slot' + (s.x ? ' done' : '') + '"><div class="time"><b class="tnum">' + hm(s.s) + '</b><span class="tnum">' + s.l + ' dk</span></div><div><h3>' + esc(s.t) + '</h3><p class="meta">' + esc(s.r) + (c.egt ? ' · ' + esc(SHARED.coachFull(SHARED.coachOf(s))) : '') + '</p></div><div class="slot-end">' + b + '</div></li>';
          }).join('') + '</ul></div>';
        }
        if (!any) h = '<div class="card card-c"><p class="muted">' + (fil ? 'Bu ders için yakında seans yok.' : 'Önümüzdeki iki hafta için ders yok.') + '</p></div>';
      }
      $$('pt-days').innerHTML = h;
      var ev = c.etk && SHARED.ev ? SHARED.ev.E.filter(function (e) { return e.st === 'pub' && e.d >= iso(TODAY); }).sort(function (a, b) { return a.d < b.d ? -1 : 1; }) : [];
      $$('pt-ev').innerHTML = ev.length ? '<p class="pday">Etkinlikler ve atölyeler</p><div class="card">' + ev.map(function (e) {
        var p = e.d.split('-'), dd = new Date(+p[0], +p[1] - 1, +p[2]), l = e.cap - e.reg.length;
        return '<div class="pev"><h3>' + esc(e.t) + '</h3><p class="meta muted">' + DL[dow(dd)] + ', ' + fd(dd) + ' · ' + esc(e.s) + ' - ' + esc(e.e) + ' · ' + esc(e.room) + '</p><p><span class="badge">' + (e.fee ? money(e.fee) : 'Ücretsiz') + '</span> <span class="badge soft">' + (l <= 0 ? 'Dolu' : c.yer === 'sayi' ? l + ' yer' : 'Müsait') + '</span></p>' + (l <= 0 ? '' : '<p><button type="button" class="btn outline sm" data-pev="' + e.id + '">Kayıt ol</button></p>') + '<div id="pev-f-' + e.id + '"></div></div>';
      }).join('') + '</div>' : '';
      if (!c.ders && !ev.length) $$('pt-days').innerHTML = '<div class="card card-c"><p class="muted">Şu an yayınlanan bir içerik yok. Başvuru bırakabilirsin.</p></div>';
      $$('pt-cta').hidden = !c.form;
    }
    function err(id, m) { $$(id).textContent = m || ''; }
    var PEVD = {};
    function pevForm(id) {
      var e = SHARED.ev.E.filter(function (x) { return x.id === id; })[0], box = $$('pev-f-' + id); if (!e || !box) return;
      if (box.innerHTML) { box.innerHTML = ''; return; }
      var c = cfg();
      if (PEVD[id]) { box.innerHTML = '<div class="mnote hi" role="status"><p><b>Kaydın alındı.</b> ' + esc(PEVD[id]) + '</p></div>'; return; }
      box.innerHTML = '<form class="pev-form" data-pevf="' + id + '" novalidate style="display:grid;gap:8px;margin-top:8px"><div class="field"><label class="label" for="pe-n-' + id + '">Ad soyad</label><input class="input" id="pe-n-' + id + '" autocomplete="name"></div><div class="field"><label class="label" for="pe-c-' + id + '">E-posta veya telefon</label><input class="input" id="pe-c-' + id + '" autocomplete="email"></div><label class="opt"><input type="checkbox" id="pe-o-' + id + '"><span><b>' + esc(c.cons || 'İletişim bilgilerimin bu etkinlik için kullanılmasını onaylıyorum.') + '</b></span></label><span class="hint pf-e" id="pe-e-' + id + '" role="alert"></span><div><button type="submit" class="btn sm">Kaydımı gönder</button></div></form>';
    }
    function pevSend(f) {
      var id = +f.getAttribute('data-pevf'), e = SHARED.ev.E.filter(function (x) { return x.id === id; })[0], n = $$('pe-n-' + id).value.trim(), ct = $$('pe-c-' + id).value.trim(), er = '';
      var mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ct), tel = ct.replace(/\D/g, '').length >= 10;
      if (n.length < 3 || n.indexOf(' ') < 0) er = 'Adını ve soyadını yaz.'; else if (!mail && !tel) er = 'Geçerli bir e-posta veya telefon yaz.'; else if (!$$('pe-o-' + id).checked) er = 'Devam etmek için onay gerekli.';
      $$('pe-e-' + id).textContent = er; if (er) return;
      var c = cfg(), r = SHARED.appAdd({ n: n, mail: mail ? ct : '', tel: mail ? '' : ct, int: 'Etkinlik: ' + e.t, msg: 'Etkinlik kaydı: ' + e.t + ' (' + fd(new Date(e.d)) + ')', at: fd(TODAY) + ' ' + hm(NOW), cons: 'İletişim izni verildi', consAt: fd(TODAY) + ' ' + hm(NOW) + ' · form sürüm ' + c.ver });
      PEVD[id] = r === 'dup' ? 'Bu iletişim bilgisiyle bekleyen bir kaydın var, tekrar yazmadık.' : 'Stüdyo ' + (mail ? 'e-posta' : 'telefon') + ' ile ödeme ve yer bilgisini iletecek.';
      f.parentNode.innerHTML = '<div class="mnote hi" role="status"><p><b>Kaydın alındı.</b> ' + esc(PEVD[id]) + '</p></div>';
    }
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-pev]'); if (b && $$('pubshell').contains(b)) pevForm(+b.getAttribute('data-pev')); });
    document.addEventListener('submit', function (e) { var f = e.target.closest && e.target.closest('[data-pevf]'); if (f) { e.preventDefault(); pevSend(f); } });
    function basvuru() {
      var c = cfg(); $$('pf-form').hidden = !c.form || done; $$('pf-done').hidden = !done; $$('pf-closed').hidden = c.form;
      $$('pf-closed-p').textContent = 'Bize ' + $$('ay-tel').value.trim() + ' numarasından ya da ' + $$('ay-posta').value.trim() + ' adresinden ulaşabilirsin.';
      $$('pf-c-t').textContent = c.cons; $$('pf-gc').textContent = $$('pf-g').value.length + ' / 500';
    }
    function validate() {
      var n = $$('pf-n').value.trim(), m = $$('pf-m').value.trim(), t = $$('pf-t').value.trim(), ok = true;
      err('pf-n-e', n.length < 3 || n.indexOf(' ') < 0 ? 'Adını ve soyadını yaz.' : ''); if ($$('pf-n-e').textContent) ok = false;
      var mOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m), tOk = t.replace(/\D/g, '').length >= 10;
      err('pf-m-e', m && !mOk ? 'E-posta adresi geçerli görünmüyor.' : ''); err('pf-t-e', t && !tOk ? 'Telefon numarası eksik görünüyor.' : '');
      if ((m && !mOk) || (t && !tOk)) ok = false;
      if (!m && !t) { err('pf-m-e', 'E-posta veya telefon yaz.'); ok = false; }
      err('pf-c-e', $$('pf-c').checked ? '' : 'Devam etmek için onay gerekli.'); if (!$$('pf-c').checked) ok = false;
      return ok;
    }
    $$('pf-g').addEventListener('input', function () { $$('pf-gc').textContent = $$('pf-g').value.length + ' / 500'; });
    $$('pf-form').addEventListener('submit', function (e) {
      e.preventDefault(); if (!validate()) { $$('pf-st').textContent = 'Eksik alanları düzeltip tekrar dene.'; return; }
      $$('pf-ok').disabled = true; var c = cfg(), r = 'ok', n = $$('pf-n').value.trim();
      if (!$$('pf-w').value) r = SHARED.appAdd({ n: n, mail: $$('pf-m').value.trim(), tel: $$('pf-t').value.trim(), int: $$('pf-i').value, msg: $$('pf-g').value.trim() || '(mesaj yok)', at: fd(TODAY) + ' ' + hm(NOW), cons: 'İletişim izni verildi', consAt: fd(TODAY) + ' ' + hm(NOW) + ' · form sürüm ' + c.ver });
      done = true; $$('pf-ok').disabled = false;
      $$('pf-done-h').textContent = r === 'dup' ? 'Başvurun zaten bizde' : 'Başvurun alındı';
      $$('pf-done-p').textContent = r === 'dup' ? 'Bu iletişim bilgisiyle bekleyen bir başvurun var, tekrar kaydetmedik. Stüdyo seninle iletişime geçecek.' : 'Teşekkürler ' + n.split(' ')[0] + '. Stüdyo ' + ($$('pf-m').value.trim() ? $$('pf-m').value.trim() : $$('pf-t').value.trim()) + ' üzerinden seninle iletişime geçecek.';
      basvuru(); $$('pf-done').querySelector('h2').setAttribute('tabindex', '-1'); $$('pf-done').querySelector('h2').focus();
    });
    $$('pf-again').addEventListener('click', function () { done = false; ['pf-n', 'pf-m', 'pf-t', 'pf-g', 'pf-w'].forEach(function (i) { $$(i).value = ''; }); $$('pf-c').checked = false; ['pf-n-e', 'pf-m-e', 'pf-t-e', 'pf-c-e'].forEach(function (i) { err(i); }); $$('pf-st').textContent = 'Gönderince başvurun stüdyoya iletilir.'; basvuru(); $$('pf-n').focus(); });
    $$('pt-fil').addEventListener('change', takvim);
    function render() {
      var name = (location.hash || '').slice(1), c = cfg(), pv = document.querySelector('[data-view="p-kapali"]');
      head(); document.querySelectorAll('#pubshell .view').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== (c.on ? name : 'p-kapali'); });
      if (!c.on) { $$('pk-p').textContent = 'Ders programı ve başvuru formu geçici olarak kapalı. ' + $$('ay-posta').value.trim() + ' adresinden bize ulaşabilirsin.'; $$('pubshell').querySelectorAll('.mnav a').forEach(function (a) { a.removeAttribute('aria-current'); }); return; }
      if (name === 'p-takvim') takvim(); else if (name === 'p-basvuru') basvuru();
    }
    SHARED.pubRender = render;
    $$('pv-back').addEventListener('click', function () { SHARED.roleTo('admin'); location.hash = '#ayarlar'; });
    swap($$('pubshell'));
  })();

  
import { SHARED, groups, swap, toast } from './kabuk.js';
(function () {
    var $$ = function (id) { return document.getElementById(id); };
    function fold(t) { return String(t).toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u'); }
    var ASET = [['genel', 'Genel'], ['rezervasyon', 'Rezervasyon'], ['politika', 'Politikalar'], ['salonlar', 'Salonlar'], ['bildirim', 'Bildirimler'], ['sablon', 'Şablonlar'], ['yayin', 'Yayın'], ['ekip', 'Ekip'], ['plan', 'Plan ve abonelik'], ['org', 'Organizasyon: sahiplik, kapatma, silme'], ['gecmis', 'Değişiklik geçmişi']];
    var EGT = ['egt-bugun', 'egt-program', 'egt-hakedis', 'hesap', 'yardim'];
    function items() {
      var egt = document.body.classList.contains('role-egt'), out = [];
      groups.forEach(function (g) { g.items.forEach(function (i) { if (SHARED.planPage && SHARED.planPage(i[0])) return; out.push({ g: 'Sayfalar', t: i[1], k: i[0], run: function () { location.hash = '#' + i[0]; } }); }); });
      [['hesap', 'Hesabım'], ['yardim', 'Yardım'], ['durumlar', 'Durum ekranları'], ['uye-birlestir', 'Kişileri birleştir'], ['uye-hesaplar', 'Davetler ve hesaplar']].forEach(function (x) { out.push({ g: 'Sayfalar', t: x[1], k: x[0], run: function () { location.hash = '#' + x[0]; } }); });
      if (egt) return [{ g: 'Sayfalar', t: 'Bugün', run: function () { location.hash = '#egt-bugun'; } }, { g: 'Sayfalar', t: 'Programım', run: function () { location.hash = '#egt-program'; } }, { g: 'Sayfalar', t: 'Hakedişim', run: function () { location.hash = '#egt-hakedis'; } }, { g: 'Sayfalar', t: 'Hesabım', run: function () { location.hash = '#hesap'; } }, { g: 'Sayfalar', t: 'Yardım', run: function () { location.hash = '#yardim'; } }];
      ASET.forEach(function (a) { out.push({ g: 'Ayarlar', t: a[1], sub: 'Ayarlar', run: function () { location.hash = '#ayarlar'; setTimeout(function () { var b = document.querySelector('[data-stab="' + a[0] + '"]'); if (b) b.click(); }, 0); } }); });
      SHARED.stu().forEach(function (m) { out.push({ g: 'Üyeler', t: m.n, sub: m.mail || '', extra: m.mail || '', run: function () { SHARED.selectMember(m.id); location.hash = '#uye'; } }); });
      out.push({ g: 'Eylemler', t: 'Üye davet et', run: function () { location.hash = '#uyeler'; setTimeout(function () { $$('st-add').click(); }, 0); } });
      out.push({ g: 'Eylemler', t: 'Üyeleri içe aktar', run: function () { location.hash = '#uyeler'; setTimeout(function () { $$('st-imp').click(); }, 0); } });
      out.push({ g: 'Eylemler', t: 'Raporu dışa aktar', run: function () { location.hash = '#raporlar'; setTimeout(function () { $$('rp-exp').click(); }, 0); } });
      out.push({ g: 'Eylemler', t: 'Temayı değiştir', run: function () { var b = $$('theme-btn'); if (b) b.click(); else toast('Tema: Hesabım > Görünüm'); } });
      out.push({ g: 'Eylemler', t: 'Çıkış yap', run: function () { $$('ac-out').click(); } });
      return out;
    }
    var list = [], idx = 0, op = null;
    function match(q) {
      var f = fold(q.trim()), all = items(), r;
      if (!f) return all.filter(function (x) { return x.g === 'Sayfalar'; }).slice(0, 8);
      r = all.map(function (x) { var t = fold(x.t + ' ' + (x.extra || '')), i = t.indexOf(f); return { x: x, s: i < 0 ? -1 : (i === 0 ? 0 : (t.charAt(i - 1) === ' ' ? 1 : 2)) }; }).filter(function (y) { return y.s >= 0; });
      r.sort(function (a, b) { return a.s - b.s; });
      var cnt = {}; return r.map(function (y) { return y.x; }).filter(function (x) { cnt[x.g] = (cnt[x.g] || 0) + 1; return cnt[x.g] <= 6; });
    }
    function draw() {
      list = match($$('cp-q').value); idx = Math.min(idx, Math.max(0, list.length - 1)); var g = '', h = '';
      list.forEach(function (x, i) { if (x.g !== g) { g = x.g; h += '<div class="cp-g" role="presentation">' + g + '</div>'; } h += '<button type="button" class="cp-i" role="option" id="cp-o' + i + '" data-i="' + i + '" aria-selected="' + (i === idx) + '">' + x.t + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</button>'; });
      $$('cp-list').innerHTML = h || '<div class="state" style="padding:24px"><p>Sonuç bulunamadı. Başka bir sözcük dene.</p></div>'; $$('cp-n').textContent = list.length ? list.length + ' sonuç' : 'Sonuç yok';
      $$('cp-q').setAttribute('aria-activedescendant', list.length ? 'cp-o' + idx : ''); var el = $$('cp-o' + idx); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    }
    function open() { if (['role-uye', 'role-pub', 'role-auth'].some(function (c) { return document.body.classList.contains(c); })) return; op = document.activeElement; $$('cp-scrim').hidden = $$('cp').hidden = false; $$('cp-q').value = ''; idx = 0; draw(); swap($$('cp')); $$('cp-q').focus(); }
    function close() { $$('cp-scrim').hidden = $$('cp').hidden = true; if (op && op.focus && document.contains(op)) op.focus(); }
    function go(i) { var x = list[i]; if (!x) return; close(); x.run(); }
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if ($$('cp').hidden) open(); else close(); return; }
      if ($$('cp').hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); idx = Math.min(list.length - 1, idx + 1); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); idx = Math.max(0, idx - 1); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); go(idx); }
      else if (e.key === 'Tab') { e.preventDefault(); $$('cp-q').focus(); }
    });
    $$('cp-q').addEventListener('input', function () { idx = 0; draw(); });
    $$('cp-list').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) go(+b.getAttribute('data-i')); });
    $$('cp-list').addEventListener('mousemove', function (e) { var b = e.target.closest('[data-i]'); if (b && +b.getAttribute('data-i') !== idx) { idx = +b.getAttribute('data-i'); $$('cp-list').querySelectorAll('.cp-i').forEach(function (x) { x.setAttribute('aria-selected', String(+x.getAttribute('data-i') === idx)); }); } });
    $$('cp-scrim').addEventListener('click', close);
    document.addEventListener('click', function (e) { if (e.target.closest('#topbar .search')) open(); });
  })();

/* FtkSaaS tasarım v2: kabuk, gezinme ve örnek etkileşimler. Veri yok, API yok; hepsi kurgusal. */


  /* ---------- Seans detayı (kurgusal veri) ---------- */
  var $ = function (id) { return document.getElementById(id); };

  var SHARED = {};
  var toastTimer;
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }var P = {
    layout: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    calendar: '<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    package: '<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    updown: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>',
    panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>'
  };
  Object.assign(P, {
    arrowleft: '<path d="m12 19-7-7 7-7M19 12H5"/>',
    filetext: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    pencil: '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    chevleft: '<path d="m15 18-6-6 6-6"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 5L2 7"/>',
    merge: '<path d="m8 6 4-4 4 4"/><path d="M12 2v10.3a4 4 0 0 1-1.17 2.83L4 22"/><path d="m20 22-5-5"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    sparkle: '<polygon points="12 2 15.1 8.6 22 9.3 16.8 14 18.2 21 12 17.5 5.8 21 7.2 14 2 9.3 8.9 8.6 12 2"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'
  });
  /* Ortak "filtre sonucu yok" satırı: .state bileşeni + filtreleri temizle */
  function emptyRow(cols, what) {
    return '<tr class="empty-row"><td colspan="' + cols + '" style="padding:0"><div class="state" role="status"><span class="st-i">' + ic('search') + '</span><h3>Bu filtreye uyan ' + what + ' yok</h3><p>Filtre ya da aramayı değiştir. Kayıt olmadığını değil, filtrenin dar olduğunu gösterir.</p><div class="st-a"><button type="button" class="btn outline sm" data-clr="1">Filtreleri temizle</button></div></div></td></tr>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-clr]'); if (!b) return; var v = b.closest('section.view'); if (!v) return;
    v.querySelectorAll('.searchbox input').forEach(function (i) { if (i.value) { i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); } });
    v.querySelectorAll('select.select').forEach(function (x) { if (x.selectedIndex) { x.selectedIndex = 0; x.dispatchEvent(new Event('change', { bubbles: true })); } });
    v.querySelectorAll('.seg').forEach(function (g) { var f = g.querySelector('button'); if (f && /^(Tümü|Hepsi|Tüm)/.test(f.textContent.trim()) && f.getAttribute('aria-pressed') !== 'true') f.click(); });
    toast('Filtreler temizlendi');
  });
  function ic(n, c) {
    return '<svg class="ic ' + (c || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>';
  }
  function swap(root) {
    (root || document).querySelectorAll('i[data-i]').forEach(function (el) {
      el.outerHTML = ic(el.getAttribute('data-i'), el.className);
    });
  }

  var groups = [
    { g: 'Genel', items: [['genel-bakis', 'Genel bakış', 'layout'], ['program', 'Ders programı', 'calendar'], ['etkinlikler', 'Etkinlikler', 'sparkle'], ['uyeler', 'Üyeler', 'users'], ['adaylar', 'Adaylar', 'target', 4], ['otomasyon', 'Otomasyon', 'zap', 1], ['gelen-kutusu', 'Gelen kutusu', 'inbox', 3], ['talepler', 'Talepler', 'clock', 3]] },
    { g: 'Satış', items: [['paketler', 'Paketler', 'package'], ['finans', 'Finans', 'card'], ['hakedis', 'Hakediş', 'wallet'], ['raporlar', 'Raporlar', 'chart']] },
    { g: 'Stüdyo', items: [['studyo', 'Stüdyo', 'building'], ['merkezler', 'Merkezler', 'layout'], ['belgeler', 'Belgeler', 'filetext'], ['denetim', 'Denetim', 'shield', 3], ['ayarlar', 'Ayarlar', 'sliders']] }
  ];
  var titles = { durum: 'Durum', durumlar: 'Durum ekranları', hesap: 'Hesabım', etkinlik: 'Etkinlik detayı', seans: 'Seans detayı', uye: 'Üye profili', 'uye-birlestir': 'Kişileri birleştir', 'uye-hesaplar': 'Davetler ve hesaplar' };
  groups.forEach(function (g) { g.items.forEach(function (i) { titles[i[0]] = i[1]; }); });

  var sidebar = document.getElementById('sidebar');
  sidebar.innerHTML =
    '<button type="button" class="studio" aria-label="Stüdyo seç"><span class="logo">ÖD</span><span class="studio-txt"><b>Örnek Dans Stüdyosu</b><small>Merkez şube</small></span>' + ic('updown') + '</button>' +
    '<nav class="sb-nav" aria-label="Ana menü">' +
    groups.map(function (g) {
      return '<div class="sb-group"><p class="sb-label">' + g.g + '</p>' +
        g.items.map(function (i) {
          return '<a class="sb-item" href="#' + i[0] + '" data-route="' + i[0] + '" title="' + i[1] + '">' + ic(i[2]) + '<span>' + i[1] + '</span>' + (i[3] ? '<em class="count" style="font-style:normal">' + i[3] + '</em>' : '') + '</a>';
        }).join('') + '</div>';
    }).join('') +
    '</nav>' +
    '<div class="sb-foot"><a class="sb-item" href="#yardim" data-route="yardim" title="Yardım">' + ic('help') + '<span>Yardım</span></a>' +
    '<a class="user" href="#hesap" data-route="hesap" title="Hesabım"><span class="avatar">AY</span><span class="studio-txt"><b>Ayşe Yılmaz</b><small>Stüdyo yöneticisi</small></span>' + ic('updown') + '</a></div>';

  document.getElementById('topbar').innerHTML =
    '<button type="button" class="btn ghost icon sm" id="sb-toggle" aria-label="Menüyü daralt veya aç">' + ic('panel') + '</button>' +
    '<span class="sep-v" aria-hidden="true"></span>' +
    '<nav class="crumbs" aria-label="Konum"><span class="muted">Stüdyo yönetimi</span>' + ic('right') + '<b id="crumb">Genel bakış</b></nav>' +
    '<div class="top-actions"><button type="button" class="btn outline sm search" aria-label="Sayfalarda ara">' + ic('search') + '<span>Ara…</span><kbd class="kbd">Ctrl K</kbd></button>' +
    '<button type="button" class="btn ghost icon sm" id="theme-btn" aria-label="Temayı değiştir">' + ic('moon') + '</button>' +
    '<button type="button" class="btn ghost icon sm" aria-label="Bildirimler">' + ic('bell') + '</button></div>';
  swap();

  /* Gezinme */
  var views = Array.prototype.slice.call(document.querySelectorAll('.view'));
  function route() {
    var name = (location.hash || '#genel-bakis').slice(1);
    var view = views.filter(function (v) { return v.getAttribute('data-view') === name; })[0];
    var ph = document.querySelector('[data-view="taslak"]');
    views.forEach(function (v) { v.hidden = true; });
    if (view) view.hidden = false;
    else if (window.__stateShow) window.__stateShow('404', name);
    else { ph.hidden = false; document.getElementById('ph-title').textContent = titles[name] || 'Yardım'; }
    document.querySelectorAll('[data-route]').forEach(function (a) {
      if (a.getAttribute('data-route') === ({ seans: 'program', etkinlik: 'etkinlikler', uye: 'uyeler', 'uye-birlestir': 'uyeler', 'uye-hesaplar': 'uyeler' }[name] || name)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.getElementById('crumb').textContent = titles[name] || (view ? 'Yardım' : 'Sayfa bulunamadı');
    document.body.classList.remove('sb-open');
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();

  /* Menü daralt / mobil aç */
  document.getElementById('sb-toggle').addEventListener('click', function () {
    if (window.matchMedia('(max-width: 900px)').matches) document.body.classList.toggle('sb-open');
    else { document.body.classList.toggle('sb-collapsed'); try { localStorage.setItem('v2-sb', document.body.classList.contains('sb-collapsed') ? '1' : ''); } catch (e) {} }
  });
  document.getElementById('scrim').addEventListener('click', function () { document.body.classList.remove('sb-open'); });
  try { if (localStorage.getItem('v2-sb')) document.body.classList.add('sb-collapsed'); } catch (e) {}

  /* Tema */
  var root = document.documentElement;
  function effective() {
    var t = root.getAttribute('data-theme');
    return t || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function setTheme(mode) {
    if (mode === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', mode);
    try { localStorage.setItem('v2-theme', mode); } catch (e) {}
    document.querySelectorAll('[data-theme-set]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === mode)); });
    var btn = document.getElementById('theme-btn');
    btn.innerHTML = ic(effective() === 'dark' ? 'sun' : 'moon');
  }
  document.getElementById('theme-btn').addEventListener('click', function () { setTheme(effective() === 'dark' ? 'light' : 'dark'); });
  document.querySelectorAll('[data-theme-set]').forEach(function (b) { b.addEventListener('click', function () { setTheme(b.getAttribute('data-theme-set')); }); });
  var saved = 'system'; try { saved = localStorage.getItem('v2-theme') || 'system'; } catch (e) {}
  setTheme(saved);

  /* Görünüm tercihleri: bu cihazda, anında */
  (function () {
    var r = document.documentElement, ids = ['f-tz', 'f-hb', 'f-ol', 'f-kn'];
    function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function apply() { r.style.fontSize = document.getElementById('f-ol').value === '100' ? '' : String(+document.getElementById('f-ol').value) + '%'; if (document.getElementById('f-kn').value === 'high') r.setAttribute('data-contrast', 'high'); else r.removeAttribute('data-contrast'); }
    ids.forEach(function (id) { try { var v = localStorage.getItem('v2-' + id); if (v) document.getElementById(id).value = v; } catch (e) {} });
    apply();
    ids.forEach(function (id) { document.getElementById(id).addEventListener('change', function () { put('v2-' + id, this.value); apply(); toast('Görünüm tercihi uygulandı'); }); });
    document.getElementById('f-dil').addEventListener('change', function () { if (this.value !== 'Türkçe') { this.value = 'Türkçe'; toast('English henüz yok, Türkçe kalır'); } });
  })();

  /* Hesap sekmeleri */
  var tabs = document.querySelectorAll('[data-tab]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
      document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t.getAttribute('data-tab'); });
    });
  });

  /* Profil formu: tek kaydet çubuğu, değişiklik olunca açılır */
  var form = document.getElementById('profile-form');
  var save = document.getElementById('save');
  var cancel = document.getElementById('cancel');
  var status = document.getElementById('save-status');
  var fields = Array.prototype.slice.call(form.querySelectorAll('input:not([readonly])'));
  var base = fields.map(function (f) { return f.value; });
  function dirty() { return fields.some(function (f, i) { return f.value !== base[i]; }); }
  function sync() {
    var d = dirty();
    save.disabled = !d; cancel.disabled = !d;
    status.textContent = d ? 'Kaydedilmemiş değişiklikler var' : 'Tüm değişiklikler kaydedildi';
    status.classList.toggle('dirty', d);
  }
  form.addEventListener('input', sync);
  form.addEventListener('submit', function (e) { e.preventDefault(); base = fields.map(function (f) { return f.value; }); sync(); status.textContent = 'Profil kaydedildi'; });
  cancel.addEventListener('click', function () { fields.forEach(function (f, i) { f.value = base[i]; }); sync(); });
  sync();

export { $, P, SHARED, emptyRow, groups, ic, swap, titles, toast };

/* ---------- Üye tarafı: kişi birleştirme, davetler ve hesaplar, adaylar (kurgusal veri; Üyeler, Finans ve Belgeler ile tutarlı) ---------- */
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

    
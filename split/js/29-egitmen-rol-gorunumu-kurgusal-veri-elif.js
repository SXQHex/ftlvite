/* ---------- Eğitmen rol görünümü (kurgusal veri; Elif K. olarak giriş). Yönetim kabuğunda sadeleştirilmiş görünüm ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var ME = 'Elif K.', TODAY = new Date(2026, 10, 4), NOW = 14 * 60 + 20, STUDIO_OFF = -180;
    var DN = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], DL = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'], MN = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var ALLOWED = ['egt-bugun', 'egt-program', 'egt-seans', 'egt-hakedis', 'hesap', 'yardim'];
    var role = 'admin', cur = null, from = 'egt-bugun', wkOff = 0, ehTab = 'lines';
    var ST = {};
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
    function mon(d) { var x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); x.setHours(0, 0, 0, 0); return x; }
    function pad(n) { return ('0' + n).slice(-2); }
    function hm(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
    function pm(t) { var p = (t || '').split(':'); return p.length === 2 && p[0] !== '' ? +p[0] * 60 + +p[1] : NaN; }
    function fd(d) { return d.getDate() + ' ' + MN[d.getMonth()]; }
    function money(n) { return (n < 0 ? '-' : '') + '₺' + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function isToday(d) { return iso(d) === iso(TODAY); }

    /* Saat dilimi: kayıtlar hep stüdyo saatiyle tutulur, cihaz saati yalnız gösterimdir */
    function devMode() { var s = $$('f-tz'); return s && s.value === 'device'; }
    function devOff(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTimezoneOffset(); }
    function shown(mins, d) {
      if (!devMode()) return hm(mins);
      var utc = mins + STUDIO_OFF, loc = utc - devOff(d), day = Math.floor(loc / 1440), t = ((loc % 1440) + 1440) % 1440;
      return hm(t) + (day > 0 ? ' (+1)' : day < 0 ? ' (-1)' : '');
    }
    function tzNote(d0, d1) {
      if (!devMode()) return '<p class="status" style="margin-bottom:12px">Saatler stüdyo saatiyle gösterilir (UTC+3).</p>';
      var o = devOff(d0), msg = '', cut = (-o) / 60;
      msg = 'Saatler cihaz saatinle gösteriliyor (UTC' + (cut >= 0 ? '+' : '') + cut + '). Yoklama ve hakediş kayıtları her zaman stüdyo saatiyle tutulur.';
      if (d1 && devOff(d1) !== o) msg += ' Bu hafta cihaz saat diliminde saat değişikliği var: ' + DN[0] + ' ile ' + DN[6] + ' arasında aynı seans farklı saatte görünebilir.';
      return '<p class="note" role="status" style="margin-bottom:12px">' + msg + '</p>';
    }

    /* Seanslar */
    function mine() { return SHARED.cal.filter(function (x) { return !x.once && !x.from && SHARED.coachOf(x) === ME; }); }
    function sessOn(date) { var idx = (date.getDay() + 6) % 7; return mine().filter(function (x) { return x.d === idx; }).sort(function (a, b) { return a.s - b.s; }); }
    function keyOf(s, d) { return s.id + '|' + iso(d); }
    function names(s) {
      var pool = (SHARED.stu ? SHARED.stu() : []).filter(function (x) { return x.on; }).map(function (x) { return x.n; }), out = (s.grp || []).slice();
      for (var i = 0; i < pool.length && out.length < s.h; i++) { var n = pool[(i + s.id.charCodeAt(0)) % pool.length]; if (out.indexOf(n) < 0) out.push(n); }
      return out.slice(0, s.h);
    }
    /* Durum nesnesi: bugünkü "f" seansı yönetici yoklamasıyla aynı kaydı kullanır */
    function S(s, d) {
      var k = keyOf(s, d), api = SHARED.attApi, shared = isToday(d) && s.id === 'f' && api, past = d < TODAY && !isToday(d);
      if (!ST[k]) {
        ST[k] = { act: '', why: '', marks: {}, started: past, closed: past, req: '', nm: names(s) };
        if (past) ST[k].nm.forEach(function (n, i) { ST[k].marks[n] = i === 2 ? 'no_show' : 'attended'; }); 
      }
      var o = ST[k];
      return {
        k: k, o: o,
        names: function () { return shared ? api.names() : o.nm; },
        mark: function (n) { return shared ? api.getMark(n) : o.marks[n]; },
        set: function (n, v) { if (shared) api.setMark(n, v); else o.marks[n] = v; },
        started: function () { return shared ? api.started() : o.started; },
        closed: function () { return shared ? api.closed() : o.closed; },
        start: function (t) { if (shared) api.start(t); else o.started = true; },
        close: function (att) { if (shared) api.close(); else { o.closed = true; if (SHARED.hkAdd) SHARED.hkAdd(ME, iso(d), s.t, s.l, att); } }
      };
    }
    function stateOf(s, d) {
      var x = S(s, d);
      if (x.closed()) return 'closed';
      if (x.started()) return 'live';
      if (d > TODAY && !isToday(d)) return 'future';
      if (isToday(d)) { if (NOW < s.s - 15) return 'early'; if (NOW > s.s + s.l) return 'late'; return 'ready'; }
      return 'closed';
    }
    var BD = { closed: ['badge soft', 'Yoklama kapandı'], live: ['badge solid', 'Yoklama açık'], future: ['badge soft', 'Planlandı'], early: ['badge soft', 'Planlandı'], late: ['badge', 'Yoklama bekliyor'], ready: ['badge', 'Yoklama açılabilir'] };
    function badge(st) { return '<span class="' + BD[st][0] + '">' + BD[st][1] + '</span>'; }
    function pend(d) { return sessOn(d).filter(function (s) { var st = stateOf(s, d); return st === 'ready' || st === 'late' || st === 'live'; }).length; }

    /* Bugün */
    function slot(s, d, nextId) {
      var st = stateOf(s, d), open = st === 'ready' || st === 'late' || st === 'live', act = open ? 'Yoklama' : st === 'closed' ? 'Görüntüle' : 'Aç';
      return '<li class="slot' + (st === 'closed' ? ' done' : '') + (s.id === nextId ? ' next' : '') + '"><div class="time"><b class="tnum">' + shown(s.s, d) + '</b><span class="tnum">' + s.l + ' dk</span></div><div><h3>' + esc(s.t) + '</h3><p class="meta">' + esc(s.r) + ' · ' + s.h + ' üye' + (isToday(d) ? '' : ' · ' + DL[(d.getDay() + 6) % 7]) + '</p></div><div class="slot-end">' + badge(st) + '<button type="button" class="btn ' + (open ? '' : 'outline') + ' sm" data-open="' + s.id + '" data-date="' + iso(d) + '">' + act + '</button></div></li>';
    }
    function renderToday() {
      var d = TODAY, today = sessOn(d), wk = mon(d), all = [];
      for (var i = 0; i < 7; i++) { sessOn(addD(wk, i)).forEach(function (s) { all.push([s, addD(wk, i)]); }); }
      var nxt = today.filter(function (s) { var st = stateOf(s, d); return st !== 'closed'; })[0];
      var hrs = all.reduce(function (a, x) { return a + x[0].l; }, 0) / 60, lines = SHARED.hkOf ? SHARED.hkOf(ME) : null;
      var kas = lines ? lines.rows.filter(function (r) { return r.x.d.indexOf('2026-11') === 0; }).reduce(function (a, r) { return a + r.x.amt; }, 0) : 0;
      function kpi(l, v, sub) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum">' + v + '</b><span class="sub">' + sub + '</span></div>'; }
      $$('eb-kpi').innerHTML = kpi('Bugün', today.length + ' seans', hm(today[0] ? today[0].s : 0) + ' ile ' + hm(today.length ? today[today.length - 1].s + today[today.length - 1].l : 0)) + kpi('Yoklama bekleyen', pend(d), pend(d) ? 'Seansı aç ve işaretle' : 'Bekleyen yok') + kpi('Bu hafta', all.length + ' seans', String(hrs).replace('.', ',') + ' saat') + kpi('Kasım hakedişim', money(kas), 'Kapanan seanslar');
      $$('eb-tz').innerHTML = tzNote(wk, addD(wk, 6));
      $$('eb-list').innerHTML = today.map(function (s) { return slot(s, d, nxt && nxt.id); }).join('') || '<li class="slot empty"><span class="muted">Bugün seansın yok.</span></li>';
      var later = all.filter(function (x) { return x[1] > d; });
      $$('eb-next').innerHTML = later.map(function (x) { return slot(x[0], x[1], ''); }).join('') || '<li class="slot empty"><span class="muted">Bu hafta başka seansın yok.</span></li>';
      swap($$('eb-list'));
    }

    /* Programım */
    function renderProg() {
      var wk = addD(mon(TODAY), wkOff * 7), end = addD(wk, 6), n = 0, mins = 0, h = '';
      $$('ep-range').textContent = fd(wk) + ' - ' + fd(end) + ' ' + end.getFullYear();
      $$('ep-tz').innerHTML = tzNote(wk, end);
      for (var i = 0; i < 7; i++) {
        var d = addD(wk, i), ss = sessOn(d);
        h += '<p class="sb-label tnum" style="padding:8px 20px 4px' + (i ? ';border-top:1px solid var(--border);margin-top:4px' : '') + '">' + DL[i] + ', ' + fd(d) + (isToday(d) ? ' · bugün' : '') + '</p>';
        if (!ss.length) h += '<p class="muted" style="padding:0 20px 8px">Seans yok</p>';
        ss.forEach(function (s) { n++; mins += s.l; h += '<ul class="timeline" style="margin:0">' + slot(s, d, '') + '</ul>'; });
      }
      $$('ep-sum').textContent = n + ' seans, ' + String(mins / 60).replace('.', ',') + ' saat';
      $$('ep-body').innerHTML = h; swap($$('ep-body'));
    }
    $$('ep-prev').addEventListener('click', function () { wkOff--; renderProg(); });
    $$('ep-next').addEventListener('click', function () { wkOff++; renderProg(); });
    $$('ep-today').addEventListener('click', function () { wkOff = 0; renderProg(); });

    /* Seans yoklaması */
    function actDiff(s) { var v = pm($$('es-act').value); return isNaN(v) ? null : v - s.s; }
    function renderSeans() {
      if (!cur) { var t = sessOn(TODAY)[0]; cur = { s: t, d: TODAY }; }
      var s = cur.s, d = cur.d, x = S(s, d), st = stateOf(s, d), o = x.o;
      $$('es-back').querySelector('span').textContent = from === 'egt-program' ? 'Programım' : 'Bugün'; $$('es-back').setAttribute('href', '#' + from);
      $$('es-title').textContent = s.t;
      $$('es-badges').innerHTML = badge(st) + '<span class="badge soft">' + (s.grp ? 'Sabit grup' : 'Grup dersi') + '</span>' + (o.req ? '<span class="badge">Düzeltme talebi gönderildi</span>' : '');
      var ct = (d < TODAY || isToday(d) && NOW > s.s + s.l) ? '' : '';
      $$('es-facts').innerHTML = '<div><span class="k">Tarih</span><b>' + fd(d) + ', ' + DL[(d.getDay() + 6) % 7] + '</b></div><div><span class="k">Saat</span><b class="tnum">' + shown(s.s, d) + ' - ' + shown(s.s + s.l, d) + '</b></div><div><span class="k">Süre</span><b class="tnum">' + s.l + ' dk</b></div><div><span class="k">Salon</span><b>' + esc(s.r) + '</b></div>';
      $$('es-tz').innerHTML = devMode() ? tzNote(d, d) : '';
      var started = x.started(), closed = x.closed();
      $$('es-start').hidden = started; $$('es-live').hidden = !started;
      $$('es-plan').value = hm(s.s);
      if (!started) {
        if (!$$('es-act').value || $$('es-act').getAttribute('data-k') !== x.k) { $$('es-act').value = hm(s.s); $$('es-act').setAttribute('data-k', x.k); $$('es-why').value = ''; }
        var df = actDiff(s), late = df !== null && Math.abs(df) >= 5, err = '';
        if (df === null) err = 'Fiilî başlangıç saatini yaz.'; else if (st === 'future') err = 'Yoklama seans gününde açılır (' + fd(d) + ').'; else if (st === 'early') err = 'Yoklama ' + hm(s.s - 15) + '\'te açılır. Planlanan başlangıçtan 15 dakika önce başlayabilirsin.'; else if (pm($$('es-act').value) > s.s + s.l) err = 'Fiilî başlangıç seans bitişinden (' + hm(s.s + s.l) + ') sonra olamaz.'; else if (pm($$('es-act').value) < s.s - 15) err = 'Fiilî başlangıç planlanandan 15 dakikadan fazla erken olamaz.';
        $$('es-why-w').hidden = !late;
        var msg = err || (st === 'late' ? 'Seans bitti ama yoklama açılmadı. Gerçek başlangıcı yazıp gerekçeyi ekle.' : '');
        $$('es-sh').hidden = !msg; $$('es-sh').textContent = msg;
        $$('es-go').disabled = !!err || (late && !$$('es-why').value.trim());
        $$('es-sub').textContent = st === 'closed' ? '' : 'Fiilî başlangıcı yaz, yoklamayı başlat. Planlanandan 5 dakika veya daha fazla farklıysa gerekçe zorunlu.';
        $$('es-act').disabled = $$('es-why').disabled = !(st === 'ready' || st === 'late');
        return;
      }
      var nm = x.names(), a = 0, n = 0;
      nm.forEach(function (p) { var m = x.mark(p); if (m === 'attended') a++; else if (m === 'no_show') n++; });
      var miss = nm.length - a - n;
      $$('es-sub').textContent = closed ? 'Yoklama kapandı. Düzeltmeyi yalnızca yönetici yapar.' : (o.act ? 'Fiilî başlangıç ' + o.act + (o.why ? ' · ' + esc(o.why) : '') : 'Yoklama açık.');
      $$('es-sum').textContent = 'Geldi ' + a + ', gelmedi ' + n + ', işaretlenmemiş ' + miss;
      $$('es-draft').hidden = closed;
      $$('es-list').innerHTML = nm.map(function (p) {
        var m = x.mark(p), dis = closed ? ' disabled' : '', ini = p.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2);
        return '<li><span class="who"><span class="avatar sm">' + ini + '</span>' + esc(p) + '</span><div class="seg sm" role="group" aria-label="' + esc(p) + ' yoklama"><button type="button" class="ok" data-m="attended" data-n="' + esc(p) + '" aria-pressed="' + (m === 'attended') + '"' + dis + '>Geldi</button><button type="button" class="no" data-m="no_show" data-n="' + esc(p) + '" aria-pressed="' + (m === 'no_show') + '"' + dis + '>Gelmedi</button></div></li>';
      }).join('');
      $$('es-ae').hidden = !(!closed && miss > 0); $$('es-ae').textContent = miss + ' üye işaretlenmedi. Yoklamayı kapatmak için hepsini işaretle. İşaretlerin taslak olarak saklanır, sayfadan çıksan da kaybolmaz.';
      $$('es-close').hidden = closed; $$('es-close').disabled = miss > 0 || !nm.length;
      $$('es-fix').hidden = !closed || !!o.req; 
      var cr = SHARED.corrOf ? SHARED.corrOf((cur.s && cur.s.t) || 'Seans') : null; if (cr && cr.st === 'no' && o.req) { o.req = ''; o.rej = cr.why; }
      $$('es-hint').textContent = closed ? (o.req ? 'Düzeltme talebin yöneticide: ' + o.req + (cr && cr.st === 'ok' ? ' · Yönetici kabul etti, yoklamayı düzeltecek.' : '') : o.rej ? 'Düzeltme talebin reddedildi: ' + o.rej + ' Yeni gerekçeyle tekrar isteyebilirsin.' : 'Hatalı işaret varsa gerekçeyle düzeltme iste.') : 'Kapatınca hak tüketimi uygulanır ve hakediş satırı oluşur.'; $$('es-fix').hidden = !closed || !!o.req;
    }
    $$('es-act').addEventListener('input', renderSeans); $$('es-why').addEventListener('input', renderSeans);
    $$('es-go').addEventListener('click', function () {
      if ($$('es-go').disabled) return; var x = S(cur.s, cur.d); x.o.act = $$('es-act').value; x.o.why = $$('es-why-w').hidden ? '' : $$('es-why').value.trim();
      x.start(x.o.act); renderSeans(); toast('Yoklama başladı, fiilî başlangıç ' + x.o.act + ' kaydedildi');
    });
    $$('es-list').addEventListener('click', function (e) { var b = e.target.closest('button[data-m]'); if (!b || b.disabled) return; S(cur.s, cur.d).set(b.getAttribute('data-n'), b.getAttribute('data-m')); renderSeans(); });

    /* Onay penceresi */
    var dl = $$('egt-dlg'), sc = $$('egt-scrim'), dMode = '';
    function dOpen(mode) {
      var s = cur.s, x = S(s, cur.d), nm = x.names(), a = nm.filter(function (p) { return x.mark(p) === 'attended'; }).length, n = nm.length - a, c = SHARED.hkCalc ? SHARED.hkCalc(ME, s.l, a) : null;
      dMode = mode; $$('egt-dwhy').value = ''; $$('egt-dwhy-w').hidden = mode !== 'fix';
      if (mode === 'close') {
        $$('egt-dt').textContent = 'Yoklamayı kapat'; $$('egt-dok').textContent = 'Kapat';
        $$('egt-db').innerHTML = '<ul class="aff"><li><b>Yoklama</b><span class="ch">' + a + ' geldi, ' + n + ' gelmedi. Kapanınca işaretleri yalnızca yönetici düzeltir.</span></li><li><b>Üye hakları</b><span class="ch">Hak tüketimi stüdyo politikasına göre uygulanır.</span></li><li><b>Hakedişin</b><span class="ch">' + (c ? money(c.amt) + ', ' + esc(c.basis) : 'Anlaşmana göre') + ' satırı Hakedişim sayfasına eklenir.</span></li></ul>';
        $$('egt-dok').disabled = false;
      } else {
        $$('egt-dt').textContent = 'Düzeltme iste'; $$('egt-dok').textContent = 'Yöneticiye gönder';
        $$('egt-db').innerHTML = '<p class="muted">Kapalı yoklamayı yalnızca yönetici değiştirir. Hangi üyenin işaretinin neden yanlış olduğunu yaz, yönetici incelediğinde hak ve hakediş yeniden hesaplanır.</p>'; $$('egt-dok').disabled = true;
      }
      dl.hidden = sc.hidden = false; (mode === 'fix' ? $$('egt-dwhy') : $$('egt-dok')).focus();
    }
    function dClose() { dl.hidden = sc.hidden = true; }
    $$('egt-dwhy').addEventListener('input', function () { if (dMode === 'fix') $$('egt-dok').disabled = !$$('egt-dwhy').value.trim(); });
    $$('egt-dcancel').addEventListener('click', dClose); sc.addEventListener('click', dClose);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dl.hidden) dClose(); });
    $$('egt-dok').addEventListener('click', function () {
      if ($$('egt-dok').disabled) return; var x = S(cur.s, cur.d);
      if (dMode === 'close') { var att = x.names().filter(function (p) { return x.mark(p) === 'attended'; }).length; dClose(); x.close(att); renderSeans(); toast('Yoklama kapatıldı, hakedişin eklendi'); if (SHARED.audit) SHARED.audit('Yoklama', 'Yoklama kapatıldı', (cur.s && cur.s.t) || 'Seans', 'ok', att + ' kişi geldi · Eğitmen paneli'); }
      else { x.o.req = $$('egt-dwhy').value.trim(); x.o.rej = ''; var sn = (cur.s && cur.s.t) || 'Seans'; if (SHARED.corrClear) SHARED.corrClear(sn); if (SHARED.ibAdd) SHARED.ibAdd({ kind: 'Talep', title: 'Elif K. yoklama düzeltmesi istedi: ' + sn, body: 'Elif K. kapanmış ' + sn + ' yoklamasında düzeltme istiyor. Gerekçe: ' + x.o.req + ' Kapalı yoklamayı yalnızca yönetici değiştirir; düzeltince hak ve hakediş yeniden hesaplanır.', ctx: [['Eğitmen', 'Elif K.'], ['Seans', sn], ['Gerekçe', x.o.req]], acts: [['Programı aç', '#program']], corr: { st: 'wait', sn: sn } }); if (SHARED.audit) SHARED.audit('Yoklama', 'Düzeltme istendi', sn, 'ok', 'Elif K.'); dClose(); renderSeans(); toast('Düzeltme talebi yöneticiye gönderildi'); }
    });
    $$('es-close').addEventListener('click', function () { if (!$$('es-close').disabled) dOpen('close'); });
    $$('es-fix').addEventListener('click', function () { dOpen('fix'); });

    /* Dijital anlaşma kabulü: metin içerik kataloğundaki instructor.agreement; yayınlı metin yoksa kabul üretilemez */
    function agrBlock() {
      var a = SHARED.agrAcc ? SHARED.agrAcc(ME) : null; if (!a) return '';
      var h = '<div class="row" style="padding:12px 0 0;margin-top:12px;border-top:1px solid var(--border)"><div><p class="t">Anlaşma metni' + (a.rev ? ' · r' + a.rev : '') + '</p><p class="d">';
      if (a.st === 'cfg') return h + 'Stüdyo henüz onaylı bir anlaşma metni yayınlamadı. Ücret koşullarını yukarıdan okuyabilirsin, kabul metin yayınlanınca açılır.</p></div><span class="badge soft">Metin yok</span></div>';
      if (a.st === 'ok') return h + 'Bu revizyonu ' + a.at + ' tarihinde kabul ettin.</p></div><span class="badge ok"><i data-i="check"></i>Kabul edildi</span></div>';
      return h + (a.st === 'old' ? 'Metin güncellendi (r' + a.acc + ' kabul etmiştin). Yeni revizyonu okuyup yeniden kabul et.' : 'Henüz kabul etmedin. Okuyup kabul et.') + '</p></div><button type="button" class="btn sm" id="eh-agr-b">Oku ve kabul et</button></div>';
    }
    $$('eh-agr').addEventListener('click', function (e) {
      if (!e.target.closest('#eh-agr-b')) return; var a = SHARED.agrAcc(ME), c = SHARED.catGet('instructor.agreement');
      SHARED.dlg({ t: 'Eğitmen anlaşması · r' + c.rev, b: '<div style="border:1px solid var(--border);border-radius:10px;padding:12px;max-height:14rem;overflow:auto"><p class="muted">' + esc(c.txt) + '</p></div><label class="opt" style="margin-top:12px"><input type="checkbox" id="eh-agr-ok"><span><b>Okudum ve kabul ediyorum</b><small>Kabulün revizyon ve zaman bilgisiyle kaydedilir.</small></span></label>', ok: 'Kabul et', dis: true, fn: function () { SHARED.agrAccept(ME); renderHk(); toast('Anlaşma kabul edildi'); } });
      $$('eh-agr-ok').addEventListener('change', function () { $$('tm-dok').disabled = !this.checked; });
    });

    /* Hakedişim */
    function renderHk() {
      var per = $$('eh-per').value, H = SHARED.hkOf(ME);
      var rows = H.rows.filter(function (r) { return per === 'all' || r.x.d.indexOf(per) === 0; }).sort(function (a, b) { return a.x.d < b.x.d ? 1 : a.x.d > b.x.d ? -1 : b.x.id - a.x.id; });
      var pays = H.pays.filter(function (p) { return per === 'all' || p.d.indexOf(per) === 0; }).sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : b.id - a.id; });
      var tot = rows.reduce(function (a, r) { return a + r.x.amt; }, 0), pd = rows.reduce(function (a, r) { return a + r.paid; }, 0);
      function kpi(l, v, sub, c) { return '<div class="kpi card"><span class="l">' + l + '</span><b class="tnum"' + (c ? ' style="color:' + c + '"' : '') + '>' + v + '</b><span class="sub">' + sub + '</span></div>'; }
      $$('eh-kpi').innerHTML = kpi('Toplam hakediş', money(tot), rows.length + ' kapanan seans') + kpi('Ödenen', money(pd), 'Ödemeler satırlara sırayla uygulanır') + kpi('Kalan', money(tot - pd), tot - pd ? 'Ödeme bekliyor' : 'Borç yok', tot - pd ? 'var(--destructive)' : '');
      var g = H.agr; $$('eh-agr').innerHTML = g ? '<div class="row" style="padding:0"><div><p class="t">Geçerli anlaşman</p><p class="d">' + H.rate + ' · v' + g.v + ', ' + g.from.split('-').reverse().slice(0, 2).join('.') + ' tarihinden beri. Ücret değişikliği yeni sürüm olarak yöneticide yayınlanır, eski seanslar eski ücretle kalır.</p></div></div>' + agrBlock() : '';
      $$('eh-lines').innerHTML = '<table class="list static"><thead><tr><th>Tarih</th><th>Seans</th><th>Hesap</th><th class="r">Tutar</th><th>Durum</th></tr></thead><tbody>' + (rows.map(function (r) {
        var x = r.x, st = r.paid >= x.amt ? '<span class="badge ok">Ödendi</span>' : r.paid > 0 ? '<span class="badge">Kısmi</span>' : '<span class="badge soft">Bekliyor</span>', d = x.d.split('-');
        return '<tr><td class="tnum">' + (+d[2]) + ' ' + MN[+d[1] - 1] + (x.live ? ' <span class="badge solid">Yeni</span>' : '') + '</td><td><span class="nm"><span>' + esc(x.t) + '</span><small class="tnum">' + x.l + ' dk · ' + x.att + ' katılımcı</small></span></td><td class="muted">' + esc(x.basis) + ' · v' + x.v + '</td><td class="r tnum">' + money(x.amt) + '</td><td>' + st + '</td></tr>';
      }).join('') || '<tr><td colspan="5" class="muted" style="padding:32px 0;text-align:center">Bu dönemde hakediş satırı yok.</td></tr>') + '</tbody></table>';
      $$('eh-pays').innerHTML = '<table class="list static"><thead><tr><th>Tarih</th><th>İşlem</th><th>Yöntem</th><th class="r">Tutar</th></tr></thead><tbody>' + (pays.map(function (p) {
        var d = p.d.split('-'); return '<tr><td class="tnum">' + (+d[2]) + ' ' + MN[+d[1] - 1] + '</td><td>' + (p.kind === 'c' ? 'Düzeltme' : 'Ödeme') + (p.note ? '<span class="muted"> · ' + esc(p.note) + '</span>' : '') + '</td><td class="muted">' + esc(p.m) + '</td><td class="r tnum">' + money(p.amt) + '</td></tr>';
      }).join('') || '<tr><td colspan="4" class="muted" style="padding:32px 0;text-align:center">Bu dönemde ödeme yok.</td></tr>') + '</tbody></table>';
      $$('eh-lines').hidden = ehTab !== 'lines'; $$('eh-pays').hidden = ehTab !== 'pays';
      document.querySelectorAll('[data-eh]').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-eh') === ehTab)); });
    }
    $$('eh-per').addEventListener('change', renderHk);
    document.querySelectorAll('[data-eh]').forEach(function (b) { b.addEventListener('click', function () { ehTab = b.getAttribute('data-eh'); renderHk(); }); });

    /* Açma bağlantıları */
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-open][data-date]'); if (!b) return;
      var p = b.getAttribute('data-date').split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]), s = mine().filter(function (x) { return x.id === b.getAttribute('data-open'); })[0];
      if (!s) return; cur = { s: s, d: d }; from = location.hash === '#egt-program' ? 'egt-program' : 'egt-bugun'; $$('es-act').removeAttribute('data-k'); location.hash = '#egt-seans';
    });

    /* Rol değiştirme: eğitmen menüsü ayrı katman, yönetici menüsü olduğu gibi kalır */
    var sbEl = $$('sidebar'), nav = sbEl.querySelector('.sb-nav'), foot = sbEl.querySelector('.sb-foot');
    var eNav = document.createElement('nav'); eNav.className = 'sb-nav'; eNav.setAttribute('aria-label', 'Eğitmen menüsü'); eNav.hidden = true;
    eNav.innerHTML = '<div class="sb-group"><p class="sb-label">Çalışma</p>' + [['egt-bugun', 'Bugün', 'layout'], ['egt-program', 'Programım', 'calendar'], ['egt-hakedis', 'Hakedişim', 'wallet']].map(function (i) { return '<a class="sb-item" href="#' + i[0] + '" data-route="' + i[0] + '" title="' + i[1] + '">' + ic(i[2]) + '<span>' + i[1] + '</span>' + (i[0] === 'egt-bugun' ? '<em class="count" id="egt-cnt" style="font-style:normal"></em>' : '') + '</a>'; }).join('') + '</div>';
    var eFoot = document.createElement('div'); eFoot.className = 'sb-foot'; eFoot.hidden = true;
    eFoot.innerHTML = '<a class="sb-item" href="#yardim" data-route="yardim" title="Yardım">' + ic('help') + '<span>Yardım</span></a><a class="user" href="#hesap" data-route="hesap" title="Hesabım"><span class="avatar">EK</span><span class="studio-txt"><b>Elif Kara</b><small>Eğitmen</small></span>' + ic('updown') + '</a>';
    nav.after(eNav); foot.after(eFoot);
    var sw = document.createElement('div'); sw.className = 'seg sm'; sw.id = 'role-sw'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Rol görünümü (tasarım önizlemesi)');
    sw.innerHTML = '<button type="button" data-role="admin" aria-pressed="true">Yönetici</button><button type="button" data-role="egt" aria-pressed="false">Eğitmen</button>';
    var ta = document.querySelector('#topbar .top-actions'); ta.insertBefore(sw, ta.firstChild);
    function cnt() { var c = $$('egt-cnt'), n = pend(TODAY); if (c) { c.textContent = n; c.hidden = !n; } }
    function setRole(r) {
      role = r; document.body.classList.toggle('role-egt', r === 'egt'); document.body.classList.toggle('role-uye', r === 'uye');
      nav.hidden = foot.hidden = r !== 'admin'; eNav.hidden = eFoot.hidden = r !== 'egt';
      document.querySelector('.app').hidden = r === 'uye' || r === 'pub' || r === 'auth' || r === 'op'; $$('opshell').hidden = r !== 'op'; $$('mshell').hidden = r !== 'uye'; $$('pubshell').hidden = r !== 'pub'; $$('authshell').hidden = r !== 'auth'; document.body.classList.toggle('role-pub', r === 'pub'); document.body.classList.toggle('role-auth', r === 'auth');
      document.querySelectorAll('[data-role]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-role') === r)); });
      var cr = document.querySelector('#topbar .crumbs .muted'); if (cr) cr.textContent = r === 'egt' ? 'Eğitmen paneli' : 'Stüdyo yönetimi';
      var lg = sbEl.querySelector('.studio .studio-txt small'); if (lg) lg.textContent = r === 'egt' ? 'Eğitmen paneli' : (SHARED.centerLabel ? SHARED.centerLabel() : 'Merkez şube');
      var pf = r === 'egt' ? ['Elif', 'Kara', 'Elif Kara', 'elif.kara@ornek.test', '+90 532 000 00 07'] : r === 'admin' ? ['Ayşe', 'Yılmaz', 'Ayşe Yılmaz', 'ayse@ornek.test', '+90 532 000 00 00'] : null;
      if (pf) ['f-ad', 'f-soyad', 'f-gorunen', 'f-posta', 'f-tel'].forEach(function (id, i) { var el = $$(id); if (el) el.value = pf[i]; });
      cnt();
    }
    /* Personel izinleri → sayfa görünürlüğü (Ekip > "Bu kişi olarak görüntüle") */
    var ACT = null, PAGEP = { uyeler: [0], uye: [0], 'uye-birlestir': [1], 'uye-hesaplar': [1], program: [2, 3], seans: [2, 3], etkinlikler: [3], etkinlik: [3], paketler: [4], finans: [4], hakedis: [5], adaylar: [6], otomasyon: [7], raporlar: [8], studyo: [9] }, OWN = ['denetim', 'ayarlar', 'merkezler'];
    function actOk(name) { if (!ACT) return true; if (OWN.indexOf(name) > -1) return false; var need = PAGEP[name]; return !need || need.some(function (i) { return ACT.ok[i]; }); }
    SHARED.actAs = function (n, ok) {
      ACT = n ? { n: n, ok: ok } : null; $$('act-bar').hidden = !ACT; if (ACT) $$('act-t').textContent = n + ' olarak görüntülüyorsun. Yalnız bu kişinin izinleri olan sayfalar görünür.';
      document.querySelectorAll('.sb-nav .sb-item').forEach(function (a) { a.style.display = actOk(a.getAttribute('data-route')) ? '' : 'none'; });
      document.querySelectorAll('.sb-nav .sb-group').forEach(function (g) { g.style.display = [].some.call(g.querySelectorAll('.sb-item'), function (a) { return a.style.display !== 'none'; }) ? '' : 'none'; });
      if (location.hash === '#genel-bakis') window.dispatchEvent(new Event('hashchange')); else location.hash = '#genel-bakis';
      toast(ACT ? n + ' olarak görüntüleniyor' : 'Yönetici görünümü');
    };
    $$('act-off').addEventListener('click', function () { SHARED.actAs(null); });
    function roleTo(r) {
      if (r === role) return; setRole(r); var h = r === 'egt' ? '#egt-bugun' : r === 'uye' ? '#m-dersler' : r === 'pub' ? '#p-takvim' : r === 'auth' ? '#a-giris' : '#genel-bakis';
      if (location.hash === h) window.dispatchEvent(new Event('hashchange')); else location.hash = h;
      toast(r === 'egt' ? 'Eğitmen görünümü: Elif Kara' : r === 'uye' ? 'Üye görünümü: Selin Aksoy' : r === 'pub' ? 'Ziyaretçi önizlemesi' : r === 'auth' ? 'Çıkış yapıldı' : 'Yönetici görünümü');
    }
    SHARED.roleTo = roleTo;
    sw.addEventListener('click', function (e) { var b = e.target.closest('button[data-role]'); if (b) roleTo(b.getAttribute('data-role')); });
    titles['egt-bugun'] = 'Bugün'; titles['egt-program'] = 'Programım'; titles['egt-seans'] = 'Seans yoklaması'; titles['egt-hakedis'] = 'Hakedişim';
    function after() {
      var name = (location.hash || '#genel-bakis').slice(1);
      if (name.indexOf('o-') === 0 && role !== 'op') { setRole('op'); window.dispatchEvent(new Event('hashchange')); return; }
      if (role === 'op') { if (name.indexOf('o-') !== 0) { location.hash = '#o-organizasyonlar'; return; } SHARED.opRender(name); return; }
      if (name.indexOf('a-') === 0 && role !== 'auth') { setRole('auth'); window.dispatchEvent(new Event('hashchange')); return; }
      if (role === 'auth') { if (name.indexOf('a-') !== 0) { location.hash = '#a-giris'; return; } SHARED.authRender(name); return; }
      if (name.indexOf('p-') === 0 && role !== 'pub') { setRole('pub'); window.dispatchEvent(new Event('hashchange')); return; }
      if (role === 'pub') { if (name.indexOf('p-') !== 0) { location.hash = '#p-takvim'; return; } SHARED.pubRender(); return; }
      if (name.indexOf('m-') === 0 && role !== 'uye') { setRole('uye'); window.dispatchEvent(new Event('hashchange')); return; }
      if (role === 'uye') { if (name.indexOf('m-') !== 0) { location.hash = '#m-dersler'; return; } SHARED.memberRender(); return; }
      if (name.indexOf('egt-') === 0 && role !== 'egt') { setRole('egt'); window.dispatchEvent(new Event('hashchange')); return; }
      if (role === 'admin' && SHARED.planPage && SHARED.planPage(name)) { window.__stateShow('plan', name, SHARED.planPage(name)); return; }
      if (role === 'admin' && ACT && !actOk(name) && name !== 'durumlar') { window.__stateShow('403', name, ACT.n); return; }
      if (role === 'egt' && ALLOWED.indexOf(name) < 0) { if (name !== 'durumlar') { window.__stateShow('403', name); return; } }
      if (role !== 'egt') return;
      if (name === 'egt-seans') document.querySelectorAll('[data-route]').forEach(function (a) { if (a.getAttribute('data-route') === from) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      if (name === 'egt-bugun') renderToday(); else if (name === 'egt-program') renderProg(); else if (name === 'egt-seans') renderSeans(); else if (name === 'egt-hakedis') renderHk();
      cnt();
    }
    window.addEventListener('hashchange', after);
    var tzs = $$('f-tz'); if (tzs) tzs.addEventListener('change', function () { if (role === 'egt') after(); });
    swap($$('egt-dlg')); swap(document.querySelector('[data-view="egt-bugun"]')); swap(document.querySelector('[data-view="egt-program"]')); swap(document.querySelector('[data-view="egt-seans"]')); swap(document.querySelector('[data-view="egt-hakedis"]'));
    after();
  })();

  
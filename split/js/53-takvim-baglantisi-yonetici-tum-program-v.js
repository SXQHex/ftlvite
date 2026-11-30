/* ---------- Takvim bağlantısı: yönetici (tüm program) ve eğitmen (kendi seansları) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var ST = { admin: { on: false, tok: '', at: '', n: 0 }, egt: { on: false, tok: '', at: '', n: 0 } };
    function role() { return document.body.classList.contains('role-egt') ? 'egt' : 'admin'; }
    function tok(r) { var x = ST[r]; x.n++; var a = 'k7m2xq9ta4vh8rzc3wnj5bpd6ygf', t = ''; for (var i = 0; i < 24; i++) t += a[(i * 5 + x.n * 11 + i * i * 3 + (r === 'egt' ? 7 : 0)) % a.length]; return t; }
    function url(r) { return 'https://ftksaas.example/takvim/' + (r === 'egt' ? 'egitmen' : 'program') + '/' + ST[r].tok + '.ics'; }
    function cnt(r) { var c = SHARED.cal || []; if (r === 'admin') return c.length; return c.filter(function (x) { return SHARED.coachOf && SHARED.coachOf(x) === 'Elif K.'; }).length; }
    function by(r) { return r === 'egt' ? 'Elif K.' : 'Ayşe Y.'; }
    function aud(r, act, d) { if (SHARED.audit) SHARED.audit('Takvim', act, r === 'egt' ? 'Eğitmen: Elif K.' : 'Yönetici: tüm program', 'ok', d, '', by(r)); }
    function render() {
      var el = $$('ac-cal-b'); if (!el) return; var r = role(), x = ST[r];
      $$('ac-cal-p').textContent = r === 'egt' ? 'Kendi seanslarını Google, Apple veya Outlook takviminde gör.' : 'Stüdyonun tüm programını takvim uygulamanda gör.';
      var scope = r === 'egt' ? 'Yalnızca sana atanan seanslar, haftalık ' + cnt(r) + ' ders' : 'Tüm program, haftalık ' + cnt(r) + ' seans';
      el.innerHTML = (x.on ? '<div class="mnote" style="margin:0 0 12px"><span><b>Bağlantı etkin</b><br><span class="muted">' + x.at + ' tarihinde oluşturuldu · …' + x.tok.slice(-4) + ' · ' + scope + '</span></span><span class="badge ok">Etkin</span></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn outline" id="ac-cal-rot">Bağlantıyı yenile</button><button type="button" class="btn outline" id="ac-cal-off">Bağlantıyı iptal et</button></div>'
        : '<p class="muted" style="margin:0 0 12px">Bağlantı yok. ' + scope + ' takvimine düşer. Üye adları takvimde görünmez.</p><button type="button" class="btn" id="ac-cal-new">Bağlantı oluştur</button>') +
        '<p class="hint" style="margin:12px 0 0">Bağlantıyı bilen herkes seans saatlerini görür, kimseyle paylaşma. Takvim uygulamaları birkaç saatte bir yeniler.</p>';
      if ($$('ac-cal-new')) $$('ac-cal-new').onclick = function () { make(false); };
      if ($$('ac-cal-rot')) $$('ac-cal-rot').onclick = function () { SHARED.dlg({ t: 'Bağlantıyı yenile', b: '<p class="muted">Eski bağlantı hemen çalışmaz olur. Takvim uygulamalarına yenisini yeniden eklemen gerekir.</p>', ok: 'Yenile', danger: true, fn: function () { make(true); } }); };
      if ($$('ac-cal-off')) $$('ac-cal-off').onclick = function () { SHARED.dlg({ t: 'Bağlantıyı iptal et', b: '<p class="muted">Takvimlerin güncellenmeyi bırakır. Takvimdeki seanslar kalır, uygulamandan elle silebilirsin.</p>', ok: 'İptal et', danger: true, fn: function () { var rr = role(); ST[rr].on = false; ST[rr].tok = ''; aud(rr, 'Takvim bağlantısı iptal edildi', ''); render(); toast('Takvim bağlantısı iptal edildi'); } }); };
    }
    function make(rot) {
      var r = role(); ST[r].on = true; ST[r].tok = tok(r); ST[r].at = '4 Kas'; aud(r, rot ? 'Takvim bağlantısı yenilendi' : 'Takvim bağlantısı oluşturuldu', cnt(r) + ' seans'); render();
      SHARED.dlg({ t: rot ? 'Yeni takvim bağlantın hazır' : 'Takvim bağlantın hazır', b: '<p class="muted" style="margin-top:0">Bu bağlantıyı yalnızca şimdi tam görürsün.</p><div class="field"><label class="label" for="ac-cal-u">Takvim bağlantısı</label><input class="input" id="ac-cal-u" readonly value="' + url(r) + '"></div>' });
    }
    window.addEventListener('hashchange', function () { if (location.hash === '#hesap') render(); });
    try { new MutationObserver(render).observe(document.body, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
    SHARED.calLinkRender = render; render();
  })();

})();

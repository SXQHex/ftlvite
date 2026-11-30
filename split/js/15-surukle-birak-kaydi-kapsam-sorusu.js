/* ----- Sürükle-bırak kaydı: kapsam sorusu ----- */
      const mvList = g('mv-list'), mvOk = g('mv-ok'), mvd = g('mv-dlg');
      const w = document.createElement('div'); w.id = 'mv-scope-w'; w.style.cssText = 'display:grid;gap:8px;margin-top:12px';
      w.innerHTML = '<fieldset class="scope" id="mv-scope"><legend class="label">Değişiklik kapsamı</legend><label class="opt"><input type="radio" name="mv-sc" value="one" checked><span><b>Yalnız bu hafta</b><small>Seriyi bozmaz, yalnız bu seansı taşır</small></span></label><label class="opt"><input type="radio" name="mv-sc" value="fol"><span><b>Bu ve sonraki haftalar</b><small>Seri bu seanstan itibaren yeni gün ve saatte devam eder</small></span></label></fieldset><p class="mg-warn" id="mv-err" hidden><i data-i="ban"></i><span></span></p>';
      mvList.after(w); swap(w);
      const recurring = () => Object.keys(pending).filter((k) => { const s = S.filter((x) => x.id === k.split('@')[0])[0]; return s && !s.once; });
      function mvCheck() {
        const fol = sc('mv-sc') === 'fol' && recurring().length; let err = '';
        if (fol) recurring().some((k) => { const s = S.filter((x) => x.id === k.split('@')[0])[0], wk = new Date(+k.split('@')[1]), p = pending[k]; err = clash(s, wk, 'fol', { d: p.d, s: p.s, l: p.l, r: rOf(s, wk) }); return !!err; });
        mvd.querySelector('.card-h p').textContent = fol ? 'Bu seanstan sonraki haftalar da değişir.' : 'Yalnızca bu haftanın seansları değişir.'; const eb = g('mv-err'); eb.hidden = !err; eb.querySelector('span').textContent = err; mvOk.disabled = !!err;
      }
      g('sb-save').addEventListener('click', () => { w.hidden = !recurring().length; w.querySelector('input[value="one"]').checked = true; mvCheck(); });
      w.addEventListener('change', mvCheck);
      mvOk.addEventListener('click', (ev) => {
        if (sc('mv-sc') !== 'fol' || !recurring().length) return;
        ev.stopImmediatePropagation();
        const n = Object.keys(pending).length, nt = g('mv-notify').checked;
        Object.keys(pending).forEach((k) => {
          const s = S.filter((x) => x.id === k.split('@')[0])[0], wk = new Date(+k.split('@')[1]), p = pending[k];
          if (s.once) saved[k] = p; else { const cp = { d: p.d, s: p.s, l: p.l, r: rOf(s, wk), c: cOf(s, wk) }; delete pending[k]; applyChange(s, wk, cp, 'fol'); }
        });
        Object.keys(pending).forEach((k) => { saved[k] = pending[k]; }); pending = {}; closeMv(); render();
        toast(n + ' seans kaydedildi, bu ve sonraki haftalar güncellendi' + (nt ? ', üyelere bildirim gönderildi' : ''));
      }, true);
    })();
    window.addEventListener('hashchange', function () { if (location.hash === '#program') { first = true; render(); } });
    render();
  })();

  
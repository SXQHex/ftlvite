/* ---------- Ortak onay diyaloğu ---------- */
    let dlgCb = null, dlgOpener = null;
    function dlgOpen(o) {
      dlgOpener = document.activeElement; dlgCb = o.cb;
      g('uh-dt').textContent = o.t; g('uh-db').innerHTML = o.b;
      g('uh-why-w').hidden = !o.why; g('uh-why').value = '';
      const ok = g('uh-dok'); ok.textContent = o.ok; ok.className = 'btn' + (o.danger ? ' danger' : ''); ok.disabled = !!o.why;
      g('uh-dlg').hidden = false; g('uh-dscrim').hidden = false;
      (o.why ? g('uh-why') : g('uh-dcancel')).focus();
    }
    function dlgClose() { g('uh-dlg').hidden = true; g('uh-dscrim').hidden = true; dlgCb = null; if (dlgOpener && document.contains(dlgOpener)) dlgOpener.focus(); }
    g('uh-why').addEventListener('input', () => { g('uh-dok').disabled = !g('uh-why').value.trim(); });
    g('uh-dcancel').addEventListener('click', dlgClose); g('uh-dscrim').addEventListener('click', dlgClose);
    g('uh-dok').addEventListener('click', () => { if (g('uh-dok').disabled) return; const cb = dlgCb, why = g('uh-why').value.trim(); dlgClose(); if (cb) cb(why); });

    
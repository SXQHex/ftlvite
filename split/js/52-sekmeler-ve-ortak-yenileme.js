/* ---- Sekmeler ve ortak yenileme ---- */
    SHARED.taskAdd = function (sid, text, owner) {
      if (TASKS.some((t) => !t.done && t.who.t === 'm' && t.who.sid === sid && t.text === text)) return false;
      tkAdd(M(sid), 'Arama', text, BASE + 3, owner); lbAll(); return true;
    };
    function lbAll() {
      g('lt-n-tasks').textContent = TASKS.filter((t) => !t.done && taskLive(t)).length;
      g('lt-tabs').querySelectorAll('[role=tab]').forEach((b) => b.setAttribute('aria-selected', String(b.getAttribute('data-lt') === ltab)));
      view('adaylar').querySelectorAll('[data-lp]').forEach((p) => { p.hidden = p.getAttribute('data-lp') !== ltab; });
      lbRender(); ltRender(); baRender();
    }
    g('lt-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-lt]'); if (b) { ltab = b.getAttribute('data-lt'); lbAll(); } });
    document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!tkS.hidden) tkClose(); else if (!baS.hidden) baClose(); });

    uhRender(); mgAll(); ldRender(); swap(g('uh-dlg')); swap(sheet); swap(g('tk-sheet')); swap(g('ba-sheet'));
  })();
  
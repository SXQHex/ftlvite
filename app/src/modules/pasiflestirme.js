import { $ } from './kabuk.js';


  /* ---------- Pasifleştirme diyaloğu: gerekçe zorunlu ---------- */
  var dlg = $('dlg'), dsc = $('dlg-scrim');
  function closeDlg() { dlg.hidden = true; dsc.hidden = true; }

export { closeDlg, dlg, dsc };

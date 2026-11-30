import { $, toast } from './kabuk.js';
import { closeDlg, dlg, dsc } from './pasiflestirme.js';
import { cur } from './uyeler.js';
import { closeS2, closeS3, panelRerender, sh2, sh3 } from './uye-islemleri.js';
document.addEventListener('click', function (e) {
    if (e.target.closest('#pf-off')) { $('dlg-sub').textContent = cur().n + ' artık yeni rezervasyon yapamaz.'; $('dlg-neden').value = ''; $('dlg-ok').disabled = true; dlg.hidden = false; dsc.hidden = false; $('dlg-neden').focus(); }
    if (e.target.closest('#pf-on')) { cur().on = true; panelRerender(); toast('Üye etkinleştirildi'); }
  });
  $('dlg-neden').addEventListener('input', function () { $('dlg-ok').disabled = !$('dlg-neden').value.trim(); });
  $('dlg-cancel').addEventListener('click', closeDlg); dsc.addEventListener('click', closeDlg);
  $('dlg-ok').addEventListener('click', function () { cur().on = false; closeDlg(); panelRerender(); toast('Üye pasifleştirildi'); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (!dlg.hidden) closeDlg(); else if (!sh3.hidden) closeS3(); else if (!sh2.hidden) closeS2(); });

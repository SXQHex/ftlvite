/* ---------- Üye davet çekmecesi ---------- */
  var sh2 = $('sheet2'), sc2 = $('sheet2-scrim'), op2 = null;
  function closeS2() { sh2.hidden = true; sc2.hidden = true; if (op2) op2.focus(); }
  $('st-add').addEventListener('click', function () { if (SHARED.memActive && SHARED.memActive() >= SHARED.memLimit()) { SHARED.limitDlg(); return; } op2 = document.activeElement; $('s-eposta').value = ''; sh2.hidden = false; sc2.hidden = false; $('s-eposta').focus(); });
  $('s2-x').addEventListener('click', closeS2); $('s2-cancel').addEventListener('click', closeS2); sc2.addEventListener('click', closeS2);
  $('s2-save').addEventListener('click', function () { if (!$('s-eposta').value.trim()) { toast('E-posta zorunlu'); return; } var em = $('s-eposta').value.trim(); closeS2(); if (stu.some(function (x) { return (x.mail || '').toLowerCase() === em.toLowerCase(); })) { toast('Bu e-posta ile üye zaten var'); return; } SHARED.memberAdd({ mail: em }); toast('Davet gönderildi, üye listede'); if (SHARED.audit) SHARED.audit('Üyeler', 'Üye davet edildi', em, 'ok', ''); });

  
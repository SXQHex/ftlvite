/* ---------- Yardım (yanıtlar önizlemedeki kurallarla tutarlı) ---------- */
  (function () {
    var $$ = function (id) { return document.getElementById(id); };
    var G = [
      ['Üyeler ve haklar', [
        ['Yeni üyeyi nasıl eklerim?', '<a href="#uyeler">Üyeler</a> sayfasında "Üye davet et" düğmesine bas ve e-posta adresini yaz. Davet e-postayla gider. Üye adını, telefonunu ve diğer bilgilerini kendisi tamamlar.'],
        ['Üyenin adını, e-postasını ya da telefonunu değiştirebilir miyim?', 'Hayır. Bu bilgileri yalnızca üyenin kendisi değiştirir. Yönetim ekranında bilgi amaçlı gösterilir.'],
        ['Üyeye paket ya da hak nasıl tahsis ederim?', 'Üyenin profilinde "Paket / hak tahsis et" düğmesini kullan. Paketi seç, başlangıç tarihini yaz ve ödemeyi şimdi tahsil et ya da borç olarak kaydet. Paketleri <a href="#paketler">Paketler</a> sayfasından yönetirsin.'],
        ['Üyenin paketini nasıl yenilerim ya da süresini uzatırım?', 'Profilde Haklar sekmesinde "Paketi yenile" ile yeni paketi mevcut hakkın bitiminden ya da bugünden başlat. "Süreyi uzat" yalnızca bitiş tarihini ileri alır, ders sayısını değiştirmez ve gerekçe ister. İkisinde de uygulamadan önce etkiyi aynı çekmecede görürsün.'],
        ['Satış neden tamamlanmıyor?', 'Satış için gerekli bir belgeyi üye henüz kabul etmediyse satış tamamlanamaz. Çekmecedeki etki listesi hangi belgenin beklediğini gösterir. Kabulü yalnızca üyenin kendisi verir, durumu <a href="#belgeler">Belgeler</a> sayfasında izlersin.'],
        ['Negatif limit nedir?', 'Hakkı biten üyenin, belirlediğin limit kadar ders daha rezerve edebilmesidir. Profilde Haklar sekmesindeki Negatif limit kartından limiti ve ders değerini gerekçeyle ayarlarsın. Limit 0 ise kapalıdır.'],
        ['Bir üyenin hakkını nasıl düzeltirim?', 'Profilde Haklar sekmesinde "Hakkı düzelt" düğmesine bas. Hak ekle ya da çıkar, ders sayısını yaz ve gerekçeni gir. Gerekçe zorunludur ve düzeltme hak geçmişine kayıt olarak düşer.'],
        ['Üyeyi neden pasifleştiremiyorum?', 'Açık rezervasyonu olan üye pasifleştirilemez. Önce rezervasyonları iptal et. Pasifleştirirken gerekçe yazman gerekir, geçmiş kayıtlar korunur.']
      ]],
      ['Ders programı', [
        ['Seansı başka bir güne ya da saate nasıl taşırım?', '<a href="#program">Ders programı</a> sayfasında seansı sürükle. Saatler 15 dakikalık adımlarla değişir, alt kenardan tutup süreyi uzatabilir ya da kısaltabilirsin. Değişiklikler taslak kalır, alttaki çubuktan tek seferde kaydedilir.'],
        ['Kaydet düğmesi neden kapalı?', 'Aynı salonda çakışan bir seans varsa çakışma bitene kadar kaydedilemez. Çakışan seanslar kırmızı görünür. Geçmiş seanslar da taşınamaz.'],
        ['Kaydederken üyelere bildirim gider mi?', 'Kaydetmeden önce özet açılır. "Üyelere bildirim gönder" seçeneği orada, etkilenecek üye sayısıyla birlikte görünür.'],
        ['Seansın kontenjanını nasıl değiştiririm?', 'Seans detayında "Seansı düzenle" çekmecesini aç. Kontenjan oda sınırını aşamaz. Mevcut rezervasyonlar iptal edilmez. Önce etkilenen seansların önizlemesini görür, sonra uygularsın. Oda sınırlarını <a href="#ayarlar">Ayarlar</a> sayfasındaki Salonlar bölümünde ayarlarsın.']
      ]],
      ['Rezervasyon ve yoklama', [
        ['Üye iptal edince hakkı iade edilir mi?', 'Ücretsiz iptal süresi içinde evet. Bu süre ve geç iptalde hakkın düşüp düşmeyeceği Ayarlar sayfasında, Rezervasyon bölümünde belirlenir.'],
        ['Üyeyi bir seansa kendim nasıl eklerim?', 'Seans detayında "Katılımcı ekle" düğmesini kullan. Hakkı, borcu ve belge kabulü uygun olmayan üyeler nedeniyle birlikte görünür ve seçilemez. Kontenjan dolmuşsa yalnızca yönetici, açık onay ve gerekçeyle kontenjanı aşarak ekleyebilir.'],
        ['Özel ders talebini nasıl onaylarım?', '<a href="#talepler">Talepler</a> sayfasında talebi aç, uygunluk satırlarını kontrol et ve onayla, reddet ya da alternatif öner. Eğitmen, borç ya da belge engeli varsa onaylayamazsın. Reddederken gerekçe zorunludur. Talep onaylanana kadar kesin rezervasyon değildir.'],
        ['Yoklamayı nasıl alırım?', 'Seans detayında yoklamayı başlat, üyeleri Geldi ya da Gelmedi olarak işaretle ve yoklamayı kapat. Kapanan yoklamayı yalnızca yönetici düzeltebilir: "Yoklamayı düzenle" düğmesine bas, işaretleri değiştir ve gerekçeni yaz. Önceki kayıt geçmişte kalır.']
      ]],
      ['Tahsilat ve borç', [
        ['Eğitmen hakedişi nasıl hesaplanır?', 'Yoklaması kapanan her seans için eğitmenin anlaşmasına göre bir hakediş satırı oluşur: seans başı, saatlik ya da katılımcı başı. Satırları ve ödemeleri <a href="#hakedis">Hakediş</a> sayfasında görürsün. Anlaşmayı Stüdyo sayfasındaki Anlaşmalar sekmesinde yeni sürümle değiştirirsin, yalnızca yürürlük tarihinden sonraki seanslar etkilenir.'],
        ['Eğitmene yaptığım ödemeyi nasıl düzeltirim?', 'Hakediş sayfasında Ödemeler sekmesinden ödemenin yanındaki Düzelt düğmesini kullan. Fark ve gerekçe yazılır, özgün kayıt değişmez, düzeltme ayrı satır olarak eklenir. Üyeden aldığın tahsilat eğitmen ödemesi sayılmaz.'],
        ['Tahsilatı nasıl kaydederim?', '<a href="#finans">Finans</a> sayfasında "Tahsilat al" düğmesini kullan ya da üyenin profilinden başla. Açık borcu olan üyede tutar kutuya otomatik gelir. Yöntem olarak nakit, kart ya da havale seçersin.'],
        ['Satışı nasıl iade ederim?', '<a href="#finans">Finans</a> sayfasında satış satırındaki "İade" düğmesini kullan. İade tutarı kullanılmayan hakka göre hesaplanır, çekmecede borç, alacak, kapanan hak ve iptal olacak rezervasyon etkisini uygulamadan önce görürsün. İade önce açık borçtan düşer, kalan tutar alacak olur.'],
        ['Alacak nedir, nasıl kapatırım?', 'Alacak, üyeye geri ödenecek ya da borcuna mahsup edilecek tutardır. Finans sayfasındaki Alacaklar sekmesinde "Nakit iade" ile ödeme yaparsın, "Borca mahsup" ile nakit hareketi olmadan açık borçtan düşersin.'],
        ['Yanlış girilen tahsilatı silebilir miyim?', 'Silemezsin, iptal edebilirsin. Finans sayfasında tahsilat satırındaki "İptal et" düğmesini kullan ve gerekçe yaz. Kayıt "İptal edildi" olarak kalır ve tutar üyenin borcuna geri eklenir.']
      ]],
      ['Belgeler', [
        ['Yeni bir belge ya da sürüm nasıl yayınlarım?', '<a href="#belgeler">Belgeler</a> sayfasında "Belge yükle" düğmesine bas, PDF ya da düz metin dosyasını seç ve belgenin hangi işlemden önce kabul edileceğini işaretle. Yayınlamadan önce "Etkiyi göster" ile kaç üyenin kabul etmesi gerektiğini ve korunan rezervasyonları görürsün. Bilgiler değişirse etkiyi yeniden göstermen gerekir.'],
        ['Yeni sürümde üyeler yeniden kabul etmek zorunda mı?', 'Sen seçersin. "Tüm üyelerden yeniden kabul iste" dersen eski sürümü kabul etmiş olmak yetmez. Mevcut rezervasyonlar iptal edilmez, üye bir sonraki işleminde yeni sürümü kabul eder.'],
        ['Belgeyi üye adına kabul edebilir miyim?', 'Hayır. Kabulü yalnızca üyenin kendisi verir. Kabul durumunu Belgeler sayfasındaki Kabul durumu sekmesinden izlersin.']
      ]],
      ['Hesap', [
        ['Koyu temaya nasıl geçerim?', 'Üst çubuktaki tema düğmesini kullan ya da <a href="#hesap">Hesabım</a> sayfasında Görünüm kartından Sistem, Açık ya da Koyu seç. Seçim bu cihazda geçerlidir.'],
        ['Tanımadığım bir oturum görüyorum, ne yapmalıyım?', 'Hesabım sayfasında Oturumlar sekmesine git ve o oturumu kapat. Gerekirse parolanı değiştir.']
      ]]
    ];
    function plain(h) { return h.replace(/<[^>]+>/g, ''); }
    function render() {
      var q = $$('hp-search').value.trim().toLocaleLowerCase('tr'), n = 0;
      $$('hp-groups').innerHTML = G.map(function (g) {
        var items = g[1].filter(function (x) { return !q || (x[0] + ' ' + plain(x[1])).toLocaleLowerCase('tr').indexOf(q) > -1; });
        n += items.length;
        if (!items.length) return '';
        return '<div class="card"><div class="card-h" style="padding-bottom:8px"><h2>' + g[0] + '</h2></div><div class="faq">' + items.map(function (x) {
          return '<details' + (q ? ' open' : '') + '><summary>' + x[0] + '</summary><div class="ans"><p>' + x[1] + '</p></div></details>';
        }).join('') + '</div></div>';
      }).join('');
      $$('hp-empty').hidden = n > 0;
    }
    $$('hp-search').addEventListener('input', render);
    $$('hp-copy').addEventListener('click', function () {
      var t = $$('hp-mail').textContent;
      function sel() { var r = document.createRange(); r.selectNodeContents($$('hp-mail')); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); toast('Adresi seçtim, kopyalamak için Ctrl C'); }
      try { navigator.clipboard.writeText(t).then(function () { toast('Adres kopyalandı'); }, sel); } catch (e) { sel(); }
    });
    render(); swap(document.querySelector('[data-view="yardim"]'));
  })();

  
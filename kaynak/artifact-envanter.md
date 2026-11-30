# FtkSaaS tasarım: artifact envanteri

Kaynak: yayındaki artifact (sürüm 1795120557-abb8), 10689 satır, 1,154,837 karakter. Betikle okundu: işaretleme etiket etiket, kod ise string şablonlarından.

## A. İşaretleme (HTML) bölümleri

### view:genel-bakis  (17 öğe)
- [H1] Bugünün programı
- [metin] Çarşamba, 4 Kasım
- [bağlantı] #program
- [düğme] Ders ekle
- [H3] Özel ders
- [metin] Deniz Y., Stüdyo C
- [H3] Arjantin tango teknik
- [metin] Elif K., Salon A
- [H3] Bachata başlangıç
- [metin] Mert A., Salon B
- [H3] Salsa başlangıç
- [H2] Arjantin tango teknik
- [metin] 14:30 - 15:30
- [H3] Kayıtlı üyeler
- [bağlantı] #uyeler
- [bağlantı] #seans
- [düğme] Yoklamayı aç

### view:hesap  (82 öğe)
- [H1] Hesabım
- [metin] Profilini, güvenliğini ve açık oturumlarını yönet.
- [düğme] Çıkış yap
- [düğme] Profil
- [düğme] Güvenlik
- [düğme] Oturumlar
- [H2] Profil
- [metin] Adın ve iletişim bilgilerin stüdyo ekibine görünür.
- [düğme] Fotoğraf yükle
- [düğme] Kaldır
- [etiket] Ad
- [alan] text id=f-ad
- [etiket] Soyad
- [alan] text id=f-soyad
- [etiket] Görünen ad
- [alan] text id=f-gorunen
- [alan] text id=f-tel
- [alan] text id=f-posta
- [düğme] Vazgeç
- [düğme] Değişiklikleri kaydet
- [H2] Görünüm
- [metin] Bu cihazda geçerli, ayrıca kaydetmen gerekmez.
- [metin] Tema
- [metin] Sistem ayarını izle veya açık ya da koyu seç.
- [düğme] Sistem
- [düğme] Açık
- [düğme] Koyu
- [etiket] Dil
- [metin] Menüler ve mesajlar bu dilde gösterilir.
- [alan] select id=f-dil
- [seçenek] Türkçe
- [seçenek] English
- [etiket] Saat dilimi
- [metin] Saatler bu dilimde gösterilir. Stüdyo saati Europe/Istanbul.
- [alan] select id=f-tz
- [seçenek] Stüdyo saati
- [seçenek] Cihaz saati
- [etiket] Hafta başı
- [metin] Takvim görünümlerinde haftanın ilk günü.
- [alan] select id=f-hb
- [seçenek] Pazartesi
- [seçenek] Pazar
- [etiket] Ölçek
- [metin] Yazı ve ögeleri büyütür.
- [alan] select id=f-ol
- [seçenek] %100
- [seçenek] %110
- [seçenek] %125
- [etiket] Kontrast
- [metin] Kenarlık ve ikincil metni belirginleştirir.
- [alan] select id=f-kn
- [seçenek] Standart
- [seçenek] Yüksek
- [H2] Giriş ve doğrulama
- [metin] Parola
- [metin] Son değişiklik 3 ay önce.
- [düğme] Parolayı değiştir
- [metin] Girişte doğrulama uygulamasından bir kod iste.
- [düğme] Kur
- [metin] Google ile tek tıkla giriş yapabilirsin.
- [düğme] Bağlantıyı kaldır
- [metin] Hesabı sil
- [metin] Silmeden önce etkilerini görürsün. Onay ve taze doğrulama istenir.
- [düğme] Hesabı sil
- [H2] Güvenlik geçmişi
- [metin] Giriş, parola ve doğrulama olayları. Tanımadığın bir olay görürsen parolanı değiştir.
- [H2] Giriş ekranları
- [metin] Oturum açma akışının önizlemesi. Gerçek hesap yok, hepsi kurgusal.
- [bağlantı] #a-giris
- [bağlantı] #a-kayit
- [bağlantı] #a-parola
- [bağlantı] #a-davet
- [bağlantı] #a-davet-bitti
- [H2] Açık oturumlar
- [metin] Tanımadığın bir cihaz görürsen oturumunu kapat.
- [düğme] Diğerlerini kapat
- [sütun] Cihaz
- [sütun] Son etkinlik
- [hücre] Şu an
- [hücre] 2 saat önce
- [düğme] Oturumu kapat
- [hücre] 12 gün önce

### #ac-cal  (1 öğe)
- [H2] Takvim bağlantısı

### view:uyeler  (14 öğe)
- [H1] Üyeler
- [metin] Üyelerin hakları, sıradaki dersleri ve açık borçları.
- [bağlantı] #uye-hesaplar
- [bağlantı] #uye-birlestir
- [düğme] İçe aktar
- [düğme] Üye davet et
- [alan] text id=st-search ph=Üye ara aria=Üye ara
- [sütun] Üye
- [sütun] Durum
- [sütun] Hak
- [sütun] Sıradaki ders
- [sütun] Borç
- [düğme] Önceki
- [düğme] Sonraki

### #st-filter  (3 öğe)
- [düğme] Tümü
- [düğme] Aktif
- [düğme] Pasif

### view:uye  (4 öğe)
- [bağlantı] #uyeler
- [düğme] Haklar
- [düğme] Rezervasyon ve yoklama
- [düğme] Ödemeler

### view:egt-bugun  (7 öğe)
- [H1] Bugün
- [metin] Çarşamba, 4 Kasım
- [bağlantı] #egt-program
- [H2] Bugünkü seanslarım
- [metin] Yoklama seans başlamadan 15 dakika önce açılır.
- [H2] Bu hafta, sonraki seanslar
- [metin] Eğitmen rolünde üyelerin iletişim, ödeme ve paket bilgileri görünmez. Yalnızca adı ve yoklama durumu görünür.

### view:egt-program  (5 öğe)
- [H1] Programım
- [metin] Yalnızca sana atanmış seanslar. Program değişikliğini yönetici yapar.
- [düğme] Bu hafta
- [düğme-aria] Önceki hafta
- [düğme-aria] Sonraki hafta

### view:egt-seans  (2 öğe)
- [bağlantı] #egt-bugun
- [H2] Yoklama

### #es-start  (3 öğe)
- [alan] text id=es-plan
- [alan] time id=es-act
- [düğme] Yoklamayı başlat

### #es-why-w  (1 öğe)
- [alan] text id=es-why ph=Örn. Önceki ders uzadı, grup 10 dk geç başladı

### #es-live  (2 öğe)
- [düğme] Düzeltme iste
- [düğme] Yoklamayı kapat

### view:egt-hakedis  (8 öğe)
- [H1] Hakedişim
- [metin] Yoklaması kapanan seanslar için oluşan kayıtların. Salt okunur, değişiklikleri yönetici yapar.
- [alan] select id=eh-per  aria=Dönem
- [seçenek] Tüm dönem
- [seçenek] Kasım 2026
- [seçenek] Ekim 2026
- [düğme] Seans satırları
- [düğme] Ödemeler

### view:program  (13 öğe)
- [H1] Ders programı
- [metin] Seansı sürükleyerek gün ve saatini değiştir, değişiklikleri tek seferde kaydet.
- [düğme] Seans ekle
- [düğme] Bugün
- [düğme-aria] Önceki
- [düğme-aria] Sonraki
- [alan] select id=cal-room  aria=Salon
- [seçenek] Tüm salonlar
- [seçenek] Salon A
- [seçenek] Salon B
- [seçenek] Stüdyo C
- [alan] select id=cal-coach  aria=Eğitmen
- [seçenek] Tüm eğitmenler

### #cal-view  (2 öğe)
- [düğme] Hafta
- [düğme] Gün

### #savebar  (2 öğe)
- [düğme] Geri al
- [düğme] Kaydet

### view:seans  (23 öğe)
- [bağlantı] #program
- [H1] Arjantin tango teknik
- [düğme] Seansı iptal et
- [düğme] Seansı düzenle
- [düğme] Yoklamayı başlat
- [düğme] Yoklama
- [alan] text id=p-search ph=Üye ara aria=Üye ara
- [düğme] Katılımcı ekle
- [sütun] Üye
- [sütun] Kategori
- [sütun] Hak
- [sütun] Rezervasyon
- [sütun] Yoklama
- [düğme] Yoklamayı düzenle
- [düğme] Vazgeç
- [düğme] Düzeltmeyi kaydet
- [düğme] Yoklamayı kapat
- [düğme] Listeye ekle
- [H2] Kontenjan
- [metin] 4 yer boş
- [metin] Yer sayısı son okuma anına aittir. Kesin uygunluk rezervasyon sırasında kontrol edilir.
- [metin] Eğitmen
- [düğme] Değiştir

### #att-fix  (3 öğe)
- [etiket] Düzeltme gerekçesi
- [alan] text id=att-why ph=Örn. Üye geldi ama işaretlenmemişti
- [metin] Değişiklik yok.

### #wl-off  (2 öğe)
- [metin] Dolu seanslarda üyeler sıraya giremez. Sırada bekleyenler korunur, liste yeniden açılınca devam eder.
- [bağlantı] #ayarlar

### #wl-on  (8 öğe)
- [sütun] Sıra
- [sütun] Üye
- [sütun] Sıraya girdi
- [sütun] Durum
- [metin] Sonuçlananlar
- [sütun] Sonuç
- [sütun] Zaman
- [sütun] Not

### #wl-demo  (5 öğe)
- [metin] Gerçek akışta bu adımları üye ve sistem yürütür. Burada yalnızca durumların nasıl göründüğünü denemek içindir.
- [düğme] Erkek katılımcı iptal etsin
- [düğme] Üye kabul etsin
- [düğme] Üye reddetsin
- [düğme] Süre dolsun

### view:taslak  (3 öğe)
- [H1] Sayfa
- [metin] Bu sayfa sonraki turda tasarlanacak.
- [bağlantı] #genel-bakis

### view:paketler  (10 öğe)
- [H1] Paketler
- [metin] Üyelere sattığın ders paketleri ve süreli haklar. Fiyat değişikliği mevcut hakları etkilemez.
- [düğme] Paket ekle
- [alan] text id=pk-search ph=Paket ara aria=Paket ara
- [sütun] Paket
- [sütun] Kapsam
- [sütun] Geçerlilik
- [sütun] Fiyat
- [sütun] Aktif hak
- [sütun] Satışta

### #pk-filter  (4 öğe)
- [düğme] Tümü
- [düğme] Satışta
- [düğme] Kapalı
- [düğme] Arşiv

### view:etkinlikler  (10 öğe)
- [H1] Etkinlikler
- [metin] Atölyeler ve paketli Pratik geceleri. Etkinlik kontenjanı ders kontenjanından ayrıdır.
- [düğme] Etkinlik ekle
- [alan] text id=ev-q ph=Etkinlik ara aria=Etkinlik ara
- [sütun] Etkinlik
- [sütun] Tarih
- [sütun] Mekân
- [sütun] Kayıt
- [sütun] Ücret
- [sütun] Durum

### #ev-f  (5 öğe)
- [düğme] Tümü
- [düğme] Yayında
- [düğme] Taslak
- [düğme] Tamamlandı
- [düğme] İptal

### view:etkinlik  (15 öğe)
- [bağlantı] #etkinlikler
- [düğme] Katılımcı ekle
- [sütun] Üye
- [sütun] Hak
- [sütun] Ödeme
- [sütun] Yoklama
- [etiket] Planlanan başlangıç
- [alan] text id=ed-plan
- [etiket] Fiilî başlangıç
- [alan] time id=ed-act
- [düğme] Yoklamayı düzenle
- [düğme] Vazgeç
- [düğme] Düzeltmeyi kaydet
- [düğme] Yoklamayı başlat
- [düğme] Yoklamayı kapat

### #ed-tabs  (1 öğe)
- [düğme] Yoklama

### #ed-why-w  (1 öğe)
- [alan] text id=ed-why ph=Örn. Müzik sistemi geç kuruldu

### view:hakedis  (17 öğe)
- [H1] Hakediş
- [metin] Eğitmenlerin kapanan seanslardan doğan alacakları ve yaptığın ödemeler. Üye tahsilatı eğitmen ödemesi değildir.
- [düğme] Ödeme kaydet
- [alan] select id=hk-who  aria=Eğitmen
- [sütun] Eğitmen
- [sütun] Anlaşma
- [sütun] Seans
- [sütun] Hakediş
- [sütun] Ödenen
- [sütun] Kalan
- [sütun] Tarih
- [sütun] Hesap
- [sütun] Tutar
- [sütun] Durum
- [düğme] Daha fazla göster
- [sütun] İşlem
- [sütun] Not

### #hk-tabs  (3 öğe)
- [düğme] Eğitmenler
- [düğme] Satırlar
- [düğme] Ödemeler

### #hk-per  (3 öğe)
- [düğme] Tümü
- [düğme] Kasım
- [düğme] Ekim

### view:finans  (18 öğe)
- [H1] Finans
- [metin] Üyelere yapılan satışlar, alınan tahsilatlar ve açık borçlar.
- [düğme] Tahsilat al
- [düğme] Hareketler
- [alan] text id=fn-search ph=Üye ara aria=Üye ara
- [alan] select id=fn-method  aria=Yöntem
- [seçenek] Tüm yöntemler
- [seçenek] Nakit
- [seçenek] Kart
- [seçenek] Havale
- [sütun] Tarih
- [sütun] Üye
- [sütun] İşlem
- [sütun] Yöntem / kalem
- [sütun] Tutar
- [sütun] Son satış
- [sütun] Açık borç
- [sütun] Alacak

### #fn-filter  (4 öğe)
- [düğme] Tümü
- [düğme] Satış
- [düğme] Tahsilat
- [düğme] İade ve düzeltme

### view:gelen-kutusu  (5 öğe)
- [H1] Gelen kutusu
- [metin] Üyelerden gelen mesajlar ve işlem gerektiren uyarılar.
- [düğme] Tümünü okundu yap
- [alan] text id=ib-search ph=İletilerde ara aria=İletilerde ara
- [alan] checkbox id=ib-sa  aria=Görünen iletilerin tümünü seç

### #ib-filter  (4 öğe)
- [düğme] Tümü
- [düğme] Okunmamış
- [düğme] İşlem bekleyen
- [düğme] Arşiv

### #ib-bulk  (4 öğe)
- [düğme] Okundu yap
- [düğme] Okunmadı yap
- [düğme] Arşivle
- [düğme] Sil

### #ib-undo  (1 öğe)
- [düğme] Geri al

### view:merkezler  (9 öğe)
- [H1] Merkezler
- [metin] Organizasyonun merkezleri, yöneticileri, politika mirası ve disiplinleri. Bir merkezin operasyon ve finans yetkisi diğerine geçmez.
- [H2] Merkezler
- [sütun] Merkez
- [sütun] Konum
- [sütun] Merkez yöneticisi
- [sütun] Aktif üye
- [sütun] Salon
- [sütun] Durum

### #mc-tabs  (6 öğe)
- [düğme] Yöneticiler
- [düğme] Politikalar
- [düğme] Disiplinler
- [düğme] Kişiler
- [düğme] Hesaplaşma
- [düğme] Birleşik rapor

### #mc-sheet  (12 öğe)
- [düğme-aria] Kapat
- [etiket] Merkez adı
- [alan] text id=mc-n2
- [alan] text id=mc-loc
- [etiket] Telefon
- [alan] text id=mc-tel
- [alan] select id=mc-mgr2
- [etiket] Merkez aktif
- [metin] Pasif merkezde yeni rezervasyon ve satış yapılamaz. Geçmiş, hak ve borç korunur.
- [alan] checkbox id=mc-on
- [düğme] Vazgeç
- [düğme] Kaydet

### view:otomasyon  (18 öğe)
- [H1] Otomasyon
- [metin] Segmentlere göre üyeye hatırlatma, yönetici görevi ve uyarı. Serbest kod, kampanya postası, otomatik satış ve tahsilat yoktur.
- [sütun] Otomasyon
- [sütun] Ne zaman
- [sütun] Ne yapar
- [sütun] Son iş
- [sütun] Eylem
- [sütun] Açık
- [sütun] Segment
- [sütun] Koşullar
- [sütun] Üye
- [sütun] Kullanan otomasyon
- [sütun] Zaman
- [sütun] Başlatan
- [sütun] İş durumu
- [sütun] Hedef
- [sütun] E-posta kabulü
- [sütun] Teslim

### view:ayarlar  (161 öğe)
- [H1] Ayarlar
- [metin] Stüdyonun bilgileri, rezervasyon kuralları, bildirimleri ve ekibi.
- [düğme] Genel
- [düğme] Rezervasyon
- [düğme] Politikalar
- [düğme] Salonlar
- [düğme] Bildirimler
- [düğme] Şablonlar
- [düğme] Yayın
- [düğme] Ekip
- [düğme] Plan
- [düğme] Organizasyon
- [düğme] Geçmiş
- [H2] Stüdyo bilgileri
- [metin] Üyelere gönderilen e-postalarda ve davetlerde görünür.
- [etiket] Stüdyo adı
- [alan] text id=ay-ad
- [etiket] Şube
- [alan] text id=ay-sube
- [etiket] Telefon
- [alan] text id=ay-tel
- [etiket] İletişim e-postası
- [alan] email id=ay-posta
- [etiket] Adres
- [alan] text id=ay-adres
- [alan] text id=ay-tz
- [metin] Ders saatleri bu saat diliminde gösterilir ve hesaplanır.
- [düğme] Vazgeç
- [düğme] Değişiklikleri kaydet
- [H2] Marka
- [metin] Üye sayfası, herkese açık sayfa ve e-postalarda görünür. Yönetim arayüzünün rengi değişmez.
- [alan] hidden id=ay-mk-col
- [etiket] Logo yükle
- [alan] file id=ay-mk-file
- [düğme] Kaldır
- [alan] hidden id=ay-mk-ln
- [metin] Önizleme
- [H2] Rezervasyon kuralları
- [metin] Yeni kurallar yalnızca bundan sonraki rezervasyonlara uygulanır.
- [etiket] Rezervasyon açılışı
- [alan] select id=ay-acilis
- [seçenek] 7 gün önce
- [seçenek] 14 gün önce
- [seçenek] 30 gün önce
- [etiket] Ücretsiz iptal süresi
- [alan] select id=ay-iptal
- [seçenek] 2 saat önce
- [seçenek] 6 saat önce
- [seçenek] 12 saat önce
- [seçenek] 24 saat önce
- [etiket] Yoklamayı kapat
- [alan] select id=ay-yoklama
- [seçenek] Ders bitince 1 saat sonra
- [seçenek] Ders bitince 24 saat sonra
- [seçenek] Elle kapat
- [etiket] Yer teklifi süresi
- [alan] select id=ay-teklif
- [seçenek] 15 dakika
- [seçenek] 30 dakika
- [seçenek] 60 dakika
- [seçenek] 2 saat
- [etiket] Bekleme listesi
- [metin] Dolu seansta üyeler sıraya girer, yer açılınca ilk sıradakine bildirim gider.
- [alan] checkbox id=ay-bekleme
- [etiket] Geç iptalde hakkı düşür
- [metin] Ücretsiz iptal süresinden sonra iptal edilen derste hak kullanılmış sayılır.
- [alan] checkbox id=ay-gec
- [etiket] Gelmeyen üyenin hakkı düşsün
- [metin] Yoklamada "Gelmedi" işaretlenen üyenin ayrılmış hakkı kullanılmış olur.
- [alan] checkbox id=ay-gelmedi
- [düğme] Varsayılana sıfırla
- [H2] Politikalar
- [metin] Üyelerin tabi olduğu kurallar. Her değişiklik yeni sürüm olarak yayımlanır ve yalnız sonraki rezervasyon ve satışlara uygulanır.
- [sütun] Politika
- [sütun] Yürürlükteki sürüm
- [sütun] Özet
- [sütun] Eylem
- [H2] Salonlar
- [metin] Oda sınırı, seans kontenjanının aşamayacağı üst değerdir.
- [sütun] Salon
- [sütun] Oda sınırı
- [sütun] Gelecek seanslar
- [sütun] Açık
- [H2] E-posta bildirimleri
- [metin] Ayarlar anında uygulanır, ayrıca kaydetmen gerekmez.
- [H2] Üye hatırlatmaları
- [metin] Üyelere giden otomatik hatırlatmalar. Bu bölüm tek çubukla kaydedilir.
- [metin] Kanallar
- [metin] Sessiz saatler
- [etiket] Sessiz saatleri uygula
- [metin] Bu aralıkta üyeye hatırlatma gitmez, aralık bitince gönderilir.
- [alan] checkbox id=ay-q-on
- [etiket] Başlangıç
- [alan] time id=ay-q-a
- [etiket] Bitiş
- [alan] time id=ay-q-b
- [alan] text id=ay-q-tz
- [sütun] Ders, Per 5 Kas
- [sütun] Yaklaşan ders hatırlatması
- [H2] Herkese açık sayfa
- [metin] Giriş yapmadan görülen ders programı, etkinlikler ve başvuru formu.
- [etiket] Sayfayı yayınla
- [metin] Kapalıyken adres "bu sayfa şu an yayında değil" gösterir ve başvuru alınmaz.
- [alan] checkbox id=ay-py-on
- [etiket] Sayfa adresi
- [alan] text id=ay-py-slug
- [etiket] Doluluk gösterimi
- [alan] select id=ay-py-yer
- [seçenek] Müsait / Dolu
- [seçenek] Kalan yer sayısı
- [etiket] Ders programını göster
- [metin] Önümüzdeki iki haftanın grup dersleri. Özel dersler hiç gösterilmez.
- [alan] checkbox id=ay-py-ders
- [etiket] Etkinlikleri göster
- [metin] Yalnızca yayınlanmış etkinlik ve atölyeler.
- [alan] checkbox id=ay-py-etk
- [etiket] Eğitmen adlarını göster
- [metin] Kapalıyken derslerde eğitmen yazmaz.
- [alan] checkbox id=ay-py-egt
- [etiket] Başvuru formunu aç
- [metin] Gelen başvurular Adaylar > Başvurular kutusuna düşer, otomatik aday ya da üye oluşmaz.
- [alan] checkbox id=ay-py-form
- [alan] text id=ay-py-cons
- [düğme] Bağlantıyı kopyala
- [düğme] Sayfayı önizle
- [metin] Önizleme kayıtlı ayarları gösterir. Kaydedilmemiş değişiklikler ziyaretçilere yansımaz.
- [H2] E-posta şablonları
- [metin] Otomasyon ve hatırlatmalarda kullanılan metinler. Yalnız hatırlatma ve işlemsel şablonlar vardır, kampanya postası yoktur.
- [sütun] Şablon
- [sütun] Tür
- [sütun] Durum
- [sütun] Kullanan otomasyon
- [H2] Ekip üyeleri
- [metin] Rol ve izinler kişiye bağlıdır. Eğitmenler Stüdyo sayfasında yönetilir.
- [düğme] Kişi davet et
- [sütun] Kişi
- [sütun] Roller
- [H2] İzin matrisi
- [metin] Merkez yöneticisi tüm merkez işlemlerini yapar. Personel izinlerini buradan ayarla. Ekip ve plan yalnız Sahip'tedir.
- [H2] Değişiklik geçmişi
- [metin] Ayarlarda kimin neyi ne zaman değiştirdiği.
- [etiket] Bölüm
- [alan] select id=hs-f
- [sütun] Zaman
- [sütun] Bölüm
- [sütun] Değişiklik
- [H2] Plan ve kullanım
- [metin] Stüdyo planı, aylık faturalanır.
- [düğme] Havale bildir
- [düğme] Planı değiştir
- [H2] Fatura ve ödeme
- [metin] Ödeme yöntemi ve geçmiş faturalar.
- [metin] Visa •••• 4242
- [metin] Son kullanma 08/28 · Sonraki fatura bu karttan alınır.
- [düğme] Kartı güncelle
- [H2] Fatura bilgileri
- [metin] Faturalarda görünen unvan ve vergi bilgisi. Değişiklik yalnızca sonraki faturaları etkiler, kesilmiş faturalar aynı kalır.
- [düğme] Düzenle
- [H2] Aboneliği iptal et
- [metin] Dönem sonuna kadar kullanmaya devam edersin, verilerin silinmez.
- [düğme] Aboneliği iptal et

### #tm-tabs  (1 öğe)
- [düğme] İzinler

### view:raporlar  (3 öğe)
- [H1] Raporlar
- [metin] Satış, doluluk ve yoklama özeti.
- [düğme] Dışa aktar

### #rp-range  (3 öğe)
- [düğme] Son 30 gün
- [düğme] Son 90 gün
- [düğme] Özel aralık

### #rp-custom  (4 öğe)
- [etiket] Başlangıç
- [alan] date id=rp-d1
- [etiket] Bitiş
- [alan] date id=rp-d2

### #rp-tabs  (3 öğe)
- [düğme] Özet
- [düğme] Tahsilat ve borç
- [düğme] Eğitmen ve adaylar

### #rp-p-ozet  (9 öğe)
- [H2] Haftalık ciro
- [metin] Paket satışlarının brüt tutarı, haftalara göre.
- [H2] Paketlere göre satış
- [H2] Derslere göre doluluk
- [metin] Seansların ortalama doluluğu ve yoklamada gelenlerin oranı.
- [sütun] Ders
- [sütun] Seans
- [sütun] Ortalama doluluk
- [sütun] Gelen oranı

### #rp-p-tahsilat  (1 öğe)
- [H2] Kırılım

### #rt-by  (3 öğe)
- [düğme] Üye
- [düğme] Eğitmen
- [düğme] Paket

### #rp-p-egitmen  (9 öğe)
- [H2] Eğitmen hakedişi
- [metin] Yoklaması kapanan seanslardan oluşan satırlar. Ödemeler Hakediş sayfasında kaydedilir.
- [sütun] Eğitmen
- [sütun] Kapanan seans
- [sütun] Hakediş
- [sütun] Ödenen
- [sütun] Kalan
- [H2] Aday hunisi
- [metin] Adaylar'dan üyeliğe dönüşüm ve kaynaklar.

### #rp-p-islem  (5 öğe)
- [H2] Dışa aktarmalar
- [metin] Dosyalar hazırlanınca 24 saat indirilebilir, sonra silinir.
- [H2] İçe aktarmalar
- [metin] Üyeler sayfasındaki "İçe aktar" ile başlatılır.
- [bağlantı] #uyeler

### view:denetim  (3 öğe)
- [H1] Denetim
- [metin] Kim, neyi, ne zaman yaptı ve uzun işlerin durumu. Kayıtlar değiştirilemez ve silinemez.
- [düğme] Kaydı dışa aktar

### #dn-tabs  (1 öğe)
- [düğme] Denetim kaydı

### #dn-p-kayit  (13 öğe)
- [alan] text id=dn-q ph=Kişi, işlem veya nesne ara aria=Denetim kaydında ara
- [alan] select id=dn-mod  aria=Modül
- [alan] select id=dn-res  aria=Sonuç
- [seçenek] Tüm sonuçlar
- [seçenek] Başarılı
- [seçenek] Başarısız
- [seçenek] Reddedildi
- [sütun] Zaman
- [sütun] Kişi
- [sütun] İşlem
- [sütun] Nesne
- [sütun] Sonuç
- [düğme] Daha fazla göster

### #dn-per  (4 öğe)
- [düğme] Bugün
- [düğme] 7 gün
- [düğme] 30 gün
- [düğme] Tümü

### #dn-p-islem  (2 öğe)
- [H2] İşlemler
- [metin] Önizleme, onay ve uzun süren işler. Kısmen tamamlanan ve yeniden denenecek işler tamamlanmış sayılmaz.

### view:yardim  (9 öğe)
- [H1] Yardım
- [metin] Sık sorulan sorular, kısayollar ve destek bilgisi.
- [bağlantı] #durumlar
- [alan] text id=hp-search ph=Soru ara, örn. iptal, borç, hak aria=Yardımda ara
- [metin] Aramana uygun soru bulunamadı. Destek ekibine yazabilirsin.
- [H2] Destek
- [metin] Yanıt vermeden önce ekranın görüntüsünü ve ne yapmaya çalıştığını yaz.
- [düğme] Adresi kopyala
- [H2] Kısayollar

### view:durumlar  (2 öğe)
- [H1] Durum ekranları
- [metin] Yükleme, boş, hata, çakışma, limit ve erişim durumlarının ortak kalıbı. Her sayfa aynı bileşenleri kullanır.

### view:belgeler  (17 öğe)
- [H1] Belgeler
- [metin] Üyelerin kabul etmesi gereken metinler. Yeni sürüm yayınlamadan önce etkisini görürsün.
- [düğme] Belge yükle
- [düğme] Belgeler
- [düğme] İçerik kataloğu
- [sütun] Belge
- [sütun] Gerekli olduğu işlem
- [sütun] Sürüm
- [sütun] Yayın
- [sütun] Kabul
- [sütun] Durum
- [sütun] İçerik
- [sütun] Kod
- [sütun] Kanal
- [sütun] Revizyon
- [sütun] Üye
- [sütun] Gereken sürüm

### #bd-filter  (2 öğe)
- [düğme] Bekleyen
- [düğme] Tümü

### view:talepler  (7 öğe)
- [H1] Özel ders talepleri
- [metin] Üyelerin istediği saatler. Talep, onaylanana kadar kesin rezervasyon değildir.
- [sütun] Üye
- [sütun] İstenen zaman
- [sütun] Eğitmen
- [sütun] Talep
- [sütun] Durum

### #tl-filter  (4 öğe)
- [düğme] Bekleyen
- [düğme] Alternatif önerildi
- [düğme] Sonuçlanan
- [düğme] Tümü

### view:uye-birlestir  (3 öğe)
- [bağlantı] #uyeler
- [H1] Kişileri birleştir
- [metin] Aynı kişiye ait iki kaydı tek kayıtta topla. Haklar, rezervasyonlar ve ödemeler kalacak kayda taşınır.

### #mg-filter  (2 öğe)
- [düğme] Bekleyen
- [düğme] Tamamlanan

### view:uye-hesaplar  (13 öğe)
- [bağlantı] #uyeler
- [H1] Davetler ve hesaplar
- [metin] Yeni üye davetleri ve üyelerin giriş hesapları. Hesap, üyenin kendi e-postasıyla açılır.
- [düğme] Üye davet et
- [sütun] Davet edilen
- [sütun] Gönderildi
- [sütun] Geçerlilik
- [sütun] Durum
- [alan] text id=uh-asearch ph=Üye ara aria=Üye ara
- [sütun] Üye
- [sütun] Hesap
- [sütun] Bağlandı
- [sütun] Son giriş

### #uh-ifilter  (3 öğe)
- [düğme] Açık
- [düğme] Kapanan
- [düğme] Tümü

### #uh-afilter  (3 öğe)
- [düğme] Tümü
- [düğme] Bağlı
- [düğme] Bağlı değil

### view:adaylar  (20 öğe)
- [H1] Adaylar
- [metin] Üye olmadan önce stüdyoyla ilgilenen kişiler. Deneme dersinden üyeliğe kadar takip et.
- [düğme] Aday ekle
- [alan] select id=lb-own  aria=Sorumlu
- [seçenek] Tüm sorumlular
- [seçenek] Ayşe Y.
- [seçenek] Elif K.
- [alan] select id=lt-own  aria=Sorumlu
- [düğme] Takip ekle
- [sütun] Başvuran
- [sütun] İlgi
- [sütun] Gönderim
- [sütun] İzin
- [sütun] Öneri
- [alan] text id=ld-search ph=Aday ara aria=Aday ara
- [sütun] Aday
- [sütun] Kaynak
- [sütun] İlgilendiği ders
- [sütun] Aşama
- [sütun] Sonraki adım

### #lt-tabs  (2 öğe)
- [düğme] Pano
- [düğme] Liste

### #ba-f  (2 öğe)
- [düğme] Açık
- [düğme] Tamamlanan

### view:studyo  (43 öğe)
- [H1] Stüdyo
- [bağlantı] #ayarlar
- [metin] sayfasındadır.
- [düğme] Eğitmen ekle
- [H2] Eğitmenler
- [sütun] Eğitmen
- [sütun] Dersler
- [sütun] Haftalık seans
- [sütun] Durum
- [H2] Ders türleri
- [metin] Programdaki seanslar bu türlerden oluşur.
- [düğme] Ders türü ekle
- [sütun] Ders
- [sütun] Süre
- [sütun] Kontenjan
- [sütun] Salon
- [H2] Salonlar
- [düğme] Salon ekle
- [sütun] Kullanım
- [H2] Ders ve salon uyumu
- [metin] Bir ders yalnız işaretli salonlarda açılabilir. Kontenjanı sığmayan salon kapalıdır.
- [düğme] Geri al
- [düğme] Kaydet
- [H2] Haftalık uygunluk
- [metin] Eğitmen yalnız bu saatlerde seansa atanabilir.
- [etiket] Eğitmen
- [alan] select id=av-who
- [düğme] Pazartesiyi hafta içine uygula
- [metin] Programa etkisi
- [H2] Eğitmen anlaşmaları
- [bağlantı] #hakedis
- [sütun] Model
- [sütun] Ücret
- [sütun] Yürürlük
- [sütun] Sürüm
- [sütun] Haftalık tahmin
- [H2] Kapanışlar ve izinler
- [metin] Stüdyo, salon ya da eğitmen için tarih aralığı kapat.
- [düğme] Kapanış ekle
- [sütun] Dönem
- [sütun] Kapsam
- [sütun] Neden
- [sütun] Etkilenen seans

### #sd-setup  (2 öğe)
- [H2] Kurulum
- [düğme] Gizle

### #sd-tabs  (5 öğe)
- [düğme] Eğitmenler
- [düğme] Dersler ve salonlar
- [düğme] Uygunluk
- [düğme] Kapanışlar
- [düğme] Anlaşmalar

### #sd-filter  (3 öğe)
- [düğme] Tümü
- [düğme] Aktif
- [düğme] Pasif

### #mshell  (7 öğe)
- [bağlantı] #m-dersler
- [bağlantı] #m-rez
- [bağlantı] #m-haklarim
- [bağlantı] #m-ozel
- [bağlantı] #m-hesap
- [bağlantı] #m-bildirim
- [düğme-aria] Temayı değiştir

### #m-role  (3 öğe)
- [düğme] Yönetici
- [düğme] Eğitmen
- [düğme] Üye

### view:m-dersler  (4 öğe)
- [H1] Dersler
- [düğme] Bu hafta
- [düğme-aria] Önceki hafta
- [düğme-aria] Sonraki hafta

### view:m-rez  (6 öğe)
- [H1] Rezervasyonlarım
- [metin] Yaklaşan derslerin, bekleme listesi ve geçmişin.
- [H2] Yaklaşan
- [H2] Bekleme listesi
- [metin] Yer açılınca sıradaki üyeye süreli teklif gider.
- [H2] Geçmiş

### view:m-haklarim  (2 öğe)
- [H1] Haklarım
- [metin] Paketin, kalan derslerin ve ödemelerin.

### view:m-ozel  (3 öğe)
- [H1] Özel ders
- [metin] Stüdyodan saat iste, eğitmen uygunluğuna göre onaylanır.
- [düğme] Yeni talep

### view:m-bildirim  (3 öğe)
- [H1] Bildirimler
- [metin] Yer teklifleri, talep yanıtları ve hatırlatmalar. Tercihlerini Hesabım'dan değiştirirsin.
- [düğme] Tümünü okundu yap

### view:m-hesap  (20 öğe)
- [H1] Hesabım
- [metin] Kişi bilgilerin, belgelerin ve bildirim tercihlerin.
- [düğme] Çıkış yap
- [H2] Kişi bilgileri
- [metin] Bu bilgileri yalnızca sen düzenlersin, stüdyo görür ama değiştiremez.
- [alan] text id=mk-ad
- [etiket] Telefon
- [alan] text id=mk-tel
- [alan] email id=mk-mail
- [düğme] Vazgeç
- [düğme] Kaydet
- [H2] Belgeler
- [metin] Rezervasyon ve satın alma için kabul etmen gereken belgeler.
- [H2] Hesabı sil
- [metin] Silmeden önce etkilerini görürsün. Onay ve parola istenir.
- [düğme] Hesabı sil
- [H2] Takvimime ekle
- [metin] Rezervasyonların Google, Apple veya Outlook takviminde görünsün.
- [H2] Bildirim tercihlerim
- [metin] Değişiklikler anında kaydedilir.

### #io-sheet  (2 öğe)
- [düğme-aria] Kapat
- [düğme] Vazgeç

### #pl-sheet  (2 öğe)
- [düğme-aria] Kapat
- [düğme] Vazgeç

### #m-sheet  (2 öğe)
- [düğme-aria] Kapat
- [düğme] Vazgeç

### #authshell  (6 öğe)
- [düğme] Yönetime dön
- [bağlantı] #a-giris
- [H2] Dersleri, üyeleri ve tahsilatı tek yerde yönet.
- [madde] Haftalık program, yoklama ve bekleme listesi
- [madde] Paketler, borç ve eğitmen hakedişi
- [madde] Üyeler kendi panelinden kayıt olur, iptal eder

### view:a-giris  (9 öğe)
- [H1] Hesabına giriş yap
- [metin] E-posta adresin ve parolanla devam et.
- [etiket] E-posta
- [alan] email id=ax-le ph=ad@ornek.test
- [bağlantı] #a-parola
- [alan] password id=ax-lp
- [düğme] Giriş yap
- [düğme] Google ile devam et
- [bağlantı] #a-kayit

### view:a-kayit  (13 öğe)
- [H1] Stüdyonu oluştur
- [metin] Birkaç bilgiyle başla. Kart gerekmez.
- [etiket] Ad soyad
- [alan] text id=ax-sn
- [etiket] E-posta
- [alan] email id=ax-se
- [etiket] Parola
- [alan] password id=ax-sp
- [madde] En az 10 karakter
- [madde] Harf ve rakam içerir
- [alan] checkbox id=ax-sc
- [düğme] Hesap oluştur
- [bağlantı] #a-giris

### #ax-v1  (5 öğe)
- [H1] E-postanı doğrula
- [metin] Doğrulama bağlantısı gönderdik.
- [düğme] Bağlantıyı aç (önizleme)
- [düğme] Yeniden gönder
- [bağlantı] #a-giris

### #ax-v2  (3 öğe)
- [H1] E-postan doğrulandı
- [metin] Hesabın hazır, şimdi giriş yapabilirsin.
- [bağlantı] #a-giris

### #ax-p1  (6 öğe)
- [H1] Parolanı mı unuttun?
- [metin] E-posta adresini yaz, sıfırlama bağlantısı gönderelim.
- [etiket] E-posta
- [alan] email id=ax-pe
- [düğme] Bağlantı gönder
- [bağlantı] #a-giris

### #ax-p2  (3 öğe)
- [H1] E-postanı kontrol et
- [düğme] Bağlantıyı aç (önizleme)
- [bağlantı] #a-giris

### view:a-yeni-parola  (9 öğe)
- [H1] Yeni parola belirle
- [metin] Bu bağlantı tek kullanımlıktır. Parolan değişince diğer oturumlar kapanır.
- [etiket] Yeni parola
- [alan] password id=ax-np
- [madde] En az 10 karakter
- [madde] Harf ve rakam içerir
- [etiket] Parola tekrar
- [alan] password id=ax-np2
- [düğme] Parolayı kaydet

### view:a-mfa  (7 öğe)
- [H1] İki adımlı doğrulama
- [metin] Doğrulama uygulamandaki 6 haneli kodu yaz.
- [etiket] Doğrulama kodu
- [alan] text id=ax-mc
- [düğme] Doğrula
- [düğme] Kurtarma kodu kullan
- [bağlantı] #a-giris

### view:a-kurulum  (21 öğe)
- [metin] Adım 1 / 3
- [H1] Stüdyonu tanıt
- [metin] Üyelerin ve ziyaretçilerin göreceği bilgiler. Sonra Ayarlar'dan değiştirebilirsin.
- [etiket] Stüdyo adı
- [alan] text id=ax-kn
- [alan] text id=ax-kc
- [alan] text id=ax-kt
- [etiket] İlk salon
- [alan] text id=ax-kr
- [etiket] Salon kapasitesi
- [alan] text id=ax-kk
- [etiket] İlk ders türü
- [alan] select id=ax-ki
- [seçenek] Salsa başlangıç
- [seçenek] Bachata başlangıç
- [seçenek] Arjantin tango
- [seçenek] Pilates
- [seçenek] Başka bir tür
- [düğme] Geri
- [düğme] Sonra yaparım
- [düğme] Devam

### view:a-davet  (11 öğe)
- [H1] Daveti kabul et
- [metin] olarak davet etti.
- [alan] text id=ax-de
- [etiket] Ad soyad
- [alan] text id=ax-dn
- [etiket] Parola belirle
- [alan] password id=ax-dp
- [madde] En az 10 karakter
- [madde] Harf ve rakam içerir
- [alan] checkbox id=ax-dc
- [düğme] Daveti kabul et

### view:a-davet-bitti  (4 öğe)
- [H1] Davetin süresi dolmuş
- [metin] Davet bağlantıları 7 gün geçerlidir. Stüdyodan yeni bir davet iste.
- [düğme] Stüdyoya haber ver
- [bağlantı] #a-giris

### #ax-al-1  (3 öğe)
- [H1] Hangi stüdyoyla devam edeceksin?
- [metin] Birden fazla stüdyoya erişimin var. İstediğin zaman çıkıp başkasına geçebilirsin.
- [düğme] Devam et

### #ax-al-2  (4 öğe)
- [H1] Merkez seç
- [metin] Bu stüdyonun birden fazla merkezi var. Verileri merkez bazında görürsün.
- [düğme] Geri
- [düğme] Merkezi aç

### #ax-al-0  (4 öğe)
- [H1] Erişimin yok
- [metin] Bu hesap hiçbir stüdyoya bağlı değil ya da erişimin kaldırıldı. Stüdyodan yeni bir davet iste.
- [düğme] Stüdyoya haber ver
- [bağlantı] #a-giris

### view:a-silindi  (3 öğe)
- [H1] Hesabın silindi
- [metin] Kişisel bilgilerin kaldırıldı. Mali kayıtlar stüdyoda yasal süre boyunca kalır. Aynı e-postayla yeniden kayıt olabilirsin.
- [bağlantı] #a-giris

### #cp  (1 öğe)
- [alan] text id=cp-q ph=Sayfa, üye ya da eylem ara

### #st-dlg  (4 öğe)
- [H2] Kayıt başka biri tarafından değiştirildi
- [metin] Sen düzenlerken Mehmet K. aynı kaydı kaydetti (14:18).
- [düğme] Son sürümü yükle
- [düğme] Benimkini kaydet

### #act-bar  (1 öğe)
- [düğme] Yönetici görünümüne dön

### #ro-bar  (2 öğe)
- [bağlantı] #ayarlar
- [düğme] Kapat (önizleme)

### #dn-sheet  (2 öğe)
- [düğme-aria] Kapat
- [düğme] Kapat

### #ax-sheet  (2 öğe)
- [düğme-aria] Kapat
- [düğme] Vazgeç

### #pubshell  (3 öğe)
- [düğme] Yönetime dön
- [bağlantı] #p-takvim
- [bağlantı] #p-basvuru

### view:p-takvim  (1 öğe)
- [H1] Ders programı

### #pt-fil-w  (3 öğe)
- [etiket] Ders türü
- [alan] select id=pt-fil
- [seçenek] Tüm dersler

### #pt-cta  (2 öğe)
- [metin] Formu doldur, stüdyo seninle iletişime geçsin.
- [bağlantı] #p-basvuru

### view:p-basvuru  (22 öğe)
- [H1] Başvur
- [metin] Bilgilerini bırak, stüdyo sana dönsün. Üye olmak zorunda değilsin.
- [etiket] Ad soyad
- [alan] text id=pf-n
- [etiket] E-posta
- [alan] email id=pf-m
- [etiket] Telefon
- [alan] text id=pf-t
- [etiket] Ne ilgini çekiyor?
- [alan] select id=pf-i
- [seçenek] Salsa
- [seçenek] Bachata
- [seçenek] Arjantin tango
- [seçenek] Pilates
- [seçenek] Özel ders
- [seçenek] Etkinlik veya atölye
- [seçenek] Henüz bilmiyor
- [alan] text id=pf-g ph=Örn. hiç dans etmedim, hafta içi akşam grubu var mı?
- [etiket] Web sitesi
- [alan] text id=pf-w
- [alan] checkbox id=pf-c
- [düğme] Başvuruyu gönder

### #pf-done  (1 öğe)
- [düğme] Yeni başvuru

### view:p-kapali  (1 öğe)
- [H1] Bu sayfa şu an yayında değil

### #sheet  (3 öğe)
- [H2] Seansı düzenle
- [metin] Saatler merkez saat dilimindedir: Europe/Istanbul.
- [düğme-aria] Kapat

### #step1  (11 öğe)
- [etiket] Başlangıç
- [alan] text id=e-bas ph=SS:DD
- [etiket] Bitiş
- [alan] text id=e-bit ph=SS:DD
- [alan] number id=e-top
- [metin] Kategori kontenjanı kullan
- [metin] Erkek ve kadın yerlerini ayrı say.
- [alan] checkbox id=e-cat  aria=Kategori kontenjanı kullan
- [grup] Değişiklik kapsamı
- [alan] radio id=
- [alan] text id=e-neden ph=Örn. Salon bakımı nedeniyle süre uzatıldı

### #e-cats  (4 öğe)
- [etiket] Erkek
- [alan] number id=e-m
- [etiket] Kadın
- [alan] number id=e-f

### #step2  (2 öğe)
- [metin] Uygulamadan önce değişecek seansları kontrol et. Önizleme 10 dakika geçerlidir.
- [H3] Değişecek seanslar (1)

### #foot1  (2 öğe)
- [düğme] Vazgeç
- [düğme] Değişikliği önizle

### #foot2  (2 öğe)
- [düğme] Forma dön
- [düğme] Değişiklikleri uygula

### #sheet2  (10 öğe)
- [H2] Üye davet et
- [metin] Davet e-postayla gider. Üye adını, telefonunu ve diğer bilgilerini kendisi tamamlar.
- [düğme-aria] Kapat
- [etiket] E-posta
- [alan] email id=s-eposta ph=ad@ornek.test
- [metin] Davet kabul edilince üyeyi etkinleştir
- [metin] Aktif üye: 10 / 250
- [alan] checkbox id=s-act  aria=Davet kabul edilince üyeyi etkinleştir
- [düğme] Vazgeç
- [düğme] Daveti gönder

### #sheet3  (2 öğe)
- [düğme-aria] Kapat
- [düğme] Vazgeç

### #dlg  (4 öğe)
- [H2] Üyeyi pasifleştir
- [alan] text id=dlg-neden ph=Örn. Stüdyodan ayrıldı
- [düğme] Vazgeç
- [düğme] Pasifleştir

### #mv-dlg  (6 öğe)
- [H2] Değişiklikleri kaydet
- [metin] Yalnızca bu haftanın seansları değişir.
- [metin] Üyelere bildirim gönder
- [alan] checkbox id=mv-notify  aria=Üyelere bildirim gönder
- [düğme] Vazgeç
- [düğme] Kaydet

### #pk-sheet  (20 öğe)
- [H2] Yeni paket
- [metin] Üyelere satışta görünecek paketi tanımla.
- [düğme-aria] Kapat
- [etiket] Paket adı
- [alan] text id=pk-ad ph=Örn. 8 derslik paket
- [alan] text id=pk-gun
- [alan] text id=pk-fiyat
- [grup] Hangi derslerde geçerli
- [alan] checkbox id=
- [alan] select id=pk-q  aria=Dönem
- [seçenek] Yok
- [seçenek] Haftalık
- [seçenek] Aylık
- [etiket] Dondurmaya izin ver
- [metin] Üye hakkını dondurabilir, süre uzar.
- [alan] checkbox id=pk-frz
- [metin] Satışta
- [metin] Kapalıyken yeni satış yapılamaz, mevcut haklar sürer.
- [alan] checkbox id=pk-on  aria=Satışta
- [düğme] Taslağı sil

### #pk-tur  (2 öğe)
- [düğme] Ders sayılı
- [düğme] Süreli, sınırsız

### #pk-f-ders  (2 öğe)
- [etiket] Ders sayısı
- [alan] text id=pk-ders

### #pk-f-birim  (1 öğe)
- [alan] text id=pk-birim

### #pk-qn-w  (1 öğe)
- [alan] text id=pk-qn  aria=Dönemde en fazla ders

### #pk-frzd-w  (1 öğe)
- [alan] text id=pk-frzd

### #pk-f-nv  (1 öğe)
- [alan] text id=pk-nv

### #pk-hist  (2 öğe)
- [metin] Sürümler
- [metin] Son satışlar

### #pk-pub  (4 öğe)
- [metin] Değişiklikler
- [metin] Etki
- [alan] text id=pk-pub-note ph=Örn. Kasım fiyat güncellemesi
- [alan] checkbox id=pk-pub-ok

### #pk-f2  (3 öğe)
- [düğme] Geri
- [düğme] Taslak olarak sakla
- [düğme] Yayınla

### #pk-f1  (2 öğe)
- [düğme] Vazgeç
- [düğme] Paketi ekle

### #pk-dlg  (3 öğe)
- [H2] Paketi arşivle
- [düğme] Vazgeç
- [düğme] Arşivle

### #fn-sheet  (9 öğe)
- [H2] Tahsilat al
- [metin] Üyenin ödemesini kaydet. Tutar önce açık borçtan düşer.
- [düğme-aria] Kapat
- [etiket] Üye
- [alan] select id=fn-uye
- [alan] text id=fn-amt
- [alan] text id=fn-note
- [düğme] Vazgeç
- [düğme] Tahsilatı kaydet

### #fn-m  (3 öğe)
- [düğme] Nakit
- [düğme] Kart
- [düğme] Havale

### #fx-sheet  (2 öğe)
- [düğme-aria] Kapat
- [düğme] Vazgeç

### #fn-dlg  (4 öğe)
- [H2] Tahsilatı iptal et
- [alan] text id=fn-why ph=Örn. Yanlış üyeye girildi
- [düğme] Vazgeç
- [düğme] Tahsilatı iptal et

### #ty-sheet  (16 öğe)
- [düğme-aria] Kapat
- [etiket] Ders adı
- [alan] text id=ty-n
- [etiket] Süre
- [alan] select id=ty-len
- [seçenek] 45 dk
- [seçenek] 60 dk
- [seçenek] 75 dk
- [seçenek] 90 dk
- [seçenek] 120 dk
- [etiket] Kontenjan
- [alan] number id=ty-cap
- [etiket] Varsayılan salon
- [alan] select id=ty-room
- [düğme] Vazgeç
- [düğme] Kaydet

### #ty-on-w  (3 öğe)
- [etiket] Yeni seansa açık
- [metin] Kapalı tür programda yeni seansa seçilemez.
- [alan] checkbox id=ty-on

### #rm-sheet  (11 öğe)
- [düğme-aria] Kapat
- [etiket] Salon adı
- [alan] text id=rm-n
- [etiket] Kontenjan
- [alan] number id=rm-cap
- [etiket] Kullanım
- [alan] select id=rm-kind
- [seçenek] Grup dersi
- [seçenek] Özel ders
- [düğme] Vazgeç
- [düğme] Kaydet

### #rm-on-w  (3 öğe)
- [etiket] Açık
- [metin] Kapalı salonda yeni seans açılamaz.
- [alan] checkbox id=rm-on

### #cl-sheet  (1 öğe)
- [düğme-aria] Kapat

### #cl-kind  (3 öğe)
- [düğme] Stüdyo
- [düğme] Salon
- [düğme] Eğitmen izni

### #cl-who-w  (2 öğe)
- [etiket] Salon
- [alan] select id=cl-who

### #cl-new  (15 öğe)
- [etiket] Başlangıç
- [alan] date id=cl-from
- [alan] date id=cl-to
- [alan] select id=cl-why
- [seçenek] Neden seç
- [seçenek] Resmi tatil
- [seçenek] Bakım ya da tadilat
- [seçenek] Yıllık izin
- [seçenek] Hastalık
- [seçenek] Diğer
- [grup] Etkilenen seanslar
- [alan] radio id=
- [metin] Etki
- [etiket] Üyelere bildirim gönder
- [alan] checkbox id=cl-notify

### #cl-det  (1 öğe)
- [metin] Etkilenen seanslar

### #cl-foot  (2 öğe)
- [düğme] Vazgeç
- [düğme] Kapanışı kaydet

### #hp-sheet  (4 öğe)
- [düğme-aria] Kapat
- [metin] Etki
- [düğme] Vazgeç
- [düğme] Ödemeyi kaydet

### #hp-new  (7 öğe)
- [etiket] Eğitmen
- [alan] select id=hp-who2
- [alan] text id=hp-amt
- [etiket] Tarih
- [alan] date id=hp-d
- [alan] text id=hp-note
- [alan] checkbox id=hp-over

### #hp-m  (2 öğe)
- [düğme] Havale
- [düğme] Nakit

### #hp-k  (2 öğe)
- [düğme] Artır
- [düğme] Azalt

### #hp-fix  (2 öğe)
- [alan] text id=hp-famt
- [alan] text id=hp-why ph=Örn. Yanlış tutar girildi

### #ag-sheet  (9 öğe)
- [düğme-aria] Kapat
- [alan] text id=ag-amt
- [alan] date id=ag-from
- [alan] text id=ag-note ph=Örn. Kasım ücret güncellemesi
- [metin] Etki
- [metin] Sürümler
- [alan] checkbox id=ag-ok
- [düğme] Vazgeç
- [düğme] Yeni sürümü yayınla

### #ag-model  (3 öğe)
- [düğme] Seans başı
- [düğme] Saatlik
- [düğme] Katılımcı başı

### #ag-min-w  (1 öğe)
- [alan] text id=ag-min

### #sd-sheet  (6 öğe)
- [H2] Eğitmen ekle
- [düğme-aria] Kapat
- [alan] email id=sd-posta ph=ad@ornek.test
- [grup] Verdiği dersler
- [düğme] Vazgeç
- [düğme] Kaydet

### #sd-f-ad  (2 öğe)
- [etiket] Ad soyad
- [alan] text id=sd-ad

### #sd-f-on  (3 öğe)
- [etiket] Aktif
- [metin] Pasif eğitmen yeni seansa atanamaz.
- [alan] checkbox id=sd-on

### #bd-sheet  (11 öğe)
- [H2] Belge yükle
- [düğme-aria] Kapat
- [alan] text id=bd-ad ph=Örn. Kayıt ve katılım şartları
- [grup] Üye hangi işlemden önce kabul etmeli
- [alan] checkbox id=
- [grup] Yeni sürümde kabul
- [alan] radio id=
- [metin] Bilgiler değişti. Etkiyi yeniden göster.
- [düğme] Vazgeç
- [düğme] Etkiyi göster
- [düğme] Yayınla

### #bd-hist-wrap  (1 öğe)
- [metin] Sürüm geçmişi

### #bd-kind  (2 öğe)
- [düğme] Dosya
- [düğme] Dijital metin

### #bd-txt-w  (1 öğe)
- [alan] text id=bd-txt

### #bd-file-w  (1 öğe)
- [alan] file id=bd-dosya

### #bd-prev  (2 öğe)
- [metin] Yayın etkisi
- [alan] checkbox id=bd-ok

### #tl-sheet  (1 öğe)
- [düğme-aria] Kapat

### #tl-p-view  (1 öğe)
- [metin] Uygunluk

### #tl-p-reject  (1 öğe)
- [alan] text id=tl-why ph=Örn. Eğitmen o gün izinli

### #tl-p-alt  (4 öğe)
- [etiket] Gün
- [alan] date id=tl-ad
- [alan] select id=tl-at
- [alan] text id=tl-an ph=Üyeye kısa bir not

### #tl-p-ok  (1 öğe)
- [metin] Onaylayınca

### #ap-sheet  (5 öğe)
- [H2] Katılımcı ekle
- [metin] Arjantin tango teknik, Çar 14:30. Rezervasyonu sen oluşturursun.
- [düğme-aria] Kapat
- [düğme] Vazgeç
- [düğme] Rezervasyon oluştur

### #ap-eff  (1 öğe)
- [metin] Etki

### #ap-ov  (2 öğe)
- [alan] checkbox id=ap-ovc
- [alan] text id=ap-why ph=Örn. Eğitmen onayladı

### #ev-sheet  (16 öğe)
- [düğme-aria] Kapat
- [etiket] Başlık
- [alan] text id=ev-t ph=Örn. Tango Milonga Atölyesi
- [etiket] Tarih
- [alan] date id=ev-d
- [etiket] Başlangıç
- [alan] time id=ev-s
- [etiket] Bitiş
- [alan] time id=ev-e
- [etiket] Kontenjan
- [alan] text id=ev-cap
- [grup] Katılabilen ürünler
- [grup] Görevli eğitmenler
- [metin] Etki
- [düğme] Vazgeç
- [düğme] Taslak kaydet

### #ev-type  (2 öğe)
- [düğme] Atölye
- [düğme] Paketli Pratik

### #ev-loc  (2 öğe)
- [düğme] Salon
- [düğme] Dış mekan

### #ev-room-w  (4 öğe)
- [etiket] Salon
- [alan] select id=ev-room
- [seçenek] Salon A
- [seçenek] Salon B

### #ev-unl-w  (3 öğe)
- [etiket] Kontenjan sınırsız
- [metin] Yalnızca dış mekanda. Sınırsız etkinlikte doluluk uyarısı çıkmaz.
- [alan] checkbox id=ev-unl

### #ev-fee-w  (1 öğe)
- [alan] text id=ev-fee

### #ev-doc-w  (3 öğe)
- [alan] select id=ev-doc
- [seçenek] Belge istenmez
- [seçenek] Atölye katılım şartları

### #er-sheet  (4 öğe)
- [H2] Katılımcı ekle
- [düğme-aria] Kapat
- [düğme] Vazgeç
- [düğme] Devam

### #er-eff  (1 öğe)
- [metin] Önizleme

### #er-p2  (1 öğe)
- [metin] Ödeme kalemleri

### #er-how  (2 öğe)
- [düğme] Şimdi tahsil edildi
- [düğme] Sonra tahsil edilecek

### #er-m  (2 öğe)
- [düğme] Havale
- [düğme] Nakit

### #er-p3  (2 öğe)
- [metin] Kesin kayıt özeti
- [alan] checkbox id=er-conf

### #egt-dwhy-w  (1 öğe)
- [alan] text id=egt-dwhy

### #egt-dlg  (1 öğe)
- [düğme] Vazgeç

### #ed-dwhy-w  (1 öğe)
- [alan] text id=ed-dwhy

### #ed-dlg  (2 öğe)
- [alan] checkbox id=ed-dconf
- [düğme] Vazgeç

### #wl-sheet  (5 öğe)
- [H2] Bekleme listesine ekle
- [metin] Arjantin tango teknik, Çar 14:30. Üye en sona eklenir, yer açılınca sırayla teklif alır.
- [düğme-aria] Kapat
- [düğme] Vazgeç
- [düğme] Listeye ekle

### #wl-eff  (1 öğe)
- [metin] Etki

### #wl-dlg  (3 öğe)
- [H2] Bekleme listesinden çıkar
- [düğme] Vazgeç
- [düğme] Sıradan çıkar

### #uh-why-w  (1 öğe)
- [alan] text id=uh-why ph=Örn. Üye hesabını başka e-postayla açacak

### #uh-dlg  (1 öğe)
- [düğme] Vazgeç

### #sg-sheet  (8 öğe)
- [düğme-aria] Kapat
- [etiket] Segment adı
- [alan] text id=sg-n ph=Örn. Paketi bitmek üzere olanlar
- [alan] select id=sg-add  aria=Koşul ekle
- [metin] Şu an eşleşen
- [düğme] Segmenti sil
- [düğme] Vazgeç
- [düğme] Kaydet

### #au-sheet  (21 öğe)
- [düğme-aria] Kapat
- [etiket] Otomasyon adı
- [alan] text id=au-n ph=Örn. Paket bitişi hatırlatması
- [etiket] Segment
- [alan] select id=au-s
- [etiket] Ne zaman
- [alan] select id=au-t
- [seçenek] Üye segmente girdiğinde
- [seçenek] Segmentteyken, haftada en çok bir kez
- [etiket] Ne yapar
- [alan] select id=au-a
- [seçenek] Üyeye e-posta gönder
- [seçenek] Yönetici için takip görevi oluştur
- [seçenek] Gelen kutusuna uyarı düşür
- [etiket] Açık
- [metin] Kapalıyken zamanlanmış çalışmaz, elle çalıştırılabilir.
- [alan] checkbox id=au-on
- [metin] Etki
- [düğme] Otomasyonu sil
- [düğme] Vazgeç
- [düğme] Kaydet

### #au-tpl-w  (1 öğe)
- [alan] select id=au-tpl

### #au-own-w  (4 öğe)
- [etiket] Görev sorumlusu
- [alan] select id=au-own
- [seçenek] Ayşe Y.
- [seçenek] Resepsiyon

### #au-tx-w  (2 öğe)
- [etiket] Görev metni
- [alan] text id=au-tx

### #od-dlg  (1 öğe)
- [düğme] Vazgeç

### #tm-sheet  (13 öğe)
- [düğme-aria] Kapat
- [etiket] Ad soyad
- [alan] text id=tm-n2
- [etiket] E-posta
- [alan] email id=tm-m
- [grup] Roller
- [alan] checkbox id=tm-r-own
- [alan] checkbox id=tm-r-my
- [alan] checkbox id=tm-r-st
- [metin] Etki
- [düğme] Daveti geri çek
- [düğme] Vazgeç
- [düğme] Kaydet

### #tm-st-w  (4 öğe)
- [etiket] Personel türü
- [alan] select id=tm-st
- [seçenek] Resepsiyon
- [seçenek] Operasyon

### #tm-dlg  (1 öğe)
- [düğme] Vazgeç

### #po-sheet  (5 öğe)
- [düğme-aria] Kapat
- [metin] Yeni sürümün etkisi
- [metin] Sürüm geçmişi
- [düğme] Vazgeç
- [düğme] Yeni sürümü yayınla

### #tp-sheet  (9 öğe)
- [düğme-aria] Kapat
- [etiket] Konu
- [alan] text id=tp-s
- [etiket] Metin
- [alan] text id=tp-b
- [metin] Örnek üyeyle önizleme
- [düğme] Arşivle
- [düğme] Vazgeç
- [düğme] Kaydet

### #ld-sheet  (1 öğe)
- [düğme-aria] Kapat

### #ld-p-edit  (16 öğe)
- [etiket] Ad soyad
- [alan] text id=ld-n
- [etiket] E-posta
- [alan] email id=ld-mail ph=ad@ornek.test
- [etiket] Telefon
- [alan] text id=ld-tel ph=+90 5xx xxx xx xx
- [etiket] Kaynak
- [alan] select id=ld-src
- [etiket] İlgilendiği ders
- [alan] select id=ld-int
- [alan] select id=ld-st
- [etiket] Sonraki adım
- [alan] text id=ld-next ph=Örn. Programı WhatsApp ile gönder
- [etiket] Ne zaman
- [alan] date id=ld-due
- [alan] text id=ld-note

### #ld-trial-w  (1 öğe)
- [alan] select id=ld-trial

### #ld-offer-w  (1 öğe)
- [metin] Deneme

### #ld-tk-w  (2 öğe)
- [metin] Takipler
- [düğme] Takip ekle

### #ld-hist-w  (1 öğe)
- [metin] Geçmiş

### #ld-cmail-w  (2 öğe)
- [etiket] Davet gidecek e-posta
- [alan] email id=ld-cmail ph=ad@ornek.test

### #ld-p-conv  (1 öğe)
- [metin] Daveti gönderince

### #ld-p-lose  (3 öğe)
- [alan] select id=ld-why
- [alan] text id=ld-lnote
- [metin] Kapanan aday listede kalır. Daha sonra yeniden açabilirsin.

### #ld-p-offer  (11 öğe)
- [etiket] Deneme dersi
- [alan] select id=ld-of-s
- [etiket] Teklif geçerliliği
- [alan] select id=ld-of-v
- [seçenek] 3 gün
- [seçenek] 7 gün
- [alan] select id=ld-of-d
- [seçenek] Yok
- [seçenek] İlk pakette ₺100
- [seçenek] İlk pakette ₺200
- [metin] Teklifi gönderince

### #ld-of-w-w  (1 öğe)
- [alan] text id=ld-of-w ph=Örn. Arkadaşıyla birlikte gelecek

### #ld-p-conf  (2 öğe)
- [metin] Aday teklifi kabul etti
- [metin] Kaydı onaylayınca

### #tk-sheet  (5 öğe)
- [düğme-aria] Kapat
- [alan] checkbox id=tk-nx
- [metin] Etki
- [düğme] Vazgeç
- [düğme] Kaydet

### #tk-who-w  (2 öğe)
- [etiket] Kişi
- [alan] select id=tk-who

### #tk-done-w  (1 öğe)
- [alan] text id=tk-res ph=Örn. Ulaşıldı, Per 19:00 denemeye gelecek

### #tk-kind  (4 öğe)
- [düğme] Arama
- [düğme] WhatsApp
- [düğme] E-posta
- [düğme] Yüz yüze

### #tk-main  (4 öğe)
- [etiket] Yapılacak
- [alan] text id=tk-text ph=Örn. Paket fiyatını ilet
- [etiket] Ne zaman
- [alan] date id=tk-due

### #tk-own-w  (4 öğe)
- [etiket] Sorumlu
- [alan] select id=tk-own
- [seçenek] Ayşe Y.
- [seçenek] Elif K.

### #ba-sheet  (4 öğe)
- [düğme-aria] Kapat
- [metin] Etki
- [düğme] Vazgeç
- [düğme] Uygula

### #ba-act  (3 öğe)
- [düğme] Yeni aday
- [düğme] Eşleştir
- [düğme] Kapat

### #ba-m-w  (2 öğe)
- [etiket] Eşleştirilecek kayıt
- [alan] select id=ba-m

### #ba-why-w  (6 öğe)
- [alan] select id=ba-why
- [seçenek] Neden seç
- [seçenek] Deneme/boş başvuru
- [seçenek] Mükerrer
- [seçenek] Kapsam dışı istek
- [seçenek] Diğer

### #sa-sheet  (26 öğe)
- [H2] Seans ekle
- [metin] Saatler merkez saat dilimindedir: Europe/Istanbul.
- [düğme-aria] Kapat
- [etiket] Ders türü
- [alan] select id=sa-type
- [alan] select id=sa-coach
- [etiket] Salon
- [alan] select id=sa-room
- [seçenek] Salon A
- [seçenek] Salon B
- [seçenek] Stüdyo C
- [alan] number id=sa-cap
- [etiket] İlk seans
- [alan] date id=sa-date
- [etiket] Başlangıç
- [alan] time id=sa-time
- [etiket] Süre
- [alan] select id=sa-len
- [seçenek] 45 dk
- [seçenek] 60 dk
- [seçenek] 75 dk
- [seçenek] 90 dk
- [seçenek] 120 dk
- [metin] Oluşacak seanslar
- [düğme] Vazgeç
- [düğme] Seriyi oluştur

### #sa-mode  (2 öğe)
- [düğme] Tek seans
- [düğme] Haftalık seri

### #sa-weeks-w  (5 öğe)
- [etiket] Seri uzunluğu
- [alan] select id=sa-weeks
- [seçenek] 4 hafta
- [seçenek] 8 hafta
- [seçenek] 12 hafta

### #sc-sheet  (19 öğe)
- [H2] Seansı iptal et
- [metin] Arjantin tango teknik · Çar 4 Kas 14:30 · Salon A
- [düğme-aria] Kapat
- [alan] select id=sc-why
- [seçenek] Neden seç
- [seçenek] Eğitmen rahatsız
- [seçenek] Salon kullanılamıyor
- [seçenek] Katılım yetersiz
- [seçenek] Diğer
- [alan] text id=sc-note ph=Üyelere gidecek kısa not
- [etiket] Telafi seansı planla
- [metin] Aynı ders, aynı eğitmen, yeni bir günde.
- [alan] checkbox id=sc-tel
- [etiket] Üyelere bildirim gönder
- [metin] 8 üyeye e-posta gider
- [alan] checkbox id=sc-notify
- [metin] İptal edince
- [düğme] Vazgeç
- [düğme] Seansı iptal et

### #sc-tel-w  (8 öğe)
- [etiket] Gün
- [alan] date id=sc-date
- [alan] time id=sc-time
- [etiket] Salon
- [alan] select id=sc-room
- [seçenek] Salon A
- [seçenek] Salon B
- [alan] radio id=

### #oc-sheet  (36 öğe)
- [düğme-aria] Kapat
- [etiket] Yeni eğitmen
- [alan] select id=oc-co
- [alan] select id=oc-cw
- [seçenek] Neden seç
- [seçenek] Eğitmen rahatsız
- [seçenek] Eğitmen izinli
- [seçenek] Uygunluk değişti
- [seçenek] Eğitmen devri
- [seçenek] Diğer
- [metin] Etki
- [etiket] Üyelere bildirim gönder
- [metin] Yeni eğitmen e-postayla iletilir.
- [alan] checkbox id=oc-conotify
- [etiket] Üyeye bildirim gönder
- [metin] Değişiklik e-postayla iletilir.
- [alan] checkbox id=oc-ro-notify
- [etiket] Gün
- [alan] select id=oc-d
- [etiket] Başlangıç
- [alan] time id=oc-s
- [etiket] Süre
- [alan] select id=oc-l
- [etiket] Kontenjan
- [alan] number id=oc-c
- [etiket] Salon
- [alan] select id=oc-r
- [metin] Yeni zaman e-postayla iletilir.
- [alan] checkbox id=oc-notify
- [alan] select id=oc-why
- [seçenek] Salon kullanılamıyor
- [seçenek] Katılım yetersiz
- [alan] text id=oc-cnote ph=Üyelere gidecek kısa not
- [metin] Neden ve telafi bilgisi iletilir.
- [alan] checkbox id=oc-cnotify
- [metin] İptal edince

### #oc-roster  (2 öğe)
- [metin] Sabit grup
- [düğme] Üye ekle

### #oc-cs-w  (2 öğe)
- [grup] Değişiklik kapsamı
- [alan] radio id=

### #oc-ro-why-w  (6 öğe)
- [alan] select id=oc-ro-why
- [seçenek] Neden seç
- [seçenek] Üye gruptan ayrıldı
- [seçenek] Saat uygun değil
- [seçenek] Hak bitti
- [seçenek] Diğer

### #oc-scope-w  (2 öğe)
- [grup] Değişiklik kapsamı
- [alan] radio id=

### #oc-cscope-w  (2 öğe)
- [grup] İptal kapsamı
- [alan] radio id=

### #oc-tel-sw  (3 öğe)
- [etiket] Telafi seansı planla
- [metin] Aynı ders, yeni bir günde.
- [alan] checkbox id=oc-tel

### #oc-tel-w  (6 öğe)
- [etiket] Gün
- [alan] date id=oc-td
- [etiket] Başlangıç
- [alan] time id=oc-tt
- [etiket] Salon
- [alan] select id=oc-tr

## B. Kodla çizilen bölümler (JS şablonları)

### Seans detayı (kurgusal veri)  (8 öğe)
- [metin] Başlamadı
- [metin] Gelmedi
- [metin] İşaretlenmedi
- [metin] İptal edildi
- [metin] Kesin
- [metin] Kontenjan aşımı
- [toast] Yoklama düzeltildi
- [toast] Yoklama kapatıldı

### Yönetici rezervasyonu: katılımcı ekle, kontenjan aşımı  (6 öğe)
- [grup] Üye
- [metin] Hak
- [vurgu] 1 ders ayrılır
- [metin] Yoklama kapanınca tüketilir.
- [metin] Toplam
- [metin] Kontenjan aşılıyor. Yalnızca yönetici yetkisiyle ve açık onayla eklenebilir.

### Bekleme listesi ve süreli yer teklifi (kurgusal veri; Erkek kategorisi dolu)  (12 öğe)
- [metin] Teklif verildi
- [metin] Bekliyor
- [metin] Sıra
- [metin] Sıra giriş zamanına göre belirlenir, öne alınamaz.
- [metin] Hak
- [vurgu] Ayrılmaz
- [metin] Teklif kabul edilince 1 ders ayrılır, yoklama kapanınca tüketilir.
- [metin] Uyarı
- [metin] Sıraya girer ama çözülene kadar teklif verilmez, sistem sıradakine geçer.
- [grup] Üye
- [toast] Yer açıldı, teklif gönderildi
- [toast] Değişiklikler kaydedildi

### Üyeler (kurgusal veri)  (6 öğe)
- [metin] Az kaldı
- [metin] Aktif
- [metin] Pasif
- [düğme] Hak tahsis et
- [diyalog-başlık] Paket satışı
- [diyalog-başlık] Tahsilat

### Üye profili  (41 öğe)
- [metin] Kesin
- [metin] Tamamlandı
- [metin] İptal edildi
- [metin] Geldi
- [metin] Gelmedi
- [metin] Bekliyor
- [metin] İade +1
- [metin] Ayrıldı
- [düğme] İptal et
- [düğme] Pasifleştir
- [düğme] Üyeyi etkinleştir
- [metin] Sonlandırıldı
- [metin] Donduruldu
- [metin] Dondurma planlı
- [düğme] Dondur
- [düğme] Süreyi uzat
- [düğme] Hakkı düzelt
- [düğme] Sonlandır
- [metin] Ders sayısı sınırı yok
- [H2] Mevcut haklar
- [düğme] Paketi yenile
- [düğme] Paketi değiştir
- [H2] Geçmiş haklar
- [H2] Rezervasyon ve yoklama geçmişi
- [sütun] Ders
- [sütun] Rezervasyon
- [sütun] Yoklama
- [sütun] Hak
- [H2] Ödeme kayıtları
- [düğme] Tahsilat al
- [sütun] Tarih
- [sütun] İşlem
- [sütun] Yöntem / kalem
- [sütun] Tutar
- [H2] Kişi bilgileri
- [metin] E-posta
- [metin] Telefon
- [metin] Doğrulanmadı
- [H2] Takvim bağlantısı
- [metin] Durum
- [diyalog-başlık] Tahsilat iptali

### Üye davet çekmecesi  (3 öğe)
- [toast] E-posta zorunlu
- [toast] Bu e-posta ile üye zaten var
- [toast] Davet gönderildi, üye listede

### İşlem çekmecesi: satış, yenileme, süre uzatma, hak düzeltme, negatif limit, tahsilat  (62 öğe)
- [H2] Negatif limit
- [düğme] Düzenle
- [H2] Hak hareketleri
- [metin] Etki
- [metin] Zorunlu
- [metin] Kayıt geçmişe düşer.
- [grup] Paket
- [metin] Başlangıç
- [düğme] Mevcut hakkın bitiminden sonra
- [düğme] Bugün
- [metin] Geçmiş ya da ileri tarih seçebilirsin
- [grup] Ödeme
- [vurgu] Şimdi tahsil et
- [küçük] Tahsilat kaydı oluşturulur
- [vurgu] Borç olarak kaydet
- [küçük] Tutar açık borca eklenir
- [etiket] Başlangıç
- [metin] Dahil
- [grup] Aralıktaki rezervasyonlar
- [vurgu] İptal et
- [küçük] Hak iade edilir, üyeye bildirim gider
- [vurgu] Kesin kalsın
- [küçük] Hak ayrılmış kalır, üye kendisi iptal eder
- [grup] Yeni paket
- [grup] Fark ödemesi
- [grup] Kalan değer
- [vurgu] Alacak olarak yaz
- [küçük] İade ya da mahsup sonra yapılır
- [vurgu] Yazma
- [küçük] Kalan değer için iade yok
- [vurgu] Yaklaşan rezervasyonlar iptal olur
- [küçük] Bunu onaylıyorum
- [etiket] Tutar (₺)
- [metin] Yöntem
- [düğme] Nakit
- [düğme] Kart
- [düğme] Havale
- [metin] İsteğe bağlı
- [metin] gün, en çok 90
- [metin] ders, 0 kapalı
- [metin] Üst sınırı organizasyon politikası belirler.
- [metin] İşlem
- [düğme] Hak ekle
- [düğme] Hak çıkar
- [etiket] Ders sayısı
- [toast] Rezervasyon iptal edildi, hak iade edilir
- [toast] Geçerli bir tutar gir
- [toast] Tahsilat kaydedildi
- [toast] Paket değiştirildi
- [toast] Hak sonlandırıldı
- [toast] Süre uzatıldı
- [toast] Negatif limit kaydedildi
- [toast] Hak düzeltmesi kaydedildi
- [diyalog-başlık] Paket tahsisi:
- [diyalog-başlık] Yoklaması kapanan dersler
- [diyalog-başlık] Tahsilat
- [diyalog-başlık] Dondurma:
- [diyalog-başlık] Paket değişimi:
- [diyalog-başlık] Paket değişimi
- [diyalog-başlık] Sonlandırma:
- [diyalog-başlık] Süre uzatma:
- [diyalog-başlık] Hak düzeltme:

### Pasifleştirme diyaloğu: gerekçe zorunlu  (2 öğe)
- [toast] Üye etkinleştirildi
- [toast] Üye pasifleştirildi

### Ders programı: sürükle-bırak (kurgusal veri)  (16 öğe)
- [metin] Etkinlik
- [metin] Dolu
- [metin] Uygun değil
- [metin] Uygunluk ve izinlerle çakışma yok
- [seçenek] Tüm eğitmenler
- [toast] Geçmiş bir zamana taşınamaz
- [toast] Buraya taşınamaz
- [diyalog-başlık] Arjantin tango teknik
- [diyalog-başlık] Bachata başlangıç
- [diyalog-başlık] Pilates mat
- [diyalog-başlık] Salsa orta
- [diyalog-başlık] Özel ders · Selin Aksoy
- [diyalog-başlık] Salsa başlangıç
- [diyalog-başlık] Bachata orta
- [diyalog-başlık] Hafta sonu atölyesi
- [diyalog-başlık] Özel ders · Burak Kaya

### Seans ekle (tek seans, haftalık seri) ve seans iptali + telafi  (1 öğe)
- [madde] Henüz seans yok.

### Seans iptali ve telafi (Seans detayı)  (3 öğe)
- [toast] Değişiklikler geri alındı
- [toast] Son sürüm yüklendi, değişikliğin atıldı
- [diyalog-başlık] Arjantin tango teknik · Telafi

### Seans özeti: seri içinde tek seans değiştirme, kapsam seçimi, seri iptali  (0 öğe)

### Ortak: etkilenen haftalar ve çakışma denetimi  (0 öğe)

### Seans özeti çekmecesi  (13 öğe)
- [metin] İptal edildi
- [metin] Geçmiş
- [metin] Planlandı
- [metin] Her hafta otomatik rezervasyon
- [metin] Sabit grup üyesi yok. Üye atarsan her hafta bu seansa otomatik yer ayrılır.
- [düğme] Kapat
- [düğme] İptal et
- [düğme] Düzenle
- [düğme] Geri
- [düğme] Değişikliği kaydet
- [düğme] Eğitmeni değiştir
- [düğme] Seansı iptal et
- [grup] Üye

### Sürükle-bırak kaydı: kapsam sorusu  (5 öğe)
- [grup] Değişiklik kapsamı
- [vurgu] Yalnız bu hafta
- [küçük] Seriyi bozmaz, yalnız bu seansı taşır
- [vurgu] Bu ve sonraki haftalar
- [küçük] Seri bu seanstan itibaren yeni gün ve saatte devam eder

### Paketler (kurgusal veri)  (9 öğe)
- [metin] Arşiv
- [metin] Bu pakette satış kaydı yok.
- [toast] Taslak silindi
- [toast] Paket eklendi
- [toast] Paket güncellendi
- [toast] Paket arşivden çıkarıldı, satışa kapalı
- [toast] Paket arşivlendi
- [diyalog-başlık] c
- [diyalog-başlık] t

### Finans (kurgusal veri, Üyeler'deki paketlerle tutarlı)  (10 öğe)
- [metin] Etki
- [metin] Zorunlu
- [metin] Kayıt silinmez, hareket geçmişine düşer.
- [metin] Yöntem
- [metin] İsteğe bağlı
- [metin] İşlem
- [düğme] Borcu azalt
- [düğme] Borcu artır
- [diyalog-başlık] Tahsilat
- [diyalog-başlık] Etkinlik ödemesi

### Gelen kutusu (kurgusal veri, Üyeler ve Finans ile tutarlı)  (22 öğe)
- [metin] (okunmadı)
- [metin] İşlem bekliyor
- [metin] Tamamlandı
- [H3] Arşivde ileti yok
- [metin] Arşivlediğin iletiler burada durur, silinmez.
- [H3] Gelen kutusu boş
- [metin] Yeni mesaj ya da işlem gerektiren uyarı gelince burada görünür.
- [vurgu] Yanıtladın
- [metin] Üyeye e-postayla gider
- [düğme] Talebi kabul et
- [düğme] Reddet
- [düğme] İşlem tamamlandı
- [düğme] Yanıtla
- [düğme] Sil
- [metin] Zorunlu, eğitmene gösterilir
- [toast] İşlem geri alındı
- [toast] İşlem tamamlandı olarak işaretlendi
- [toast] Talep kabul edildi, eğitmene bildirildi
- [toast] Talep reddedildi, eğitmene bildirildi
- [toast] Tüm iletiler okundu olarak işaretlendi
- [diyalog-başlık] Düzeltme talebi reddedilsin mi?
- [onay-düğmesi] Reddet

### Ayarlar (kurgusal veri; salonlar takvimle, üye sayısı Üyeler ile tutarlı)  (44 öğe)
- [metin] Hatırlatma kapalı
- [metin] Zamanı geçti, gönderilmez
- [metin] Gönderilmez, ders başlamış olur
- [metin] Ertelendi
- [metin] (sessiz saat)
- [metin] Planlandı
- [metin] Sahip
- [metin] Merkez yöneticisi
- [seçenek] Tüm sorumlular
- [metin] Davet bekliyor
- [metin] Aktif
- [sütun] İzin
- [metin] Yalnız Sahip
- [metin] Yetki kaybı yok.
- [metin] Açık iş yok.
- [metin] Zorunlu
- [metin] Başka rolü kalmadığı için ekipten çıkarılır, oturumları kapatılır. Yaptığı işlemler kayıtta kalır.
- [seçenek] Tüm bölümler
- [metin] Üye sayfası ve e-posta başlığı böyle görünür.
- [metin] Rezervasyon kuralları zaten varsayılan değerlerde.
- [metin] Şu alanlar varsayılana döner. Mevcut rezervasyonlar etkilenmez, yalnız sonraki işlemlere uygulanır.
- [metin] Değişiklik yok.
- [metin] Önceki sürüm geçmişte kalır. Mevcut rezervasyon ve satışlar etkilenmez.
- [metin] Zorunlu, kapatılamaz
- [metin] Yayında
- [metin] Arşivde
- [metin] Kullanılmıyor
- [metin] Değişken ekle:
- [toast] Bağlantı kopyalandı
- [toast] İzinler kaydedildi
- [toast] Davet gönderildi
- [toast] Roller kaydedildi
- [toast] Davet geri çekildi
- [toast] Merkez yöneticisi rolü üstlenildi
- [toast] Şablon kaydedildi
- [diyalog-başlık] Rol kaldırılamaz
- [diyalog-başlık] Rol kaldırma önizlemesi
- [diyalog-başlık] Daveti geri çek
- [diyalog-başlık] Varsayılana sıfırla
- [diyalog-başlık] Rezervasyon kurallarını sıfırla
- [diyalog-başlık] Arşivlenemez
- [onay-düğmesi] Rolü kaldır
- [onay-düğmesi] Daveti geri çek
- [onay-düğmesi] Yayınla

### Plan kısıt katmanı (Faz B1)  (82 öğe)
- [metin] Yeni üye eklenemez
- [metin] Davet, içe aktarma ve üyeyi yeniden etkinleştirme kapalı.
- [metin] Seçenek 1
- [vurgu] Üyeleri pasifleştir
- [metin] Pasif üyeler limite sayılmaz, geçmişleri korunur.
- [metin] Seçenek 2
- [vurgu] Abonelik dönem sonunda sona eriyor.
- [metin] 30 Kas'a kadar her şey çalışır. Sonrasında panel salt okunur olur.
- [düğme] Dönem sonuna git (demo)
- [düğme] İptali geri al
- [vurgu] Abonelik 30 Kas'ta sona erdi, panel salt okunur.
- [metin] Verilerin saklanıyor. Yeni rezervasyon, satış ve davet kapalı. Aboneliği yeniden başlatınca her şey açılır.
- [düğme] Aboneliği yeniden başlat
- [düğme] Geçişi iptal et
- [metin] Plan
- [metin] İlk fatura
- [metin] Yayında
- [metin] Henüz yayınlanmış fatura yok. Platform ekibi faturayı yayınlayınca burada görünür.
- [metin] Tutulacak üyeler
- [metin] Eşleşen üye yok.
- [küçük] Tüm üyeler pasifleşir. Bilerek seçmen gerekir.
- [metin] En az bir üye seç ya da hiç üye tutmayacağını işaretle.
- [metin] Tutulacak merkez
- [etiket] Merkez
- [seçenek] Seç
- [metin] Diğer merkezler
- [metin] Kişi, hak, borç ve geçmiş silinmez. Yeniden yükseltince merkezler geri açılır. Merkez otomatik seçilmez.
- [metin] Başlangıç planında tek kaynak çalışır. Hangisinin kalacağını sen seç, otomatik seçilmez.
- [metin] Üye
- [metin] Kapanan özellikler
- [metin] Etkinlik, hakediş, otomasyon, bekleme listesi, dondurma, hatırlatma, personel izinleri. Verilerin saklanır, yükseltince geri gelir.
- [metin] Seçilmeyen kaynaklar
- [vurgu] Korunur
- [metin] Geçmiş seans, rezervasyon ve hakediş silinmez; yeni seans ve atama yapılamaz.
- [metin] Havale yaptıysan referansı yaz. Operatör banka kaydıyla eşleştirince dönem uzar.
- [etiket] Tutar
- [etiket] Havale referansı
- [etiket] Unvan
- [etiket] Vergi dairesi
- [etiket] Vergi no / T.C. kimlik no
- [etiket] Adres
- [etiket] Fatura e-postası
- [metin] Kesilmiş faturalar değişmez. Yeni bilgi bir sonraki faturadan geçerli olur.
- [etiket] Kart numarası
- [etiket] Son kullanma
- [etiket] CVC
- [metin] Kullanım
- [vurgu] 30 Kas'a kadar
- [metin] Üyeler ve yönetim çalışmaya devam eder.
- [metin] Sonraki fatura
- [vurgu] Yok
- [metin] İade yapılmaz.
- [metin] Veriler
- [vurgu] Saklanır
- [metin] Sona erince panel salt okunur olur, istediğin zaman yeniden başlatabilirsin.
- [metin] İsteğe bağlı
- [seçenek] Seçmek istemiyorum
- [seçenek] Çok pahalı
- [seçenek] Kullanmıyorum
- [seçenek] Başka bir araca geçiyorum
- [toast] Abonelik sona erdi, panel salt okunur
- [toast] Abonelik yeniden başladı
- [toast] Geri alındı
- [toast] Havale bildirimi gönderildi
- [toast] Fatura bilgileri kaydedildi
- [toast] Kart güncellendi
- [toast] Abonelik dönem sonunda sona erecek
- [diyalog-başlık] Aktif üye limiti doldu
- [diyalog-başlık] Abonelik yeniden başlatılsın mı?
- [diyalog-başlık] Planı değiştir
- [diyalog-başlık] Bildirim zaten inceleniyor
- [diyalog-başlık] Havale bildir
- [diyalog-başlık] Fatura bilgilerini düzenle
- [diyalog-başlık] Kartı güncelle
- [diyalog-başlık] Aboneliği iptal et
- [onay-düğmesi] Planı yükselt
- [onay-düğmesi] Yeniden başlat
- [onay-düğmesi] Planı değiştir
- [onay-düğmesi] Bildirimi gönder
- [onay-düğmesi] Kaydet
- [onay-düğmesi] Kartı kaydet
- [onay-düğmesi] Aboneliği iptal et

### Merkezler (C1): Business. Kurgusal veri; tek mock kaynak, yöneticiler Ekip'ten  (47 öğe)
- [metin] Aktif
- [metin] Pasif
- [H2] Sahip
- [metin] Plan, ekip ve hesap. Sahip kimliği tek başına finans ya da merkez operasyon yetkisi vermez.
- [metin] Ayşe Yılmaz
- [vurgu] Sahip
- [metin] Devretmek ayrı akıştır (organizasyon yaşam döngüsü).
- [H2] Organizasyon yöneticileri
- [metin] Tüm merkezleri görür ve organizasyon ayarlarını yönetir. Bir merkezin finans ve operasyon işi için ayrıca o merkezin yöneticisi olmak gerekir.
- [metin] Organizasyon yöneticisi yok.
- [düğme] Ata
- [H2] Merkez yöneticileri
- [metin] Her aktif merkezin en az bir yöneticisi olmalı. Yetki yalnızca atandığı merkez için geçerlidir.
- [sütun] Merkez
- [sütun] Yöneticiler
- [sütun] Ekle
- [metin] Kişiler Ayarlar > Ekip listesinden gelir. Önce kişiyi Ekip'te davet etmelisin.
- [vurgu] Zorunlu
- [vurgu] Tavsiye
- [sütun] Geçerli değer
- [sütun] Kaynak
- [sütun] Merkez değeri
- [metin] Merkez değeri
- [metin] Miras
- [seçenek] Organizasyondan miras
- [H2] Disiplinler
- [metin] Disiplin organizasyon düzeyinde tanımlanır, her merkez kendi sunduklarını açar.
- [sütun] Disiplin
- [düğme] Disiplin ekle
- [düğme] Moda Merkez'e dön
- [metin] Merkez
- [toast] Merkez güncellendi
- [toast] Merkez eklendi
- [toast] Atanacak kişi kalmadı
- [toast] Yetki kaldırıldı
- [toast] Organizasyon değeri güncellendi
- [toast] Zorunlu yapıldı
- [toast] Tavsiye yapıldı, merkezler değer seçebilir
- [toast] Disiplin eklendi, merkezlerde aç
- [toast] Tek merkez. Çoklu merkez İşletme planında
- [diyalog-başlık] 6. merkez eklenemez
- [diyalog-başlık] Organizasyon yöneticiliği kaldırılsın mı?
- [diyalog-başlık] Son merkez yöneticisi kaldırılamaz
- [diyalog-başlık] Merkez yöneticiliği kaldırılsın mı?
- [diyalog-başlık] Zorunlu yapılsın mı?
- [onay-düğmesi] Kaldır
- [onay-düğmesi] Zorunlu yap

### Birleşik kişi ve organizasyon başvuru kutusu (C2). Kurgusal veri  (41 öğe)
- [H2] Olası kopya kişi
- [metin] Bakış açısı
- [H2] Kişiler
- [sütun] Abone No
- [sütun] Kişi
- [sütun] Merkezler
- [sütun] Kaynak
- [metin] Satıra tıklayarak kaynak ve onay geçmişini aç.
- [vurgu] Bu kişi için merkezinde kayıt yok
- [metin] Başka bir merkeze ait kişi bilgisi gösterilmez. Gerekirse organizasyon yöneticisinden iste.
- [metin] İletişim
- [metin] Kaynak
- [metin] Merkez kayıtları
- [metin] Kaynak ve onay geçmişi
- [metin] Diğer merkezlerdeki kayıtlar bu bakış açısında görünmez.
- [metin] Kalan kayıt
- [metin] Silinen kayıt
- [metin] Geçmişi kalan kayda taşınır, kaynak ve onay geçmişi birleşir.
- [metin] Aynı merkezdeki iki aday kaydı tek kayda iner. Hak, ödeme ve borç merkezler arasında taşınmaz.
- [metin] Öneri bir daha gösterilmez. Kayıtlar olduğu gibi kalır.
- [H2] Başvurular
- [sütun] Başvuran
- [sütun] İlgi
- [sütun] Gönderim
- [sütun] Öneri ve izin
- [sütun] Durum
- [sütun] Eylem
- [metin] Atanmamış
- [metin] Salt okunur
- [etiket] Merkez
- [seçenek] Seç
- [etiket] Yeni merkez
- [metin] Zorunlu
- [toast] Kopya değil olarak işaretlendi
- [toast] Başvuru kapatıldı
- [diyalog-başlık] Erişim yok
- [diyalog-başlık] Birleşim önizlemesi
- [diyalog-başlık] Kayıtlar birleştirilsin mi?
- [diyalog-başlık] Bu iki kayıt farklı kişi mi?
- [onay-düğmesi] Birleştir
- [onay-düğmesi] Kopya değil

### Merkezler arası hesaplaşma (C3) ve birleşik rapor (C4). Kurgusal veri  (0 öğe)

### Hesaplaşma  (66 öğe)
- [metin] İşlemi yapan
- [H2] Merkezler arası açık bakiye
- [metin] Bir merkezin sattığı hakkın başka merkezde kullanılması. Değer, hakkın ders başı değeridir.
- [sütun] Merkez çifti
- [sütun] Brüt
- [sütun] Brüt (ters yön)
- [sütun] Net
- [H2] Hareketler
- [düğme] Kullanım geldi (demo)
- [sütun] Tarih
- [sütun] Üye
- [sütun] Hak
- [sütun] Satan
- [sütun] Kullanılan
- [sütun] Değer
- [sütun] Durum
- [H2] Hesaplaşma talepleri
- [metin] Alacaklı merkez ister, karşı merkezin yetkilisi kabul ya da gerekçeli reddeder.
- [sütun] Talep
- [sütun] Alacaklı
- [sütun] Borçlu
- [sütun] Tutar
- [sütun] Eylem
- [H2] Ürün kullanım kapsamı
- [metin] Bir ürünün hangi merkezlerde kullanılabileceği. Satış merkezi değişmez; kapsam yalnızca yeni kullanımları etkiler.
- [sütun] Ürün
- [sütun] Ders başı değer
- [H2] Hesaplaşma yetkilileri
- [metin] Her merkez için talep oluşturma ve karar verme yetkisi ayrıdır. Yetkiyi yalnızca Sahip ve organizasyon yöneticisi atar.
- [sütun] Merkez
- [sütun] Yetkililer
- [sütun] Ekle
- [metin] Yetkili yok
- [metin] Bu merkeze talep gelirse karar verilemez.
- [H2] Devredilen yetki
- [metin] Merkezin yetkilisi, süreli olarak başka birine devredebilir. Süre bitince yetki kendiliğinden kapanır.
- [metin] Devredilmiş yetki yok.
- [düğme] Yetkiyi devret
- [etiket] Merkez
- [etiket] Kişi
- [seçenek] Seç
- [etiket] Süre
- [seçenek] 7 gün
- [seçenek] 30 gün
- [metin] Alacaklı merkez, kendi dersine gelen başka merkez haklarının bedelini ister.
- [etiket] Alacaklı merkez
- [etiket] Borçlu merkez
- [metin] İsteğe bağlı
- [metin] Açık hareketler
- [metin] Bu çiftte talep edilebilecek açık hareket yok.
- [metin] Alacaklı
- [metin] Borçlu
- [metin] Tutar
- [metin] Zorunlu
- [toast] Bu kullanım zaten kayıtlı, ikinci hareket oluşmadı
- [toast] Hareket oluştu. Aynı kullanım tekrar gelirse yazılmaz
- [toast] Talep geri çekildi
- [toast] Yetki kaldırıldı
- [toast] Atanacak kişi kalmadı
- [toast] Devir geri alındı
- [toast] Talep kabul edildi, hareketler kapandı
- [toast] Talep reddedildi
- [diyalog-başlık] Talep geri çekilsin mi?
- [diyalog-başlık] Talep kabul edilsin mi?
- [onay-düğmesi] Geri çek
- [onay-düğmesi] Kabul et

### Birleşik rapor (C4)  (20 öğe)
- [metin] Bakış açısı
- [metin] Dönem: 1 - 4 Kasım 2026
- [H2] Merkez kırılımı
- [sütun] Merkez
- [sütun] Aktif üye
- [sütun] Ciro
- [sütun] Tahsilat
- [sütun] Açık borç
- [sütun] Doluluk
- [H2] Mutabakat
- [metin] Merkez toplamları ile genel toplam arasındaki fark açıklanabilir olmalı.
- [metin] Ciro, tahsilat, borç
- [vurgu] Merkez toplamı = genel toplam
- [metin] Aktif üye
- [metin] Plan kotası
- [metin] Kota merkez toplamına değil, tekil aktif kişiye göre işler.
- [metin] Merkez yöneticisi yalnızca kendi merkezini görür. Organizasyon toplamı, ortak kişi sayısı ve diğer merkezlerin rakamları yalnızca Sahip ve organizasyon yöneticisine açıktır.
- [H2] Merkezler arası kullanım
- [metin] Başka merkezde kullanılan haklar, hareket sayısı olarak.
- [metin] Kullanım yok.

### Organizasyon yaşam döngüsü (C5): sahiplik devri, kapatma, silme. Kurgusal veri  (42 öğe)
- [metin] İşlemi yapan
- [H2] Sahiplik
- [metin] Organizasyonun tek bir Sahibi vardır. Sahip abonelik, kapatma ve silme kararlarını verir.
- [metin] Şu anki Sahip
- [metin] Bekleyen devir
- [düğme] Devri geri çek
- [düğme] Alıcı kabul etti (demo)
- [düğme] Sahipliği devret
- [metin] Merkezler arası açık hesaplaşma var. Merkezler > Hesaplaşma sekmesinde kapat, sonra organizasyonu kapat.
- [metin] Yeniden açma koşulu
- [vurgu] Aktif abonelik
- [metin] Abonelik dönemi bitmişse yeniden açarken ödeme bildirimi gerekir. Kapalı kalma süresi: en fazla 90 gün, sonra silme planlanır.
- [H2] Organizasyonu sil
- [metin] Kalıcıdır, geri alınamaz. Önce verini dışa aktar. Silme için yakın zamanda parola doğrulaması gerekir.
- [metin] Dışa aktarma
- [düğme] Silmeyi önizle
- [düğme] Yeniden dene
- [düğme] Deneme zamanı geldi (demo)
- [düğme] Demoyu sıfırla
- [H2] Platform operatörü
- [metin] SaaS operatör ekibinin konsolu müşteri ekranı değildir.
- [düğme] Konsol önizlemesini aç
- [metin] Bu işlem için yakın zamanda doğrulama gerekir. Doğrulama 10 dakika geçerli.
- [etiket] Parola
- [metin] Alıcı kabul edene kadar Sahip sensin. Kabulden sonra sen Yönetici olursun, abonelik ve silme yetkisi alıcıya geçer.
- [etiket] Yeni Sahip
- [seçenek] Seç
- [etiket] Onay için organizasyon adını yaz
- [metin] Zorunlu
- [metin] Rezervasyon, satış ve davetler yeniden açılır. İptal edilen seanslar geri gelmez.
- [metin] Üye
- [vurgu] Hazır
- [toast] Devir geri çekildi
- [toast] Organizasyon kapatıldı
- [toast] Organizasyon yeniden açıldı
- [toast] Dışa aktarma hazır
- [toast] Silme kısmen tamamlandı
- [toast] Yeniden deneme sıraya alındı
- [toast] Organizasyon silindi
- [diyalog-başlık] Organizasyon yeniden açılsın mı?
- [onay-düğmesi] Silindi
- [onay-düğmesi] Yeniden aç

### Platform operatörü (C6): SaaS operatörü konsolu. Müşteri ekranı değildir. Kurgusal veri  (80 öğe)
- [metin] Platform sahibi işlemleri için yakın zamanda doğrulama gerekir.
- [etiket] Parola
- [metin] Önizleme: platform operatörü konsolu. Müşteri değil SaaS operatörü içindir. Veriler kurgusal.
- [düğme] Yönetime dön
- [H1] Bu sayfaya erişimin yok
- [metin] Platform konsolu yalnızca SaaS operatör ekibine açıktır. Organizasyon Sahibi veya yöneticisi olmak bu erişimi vermez.
- [H1] Platform konsolu
- [metin] Organizasyonlar, SaaS ödemeleri ve platform sahipleri.
- [H2] Operatör işlem kaydı
- [metin] Bu oturumdaki platform işlemleri.
- [metin] Henüz işlem yok.
- [H2] Kurulum kuyruğu
- [metin] Kayıt olup stüdyo kurulumunu açan hesaplar. Kaydı seçip organizasyonu oluştur.
- [metin] Bekleyen kurulum kaydı yok.
- [H2] Faturalar
- [metin] Elle yüklenen platform faturaları. Yayınlanınca organizasyon Sahibi Plan sayfasında görür.
- [metin] Bu organizasyon için fatura yok.
- [H2] Organizasyonlar
- [sütun] Organizasyon
- [sütun] Plan
- [sütun] Durum
- [sütun] Sahip
- [sütun] Aktif üye
- [sütun] Dönem sonu
- [sütun] Eylem
- [düğme] Askıyı kaldır
- [düğme] Askıya al
- [düğme] Daveti yeniden gönder
- [düğme] ← Organizasyonlar
- [metin] Plan
- [metin] Sahip
- [metin] Davet kabul edilmedi.
- [metin] Aktif üye
- [metin] Dönem sonu
- [metin] Askı
- [H2] Ödemeler
- [metin] Ödeme bildirimi yok.
- [H2] SaaS ödeme bildirimleri
- [metin] Organizasyonların havale bildirimi. Banka kaydıyla eşleşince doğrula. Aynı bildirim iki kez dönem uzatmaz.
- [sütun] Dönem
- [sütun] Referans
- [sütun] Tutar
- [H2] Platform sahipleri
- [metin] Bu konsolun tam yetkili kişileri. En az bir sahip kalmalı.
- [etiket] Fatura numarası
- [etiket] Düzenleme tarihi
- [metin] PDF ya da ZIP. Sağlama özeti dosyadan hesaplanır
- [metin] Yayınlayınca organizasyon Sahibi faturayı Plan sayfasında görür ve indirir. Yayın tek sefer sonuç verir.
- [metin] Kuyruktaki kaydı seçersen ad ve Sahip e-postası ondan gelir
- [seçenek] Kurulum kaydı yok, elle gir
- [etiket] Organizasyon adı
- [etiket] İlk Sahibin e-postası
- [etiket] Plan
- [seçenek] Başlangıç
- [seçenek] Stüdyo
- [seçenek] İşletme
- [metin] Sahip, davet bağlantısıyla hesabını kabul edene kadar organizasyon "Davet bekliyor" durumunda kalır.
- [metin] Zorunlu, organizasyona gösterilir
- [etiket] Gün
- [metin] Zorunlu
- [metin] Yalnız e-postası doğrulanmış hesaplar seçilir
- [seçenek] Hesap seç
- [metin] Seçilecek doğrulanmış hesap yok. Kişi önce kayıt olup e-postasını doğrulamalı.
- [metin] Zorunlu, kayda yazılır
- [toast] Fatura yüklendi, yayınlayınca organizasyon görür
- [toast] Fatura yayınlandı
- [toast] Organizasyon oluşturuldu, davet gönderildi
- [toast] Bu bildirim zaten sonuçlandı, dönem ikinci kez uzatılmadı
- [toast] Bildirim reddedildi
- [toast] Askı kaldırıldı
- [toast] Platform sahibi eklendi
- [toast] Platform sahibi kaldırıldı
- [diyalog-başlık] 4 Kas 14:20
- [diyalog-başlık] Fatura yayınlansın mı?
- [diyalog-başlık] Ödeme doğrulansın mı?
- [diyalog-başlık] Askı kaldırılsın mı?
- [onay-düğmesi] Doğrulandı
- [onay-düğmesi] Yayınla
- [onay-düğmesi] Doğrula
- [onay-düğmesi] Askıyı kaldır

### Otomasyon (A6): segment, otomasyon, son işler. Kurgusal veri; üyeler Üyeler ile aynı kaynaktan  (40 öğe)
- [düğme] Son işlere git
- [metin] Henüz çalışmadı
- [metin] Kullanılmıyor
- [metin] Yeniden denenebilir
- [metin] teslim bekleniyor
- [metin] Bu otomasyonun segmenti silinmiş. Düzenleyip bir segment seç.
- [metin] E-posta kanalı kapalı. Ayarlar > Bildirimler bölümünden aç.
- [metin] Segmentte şu an eşleşen üye yok.
- [metin] Aynı üyeye 7 gün içinde ikinci kez işlem yapılmaz. Tekrar gönderim tek sonuç üretir.
- [metin] Geçmiş
- [metin] Henüz koşul yok.
- [seçenek] Koşul ekle
- [metin] yalnız aktif üyeler
- [metin] Şu an eşleşen üye yok, segment yine de kaydedilebilir.
- [seçenek] Silinmiş segment
- [toast] Segment silinmiş, önce düzenle
- [toast] E-posta kanalı kapalı, Ayarlar > Bildirimler'den aç
- [toast] Segment silindi
- [toast] Otomasyon silindi
- [diyalog-başlık] Kalan hak
- [diyalog-başlık] Paketin bitişine
- [diyalog-başlık] Açık borcu var
- [diyalog-başlık] Yaklaşan rezervasyonu yok
- [diyalog-başlık] Hak türü
- [diyalog-başlık] E-posta kabul edildi, teslim edildi
- [diyalog-başlık] E-posta sağlayıcısı geçici olarak yanıt vermedi, yeniden denenebilir
- [diyalog-başlık] E-posta kabul edildi, teslim bekleniyor
- [diyalog-başlık] Takip görevi oluşturuldu, sorumlu Ayşe Y.
- [diyalog-başlık] İş başlamadan durdu, şablon arşivlenmişti. Yeniden denenemez, otomasyonu düzeltip elle çalıştır.
- [diyalog-başlık] Çalıştırılamaz
- [diyalog-başlık] Şimdi çalıştır
- [diyalog-başlık] Atlandı: açık takip görevi zaten var
- [diyalog-başlık] Atlandı:
- [diyalog-başlık] Başarısız satırları yeniden dene
- [diyalog-başlık] İş ayrıntısı
- [diyalog-başlık] Segmenti sil
- [diyalog-başlık] Otomasyonu sil
- [onay-düğmesi] Başarılı
- [onay-düğmesi] Segmenti sil
- [onay-düğmesi] Otomasyonu sil

### Eğitmen rol görünümü (kurgusal veri; Elif K. olarak giriş). Yönetim kabuğunda sadeleştirilmiş görünüm  (42 öğe)
- [metin] Saatler stüdyo saatiyle gösterilir (UTC+3).
- [metin] Bugün seansın yok.
- [metin] Bu hafta başka seansın yok.
- [metin] Seans yok
- [metin] Düzeltme talebi gönderildi
- [metin] Tarih
- [metin] Saat
- [metin] Süre
- [metin] Salon
- [vurgu] Yoklama
- [vurgu] Üye hakları
- [metin] Hak tüketimi stüdyo politikasına göre uygulanır.
- [vurgu] Hakedişin
- [metin] Kapalı yoklamayı yalnızca yönetici değiştirir. Hangi üyenin işaretinin neden yanlış olduğunu yaz, yönetici incelediğinde hak ve hakediş yeniden hesaplanır.
- [metin] Metin yok
- [düğme] Oku ve kabul et
- [vurgu] Okudum ve kabul ediyorum
- [küçük] Kabulün revizyon ve zaman bilgisiyle kaydedilir.
- [metin] Geçerli anlaşman
- [sütun] Tarih
- [sütun] Seans
- [sütun] Hesap
- [sütun] Tutar
- [sütun] Durum
- [metin] Ödendi
- [metin] Kısmi
- [metin] Bekliyor
- [metin] Yeni
- [sütun] İşlem
- [sütun] Yöntem
- [metin] Çalışma
- [metin] Yardım
- [metin] EK
- [vurgu] Elif Kara
- [küçük] Eğitmen
- [düğme] Yönetici
- [düğme] Eğitmen
- [toast] Yoklama kapatıldı, hakedişin eklendi
- [toast] Düzeltme talebi yöneticiye gönderildi
- [toast] Anlaşma kabul edildi
- [diyalog-başlık] Eğitmen anlaşması · r
- [onay-düğmesi] Kabul et

### Üye paneli: ayrı kabuk (kurgusal veri; Selin Aksoy olarak giriş). Hak, rezervasyon ve borç yönetim verisiyle aynı kayıt  (99 öğe)
- [metin] Dolu
- [metin] Sabit grup
- [vurgu] Yer açıldı:
- [vurgu] Sıradaki dersin:
- [vurgu] Kayıt kapalı:
- [vurgu] Hakkın azalıyor:
- [metin] Bu gün ders yok.
- [metin] Başladı
- [metin] Bekleme listesinde değilsin. Dolu derslerde "Sıraya gir" görünür.
- [sütun] Tarih
- [sütun] Ders
- [sütun] Durum
- [metin] İptal edildi
- [metin] Gelmedi
- [metin] Katıldın
- [metin] Donduruldu
- [metin] Kullanılabilir
- [metin] Yeni rezervasyon için
- [metin] Ayrılmış
- [metin] Yaklaşan derslerin
- [metin] Kullanılan
- [metin] Yoklaması kapanan
- [H2] Hak hareketleri
- [vurgu] Borcun yok
- [H2] Ödemelerim
- [metin] Ödemeyi stüdyoda yaparsın, kayıt burada görünür.
- [metin] Bakiye
- [sütun] İşlem
- [sütun] Tutar
- [H2] Önceki paketler
- [metin] Henüz talebin yok.
- [metin] Doğrulama bekliyor
- [metin] Doğrulandı
- [metin] Doğrulanmadı
- [metin] Yer teklifi ve iptal bildirimleri
- [metin] Zorunlu işlem bildirimleridir, kapatılamaz.
- [metin] Bağlantı yok. Oluşturunca takvim uygulaman yaklaşan rezervasyonlarını kendisi günceller.
- [düğme] Bağlantı oluştur
- [vurgu] Bağlantı etkin
- [metin] Etkin
- [düğme] Bağlantıyı yenile
- [düğme] Bağlantıyı kapat
- [metin] Bağlantıyı bilen herkes rezervasyon saatlerini görür, kimseyle paylaşma. Takvim uygulamaları genelde birkaç saatte bir yeniler, değişiklikler anında görünmeyebilir.
- [etiket] Takvim bağlantısı
- [metin] Google Takvim
- [metin] Diğer takvimler > URL ile ekle
- [metin] Apple Takvim
- [metin] Dosya > Yeni takvim aboneliği
- [metin] Outlook
- [metin] Takvim ekle > İnternetten abone ol
- [metin] Hangi hakkınla?
- [metin] Bu iptal hakkını etkiler. Emin değilsen vazgeç.
- [etiket] Eğitmen
- [etiket] Tarih
- [etiket] Başlangıç
- [metin] Süre
- [düğme] 45 dk
- [düğme] 60 dk
- [metin] İsteğe bağlı
- [vurgu] Okudum ve kabul ediyorum
- [küçük] Kabulün sürüm ve zaman bilgisiyle kaydedilir.
- [metin] Yeni
- [metin] Bildirimin yok.
- [toast] Bağlantı kopyalandı
- [toast] Bağlantıyı seçtim, kopyala
- [toast] Takvim bağlantısı kapatıldı
- [toast] Tercih kaydedildi
- [toast] Rezervasyonun oluşturuldu
- [toast] Teklif süresi doldu, sıran bir sonrakine geçti
- [toast] Teklifi reddettin, sıran silindi
- [toast] Yer senin, rezervasyonun oluştu
- [toast] Sıradan çıktın
- [toast] Talebin gönderildi
- [toast] Belge kabul edildi
- [toast] Ders başladı, teklif verilmez
- [toast] Talebin geri çekildi
- [toast] Özel dersin onaylandı
- [toast] Alternatif reddedildi
- [toast] Tümü okundu
- [diyalog-başlık] Paket tahsisi:
- [diyalog-başlık] Yoklaması kapanan dersler
- [diyalog-başlık] Bağlantıyı yenile
- [diyalog-başlık] Bağlantıyı kapat
- [diyalog-başlık] Geç iptal:
- [diyalog-başlık] Rezervasyon oluştur
- [diyalog-başlık] Rezervasyonu iptal et
- [diyalog-başlık] Bekleme listesine gir
- [diyalog-başlık] Yer teklifi
- [diyalog-başlık] Sıradan çık
- [diyalog-başlık] Özel ders talebi
- [diyalog-başlık] Talebi geri çek
- [diyalog-başlık] Alternatifi kabul et
- [diyalog-başlık] Alternatifi reddet
- [diyalog-başlık] Yer teklifi:
- [diyalog-başlık] Özel ders için alternatif saat önerildi
- [diyalog-başlık] Özel ders talebin onaylandı
- [diyalog-başlık] Özel ders talebin reddedildi
- [diyalog-başlık] Ders hatırlatması
- [diyalog-başlık] Hakkın azalıyor

### Herkese açık sayfa (kurgusal veri). Yönetimden önizlenir, başvurular Adaylar > Başvurular'a düşer  (6 öğe)
- [metin] İptal edildi
- [metin] Dolu
- [metin] Etkinlikler ve atölyeler
- [metin] Şu an yayınlanan bir içerik yok. Başvuru bırakabilirsin.
- [vurgu] Kaydın alındı.
- [düğme] Kaydımı gönder

### Raporlar (kurgusal veri; son 30 gün Paketler ile aynı: 10 paket, ₺12.100)  (58 öğe)
- [vurgu] Etkinlikler
- [sütun] Üye
- [sütun] Hak
- [sütun] Son ödeme
- [sütun] Açık borç
- [sütun] Eğitmen
- [sütun] Seans
- [sütun] Katılım
- [sütun] Ciro payı
- [sütun] Paket
- [sütun] Adet
- [sütun] Brüt tutar
- [metin] Hazır
- [metin] Başarısız
- [metin] Henüz dışa aktarma yok. Raporlar sayfasında "Dışa aktar" ile başlat.
- [metin] Henüz içe aktarma yok.
- [etiket] Rapor
- [metin] Dönem
- [metin] Dosya
- [vurgu] CSV
- [metin] UTF-8, noktalı virgül ayraçlı, Excel'de açılır.
- [metin] Hazırlık
- [metin] Dosyalar sekmesinden izlersin, sayfadan ayrılabilirsin.
- [metin] Bu dosya üyelerin adı ve borç bilgisini içerir. 24 saat sonra silinir, güvenli sakla.
- [vurgu] E-posta
- [vurgu] Ad Soyad
- [vurgu] Telefon
- [etiket] CSV dosyası
- [düğme] Örnek dosyayı kullan
- [düğme] Şablonu indir
- [metin] Davet
- [metin] Aktarılan kişiler davet e-postasıyla gelir, adını ve telefonunu kendileri tamamlar.
- [metin] Tekrar
- [metin] Aynı e-posta ile üye ya da davet varsa o satır atlanır.
- [sütun] Satır
- [sütun] Kişi
- [sütun] Durum
- [metin] E-posta yok
- [metin] Aktarılır
- [metin] Atlanır
- [metin] Uyarı
- [küçük] Atlanan satırlar içe aktarılmaz, listesini sonra indirebilirsin.
- [metin] Satırlar işleniyor. Bu pencereyi kapatsan da iş sürer.
- [metin] Aktarılan
- [metin] Davet e-postası gönderildi. Kişiler hesabını kendisi tamamlar.
- [metin] Atlanan
- [metin] Paket ve rezervasyon
- [vurgu] Yok
- [metin] Aktarılan üyelerin paketi ve rezervasyonu olmaz. Satışı Üyeler sayfasından yaparsın.
- [düğme] Atlanan satırları indir
- [toast] Dışa aktarma tamamlanamadı, yeniden deneyebilirsin
- [toast] Dışa aktarma başlatıldı
- [toast] Şablon indirilecek (Ad Soyad;E-posta;Telefon)
- [diyalog-başlık] Raporu dışa aktar
- [diyalog-başlık] 
- [diyalog-başlık] Üyeleri içe aktar
- [onay-düğmesi] Dışa aktarmayı başlat
- [onay-düğmesi] 

### Giriş ve hesap (S01): kurgusal hesaplar, gerçek kimlik doğrulama yok  (47 öğe)
- [grup] Stüdyo
- [grup] Merkez
- [madde] En az 10 karakter
- [madde] Harf ve rakam içerir
- [metin] Kapatınca girişte kod sorulmaz. Kurtarma kodların geçersiz olur.
- [metin] Doğrulama uygulamasıyla QR kodu tara ya da anahtarı elle gir.
- [düğme] Kopyala
- [vurgu] Kodları güvenli bir yere kaydettim
- [küçük] Her kod bir kez çalışır, bu ekran bir daha gösterilmez.
- [metin] Stüdyo sahipliği
- [vurgu] Engel
- [metin] Stüdyonun tek sahibisin. Silmek için önce sahipliği başka bir yöneticiye devret ya da stüdyoyu kapat.
- [metin] Kişisel bilgilerin
- [vurgu] Silinir
- [metin] Ad, e-posta, telefon, fotoğraf.
- [metin] Yaptığın işlemler
- [vurgu] Kalır
- [metin] Denetim kayıtlarında "Silinmiş kullanıcı" olarak görünür.
- [metin] Sahiplik devri ve stüdyo kapatma Ayarlar > Ekip ve Faz C kapsamındadır.
- [metin] Açık borç
- [metin] Önce stüdyoyla borcunu kapat.
- [metin] Yaklaşan rezervasyon
- [metin] Kalan hak
- [metin] Silinince kullanılamaz, iade edilmez.
- [metin] Mali kayıtlar stüdyoda yasal süre boyunca kalır.
- [toast] Stüdyoya haber verildi
- [toast] Hesabın hazır, stüdyonu kuralım
- [toast] Google ile giriş önizlemede yok. Hesap bağlıysa buradan devam eder.
- [toast] Doğrulama bağlantısı yeniden gönderildi
- [toast] Bu adres kayıtlı değil, e-posta gitmedi (önizleme)
- [toast] Kurtarma kodu kullanıldı, yenisini oluşturmayı düşün
- [toast] Stüdyo yöneticisine yeni davet isteği gitti
- [toast] Parolan değişti, diğer oturumlar kapatıldı
- [toast] İki adımlı doğrulama kapatıldı
- [toast] İki adımlı doğrulama açıldı
- [toast] Kodlar kopyalandı
- [toast] Kopyalanamadı, kodları elle yaz
- [toast] Oturum kapatıldı
- [toast] Hesap silindi (önizlemede kayıt silinmez)
- [diyalog-başlık] Parolayı değiştir
- [diyalog-başlık] İki adımı kapat
- [diyalog-başlık] İki adımlı doğrulamayı kur
- [diyalog-başlık] Hesabı sil
- [onay-düğmesi] Parolayı değiştir
- [onay-düğmesi] İki adımı kapat
- [onay-düğmesi] Kodu doğrula
- [onay-düğmesi] 

### Denetim ve işlem durumu (S11/F33; kurgusal veri)  (18 öğe)
- [seçenek] Tüm modüller
- [H2] Ayrıntı
- [metin] Seans
- [vurgu] Salsa orta
- [metin] 6 Kas 18:00 → 19:00, Salon A
- [metin] Bildirim
- [vurgu] 12 üye
- [metin] Değişiklik e-postası gider.
- [metin] Çakışma
- [vurgu] Yok
- [metin] Salon A ve Elif Kara o saatte uygun.
- [metin] Uygula düğmesine bir kez bas. Tekrar gönderim aynı sonucu verir, işlem ikinci kez yapılmaz.
- [toast] İşlem başladı
- [toast] Önizleme yenilendi, 15 dk geçerli
- [toast] Yeniden deneme başladı
- [toast] Dışa aktarma başlatıldı
- [diyalog-başlık] Önizleme
- [onay-düğmesi] Uygula

### Ortak durumlar (yükleme, boş, hata, çakışma, limit, erişim)  (42 öğe)
- [düğme] Planı yükselt
- [düğme] Yeniden yükle
- [düğme] Üyeler listesinde dene
- [düğme] Filtreleri temizle
- [düğme] Tekrar dene
- [düğme] Çubuğu göster
- [düğme] Çakışmayı aç
- [düğme] Programda dene: sonraki kayıt çakışsın
- [düğme] Limiti doldur (demo)
- [düğme] Eğitmen olarak dene
- [düğme] Üst çubuğu göster
- [düğme] Gerçek ekranı aç
- [düğme] Çift gönderim dene
- [vurgu] Yüklendi
- [metin] 3 satır geldi.
- [vurgu] Liste yüklendi
- [metin] İkinci denemede başarılı oldu.
- [vurgu] Liste yüklenemedi
- [metin] Sunucuya ulaşılamadı. Girdiğin hiçbir şey kaybolmadı.
- [metin] İşlem kimliği OP-7F3A-21
- [toast] Son sürüm yüklendi, farkı gözden geçir
- [toast] Değişikliğin kaydedildi, öncekinin üzerine yazıldı
- [toast] Filtreler temizlendi
- [toast] Panel salt okunur, değişiklik düğmeleri kapandı
- [toast] Üyeler sayfasına geçiliyor
- [toast] Program sayfasında değiştirip Kaydet de, sonraki kayıt çakışır
- [toast] Bu işlem zaten alındı, ikinci kayıt oluşturulmadı
- [toast] Tahsilat kaydedildi
- [toast] Liste ikinci denemede yüklendi
- [toast] Bağlantı geri geldi
- [diyalog-başlık] Sayfa bulunamadı
- [diyalog-başlık] Bu sayfaya erişimi yok
- [diyalog-başlık] Bu sayfaya erişimin yok
- [diyalog-başlık] Henüz üye yok
- [diyalog-başlık] Bu filtreye uyan kayıt yok
- [diyalog-başlık] Liste yüklenemedi
- [diyalog-başlık] Bağlantı yok
- [diyalog-başlık] Kayıt başka biri tarafından değiştirildi
- [diyalog-başlık] Aktif üye limiti doldu
- [diyalog-başlık] Panel salt okunur
- [diyalog-başlık] Onay süresi doldu
- [diyalog-başlık] Bu işlem zaten alındı

### Ara ve git (Ctrl K)  (12 öğe)
- [metin] Sonuç bulunamadı. Başka bir sözcük dene.
- [toast] Tema: Hesabım > Görünüm
- [diyalog-başlık] Bugün
- [diyalog-başlık] Programım
- [diyalog-başlık] Hakedişim
- [diyalog-başlık] Hesabım
- [diyalog-başlık] Yardım
- [diyalog-başlık] Üye davet et
- [diyalog-başlık] Üyeleri içe aktar
- [diyalog-başlık] Raporu dışa aktar
- [diyalog-başlık] Temayı değiştir
- [diyalog-başlık] Çıkış yap

### Yardım (yanıtlar önizlemedeki kurallarla tutarlı)  (2 öğe)
- [toast] Adresi seçtim, kopyalamak için Ctrl C
- [toast] Adres kopyalandı

### Stüdyo (kurgusal veri; eğitmenler Genel bakış, salonlar Ders programı ile tutarlı)  (6 öğe)
- [metin] Davet bekliyor
- [metin] Aktif
- [metin] Pasif
- [metin] Planda kapalı
- [grup] Verdiği dersler
- [toast] Eğitmen güncellendi

### Stüdyo 2: kurulum, dersler ve salonlar, uygunluk, kapanışlar (kurgusal veri)  (24 öğe)
- [metin] Açık
- [metin] Kapalı
- [metin] Planda kapalı
- [sütun] Ders
- [metin] Müsait değil
- [metin] Pasif eğitmen seansa atanamaz.
- [metin] Uygunluk dışında kalıyor. Seans silinmez, programda uyarı görünür.
- [metin] Bu aralıkta etkilenen seans yok.
- [metin] Bu aralıkta yeni seans eklenemez.
- [metin] Tarih seçince etki burada görünür.
- [metin] Etkilenen seans yok.
- [düğme] Kapat
- [düğme] Kapanışı kaldır
- [düğme] Vazgeç
- [düğme] Kapanışı kaydet
- [toast] Salon uyumu kaydedildi
- [toast] Ders türü güncellendi
- [toast] Ders türü eklendi
- [toast] Salon güncellendi
- [toast] Salon eklendi
- [toast] Önce kaydet ya da geri al
- [toast] Önce pazartesiyi aç
- [toast] Uygunluk kaydedildi
- [toast] Kapanış kaldırıldı

### Etkinlikler: atölye ve paketli Pratik (kurgusal veri; kapasite ders modelinden ayrı)  (56 öğe)
- [metin] Geldi
- [metin] Gelmedi
- [metin] Başlamadı
- [metin] İşaretlenmedi
- [metin] Ücretsiz
- [düğme] Yayınla
- [metin] Kayıtlar iptal oldu, ödenenler alacak olarak yazıldı. Etkinlik yeniden açılmaz.
- [metin] Taslak. Üyeler yayınlanana kadar etkinliği göremez ve kayıt olamaz.
- [metin] İptal edildi
- [H2] Kontenjan
- [H2] Görevliler
- [metin] Doğrulandı
- [metin] Etkinlik tamamlanınca, görevi doğrulanan eğitmenin hakedişi anlaşmasına göre Hakediş sayfasına yazılır.
- [H2] Koşullar
- [metin] İzinli ürünler
- [metin] Ücretsiz. Pratik ders hakkı tüketmez. Üyenin ürünü uygunluğunu kaybederse kayıt uyarı alır.
- [metin] Ücret
- [metin] Belge
- [küçük] Uygunluk kaybı uyarısı
- [etiket] Ödeme yöntemi
- [seçenek] Havale
- [seçenek] Nakit
- [seçenek] Kart
- [metin] İptal geri alınamaz. Etki aşağıdadır.
- [metin] Tamamlanan etkinlik düzenlenemez.
- [metin] Etkinlik ücreti
- [metin] İndirim
- [vurgu] Yok
- [metin] Etkinlik kaydında indirim uygulanmaz.
- [metin] Toplam
- [grup] Üye
- [grup] Katılabilen ürünler
- [grup] Görevli eğitmenler
- [toast] Yoklama kapatıldı
- [toast] Yoklama düzeltildi, gerekçe geçmişe yazıldı
- [toast] Etkinlik yayınlandı
- [toast] Etkinlik iptal edildi
- [toast] Etkinlik tamamlandı
- [toast] Etkinlik güncellendi
- [toast] Taslak kaydedildi
- [diyalog-başlık] Çarşamba Salsa Pratiği
- [diyalog-başlık] Tango Milonga Atölyesi
- [diyalog-başlık] Açık Hava Dans Pikniği
- [diyalog-başlık] Cadılar Bayramı Pratik Gecesi
- [diyalog-başlık] Kış Salsa Kampı
- [diyalog-başlık] Ödemeyi al
- [diyalog-başlık] Kaydı iptal et
- [diyalog-başlık] Etkinliği yayınla
- [diyalog-başlık] Etkinliği iptal et
- [diyalog-başlık] Etkinliği tamamla
- [diyalog-başlık] 
- [onay-düğmesi] Ödemeyi al
- [onay-düğmesi] Kaydı iptal et
- [onay-düğmesi] Yayınla
- [onay-düğmesi] Etkinliği iptal et
- [onay-düğmesi] Etkinliği tamamla

### Hakediş ve eğitmen anlaşmaları (kurgusal veri; seanslar Ders programı ile tutarlı)  (11 öğe)
- [metin] Ödendi
- [metin] Kısmi
- [metin] Bekliyor
- [metin] Yeni
- [seçenek] Tüm eğitmenler
- [metin] Özgün ödeme
- [metin] Düzeltme
- [metin] Anlaşma yok
- [metin] Sürüm yok.
- [toast] Düzeltme kaydedildi, özgün ödeme korunur
- [diyalog-başlık] Arjantin tango teknik

### Belgeler (kurgusal veri; aktif üye sayısı Üyeler ile tutarlı: 10)  (10 öğe)
- [metin] Dijital
- [metin] Yayında
- [metin] Taslak
- [metin] Bekliyor
- [metin] Kabul etmesi gereken üye
- [metin] Korunan kesin rezervasyon
- [metin] Önizleme geçerliliği
- [metin] Süre dolarsa etkiyi yeniden göster. Kabulü yönetici adına veremez, üye kendisi verir.
- [etiket] Metin
- [toast] Metin en az 20 karakter olmalı

### Özel ders talepleri (kurgusal veri; üyeler, belgeler ve Stüdyo ile tutarlı)  (25 öğe)
- [metin] Bekliyor
- [metin] Üyenin yanıtı bekleniyor
- [metin] Reddedildi
- [metin] Geri çekildi
- [metin] Bu bir talep, kesin rezervasyon değil. Onaylayınca seans oluşur.
- [düğme] Reddet
- [düğme] Alternatif öner
- [düğme] Kapat
- [düğme] Geri
- [düğme] Reddi gönder
- [düğme] Alternatifi gönder
- [düğme] Onayla ve seans oluştur
- [toast] Talep reddedildi, üyeye iletildi
- [toast] Alternatif üyeye gönderildi
- [toast] Talep onaylandı, seans oluşturuldu
- [diyalog-başlık] 16:00 - 17:00
- [diyalog-başlık] 19:30 - 20:30
- [diyalog-başlık] 17:00 - 18:00
- [diyalog-başlık] 11:00 - 12:00
- [diyalog-başlık] 10:00 - 11:00
- [diyalog-başlık] 15:00 - 16:00
- [diyalog-başlık] 12:30 - 13:15
- [diyalog-başlık] 18:00 - 19:00
- [onay-düğmesi] <span class="badge ok"><i data-i="check"></i>Onaylandı</span>
- [onay-düğmesi] Talebi onayla

### Üye tarafı: kişi birleştirme, davetler ve hesaplar, adaylar (kurgusal veri; Üyeler, Finans ve Belgeler ile tutarlı)  (0 öğe)

### Ortak onay diyaloğu  (0 öğe)

### Veri  (45 öğe)
- [metin] Bekliyor
- [metin] Süresi doldu
- [metin] İptal edildi
- [metin] Bugün sona eriyor
- [düğme] İptal et
- [metin] Davet bekliyor
- [metin] Hesap yok
- [düğme] Bağlantıyı kaldır
- [düğme] Daveti yeniden gönder
- [düğme] Bağlama daveti gönder
- [metin] Pasif
- [metin] Üye giriş yapamaz ve kendi başına rezervasyon yapamaz. Kayıt, haklar ve ödemeler olduğu gibi kalır.
- [metin] Yok
- [metin] Bağlı
- [metin] Kalacak
- [H2] Birleştirince
- [metin] Zorunlu, kayıt geçmişine yazılır
- [vurgu] Etkiyi okudum
- [küçük] Birleştirme geri alınamaz. Kayıt geçmişinde "Birleştirildi" izi kalır.
- [düğme] Kopya değil
- [düğme] Kayıtları birleştir
- [metin] Bu öneri bir daha gösterilmez. Gerekirse Tamamlanan sekmesinden görürsün.
- [düğme] Vazgeç
- [düğme] Aday ekle
- [düğme] Yeniden aç
- [düğme] Kapat
- [düğme] Kaybedildi
- [düğme] Üyeliğe çevir
- [düğme] Kaydet
- [düğme] Geri
- [seçenek] Neden seç
- [düğme] Kaybedildi olarak kapat
- [toast] Davet bağlantısı kopyalandı
- [toast] Davet iptal edildi
- [toast] Bu davet en çok 3 kez yeniden gönderilir
- [toast] Davet yeniden gönderildi
- [toast] Kayıtlar birleştirildi
- [toast] Öneri kapatıldı
- [diyalog-başlık] Daveti iptal et
- [diyalog-başlık] Bu iki kayıt farklı kişiler mi?
- [diyalog-başlık] l
- [diyalog-başlık] m
- [onay-düğmesi] Daveti iptal et
- [onay-düğmesi] Bağlantıyı kaldır
- [onay-düğmesi] Kopya değil

### Pano  (17 öğe)
- [metin] Teklif gönderildi
- [metin] Kayıt onayı bekliyor
- [metin] Takip planı yok
- [metin] Sonraki adım yok
- [metin] Bu aşamada aday yok.
- [metin] Aşama
- [vurgu] Deneme yapıldı
- [metin] Takip
- [vurgu] Yarın aranır
- [metin] Paket teklifi için takip görevi oluşur.
- [toast] Teklif gönderildi. Aday kabul edince kaydı onaylayabilirsin.
- [toast] Önce deneme dersi planlanmalı.
- [toast] Deneme yapıldı olarak işaretlendi
- [diyalog-başlık] Deneme kaydı iptal olsun mu?
- [diyalog-başlık] Deneme dersine geldi mi?
- [onay-düğmesi] Kaydı iptal et ve taşı
- [onay-düğmesi] Geldi

### Takipler  (7 öğe)
- [metin] Açık takip yok.
- [H2] Yenileme yaklaşan üyeler
- [metin] Hakkı azalan ya da süresi bitmek üzere.
- [metin] Yok
- [H2] Hareketsiz üyeler
- [metin] Planlı dersi olmayan ya da pasif.
- [H3] Son tamamlananlar

### Takip çekmecesi: ekle, tamamla, ertele  (0 öğe)

### Deneme teklifi ve kayıt onayı  (10 öğe)
- [düğme] Geri
- [düğme] Teklifi gönder
- [metin] Ders
- [metin] İndirim
- [düğme] Deneme kaydını onayla
- [düğme] Önizleme: aday teklifi kabul etti
- [düğme] Deneme teklifi gönder
- [metin] Planlı takip yok.
- [toast] Aday teklifi kabul etti, onayın bekleniyor
- [toast] Deneme kaydı onaylandı, 1 yer ayrıldı

### Ortak başvuru kutusu  (7 öğe)
- [metin] İzin yok
- [metin] İzin var
- [metin] Eşleşme önerisi
- [metin] Aynı kişinin ikinci başvurusu
- [toast] Başvuru kapatıldı
- [diyalog-başlık] m
- [diyalog-başlık] l

### Sekmeler ve ortak yenileme  (0 öğe)

### Takvim bağlantısı: yönetici (tüm program) ve eğitmen (kendi seansları)  (15 öğe)
- [vurgu] Bağlantı etkin
- [metin] Etkin
- [düğme] Bağlantıyı yenile
- [düğme] Bağlantıyı iptal et
- [düğme] Bağlantı oluştur
- [metin] Bağlantıyı bilen herkes seans saatlerini görür, kimseyle paylaşma. Takvim uygulamaları birkaç saatte bir yeniler.
- [metin] Eski bağlantı hemen çalışmaz olur. Takvim uygulamalarına yenisini yeniden eklemen gerekir.
- [metin] Takvimlerin güncellenmeyi bırakır. Takvimdeki seanslar kalır, uygulamandan elle silebilirsin.
- [metin] Bu bağlantıyı yalnızca şimdi tam görürsün.
- [etiket] Takvim bağlantısı
- [toast] Takvim bağlantısı iptal edildi
- [diyalog-başlık] Bağlantıyı yenile
- [diyalog-başlık] Bağlantıyı iptal et
- [onay-düğmesi] Yenile
- [onay-düğmesi] İptal et

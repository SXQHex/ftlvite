# Artifact → Vite dönüşümü: devir notu

Hedef: FtkSaaS tasarım v2 artifact'ı (v70, sürüm 1795120557-abb8, MD5 784435df5d2376f90cd26cf1f6ad0f19) görünüm ve davranış değişmeden Vite + React + TanStack Router/Query + React Aria'ya taşınacak. Radix yok.

## Klasörler
- `kaynak/` özgün artifact (v70), kod envanteri (`artifact-envanter.md`)
- `split/` ham bölme çıktısı: `pages/ shells/ overlays/ css/ js/` + `manifest.json`; `tools/join.py` geri birleştirir (özgünle bayt bayt aynı)
- `tools/split.py`, `tools/join.py` bölme ve geri birleştirme (python3 -I)
- `analyze/` kapsam analizi (eslint-scope, espree): `sc.js`, `core-an.js`, `core-mv.js` bağımlılık ölçümü; `gen2.js`, `gen3.js` modül üretimi; `cmp.js` özgün-yeni piksel/DOM karşılaştırması; `views.txt` 51 sayfa
- `app/` Vite projesi: `src/html` (parçalar), `src/css`, `src/modules` (35 modül), `vite.config.js` (`html-parts` eklentisi)
- `vt/` eski 74 etkileşim testinin Vite sürümüne uyarlanmış kopyaları (`http://localhost:4182/`)

## Ölçümler
- 51 sayfa × açık/koyu × 1280/400 px: piksel farkı 0 (eşik 0), DOM/metin aynı, konsol hatası yok.
- 63 etkileşim testi: hata yok; `t`, `t12`, `t13` zamana bağlı, özgünde de değişiyor.
- Çekirdek 6 modül (döngüsüz): kabuk, seans, bekleme-listesi, uyeler, uye-islemleri, pasiflestirme; 29 bağımsız bölüm modülü.

## Kararlar
Radix istenmiyor, React Aria kullanılacak. shadcn CLI'de `--base aria` seçeneği var; bileşen sunucusu (`ui.shadcn.com`) bu ortamdan 403 verdi, ölçülemedi. Organizasyon sayfası taşıması iptal. Ayrı yeni depo (ftlvite).

## Bilinen eksikler
Küçültme kapalı (oklch korunsun). Henüz React yok. Betiklerde mutlak yollar var (`/home/claude/...`), taşırken güncelle. Karşılaştırma için `app`'i `vite preview --port 4181`, testler için `window.__SH` kancalı kopyayı (4182) çalıştır.

## Sonraki adım
Üyeler sayfasını React bileşenine çevir; piksel farkı ve süreyi ölç.

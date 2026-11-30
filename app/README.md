# FtkSaaS tasarım v2: Vite kaynağı

Artifact v70'in (sürüm 1795120557-abb8) bölünmüş hâli. Görünüm ve davranış değişmedi; yalnızca dosyalara ayrıldı.

- `src/html/pages/` 51 sayfa, `src/html/shells/` 5 kabuk, `src/html/overlays/` 97 çekmece/diyalog/perde
- `src/css/style1.css` ve `src/css/style2/` (16 dosya: tokenlar ve taban, kabuk, bileşenler, sayfa grupları; sıra `order.json`)
- `src/modules/` 35 ES modülü. Çekirdek 6 modül: `kabuk`, `seans`, `bekleme-listesi`, `uyeler`, `uye-islemleri`, `pasiflestirme` (aralarında döngü yok, değerlendirme sırası özgünle aynı). Ardından 29 bağımsız bölüm (`NN-*.js`); her biri yalnızca kullandığı adları çekirdek modüllerden `import` eder.
- `vite.config.js` `html-parts` eklentisi parçaları özgün belgenin sırasıyla birleştirir

Komutlar: `npm i`, `npm run dev`, `npm run build`.
Küçültme kapalı (özgün CSS'in `oklch` değerleri korunur).

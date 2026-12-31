# EnglishwithTahsin

Türkçe anlatımlı İngilizce ders sitesi + İngilizce öğretmenleri için evrak köşesi. Cloudflare Pages bu depodan otomatik yayınlar (englishwithtahsin.com).

## Dosyalar
- `index.html` — ana sayfa. İçerik `<script>` içindeki "SİTE İÇERİĞİ" bölümünden yönetilir: `SITE`, `VIDEOS`, `COURSES` (Udemy), `DOCS`, `PHRASES`.
- `assets/site.css` — tüm sayfaların ortak tasarımı.
- `assets/ogretmen.js` — Öğretmen köşesi içeriği: `OGRETMEN_SINIFLAR`, `OGRETMEN_KATEGORILER`, `OGRETMEN_EVRAKLAR`.
- `ogretmen/index.html`, `ogretmen/<no>-sinif/index.html` — öğretmen sayfaları (içerik ogretmen.js'ten gelir).
- `evraklar/` — öğrenci PDF'leri; `evraklar/ogretmen/<no>-sinif/` — ücretsiz öğretmen evrakları.
- `gizlilik.html`, `sitemap.xml`, `robots.txt`, `og.png` (paylaşım görseli), `logo.png`.
- `ig-gecici/` — Instagram paylaşımları için geçici görseller (TK Workflow kullanır, silme).

# Haluk'un Kamarası · Next.js sürümü

Sitenin yeni tasarımı. Statik dışa aktarım (`output: "export"`) kullanır; çıktı `out/` klasörüdür ve nginx ya da GitHub Pages ile olduğu gibi sunulabilir.

- İçerik deponun kökünden okunur: `_data/*.yml`, `_data/tweets.json`, `yazilar/*.html`, `ozgecmis/index.html`, `en/profile/index.html`, `_includes/ozdemir-*.html`. Haftalık paylaşım güncellemesi gibi araçlar değişmeden çalışır.
- `npm run build` sonrasında `scripts/postbuild.mjs` görselleri, PDF'leri, JSON'ları ve `/kamara/` klasörünü olduğu gibi `out/` içine kopyalar; eski adresler için yönlendirme sayfaları ve `sitemap.xml` üretir.
- GoatCounter, Web3Forms + hCaptcha iletişim formu ve galeri yorum servisi korunmuştur.
- Dil şeridi (`lib/diller.ts`): menü, ana sayfa ve alt bilgi metinleri `_data/ceviriler.yml` içindeki elle yapılmış çevirilerden, kalan içerik Google Çeviri'den gelir. `?lang=fr` gibi bir ek, sayfayı o dilde açar.

```
cd nextjs
npm ci
npm run build      # çıktı: nextjs/out
```

// next build sonrası: deponun kökündeki görselleri, PDF'leri, JSON'ları ve /kamara/ klasörünü
// olduğu gibi out/ klasörüne kopyalar; eski adresler için yönlendirme sayfaları ve sitemap.xml üretir.
import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";

const ROOT = path.resolve(process.cwd(), "..");
const OUT = path.resolve(process.cwd(), "out");
const SITE = "https://halukbayraktar.com";

const ATLA_DIZIN = new Set(["nextjs", "tools", "node_modules", ".git", ".github", "_site", "vendor"]);
const ATLA_KOK = new Set(["README.md", "Gemfile", "Gemfile.lock", "_config.yml", "t3-4.jpg", "t3-5.jpg", "t3-6.jpg", "index.html", "404.html"]);
const SAYFA = /\.(html|md)$/i;

let kopya = 0;
function kopyala(rel) {
  const hedef = path.join(OUT, rel);
  if (fs.existsSync(hedef)) return; // Next'in ürettiği dosyaya dokunma
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.copyFileSync(path.join(ROOT, rel), hedef);
  kopya++;
}

function gez(rel) {
  for (const ad of fs.readdirSync(path.join(ROOT, rel))) {
    const r = rel ? `${rel}/${ad}` : ad;
    const st = fs.statSync(path.join(ROOT, r));
    if (st.isDirectory()) {
      if (ad.startsWith("_") || ad.startsWith(".") || ATLA_DIZIN.has(ad)) continue;
      gez(r);
    } else {
      if (!rel && ATLA_KOK.has(ad)) continue;
      // /kamara/ kendi başına çalışan bir sayfa: her şeyi aynen kopyala
      if (r.startsWith("kamara/")) { kopyala(r); continue; }
      if (SAYFA.test(ad)) continue; // Jekyll sayfaları Next tarafından üretiliyor
      kopyala(r);
    }
  }
}
gez("");

// redirect_from yönlendirmeleri (jekyll-redirect-from ile aynı)
const yonler = [];
function onbilgi(dosya) {
  const m = fs.readFileSync(dosya, "utf8").match(/^---\n([\s\S]*?)\n---/);
  return m ? yaml.load(m[1]) || {} : {};
}
function sayfalar(rel, acc = []) {
  for (const ad of fs.readdirSync(path.join(ROOT, rel || "."))) {
    const r = rel ? `${rel}/${ad}` : ad;
    if (ad.startsWith(".") || ad.startsWith("_") || ATLA_DIZIN.has(ad) || r.startsWith("kamara")) continue;
    const st = fs.statSync(path.join(ROOT, r));
    if (st.isDirectory()) sayfalar(r, acc);
    else if (ad.endsWith(".html")) acc.push(r);
  }
  return acc;
}
for (const r of sayfalar("")) {
  const fm = onbilgi(path.join(ROOT, r));
  if (!fm.redirect_from) continue;
  const hedef = fm.permalink || "/" + r.replace(/index\.html$/, "").replace(/\.html$/, "/");
  for (const kaynak of [].concat(fm.redirect_from)) yonler.push([kaynak, hedef === "/index/" ? "/" : hedef]);
}
for (const [k, h] of yonler) {
  const d = path.join(OUT, k.replace(/^\//, ""), k.endsWith(".html") ? "" : "index.html");
  if (fs.existsSync(d)) continue;
  fs.mkdirSync(path.dirname(d), { recursive: true });
  fs.writeFileSync(d, `<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><title>Yönlendiriliyor…</title><link rel="canonical" href="${SITE}${h}"><meta http-equiv="refresh" content="0; url=${h}"><meta name="robots" content="noindex"><a href="${h}">Yönlendiriliyor…</a><script>location="${h}"</script></html>`);
}

// Elle yapılmış çeviriler: _data/ceviriler.yml → /dil/<kod>.json
const ceviriler = yaml.load(fs.readFileSync(path.join(ROOT, "_data", "ceviriler.yml"), "utf8"));
const DIL_KODLARI = ["en", "fr", "ar", "ru", "uk", "it", "ja", "id", "es"];
fs.mkdirSync(path.join(OUT, "dil"), { recursive: true });
for (const kod of DIL_KODLARI) {
  const s = {};
  for (const c of ceviriler) {
    const deger = c.ayni ? c.tr : c[kod];
    if (!deger) throw new Error(`ceviriler.yml: "${c.tr}" için ${kod} çevirisi yok.`);
    s[c.tr.replace(/[\u2018\u2019]/g, "'")] = deger;
  }
  fs.writeFileSync(path.join(OUT, "dil", `${kod}.json`), JSON.stringify(s));
}

// sitemap.xml
const adresler = [];
(function tara(rel) {
  for (const ad of fs.readdirSync(path.join(OUT, rel || "."))) {
    const r = rel ? `${rel}/${ad}` : ad;
    const st = fs.statSync(path.join(OUT, r));
    if (st.isDirectory()) { if (!r.startsWith("_next") && !r.startsWith("kamara/arsiv")) tara(r); }
    else if (ad === "index.html") {
      const h = fs.readFileSync(path.join(OUT, r), "utf8");
      if (h.includes('http-equiv="refresh"')) continue;
      adresler.push("/" + r.replace(/index\.html$/, ""));
    }
  }
})("");
adresler.sort();
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresler.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

console.log(`postbuild: ${kopya} dosya kopyalandı, ${yonler.length} yönlendirme, ${adresler.length} sayfa sitemap'te.`);

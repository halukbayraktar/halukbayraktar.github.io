#!/usr/bin/env python3
"""Tarayıcıdan toplanan yeni tweet'leri _data/tweets.json'a ekler.

Kullanım: python3 tools/yeni_tweetler_ekle.py yeni.json
yeni.json: [{"id": "...", "date": "2026-11-30T10:00:00.000Z", "text": "...",
             "media": ["G1abc..."], "fmt": ["jpg"], "video": false,
             "kapak": "https://pbs.twimg.com/...jpg"}, ...]   (kapak: videonun poster adresi, soru işaretinden öncesi)
Görselleri derleme sırasında tools/tweet_gorsel_indir.py X'ten depoya (paylasimlar/img/) indirir.
Videolar sunucuda tutulur (halukbayraktar.com/video/tw/, tools/sunucu_tweet_medya.py).
Başlık önermek için _data/paylasim_basliklari.yml dosyasına "id": "başlık" eklenir.
Sitede X'e bağlantı verilmez; paylaşımlar sitenin kendi gönderisi gibi görünür.
LinkedIn / NSosyal paylaşımları için ayrıca "kaynak": "linkedin" | "nsosyal" ve
"url" (gönderinin adresi) verilir; bunlarda medya eklenmez, sadece metin ve bağlantı.
Aynı metin zaten varsa (ör. X'teki gönderinin kopyası) atlanır.
Zaten olan id'ler atlanır. Yeni bir yıl gelirse yıl sayfası oluşturulur.
"""
import json, os, sys, html, re, datetime

KULLANICI = "haluk"
MEDYA = "/paylasimlar/img/"
kok = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
yol = os.path.join(kok, "_data", "tweets.json")
mevcut = json.load(open(yol, encoding="utf-8"))
idler = {k["id"] for k in mevcut}

def imza(t):
    t = re.sub(r"<[^>]+>|&[a-z#0-9]+;|https?://\S+", " ", t)
    return re.sub(r"\W+", "", t.lower())[:50]

imzalar = {imza(k.get("html", "")) for k in mevcut}
imzalar.discard("")

def metin_html(t):
    out = html.escape(t.strip())
    out = re.sub(r"\s*https?://(x|twitter)\.com/\S+", "", out)  # alıntı tweet linkleri: X'e bağlantı yok
    out = re.sub(r"(https?://[^\s<]+)", r'<a href="\1" target="_blank" rel="noopener">\1</a>', out)
    return out.replace("\n", "<br>")

eklenen = 0
for t in json.load(open(sys.argv[1], encoding="utf-8")):
    kaynak = t.get("kaynak", "x")
    if kaynak != "x":
        t["id"] = "%s-%s" % (kaynak, t["id"])
        t["media"] = []
    if t["id"] in idler or (not t.get("text") and not t.get("media")):
        continue
    if t.get("text") and imza(html.escape(t["text"])) in imzalar:
        continue
    d = datetime.datetime.fromisoformat(t["date"].replace("Z", "+00:00"))
    fmts = t.get("fmt") or []
    xm = ["%s.%s" % (m, fmts[i] if i < len(fmts) else "jpg") for i, m in enumerate(t.get("media", []))][:4]
    imgs = [MEDYA + a for a in xm]
    mevcut.append({
        "id": t["id"], "date": d.strftime("%Y-%m-%d %H:%M"), "year": d.year,
        "html": metin_html(t.get("text", "")), "images": imgs, "video": bool(t.get("video")),
        "url": t["url"] if kaynak != "x" else "https://x.com/%s/status/%s" % (KULLANICI, t["id"]),
        "type": "paylasim",
    })
    if kaynak != "x":
        mevcut[-1]["kaynak"] = kaynak
        mevcut[-1]["video"] = False
    if t.get("video") and t.get("kapak"):
        mevcut[-1]["kapak"] = t["kapak"].split("?")[0].removesuffix(".jpg") + ".jpg"
    if t.get("text"):
        imzalar.add(imza(html.escape(t["text"])))
    if xm:
        mevcut[-1]["x_media"] = xm
    idler.add(t["id"]); eklenen += 1
    sayfa = os.path.join(kok, "paylasimlar", "%d.html" % d.year)
    if not os.path.exists(sayfa):
        open(sayfa, "w", encoding="utf-8").write(
            "---\nlayout: yil\nyear: %d\ntitle: Paylaşımlar · %d\npermalink: /paylasimlar/%d/\n---\n" % (d.year, d.year, d.year))

mevcut.sort(key=lambda k: k["date"], reverse=True)
json.dump(mevcut, open(yol, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(eklenen, "yeni paylaşım eklendi")

# Konu başlıklarını güncelle
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import konular
konular.uygula(kok)

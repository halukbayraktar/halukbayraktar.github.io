#!/usr/bin/env python3
"""Sunucuda çalışır: paylaşımların görsel ve videolarını X'ten indirip sitenin
kendi sunucusunda tutar, böylece sitede X'e bağlantı gerekmez.

Kullanım (cron, flock ile):
  python3 tools/sunucu_tweet_medya.py <repo kökü> <hedef klasör>
Hedef klasör, https://halukbayraktar.com/video/tw/ adresinden yayınlanan klasördür.

- x_media alanındaki görseller: pbs.twimg.com'dan büyük boy indirilir.
- video: true olan paylaşımlar: yt-dlp ile <id>.mp4 ve kapak resmi <id>.jpg.
Olan dosyalar atlanır; 3 kez başarısız olan <id>.fail ile işaretlenip bırakılır.
Her çalışmada en çok LIMIT video indirilir.
"""
import json, os, subprocess, sys, urllib.request

LIMIT = 15
kok, hedef = sys.argv[1], sys.argv[2]
os.makedirs(hedef, exist_ok=True)
tweets = json.load(open(os.path.join(kok, "_data", "tweets.json"), encoding="utf-8"))


def basarisiz(ad):
    p = os.path.join(hedef, ad + ".fail")
    n = int(open(p).read() or 0) + 1 if os.path.exists(p) else 1
    open(p, "w").write(str(n))


def vazgecildi(ad):
    p = os.path.join(hedef, ad + ".fail")
    return os.path.exists(p) and int(open(p).read() or 0) >= 3


for t in tweets:
    for a in t.get("x_media", []):
        p = os.path.join(hedef, a)
        if os.path.exists(p) or vazgecildi(a):
            continue
        m, ext = a.rsplit(".", 1)
        url = "https://pbs.twimg.com/media/%s?format=%s&name=large" % (m, ext)
        try:
            with urllib.request.urlopen(url, timeout=60) as r, open(p + ".tmp", "wb") as f:
                f.write(r.read())
            os.replace(p + ".tmp", p)
        except Exception as e:
            print("görsel olmadı", a, e)
            basarisiz(a)

sayac = 0
for t in tweets:
    if not t.get("video") or sayac >= LIMIT:
        continue
    i = t["id"]
    mp4 = os.path.join(hedef, i + ".mp4")
    if os.path.exists(mp4) or vazgecildi(i):
        continue
    sayac += 1
    r = subprocess.run([
        "yt-dlp", "-q", "--no-warnings", "--no-playlist",
        "-f", "best[ext=mp4][height<=720]/best[ext=mp4]/best",
        "--write-thumbnail", "--convert-thumbnails", "jpg",
        "-o", os.path.join(hedef, i + ".%(ext)s"),
        t["url"],
    ])
    if r.returncode != 0 or not os.path.exists(mp4):
        print("video olmadı", i)
        basarisiz(i)

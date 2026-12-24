#!/usr/bin/env python3
"""Paylaşımların X'teki görsellerini depoya indirir (paylasimlar/img/<medya adı>)
ve videoların kapak resimlerini (paylasimlar/img/<gönderi id>-kapak.jpg).

GitHub Actions'ta her derlemeden önce çalışır (.github/workflows/site-derle.yml); yeni inenler
master'a eklenir, böylece site X'e bağlı kalmaz. Olan dosyalar atlanır; inemeyen görsel
derlemeyi durdurmaz, bir sonraki çalışmada yeniden denenir.
"""
import json, os, re, urllib.request

kok = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
hedef = os.path.join(kok, "paylasimlar", "img")


def indir(url, tur, dosya):
    p = os.path.join(hedef, dosya)
    if os.path.exists(p):
        return
    istek = urllib.request.Request("%s?format=%s&name=medium" % (url, tur),
                                   headers={"User-Agent": "Mozilla/5.0"})  # varsayılan Python kimliğine 403 dönüyor
    try:
        with urllib.request.urlopen(istek, timeout=30) as r:
            veri = r.read()
        with open(p, "wb") as f:
            f.write(veri)
        print("indi", dosya, len(veri))
    except Exception as e:
        print("inemedi", dosya, e)


for t in json.load(open(os.path.join(kok, "_data", "tweets.json"), encoding="utf-8")):
    for a in t.get("x_media", []):
        if re.fullmatch(r"[\w-]+\.(jpg|png|webp)", a):
            ad, tur = a.rsplit(".", 1)
            indir("https://pbs.twimg.com/media/" + ad, tur, a)
    k = t.get("kapak", "")
    if re.fullmatch(r"https://pbs\.twimg\.com/[\w/-]+\.jpg", k) and t["id"].isdigit():
        indir(k[:-4], "jpg", t["id"] + "-kapak.jpg")

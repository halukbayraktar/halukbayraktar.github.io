#!/usr/bin/env python3
"""Paylaşımların X'teki görsellerini depoya indirir (paylasimlar/img/<medya adı>).

GitHub Actions'ta her derlemeden önce çalışır (.github/workflows/site-derle.yml); yeni inenler
master'a eklenir, böylece site X'e bağlı kalmaz. Olan dosyalar atlanır; inemeyen görsel
derlemeyi durdurmaz, bir sonraki çalışmada yeniden denenir.
"""
import json, os, re, urllib.request

kok = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
hedef = os.path.join(kok, "paylasimlar", "img")
for t in json.load(open(os.path.join(kok, "_data", "tweets.json"), encoding="utf-8")):
    for a in t.get("x_media", []):
        p = os.path.join(hedef, a)
        if os.path.exists(p) or not re.fullmatch(r"[\w-]+\.(jpg|png|webp)", a):
            continue
        ad, tur = a.rsplit(".", 1)
        try:
            with urllib.request.urlopen("https://pbs.twimg.com/media/%s?format=%s&name=medium" % (ad, tur), timeout=60) as r:
                veri = r.read()
            open(p, "wb").write(veri)
            print("indi", a, len(veri))
        except Exception as e:
            print("inemedi", a, e)

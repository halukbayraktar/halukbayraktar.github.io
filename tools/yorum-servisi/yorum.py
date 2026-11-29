#!/usr/bin/env python3
"""Özdemir Bayraktar galeri yorumları - küçük yorum servisi.
Sadece Python standart kütüphanesi. 127.0.0.1:8787 dinler, nginx /api/yorum yolunu buraya yönlendirir.
  GET  /api/yorum            -> tüm yorumlar (Anı Defteri için, eskiden yeniye)
  GET  /api/yorum?foto=ID    -> bir fotoğrafın yorumları
  POST /api/yorum            -> {foto, ad, metin, site(boş kalmalı)}
  POST /api/yorum/sil        -> {id, anahtar}  (anahtar: YORUM_ANAHTAR ortam değişkeni)
"""
import json, os, re, sqlite3, threading, time
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

DB = os.environ.get('YORUM_DB', '/var/lib/yorum/yorum.db')
ANAHTAR = os.environ.get('YORUM_ANAHTAR', '')
PORT = int(os.environ.get('YORUM_PORT', '8787'))
IZINLI = {'https://halukbayraktar.com', 'https://www.halukbayraktar.com', 'https://halukbayraktar.github.io'} | set(filter(None, os.environ.get('YORUM_IZINLI', '').split(',')))
FOTO_RE = re.compile(r'^[0-9]{3}-[a-z0-9_-]{1,40}\.jpg$')
LINK_RE = re.compile(r'(https?://|www\.|\.com\b|\.net\b|\.ru\b|t\.me/)', re.I)
YASAK = [w for w in os.environ.get('YORUM_YASAK', '').split(',') if w]
kilit = threading.Lock()
son = {}  # ip -> [zamanlar]

def db():
    c = sqlite3.connect(DB)
    c.execute('CREATE TABLE IF NOT EXISTS y(id INTEGER PRIMARY KEY, foto TEXT, ad TEXT, metin TEXT, t INTEGER, ip TEXT, gizli INTEGER DEFAULT 0)')
    c.execute('CREATE INDEX IF NOT EXISTS yf ON y(foto)')
    return c

def satir(r):
    return {'id': r[0], 'f': r[1], 'n': r[2], 'm': r[3], 't': time.strftime('%d.%m.%Y %H:%M', time.localtime(r[4]))}

class H(BaseHTTPRequestHandler):
    server_version = 'yorum/1'
    def log_message(self, *a): pass
    def cors(self):
        o = self.headers.get('Origin', '')
        if o in IZINLI:
            self.send_header('Access-Control-Allow-Origin', o)
            self.send_header('Vary', 'Origin')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
    def cevap(self, kod, veri, onbellek=False):
        b = json.dumps(veri, ensure_ascii=False).encode()
        self.send_response(kod)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'public, max-age=15' if onbellek else 'no-store')
        self.send_header('Content-Length', str(len(b)))
        self.cors(); self.end_headers(); self.wfile.write(b)
    def ip(self):
        return self.headers.get('X-Real-IP') or self.client_address[0]
    def do_OPTIONS(self):
        self.send_response(204); self.cors(); self.end_headers()
    def do_GET(self):
        u = urlparse(self.path)
        if u.path.rstrip('/') != '/api/yorum': return self.cevap(404, {'hata': 'yok'})
        foto = parse_qs(u.query).get('foto', [''])[0]
        with kilit, db() as c:
            if foto:
                r = c.execute('SELECT id,foto,ad,metin,t FROM y WHERE gizli=0 AND foto=? ORDER BY id', (foto,)).fetchall()
            else:
                r = c.execute('SELECT id,foto,ad,metin,t FROM y WHERE gizli=0 ORDER BY id DESC LIMIT 2000').fetchall()[::-1]
        self.cevap(200, [satir(x) for x in r], onbellek=True)
    def oku(self):
        n = int(self.headers.get('Content-Length') or 0)
        if n <= 0 or n > 8000: return None
        try: return json.loads(self.rfile.read(n))
        except Exception: return None
    def do_POST(self):
        u = urlparse(self.path).path.rstrip('/')
        d = self.oku()
        if not isinstance(d, dict): return self.cevap(400, {'hata': 'Geçersiz istek.'})
        if u == '/api/yorum/sil':
            if not ANAHTAR or d.get('anahtar') != ANAHTAR: return self.cevap(403, {'hata': 'izin yok'})
            with kilit, db() as c: c.execute('UPDATE y SET gizli=1 WHERE id=?', (int(d.get('id', 0)),))
            return self.cevap(200, {'ok': True})
        if u != '/api/yorum': return self.cevap(404, {'hata': 'yok'})
        if d.get('site'): return self.cevap(200, {'ok': True})  # bot tuzağı
        foto = str(d.get('foto', '')); ad = ' '.join(str(d.get('ad', '')).split())[:60]
        metin = str(d.get('metin', '')).strip().replace('\r', '')[:1000]
        metin = re.sub(r'\n{3,}', '\n\n', metin)
        G = os.environ.get('YORUM_GALERI', '')
        if not FOTO_RE.match(foto) or (G and not os.path.exists(os.path.join(G, foto))):
            return self.cevap(400, {'hata': 'Fotoğraf bulunamadı.'})
        if len(ad) < 2: return self.cevap(400, {'hata': 'Lütfen adınızı yazın.'})
        if len(metin) < 2: return self.cevap(400, {'hata': 'Lütfen yorumunuzu yazın.'})
        if LINK_RE.search(metin) or LINK_RE.search(ad): return self.cevap(400, {'hata': 'Yorumda bağlantı paylaşılamaz.'})
        kucuk = (ad + ' ' + metin).lower()
        if any(w in kucuk for w in YASAK): return self.cevap(400, {'hata': 'Yorum yayınlanamadı.'})
        ip = self.ip(); simdi = time.time()
        with kilit:
            z = [x for x in son.get(ip, []) if simdi - x < 86400]
            if len([x for x in z if simdi - x < 600]) >= 5 or len(z) >= 30:
                return self.cevap(429, {'hata': 'Çok sık yorum gönderildi, biraz sonra tekrar deneyin.'})
            with db() as c:
                if c.execute('SELECT 1 FROM y WHERE foto=? AND metin=? AND ad=?', (foto, metin, ad)).fetchone():
                    return self.cevap(200, {'ok': True})
                cur = c.execute('INSERT INTO y(foto,ad,metin,t,ip) VALUES(?,?,?,?,?)', (foto, ad, metin, int(simdi), ip))
                r = c.execute('SELECT id,foto,ad,metin,t FROM y WHERE id=?', (cur.lastrowid,)).fetchone()
            z.append(simdi); son[ip] = z
        self.cevap(200, {'ok': True, 'yorum': satir(r)})

if __name__ == '__main__':
    os.makedirs(os.path.dirname(DB), exist_ok=True)
    db().close()
    ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()

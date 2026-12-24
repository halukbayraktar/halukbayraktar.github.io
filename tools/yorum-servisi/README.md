# Galeri yorum servisi

Özdemir Bayraktar Resim Galerisi'ndeki ziyaretçi yorumları. Yorumlar anında yayınlanır,
Anı Defteri'nde "Galeri yorumları" sekmesinde fotoğraf bağlantısıyla da görünür.

Sunucu (halukbayraktar.com) kurulumu:
1. `yorum.py` -> `/opt/yorum/yorum.py`, `yorum.service` -> `/etc/systemd/system/`
2. `/etc/yorum.env` (sadece root okur): `YORUM_ANAHTAR=<gizli>` ve `YORUM_GALERI=<site klasörü>/ozdemir-bayraktar/galeri`
3. `mkdir -p /var/lib/yorum && chown www-data /var/lib/yorum`
4. `systemctl enable --now yorum`
5. `nginx-yorum.conf` içeriğini 443 server bloğuna ekle, `nginx -t && systemctl reload nginx`

Koruma: bağlantı içeren yorum reddedilir, IP başına 10 dakikada 5 / günde 30 yorum, bot tuzağı alanı.
Yorum silme: `POST /api/yorum/sil {"id":..,"anahtar":..}` (yorum gizlenir, veritabanında kalır).

Anı Defteri: `/ozdemir-bayraktar/ani-defteri/` sayfasındaki "Siz de bir anı bırakın" formu da bu servisi kullanır.
Bu kayıtlar `000-ani-defteri.jpg` adıyla saklanır; servis dosyanın varlığını denetlediği için
`ozdemir-bayraktar/galeri/000-ani-defteri.jpg` silinmemelidir (galeride görünmez, listesi `_data/ozdemir_galeri.yml`).

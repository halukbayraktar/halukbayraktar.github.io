"use client";
import { useEffect, useState } from "react";

export const API = "https://halukbayraktar.com/api/yorum";
// Yorum servisi her kaydı bir galeri dosyasına bağlar; Anı Defteri'ne bırakılan anılar bu dosyanın adıyla saklanır.
export const ANI_KAYDI = "000-ani-defteri.jpg";
export type Kayit = { id?: number; n: string; t: string; m: string; k?: string; f?: string };
const AD_SINIR = 36, YER_SINIR = 20, METIN_SINIR = 1000;
const say = (n: number) => n.toLocaleString("tr");

export default function AniFormu({ eklendi }: { eklendi: (m: Kayit) => void }) {
  const [ad, setAd] = useState("");
  const [yer, setYer] = useState("");
  const [metin, setMetin] = useState("");
  const [tuzak, setTuzak] = useState("");
  const [gidiyor, setGidiyor] = useState(false);
  const [durum, setDurum] = useState<{ t: string; hata?: boolean }>({ t: "" });

  useEffect(() => { try { setAd((localStorage.getItem("yorumAd") || "").slice(0, AD_SINIR)); } catch {} }, []);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setGidiyor(true); setDurum({ t: "" });
    try {
      const tamAd = [ad.trim(), yer.trim()].filter(Boolean).join(" · ");
      const r = await (await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ foto: ANI_KAYDI, ad: tamAd, metin, site: tuzak }) })).json();
      if (r.hata) { setDurum({ t: String(r.hata).replace(/Yorum/g, "Mesaj").replace(/yorum/g, "mesaj"), hata: true }); return; }
      if (r.yorum) eklendi(r.yorum);
      setMetin(""); setDurum({ t: "Teşekkür ederiz. Anınız deftere eklendi." });
      try { localStorage.setItem("yorumAd", ad.trim()); } catch {}
    } catch { setDurum({ t: "Anınız gönderilemedi. Lütfen biraz sonra tekrar deneyin.", hata: true }); }
    finally { setGidiyor(false); }
  }

  return (
    <form className="form ani-form" onSubmit={gonder}>
      <label>Anınız
        <textarea name="metin" rows={7} required minLength={2} maxLength={METIN_SINIR} value={metin} onChange={(e) => setMetin(e.target.value)} />
        <small>{say(metin.length)} / {say(METIN_SINIR)}</small>
      </label>
      <div className="form-iki">
        <label>Adınız<input name="ad" required minLength={2} maxLength={AD_SINIR} autoComplete="name" value={ad} onChange={(e) => setAd(e.target.value)} /></label>
        <label>Şehriniz (isteğe bağlı)<input name="yer" maxLength={YER_SINIR} value={yer} onChange={(e) => setYer(e.target.value)} /></label>
      </div>
      <input name="site" className="gb-tuzak" tabIndex={-1} autoComplete="off" aria-hidden="true" value={tuzak} onChange={(e) => setTuzak(e.target.value)} />
      <div className="form-alt">
        <button className="btn" type="submit" disabled={gidiyor}>{gidiyor ? "Gönderiliyor…" : "Deftere ekle"}</button>
        <p className="not">Anınız adınızla birlikte bu sayfada yayınlanır.</p>
      </div>
      <p className={`durum${durum.hata ? " hata" : ""}`} role="status">{durum.t}</p>
    </form>
  );
}

"use client";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";

type M = { id?: number; n: string; t: string; m: string; k?: string; f?: string };
type Kaynak = "ziyaretci" | "taziye" | "youtube";

const API = "https://halukbayraktar.com/api/yorum";
// Yorum servisi her kaydı bir galeri dosyasına bağlar; sayfaya bırakılan anılar bu dosyanın adıyla saklanır.
const ANI_KAYDI = "000-ani-defteri.jpg";
const AD_SINIR = 36, YER_SINIR = 20, METIN_SINIR = 1000;

const K: Record<Kaynak, { ad: string; url: string; kaynak?: React.ReactNode }> = {
  ziyaretci: { ad: "Ziyaretçi anıları", url: API },
  taziye: { ad: "Taziye defteri", url: "/ozdemir-bayraktar/ani-defteri/taziye.json", kaynak: <a className="kaynak" href="https://baykartech.com/tr/taziye-mesajlari/" target="_blank" rel="noopener">Kaynak: Baykar taziye defteri ↗</a> },
  youtube: { ad: "Belgesel yorumları", url: "/ozdemir-bayraktar/ani-defteri/youtube.json", kaynak: <a className="kaynak" href="https://www.youtube.com/watch?v=pwqI5OOc5EA" target="_blank" rel="noopener">Kaynak: YouTube belgeseli ↗</a> },
};
const KAYNAKLAR: Kaynak[] = ["ziyaretci", "taziye", "youtube"];
const KONU: [string, string][] = [["h", "Hatıralar"], ["v", "Vatan ve milli teknoloji"], ["i", "Örnek ve ilham"], ["b", "Belgesel üzerine"], ["a", "Aileye başsağlığı"], ["w", "Dünyadan mesajlar"], ["d", "Dua ve rahmet"]];
const ADIM = 40, UZUN = 700;
const tr = (s?: string) => (s || "").toLocaleLowerCase("tr");
const say = (n: number) => n.toLocaleString("tr");

function Mesaj({ x, zaman }: { x: M; zaman: string }) {
  const [acik, setAcik] = useState(false);
  const uzun = x.m.length > UZUN;
  const foto = x.f && x.f !== ANI_KAYDI ? x.f : "";
  const [ad, ...yer] = x.n.split(" · ");
  return (
    <figure className="mesaj">
      {foto && (
        <a className="mesaj-foto" href={`/ozdemir-bayraktar/#foto=${encodeURIComponent(foto)}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/ozdemir-bayraktar/galeri/k/${foto}`} alt="" loading="lazy" /><span>Bu fotoğraf için yazıldı →</span>
        </a>
      )}
      <blockquote className={uzun && !acik ? "kisa" : ""}>{x.m}</blockquote>
      {uzun && <button type="button" className="mesaj-devam" aria-expanded={acik} onClick={() => setAcik(!acik)}>{acik ? "Kısalt" : "Devamını oku"}</button>}
      <figcaption><span><b>{ad}</b>{yer.length > 0 && `, ${yer.join(" · ")}`}</span><time>{zaman}</time></figcaption>
    </figure>
  );
}

function AniFormu({ eklendi }: { eklendi: (m: M) => void }) {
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

export default function AniDefteri({ sayilar }: { sayilar: { taziye: number; youtube: number } }) {
  const [veri, setVeri] = useState<Partial<Record<Kaynak, M[]>>>({});
  const [hata, setHata] = useState<Partial<Record<Kaynak, boolean>>>({});
  const istendi = useRef<Partial<Record<Kaynak, boolean>>>({});
  const [k, setK] = useState<Kaynak>("taziye");
  const [konu, setKonu] = useState("");
  const [ara, setAra] = useState("");
  const [q, setQ] = useState("");
  const [sira, setSira] = useState("eski");
  const [goster, setGoster] = useState(ADIM);

  // Belgesel yorumları 2 MB: her liste yalnızca sekmesi açılınca indirilir.
  useEffect(() => {
    (["ziyaretci", k] as Kaynak[]).forEach(async (x) => {
      if (istendi.current[x]) return;
      istendi.current[x] = true;
      try {
        const a = await (await fetch(K[x].url)).json();
        if (!Array.isArray(a)) throw new Error("liste değil");
        // Liste inerken gönderilen anı kaybolmasın
        setVeri((v) => ({ ...v, [x]: [...a, ...(v[x] || []).filter((y) => !a.some((z: M) => z.id === y.id))] }));
        setHata((h) => ({ ...h, [x]: false }));
      } catch { istendi.current[x] = false; setHata((h) => ({ ...h, [x]: true })); }
    });
  }, [k]);
  useEffect(() => { const z = setTimeout(() => { setQ(ara.trim()); setGoster(ADIM); }, 200); return () => clearTimeout(z); }, [ara]);

  const tum = useMemo(() => veri[k] || [], [veri, k]);
  const konular = useMemo(() => KONU.map(([c, ad]) => [c, ad, tum.filter((x) => (x.k || "").includes(c)).length] as const).filter((x) => x[2]), [tum]);
  const liste = useMemo(() => {
    let a = tum;
    if (konu) a = a.filter((x) => (x.k || "").includes(konu));
    if (q) { const s = tr(q); a = a.filter((x) => tr(x.n).includes(s) || tr(x.m).includes(s)); }
    // Belgesel yorumları YouTube sırasıyla gelir; ziyaretçi anılarında en yeni üsttedir.
    if (k === "ziyaretci" || (k === "taziye" && sira === "yeni")) a = a.slice().reverse();
    return a;
  }, [tum, konu, q, sira, k]);

  const sec = (x: Kaynak) => { setK(x); setKonu(""); setAra(""); setQ(""); setGoster(ADIM); };
  const sayi = (x: Kaynak) => (x === "ziyaretci" ? veri.ziyaretci?.length || 0 : sayilar[x]);
  const eklendi = (m: M) => { setVeri((v) => ({ ...v, ziyaretci: [...(v.ziyaretci || []), m] })); sec("ziyaretci"); };
  let onceki = "";

  return (
    <>
      <section className="bolum acik" id="ani-birak">
        <div className="wrap ani-birak">
          <div>
            <h2 className="b-baslik">Siz de bir anı bırakın</h2>
            <p>Özdemir Bayraktar&apos;ı tanıdıysanız, bir yerde yolunuz kesiştiyse ya da hayatından size kalan bir şey varsa buraya yazabilirsiniz.</p>
          </div>
          <AniFormu eklendi={eklendi} />
        </div>
      </section>

      <section className="bolum" id="mesajlar">
        <div className="wrap defter">
          <aside className="defter-yan">
            <h2 className="b-baslik">Defterin tamamı</h2>
            <div className="defter-kaynak" role="group" aria-label="Kaynak">
              {KAYNAKLAR.map((x) => (
                <button key={x} type="button" aria-pressed={k === x} className={k === x ? "on" : ""} onClick={() => sec(x)}>
                  {K[x].ad} {sayi(x) > 0 && <span>{say(sayi(x))}</span>}
                </button>
              ))}
            </div>
            {tum.length > 0 && konular.length > 0 && (
              <div className="defter-konu" role="group" aria-label="Konu">
                <button type="button" aria-pressed={!konu} className={!konu ? "on" : ""} onClick={() => { setKonu(""); setGoster(ADIM); }}>Bütün konular</button>
                {konular.map(([c, ad, n]) => (
                  <button key={c} type="button" aria-pressed={konu === c} className={konu === c ? "on" : ""} onClick={() => { setKonu(c); setGoster(ADIM); }}>{ad} <span>{say(n)}</span></button>
                ))}
              </div>
            )}
          </aside>

          <div className="defter-liste">
            {tum.length > 0 && (
              <div className="ad-arac">
                <input type="search" placeholder="İsim veya kelime ara" aria-label="Mesajlarda ara" value={ara} onChange={(e) => setAra(e.target.value)} />
                {k === "taziye" && (
                  <select aria-label="Sıralama" value={sira} onChange={(e) => { setSira(e.target.value); setGoster(ADIM); }}>
                    <option value="eski">Eskiden yeniye</option><option value="yeni">Yeniden eskiye</option>
                  </select>
                )}
              </div>
            )}
            {(q || konu) && <p className="ad-bilgi" role="status">{say(liste.length)} mesaj</p>}
            <div className="mesajlar">
              {!veri[k] && <p className="ad-bos">{hata[k] ? "Mesajlar şu anda yüklenemedi. Lütfen sayfayı yenileyin." : "Mesajlar yükleniyor…"}</p>}
              {veri[k] && liste.length === 0 && (
                <p className="ad-bos">{k === "ziyaretci" && !q ? <>Henüz anı bırakılmadı. <a href="#ani-birak">İlk anıyı siz yazın.</a></> : "Aramanıza uyan mesaj bulunamadı."}</p>
              )}
              {liste.slice(0, goster).map((x, i) => {
                const g = k === "taziye" ? (x.t || "").split(" ").slice(0, 3).join(" ") : "";
                const yeniGun = g && g !== onceki; if (g) onceki = g;
                const zaman = k === "taziye" ? (x.t || "").split(" ").pop()! : k === "ziyaretci" ? (x.t || "").split(" ")[0] : x.t;
                return (
                  <Fragment key={`${k}-${x.id ?? `${x.n}-${x.t}-${i}`}`}>
                    {yeniGun && <h3 className="gun">{g}</h3>}
                    <Mesaj x={x} zaman={zaman} />
                  </Fragment>
                );
              })}
            </div>
            {liste.length > goster && <button type="button" className="btn cizgi ad-daha" onClick={() => setGoster(goster + ADIM * 2)}>Daha fazla göster</button>}
            {K[k].kaynak && <p className="ad-kaynak">{K[k].kaynak}</p>}
          </div>
        </div>
      </section>
    </>
  );
}

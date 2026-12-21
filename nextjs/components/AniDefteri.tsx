"use client";
import { Fragment, useEffect, useMemo, useState } from "react";

type M = { n: string; t: string; m: string; k?: string; f?: string };
type Kaynak = "taziye" | "youtube" | "galeri";

const K: Record<Kaynak, { url: string; kaynak: React.ReactNode }> = {
  taziye: { url: "/ozdemir-bayraktar/ani-defteri/taziye.json", kaynak: <a className="kaynak" href="https://baykartech.com/tr/taziye-mesajlari/" target="_blank" rel="noopener">Kaynak: Baykar taziye defteri ↗</a> },
  youtube: { url: "/ozdemir-bayraktar/ani-defteri/youtube.json", kaynak: <a className="kaynak" href="https://www.youtube.com/watch?v=pwqI5OOc5EA" target="_blank" rel="noopener">Kaynak: YouTube belgeseli ↗</a> },
  galeri: { url: "https://halukbayraktar.com/api/yorum", kaynak: <a className="kaynak" href="/ozdemir-bayraktar/#galeri">Resim Galerisi&apos;ndeki fotoğraflara yazılan yorumlar →</a> },
};
const KONU: [string, string][] = [["h", "Hatıralar"], ["v", "Vatan ve milli teknoloji"], ["i", "Örnek ve ilham"], ["b", "Belgesel üzerine"], ["a", "Aileye başsağlığı"], ["w", "Dünyadan mesajlar"], ["d", "Dua ve rahmet"]];
const ADIM = 40;
const tr = (s?: string) => (s || "").toLocaleLowerCase("tr");
const say = (n: number) => n.toLocaleString("tr");

export default function AniDefteri({ ozet = false }: { ozet?: boolean }) {
  const [veri, setVeri] = useState<Partial<Record<Kaynak, M[]>>>({});
  const [k, setK] = useState<Kaynak>("taziye");
  const [konu, setKonu] = useState("");
  const [ara, setAra] = useState("");
  const [q, setQ] = useState("");
  const [sira, setSira] = useState("eski");
  const [goster, setGoster] = useState(ADIM);

  useEffect(() => {
    (["taziye", "youtube", "galeri"] as Kaynak[]).forEach(async (x) => {
      let a: M[] = [];
      try { a = await (await fetch(K[x].url)).json(); } catch {}
      setVeri((v) => ({ ...v, [x]: Array.isArray(a) ? a : [] }));
    });
  }, []);
  useEffect(() => { const z = setTimeout(() => { setQ(ara.trim()); setGoster(ADIM); }, 200); return () => clearTimeout(z); }, [ara]);

  const tum = veri[k] || [];
  const liste = useMemo(() => {
    if (ozet) return tum.slice(-2).reverse();
    let a = tum;
    if (konu) a = a.filter((x) => (x.k || "").includes(konu));
    if (q) { const s = tr(q); a = a.filter((x) => tr(x.n).includes(s) || tr(x.m).includes(s)); }
    if (sira === "yeni") a = a.slice().reverse();
    return a;
  }, [tum, ozet, konu, q, sira]);
  const toplam = (veri.taziye?.length || 0) + (veri.youtube?.length || 0) + (veri.galeri?.length || 0);

  const sec = (x: Kaynak) => { setK(x); setKonu(""); setGoster(ADIM); };
  let onceki = "";

  return (
    <div className="ani-defteri">
      <div className="sekmeler" role="tablist">
        {(["taziye", "youtube", "galeri"] as Kaynak[]).map((x) => (
          <button key={x} type="button" role="tab" aria-selected={k === x} className={k === x ? "on" : ""} onClick={() => sec(x)}>
            {x === "taziye" ? "Taziye Defteri" : x === "youtube" ? "Belgesel yorumları" : "Galeri yorumları"} <span>{veri[x] ? say(veri[x]!.length) : ""}</span>
          </button>
        ))}
      </div>
      {!ozet && (
        <>
          <div className="cipler">
            <button type="button" className={!konu ? "on" : ""} onClick={() => { setKonu(""); setGoster(ADIM); }}>Tümü <span>{say(tum.length)}</span></button>
            {KONU.map(([c, ad]) => {
              const n = tum.filter((x) => (x.k || "").includes(c)).length;
              return n ? <button key={c} type="button" className={konu === c ? "on" : ""} onClick={() => { setKonu(c); setGoster(ADIM); }}>{ad} <span>{say(n)}</span></button> : null;
            })}
          </div>
          <div className="ad-arac">
            <input type="search" placeholder="İsim veya kelime ara…" aria-label="Mesajlarda ara" value={ara} onChange={(e) => setAra(e.target.value)} />
            <select aria-label="Sıralama" value={sira} onChange={(e) => { setSira(e.target.value); setGoster(ADIM); }}>
              <option value="eski">Eskiden yeniye</option><option value="yeni">Yeniden eskiye</option>
            </select>
          </div>
          {(q || konu) && <p className="ad-bilgi">{say(liste.length)} mesaj</p>}
        </>
      )}
      <div className="mesajlar">
        {veri[k] && liste.length === 0 && <p className="ad-bos">Sonuç yok.</p>}
        {liste.slice(0, ozet ? 2 : goster).map((x, i) => {
          const g = k === "taziye" ? (x.t || "").split(" ").slice(0, 3).join(" ") : "";
          const yeniGun = g && g !== onceki; if (g) onceki = g;
          const zaman = k === "taziye" ? (x.t || "").split(" ").pop() : k === "galeri" ? (x.t || "").split(" ")[0] : x.t;
          return (
            <Fragment key={i}>
              {yeniGun && <h3 className="gun">{g}</h3>}
              <figure className="mesaj">
                {x.f && (
                  <a className="mesaj-foto" href={`/ozdemir-bayraktar/#foto=${encodeURIComponent(x.f)}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/ozdemir-bayraktar/galeri/k/${x.f}`} alt="Fotoğraf" loading="lazy" /><span>Fotoğrafa git →</span>
                  </a>
                )}
                <blockquote style={{ whiteSpace: "pre-line" }}>{x.m}</blockquote>
                <figcaption><b>{x.n}</b><time>{zaman}</time></figcaption>
              </figure>
            </Fragment>
          );
        })}
      </div>
      {!ozet && liste.length > goster && <button type="button" className="btn cizgi ad-daha" onClick={() => setGoster(goster + ADIM * 2)}>Daha fazla göster</button>}
      {ozet && <a className="btn cizgi" href="/ozdemir-bayraktar/ani-defteri/">Devamı: tüm Anı Defteri{toplam ? ` (${say(toplam)} mesaj)` : ""} →</a>}
      <p className="ad-kaynak">{K[k].kaynak}</p>
    </div>
  );
}

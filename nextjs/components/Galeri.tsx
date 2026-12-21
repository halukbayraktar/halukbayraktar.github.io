"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const API = "https://halukbayraktar.com/api/yorum";
const D = "/ozdemir-bayraktar/galeri/";

export type GOge = { f: string; href: string; kucuk: string; video: boolean; ad: string; aciklama?: string };
type Yorum = { f: string; n: string; m: string; t: string };

export default function Galeri({ liste }: { liste: GOge[] }) {
  const d = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [hepsi, setHepsi] = useState(false);
  const [i, setI] = useState(-1);
  const [Y, setY] = useState<Record<string, Yorum[]>>({});
  const [ad, setAd] = useState("");
  const [metin, setMetin] = useState("");
  const [tuzak, setTuzak] = useState("");
  const [durum, setDurum] = useState("");
  const [gidiyor, setGidiyor] = useState(false);
  const x0 = useRef<number | null>(null);

  const ac = useCallback((k: number) => {
    setI(k); setDurum("");
    if (!d.current?.open) d.current?.showModal();
    try { history.replaceState(null, "", "#foto=" + liste[k].f); } catch {}
  }, [liste]);
  const git = (n: number) => { const k = (i + n + liste.length) % liste.length; ac(k); };

  useEffect(() => {
    try { const a = localStorage.getItem("yorumAd"); if (a) setAd(a); } catch {}
    fetch(API).then((r) => r.json()).then((a: Yorum[]) => {
      const o: Record<string, Yorum[]> = {};
      a.forEach((x) => { (o[x.f] = o[x.f] || []).push(x); });
      setY(o);
    }).catch(() => {});
    const m = location.hash.match(/^#foto=(.+)$/);
    if (m) {
      const k = liste.findIndex((g) => g.f === decodeURIComponent(m[1]));
      if (k >= 0) { if (k >= 8) setHepsi(true); setTimeout(() => { document.getElementById("g-" + k)?.scrollIntoView({ block: "center" }); ac(k); }, 60); }
    }
  }, [liste, ac]);

  useEffect(() => { if (i >= 0 && liste[i]?.video) vid.current?.play().catch(() => {}); }, [i, liste]);

  const o = i >= 0 ? liste[i] : null;
  const yorumlar = o ? Y[o.f] || [] : [];

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    if (!o) return;
    setGidiyor(true); setDurum("Gönderiliyor…");
    try {
      const r = await (await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ foto: o.f, ad, metin, site: tuzak }) })).json();
      if (r.hata) { setDurum(r.hata); return; }
      if (r.yorum) setY((y) => ({ ...y, [o.f]: [...(y[o.f] || []), r.yorum] }));
      setMetin(""); setDurum("Teşekkürler, yorumunuz yayınlandı.");
      try { localStorage.setItem("yorumAd", ad); } catch {}
    } catch { setDurum("Yorum gönderilemedi, lütfen tekrar deneyin."); }
    finally { setGidiyor(false); }
  }

  return (
    <>
      <div className="galeri-grid">
        {liste.map((g, k) => (
          <a key={g.f} id={"g-" + k} className={`galeri-ft${g.video ? " video" : ""}`} href={g.href} hidden={!hepsi && k >= 8}
            onClick={(e) => { e.preventDefault(); ac(k); }}>
            <span className="kare">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.kucuk} alt={g.aciklama || "Özdemir Bayraktar"} loading="lazy" />
              {g.video && <i className="oynat" aria-hidden="true" />}
              {(Y[g.f]?.length || 0) > 0 && <b className="galeri-say">{Y[g.f].length} yorum</b>}
            </span>
            {g.aciklama && <span className="galeri-yazi">{g.aciklama}</span>}
          </a>
        ))}
      </div>
      {liste.length > 8 && !hepsi && (
        <button className="btn cizgi galeri-hepsi" type="button" onClick={() => setHepsi(true)}>Tümünü gör ({liste.length}) →</button>
      )}
      <dialog ref={d} className="buyut galeri-lb" aria-label="Fotoğraf"
        onClick={(e) => { const t = e.target as HTMLElement; if (t === d.current || t.classList.contains("gb-sahne")) d.current?.close(); }}
        onKeyDown={(e) => { if (/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName)) return; if (e.key === "ArrowLeft") git(-1); if (e.key === "ArrowRight") git(1); }}
        onClose={() => { vid.current?.pause(); setI(-1); try { history.replaceState(null, "", location.pathname + location.search); } catch {} }}>
        <button className="kapat" type="button" aria-label="Kapat" onClick={() => d.current?.close()}>×</button>
        <div className="gb-sahne"
          onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (x0.current === null) return; const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 50) git(dx < 0 ? 1 : -1); x0.current = null; }}>
          {liste.length > 1 && <button className="ok sol" type="button" aria-label="Önceki" onClick={(e) => { e.stopPropagation(); git(-1); }}>‹</button>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {o && !o.video && <img src={o.href} alt={o.aciklama || "Özdemir Bayraktar"} />}
          {o && o.video && <video ref={vid} key={o.href} controls playsInline src={o.href} poster={o.kucuk} />}
          {liste.length > 1 && <button className="ok sag" type="button" aria-label="Sonraki" onClick={(e) => { e.stopPropagation(); git(1); }}>›</button>}
        </div>
        <aside className="gb-panel">
          <p className="gb-sayac">{o ? `${i + 1} / ${liste.length}` : ""}</p>
          <p className="gb-yazi">{o?.ad}</p>
          <h3>Yorumlar <span className="gb-ys">{yorumlar.length ? `(${yorumlar.length})` : ""}</span></h3>
          <div className="gb-yorumlar">
            {yorumlar.length ? yorumlar.map((x, k) => (
              <div className="gb-yorum" key={k}><p style={{ whiteSpace: "pre-line" }}>{x.m}</p><small><b>{x.n}</b> · {x.t}</small></div>
            )) : <p className="gb-bos">Henüz yorum yok. İlk yorumu siz yazın.</p>}
          </div>
          <form className="gb-form" onSubmit={gonder}>
            <input name="ad" placeholder="Adınız" maxLength={60} required aria-label="Adınız" value={ad} onChange={(e) => setAd(e.target.value)} />
            <textarea name="metin" placeholder="Bu fotoğraf hakkında yorumunuz…" maxLength={1000} rows={3} required aria-label="Yorumunuz" value={metin} onChange={(e) => setMetin(e.target.value)} />
            <input name="site" className="gb-tuzak" tabIndex={-1} autoComplete="off" aria-hidden="true" value={tuzak} onChange={(e) => setTuzak(e.target.value)} />
            <button type="submit" className="btn" disabled={gidiyor}>Yorum gönder</button>
            <p className="gb-durum" role="status">{durum}</p>
          </form>
        </aside>
      </dialog>
    </>
  );
}

export { D as GALERI_DIZIN };

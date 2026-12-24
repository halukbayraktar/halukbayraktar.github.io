"use client";
import { useState } from "react";
import type { SeckiAni } from "@/lib/data";

const ILK = 6;

function Ani({ a, foto }: { a: SeckiAni; foto?: string }) {
  const [acik, setAcik] = useState(false);
  return (
    <figure className={`secki-ani${foto ? " bas" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {foto && <img src={foto} alt="Özdemir Bayraktar" loading="lazy" />}
      <div>
        <p className="ust">{a.yer}</p>
        <blockquote>“{a.alinti}”</blockquote>
        <p className="anlatim">{a.anlatim}</p>
        {acik && <div className="secki-tam">{a.tam}</div>}
        <figcaption>
          <b>{a.ad}</b>
          <span>{[a.kaynak, a.tarih].filter(Boolean).join(", ")}</span>
          <button type="button" aria-expanded={acik} onClick={() => setAcik(!acik)}>{acik ? "Kapat" : "Aslını oku"}</button>
        </figcaption>
      </div>
    </figure>
  );
}

/** Onu tanıyanların gözünden: ilk hatıra fotoğraflı ve büyük, kalanlar iki sütun; altıdan sonrası düğmeyle açılır. */
export default function AniSecki({ liste, foto }: { liste: SeckiAni[]; foto: string }) {
  const [hepsi, setHepsi] = useState(false);
  const kalan = liste.slice(1);
  return (
    <div className="secki">
      <Ani a={liste[0]} foto={foto} />
      <div className="secki-iki">{(hepsi ? kalan : kalan.slice(0, ILK)).map((a) => <Ani key={a.ad + a.yer} a={a} />)}</div>
      {kalan.length > ILK && !hepsi && <button type="button" className="btn cizgi" onClick={() => setHepsi(true)}>Bütün hatıraları göster ({liste.length})</button>}
    </div>
  );
}

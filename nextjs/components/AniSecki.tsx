"use client";
import { useState } from "react";
import type { SeckiAni } from "@/lib/data";

function Ani({ a, foto }: { a: SeckiAni; foto?: string }) {
  const [acik, setAcik] = useState(false);
  return (
    <figure className={`secki-ani${foto ? " bas" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {foto && <img src={foto} alt="Özdemir Bayraktar" loading="lazy" />}
      <div>
        <p className="ust">{a.yer}</p>
        <blockquote className={acik ? "tam" : ""}>{acik ? a.tam : (/^\p{Ll}/u.test(a.alinti) ? "… " : "") + a.alinti}</blockquote>
        <figcaption>
          <b>{a.ad}</b>
          <span>{[a.kaynak, a.tarih].filter(Boolean).join(", ")}</span>
          <button type="button" aria-expanded={acik} onClick={() => setAcik(!acik)}>{acik ? "Kısalt" : "Tamamını oku"}</button>
        </figcaption>
      </div>
    </figure>
  );
}

/** Onu tanıyanların anılarından seçki: ilki fotoğraflı ve büyük, kalanlar iki sütun. */
export default function AniSecki({ liste, foto }: { liste: SeckiAni[]; foto: string }) {
  return (
    <div className="secki">
      <Ani a={liste[0]} foto={foto} />
      <div className="secki-iki">{liste.slice(1).map((a) => <Ani key={a.ad} a={a} />)}</div>
    </div>
  );
}

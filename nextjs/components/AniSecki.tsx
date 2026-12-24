"use client";
import { useState } from "react";
import type { SeckiAni } from "@/lib/data";

const ILK = 6;
const KONU: [string, string][] = [["saha", "Askerler ve saha"], ["atolye", "Atölye ve iş arkadaşları"], ["genc", "Stajyerler ve gençler"], ["teknofest", "Teknofest"], ["okul", "Okul ve siyaset"], ["dost", "Dostlar ve zor günler"]];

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

/** Onu tanıyanların gözünden: ilk hatıra fotoğraflı ve büyük, kalanlar iki sütun; altıdan sonrası düğmeyle açılır. tam: hepsi baştan açık (kendi sayfası). */
export default function AniSecki({ liste, foto, tam = false }: { liste: SeckiAni[]; foto: string; tam?: boolean }) {
  const [hepsi, setHepsi] = useState(tam);
  const [konu, setKonu] = useState("");
  const acik = liste.slice(1).filter((a) => !konu || a.konu === konu); // ilk hatıra her zaman üstte
  return (
    <div className="secki">
      <Ani a={liste[0]} foto={foto} />
      {hepsi && (
        <div className="cipler" role="group" aria-label="Hatıraların konusu">
          <button type="button" aria-pressed={!konu} className={!konu ? "on" : ""} onClick={() => setKonu("")}>Tümü <span>{liste.length}</span></button>
          {KONU.map(([k, ad]) => (
            <button key={k} type="button" aria-pressed={konu === k} className={konu === k ? "on" : ""} onClick={() => setKonu(k)}>{ad} <span>{liste.filter((a) => a.konu === k).length}</span></button>
          ))}
        </div>
      )}
      <div className="secki-iki">{(hepsi ? acik : acik.slice(0, ILK)).map((a) => <Ani key={a.ad + a.alinti} a={a} />)}</div>
      {acik.length > ILK && !hepsi && <button type="button" className="btn cizgi" onClick={() => setHepsi(true)}>Bütün hatıraları göster ({liste.length})</button>}
    </div>
  );
}

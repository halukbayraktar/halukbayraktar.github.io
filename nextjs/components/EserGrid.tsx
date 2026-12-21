"use client";
import { useRef, useState } from "react";
import type { Eser } from "@/lib/data";

const DIZIN = "/ozdemir-bayraktar/eserler/";

export default function EserGrid({ eserler, turler, filtre = false, tekSira = false }: {
  eserler: Eser[]; turler: [string, string][]; filtre?: boolean; tekSira?: boolean;
}) {
  const [t, setT] = useState("");
  const [sec, setSec] = useState<Eser | null>(null);
  const d = useRef<HTMLDialogElement>(null);
  const turAd = (k: string) => turler.find(([a]) => a === k)?.[1] || "";
  const ac = (e: Eser) => { setSec(e); d.current?.showModal(); };

  return (
    <>
      {filtre && (
        <div className="cipler" role="tablist">
          <button type="button" className={!t ? "on" : ""} onClick={() => setT("")}>Tümü <span>{eserler.length}</span></button>
          {turler.map(([k, ad]) => {
            const n = eserler.filter((e) => e.tur === k).length;
            return n ? <button key={k} type="button" className={t === k ? "on" : ""} onClick={() => setT(k)}>{ad} <span>{n}</span></button> : null;
          })}
        </div>
      )}
      <div className={`eser-grid${tekSira ? " tek-sira" : ""}`}>
        {eserler.map((e, i) => (
          <button key={i} className="eser" type="button" hidden={!!t && e.tur !== t} onClick={() => ac(e)}>
            {e.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <span className="ft"><img src={DIZIN + e.foto} alt={e.ad} loading="lazy" /></span>
            ) : (
              <span className={`ft bos tur-${e.tur}`}><em>{turAd(e.tur)}</em><i>ÖB</i></span>
            )}
            <span className="yer">{e.yer}{e.yil ? ` · ${e.yil}` : ""}</span>
            <b>{e.ad}</b>
            <small>{e.kisa}</small>
          </button>
        ))}
      </div>
      <dialog ref={d} className="eser-detay" onClick={(e) => { if (e.target === d.current) d.current?.close(); }}>
        <button className="kapat" type="button" aria-label="Kapat" onClick={() => d.current?.close()}>×</button>
        {sec && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {sec.foto && <img src={DIZIN + sec.foto} alt={sec.ad} />}
            <div className="ic">
              <span className="yer">{sec.yer}{sec.yil ? ` · ${sec.yil}` : ""}</span>
              <h3>{sec.ad}</h3>
              <p>{sec.detay}</p>
              {sec.kitabe && (
                <figure className="kitabe">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {sec.kitabe_foto && <img src={DIZIN + sec.kitabe_foto} alt={`${sec.ad} kitabesi`} loading="lazy" />}
                  <figcaption><b>Kitabe</b><q>{sec.kitabe}</q></figcaption>
                </figure>
              )}
              {sec.kaynak && <a className="kaynak" href={sec.kaynak} target="_blank" rel="noopener">Kaynak ↗</a>}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

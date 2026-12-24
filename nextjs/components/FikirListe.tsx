"use client";
import { useState } from "react";
import { Ikon } from "./Ikon";

export type FOge = { url: string; title: string; summary?: string; kategori?: string; gorsel?: string; tarih: string; tur?: string; ek_ad?: string; ek_url?: string };

export default function FikirListe({ liste, kategoriler }: { liste: FOge[]; kategoriler: string[] }) {
  const [k, setK] = useState("");
  const [ara, setAra] = useState("");
  const [araAcik, setAraAcik] = useState(false);
  const q = ara.trim().toLocaleLowerCase("tr");
  const L = liste.filter((p) => (!k || p.kategori === k) && (!q || (p.title + " " + (p.summary || "")).toLocaleLowerCase("tr").includes(q)));
  return (
    <>
      <div className="sekme-cubuk">
        <div className="sekme-liste" role="tablist">
          <button type="button" className={!k ? "on" : ""} onClick={() => setK("")}>Tüm yazılar</button>
          {kategoriler.map((x) => <button key={x} type="button" className={k === x ? "on" : ""} onClick={() => setK(x)}>{x}</button>)}
        </div>
        <div className={`ara-kutu${araAcik ? " acik" : ""}`}>
          {araAcik && <input autoFocus type="search" placeholder="Yazılarda ara…" aria-label="Yazılarda ara" value={ara} onChange={(e) => setAra(e.target.value)} />}
          <button type="button" aria-label="Ara" onClick={() => { setAraAcik(!araAcik); if (araAcik) setAra(""); }}><Ikon ad="ara" /></button>
        </div>
      </div>
      <div className="fikir-grid">
        {L.map((p) => (
          <article className="fikir" key={p.url}>
            <a className="f-foto" href={p.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.gorsel && <img src={p.gorsel} alt="" loading="lazy" />}
            </a>
            <div className="f-metin">
              <span className="ust-satir"><em>{p.kategori}</em><i>|</i>{p.tarih}</span>
              <h2><a href={p.url} target="_blank" rel="noopener">{p.title}</a></h2>
              {p.summary && <p>{p.summary}</p>}
              <div className="f-alt">
                <a className="devam" href={p.url} target="_blank" rel="noopener">Devamını oku <Ikon ad="ok" /></a>
                {p.ek_url && <a className="ek" href={p.ek_url} target="_blank" rel="noopener">{p.ek_ad}</a>}
              </div>
            </div>
          </article>
        ))}
        {!L.length && <p className="bos">Bu aramaya uygun yazı yok.</p>}
      </div>
    </>
  );
}

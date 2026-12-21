"use client";
import { useRef, useState } from "react";

export type VKart = {
  url: string; img: string; mp4: boolean; tur: string; tarih: string; baslik: string;
  ozet?: string; iz?: string; sure?: string; konu: string[]; youtube: boolean;
};

function Kart({ v, ana, kisa, ac }: { v: VKart; ana?: boolean; kisa?: boolean; ac: (v: VKart) => void }) {
  const ozet = v.ozet ? (kisa ? v.ozet.split(". ")[0].replace(/\.$/, "") + "." : v.ozet) : "";
  return (
    <a
      className={`vid${ana ? " ana" : ""}`}
      href={v.url}
      target="_blank"
      rel="noopener"
      onClick={(e) => { if (v.mp4) { e.preventDefault(); ac(v); } }}
    >
      <span className="th">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={v.img} alt="" loading="lazy" onError={(e) => { const i = e.currentTarget; if (i.src.includes("maxresdefault")) i.src = i.src.replace("maxresdefault", "hqdefault"); }} />
        <i className="oynat" aria-hidden="true" />
        {v.sure && <em>{v.sure}</em>}
      </span>
      <span className="vbilgi">
        <span className="etiket">{v.tur} · {v.tarih}</span>
        <b>{v.baslik}</b>
        {ozet && <small>{ozet}</small>}
        {v.iz && <span className="iz">{v.iz}</span>}
      </span>
    </a>
  );
}

export default function VideoGaleri({ videolar, konular, filtre = false, anaVar = true, kisa = false }: {
  videolar: VKart[]; konular?: { kod: string; ad: string; n: number }[]; filtre?: boolean; anaVar?: boolean; kisa?: boolean;
}) {
  const [k, setK] = useState("");
  const [oynayan, setOynayan] = useState<VKart | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  const ac = (v: VKart) => {
    setOynayan(v);
    dlg.current?.showModal();
    setTimeout(() => vid.current?.play().catch(() => {}), 50);
  };
  const kapat = () => { vid.current?.pause(); setOynayan(null); dlg.current?.close(); };

  const gorunen = videolar.filter((v) => !k || v.konu.includes(k));
  const [ana, ...diger] = anaVar && !k ? gorunen : [null, ...gorunen];

  return (
    <div className="video-galeri">
      {filtre && konular && (
        <div className="cipler" role="group" aria-label="Konular">
          <button className={!k ? "on" : ""} onClick={() => setK("")}>Tümü <span>{videolar.length}</span></button>
          {konular.filter((x) => x.n > 0).map((x) => (
            <button key={x.kod} className={k === x.kod ? "on" : ""} onClick={() => setK(x.kod)}>{x.ad} <span>{x.n}</span></button>
          ))}
        </div>
      )}
      {ana && <Kart v={ana} ana ac={ac} />}
      <div className={`vgrid${kisa ? " uclu" : ""}`}>
        {diger.map((v) => v && <Kart key={v.url} v={v} kisa={kisa} ac={ac} />)}
      </div>
      <dialog ref={dlg} className="vdlg" aria-label="Video" onClick={(e) => { if (e.target === dlg.current) kapat(); }} onCancel={() => { vid.current?.pause(); setOynayan(null); }}>
        <button className="kapat" aria-label="Kapat" onClick={kapat}>×</button>
        {oynayan && <video ref={vid} controls playsInline preload="metadata" src={oynayan.url} poster={oynayan.img} />}
        <p>{oynayan?.baslik}</p>
      </dialog>
    </div>
  );
}

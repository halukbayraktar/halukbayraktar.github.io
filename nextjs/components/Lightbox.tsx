"use client";
import { useEffect, useRef, useState } from "react";

/** Sayfadaki `.fotolar` gruplarındaki bağlantıları büyütülmüş görsel olarak açar. */
export default function Lightbox({ grup = ".fotolar", baslik = "h2", kap = "article" }: { grup?: string; baslik?: string; kap?: string }) {
  const d = useRef<HTMLDialogElement>(null);
  const [liste, setListe] = useState<{ src: string; ad: string }[]>([]);
  const [i, setI] = useState(0);

  useEffect(() => {
    const temiz: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>(grup).forEach((g) => {
      const as = Array.from(g.querySelectorAll<HTMLAnchorElement>("a"));
      const ad = g.closest(kap)?.querySelector(baslik)?.textContent || "";
      const l = as.map((a) => ({ src: a.href, ad }));
      as.forEach((a, k) => {
        const f = (e: Event) => { e.preventDefault(); setListe(l); setI(k); d.current?.showModal(); };
        a.addEventListener("click", f);
        temiz.push(() => a.removeEventListener("click", f));
      });
    });
    return () => temiz.forEach((f) => f());
  }, [grup, baslik, kap]);

  const git = (n: number) => setI((x) => (x + n + liste.length) % liste.length);
  const o = liste[i];
  return (
    <dialog ref={d} className="buyut" aria-label="Fotoğraf"
      onClick={(e) => { if (e.target === d.current) d.current?.close(); }}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") git(-1); if (e.key === "ArrowRight") git(1); }}
      onClose={() => setListe([])}>
      <button className="kapat" type="button" aria-label="Kapat" onClick={() => d.current?.close()}>×</button>
      {liste.length > 1 && <button className="ok sol" type="button" aria-label="Önceki" onClick={() => git(-1)}>‹</button>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {o && <img src={o.src} alt={o.ad} />}
      {liste.length > 1 && <button className="ok sag" type="button" aria-label="Sonraki" onClick={() => git(1)}>›</button>}
      {o && <div className="alt">{o.ad}{liste.length > 1 ? `  ·  ${i + 1} / ${liste.length}` : ""}</div>}
    </dialog>
  );
}

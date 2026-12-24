import { Ikon } from "./Ikon";
import type { VKart } from "./VideoGaleri";

function sureYazi(s?: string) {
  if (!s) return "";
  const p = s.split(":").map(Number);
  const dk = p.length === 3 ? p[0] * 60 + p[1] : p[0];
  return dk >= 1 ? `${dk} dk` : `${p[p.length - 1]} sn`;
}

export default function VideoOne({ ana, yan }: { ana: VKart; yan: VKart[] }) {
  const tur = ana.tur.split(" · ")[0];
  return (
    <div className="video-one">
      <a className="vo-foto" href={ana.url} target="_blank" rel="noopener">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ana.img} alt="" loading="lazy" />
        <i className="oynat buyuk" aria-hidden="true" />
      </a>
      <div className="vo-metin">
        <span className="ust-satir"><em>{tur}</em><i>|</i>{sureYazi(ana.sure)}</span>
        <h3><a href={ana.url} target="_blank" rel="noopener">{ana.baslik}</a></h3>
        {ana.ozet && <p>{ana.ozet}</p>}
        <a className="cizgi-btn kucuk" href={ana.url} target="_blank" rel="noopener">İzle <Ikon ad="ok" /></a>
      </div>
      <div className="vo-yan">
        {yan.map((v) => (
          <a key={v.url} href={v.url} target="_blank" rel="noopener">
            <span className="vy-foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.img} alt="" loading="lazy" />
              <i className="oynat" aria-hidden="true" />
            </span>
            <span><b>{v.baslik}</b><small>{sureYazi(v.sure)}</small></span>
          </a>
        ))}
      </div>
    </div>
  );
}

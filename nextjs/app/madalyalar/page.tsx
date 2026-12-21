import { SayfaBas } from "@/components/Bits";
import Lightbox from "@/components/Lightbox";
import { bayraklar, madalyalar, tarihTr } from "@/lib/data";

export const metadata = { title: "Madalyalar", description: "Haluk Bayraktar'a takdim edilen madalya ve nişanlar" };

export default function Page() {
  const M = madalyalar(), B = bayraklar();
  const ulkeSayisi = new Set(M.map((m) => m.ulke)).size;
  return (
    <>
      <SayfaBas ust="Devlet nişanları" baslik="Madalya ve Nişanlar"
        giris={`Farklı ülkelerin devlet başkanları ve kurumları tarafından takdim edilen ${M.length} madalya ve nişan, yeniden eskiye.`} />
      <div className="wrap madalya-duzen">
        <nav className="madalya-dizin" aria-label="Madalyalar">
          <p className="ozet-sayi"><b>{M.length}</b> nişan · <b>{ulkeSayisi}</b> ülke</p>
          {M.map((m, i) => (
            <a key={i} href={`#m${i + 1}`}><span className="bayrak">{B[m.ulke]}</span> {m.ulke} <span className="yil">{m.tarih.slice(0, 4)}</span></a>
          ))}
        </nav>
        <div className="madalya-liste">
          {M.map((m, i) => (
            <article className="madalya" id={`m${i + 1}`} key={i}>
              <div className="d">{tarihTr(m.tarih)} · <span className="bayrak">{B[m.ulke]}</span> {m.ulke}</div>
              <h2>{m.ad}</h2>
              {m.aciklama && <p>{m.aciklama}</p>}
              {m.hakkinda && <p className="hakkinda">{m.hakkinda}</p>}
              {m.foto && (
                <div className="fotolar">
                  {m.foto.map((f, k) => (
                    <a key={f} href={`/madalyalar/img/${f}`} className={k === 0 && f.includes("n-") ? "nesne" : undefined}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/madalyalar/img/${f}`} alt={m.ad} loading="lazy" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
      <Lightbox />
    </>
  );
}

import { Ikon } from "@/components/Ikon";
import { blogYazi, dosyaVar } from "@/lib/blog";
import { konular, tarihYazi, tweetsYeni } from "@/lib/data";

/** Ana sayfada her zaman en son tek paylaşım; Paylaşımlar sayfasına yönlendirir. */
export default function SonPaylasim() {
  const p = tweetsYeni()[0];
  if (!p) return null;
  const { baslik, bloklar } = blogYazi(p);
  const konu = p.konu !== "genel" ? konular().find((k) => k.slug === p.konu) : undefined;
  const gorsel = (p.images || []).filter(dosyaVar)[0];
  const metin = bloklar.map((b) => b.satirlar.join(" ")).join(" ").replace(/<[^>]+>/g, "");
  const href = `/paylasimlar/#p${p.id}`;
  return (
    <section className="wrap blok son-paylasim">
      <div className="sp-bas">
        <p className="sk-ust">Son paylaşım</p>
        <div className="ust-satir">
          <time dateTime={p.date.slice(0, 10)}>{tarihYazi(p)}</time>
          {konu && <><i>|</i><em>{konu.ad}</em></>}
        </div>
        <a className="tumu" href="/paylasimlar/">Tüm paylaşımlar <Ikon ad="ok" /></a>
      </div>
      <a className="sp-govde" href={href}>
        {baslik && <b>{baslik}</b>}
        <span className="sp-metin" dangerouslySetInnerHTML={{ __html: metin }} />
        <span className="devam">Devamını oku <Ikon ad="ok" /></span>
      </a>
      {gorsel && (
        <a className="sp-foto" href={href} aria-hidden="true" tabIndex={-1}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={gorsel} alt="" loading="lazy" />
        </a>
      )}
    </section>
  );
}

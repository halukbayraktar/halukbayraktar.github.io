import { Ikon } from "@/components/Ikon";
import { blogYazi, dosyaVar } from "@/lib/blog";
import { konular, tarihYazi, tweetsYeni, type Tweet } from "@/lib/data";

function Kart({ p }: { p: Tweet }) {
  const { baslik, bloklar } = blogYazi(p);
  const konu = p.konu !== "genel" ? konular().find((k) => k.slug === p.konu) : undefined;
  const gorsel = (p.images || []).filter(dosyaVar)[0];
  const metin = bloklar.map((b) => b.satirlar.join(" ")).join(" ").replace(/<[^>]+>/g, "");
  const href = `/paylasimlar/#p${p.id}`;
  return (
    <a className={`sp-kart${gorsel ? "" : " fotosuz"}`} href={href}>
      <span className="sp-govde">
        <span className="ust-satir">
          <time dateTime={p.date.slice(0, 10)}>{tarihYazi(p)}</time>
          {konu && <><i>|</i><em>{konu.ad}</em></>}
        </span>
        {baslik && <b>{baslik}</b>}
        <span className="sp-metin" dangerouslySetInnerHTML={{ __html: metin }} />
        <span className="devam">Devamını oku <Ikon ad="ok" /></span>
      </span>
      {gorsel && (
        <span className="sp-foto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={gorsel} alt="" loading="lazy" />
        </span>
      )}
    </a>
  );
}

/** Ana sayfada her zaman en son iki paylaşım; Paylaşımlar sayfasına yönlendirir. */
export default function SonPaylasim() {
  const L = tweetsYeni().slice(0, 2);
  if (!L.length) return null;
  return (
    <section className="wrap blok son-paylasim">
      <div className="blok-bas">
        <h2>Paylaşımlar</h2>
        <a className="tumu" href="/paylasimlar/">Tüm paylaşımlar <Ikon ad="ok" /></a>
      </div>
      <div className="sp-grid">{L.map((p) => <Kart key={p.id} p={p} />)}</div>
    </section>
  );
}

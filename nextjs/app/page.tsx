import { Ikon } from "@/components/Ikon";
import VideoOne from "@/components/VideoOne";
import SonPaylasim from "@/components/SonPaylasim";
import { vKartlar } from "@/components/Bits";
import { kilometreTaslari, tarihYazi, videolar, yazilar } from "@/lib/data";


const SUTUNLAR = [
  { ikon: "ucak" as const, ad: "Teknoloji", alt: "Projeler, vizyon ve gelecek", href: "/paylasimlar/konu/siha/" },
  { ikon: "kitap" as const, ad: "Fikirler", alt: "Yazılar, notlar ve değerlendirmeler", href: "/makaleler/" },
  { ikon: "dag" as const, ad: "Hayat", alt: "Spor, doğa ve kişisel notlar", href: "/paylasimlar/konu/spor/" },
  { ikon: "insanlar" as const, ad: "Hafıza", alt: "Özdemir Bayraktar köşesi", href: "/ozdemir-bayraktar/" },
];

export default function Home() {
  const Y = yazilar().slice(0, 4);
  const V = vKartlar(videolar().slice(0, 3), true);
  const K = kilometreTaslari();
  return (
    <>
      <section className="kapak-hero">
        <div className="kh-foto" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/haluk-kizilelma.jpg" alt="" />
        </div>
        <div className="kh-metin">
          <h1>Bir atölyeden gökyüzüne.</h1>
          <span className="altin-cizgi" />
          <p className="kh-slogan">Teknoloji, havacılık, hayal, emek ve tutku.</p>
          <a className="cizgi-btn hakkinda-link" href="/hikayem/">Hikâyemi okuyun <Ikon ad="ok" /></a>
        </div>
      </section>

      <nav className="sutunlar" aria-label="Bölümler">
        {SUTUNLAR.map((s) => (
          <a key={s.ad} href={s.href}>
            <span className="s-ikon"><Ikon ad={s.ikon} /></span>
            <b>{s.ad}</b>
            <small>{s.alt}</small>
          </a>
        ))}
      </nav>

      <SonPaylasim />

      <section className="wrap blok">
        <div className="blok-bas">
          <h2>Fikirler ve notlar</h2>
          <a className="tumu" href="/makaleler/">Tüm yazılar <Ikon ad="ok" /></a>
        </div>
        <div className="not-grid">
          {Y.map((p) => (
            <a className="not-kart" key={p.url} href={p.url} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <span className="nk-foto"><img src={p.gorsel} alt="" loading="lazy" /></span>
              <span className="ust-satir"><em>{p.kategori}</em><i>|</i>{tarihYazi(p)}</span>
              <b>{p.title}</b>
              {p.summary && <small>{p.summary}</small>}
              <span className="nk-ok"><Ikon ad="ok" /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap blok ozdemir-kose">
        <div className="ok-foto"><img src="/ozdemir-bayraktar/portre.jpg" alt="Özdemir Bayraktar" width={600} height={600} loading="lazy" /></div>
        <div className="ok-metin">
          <p className="ust-satir"><em>Hafıza</em></p>
          <h2>Özdemir Bayraktar köşesi</h2>
          <span className="altin-cizgi" />
          <p className="ok-giris">Babamın hayatı, ilkeleri, adını yaşatan eserler ve onu tanıyanların anıları.</p>
          <a className="cizgi-btn" href="/ozdemir-bayraktar/">Köşeyi ziyaret edin <Ikon ad="ok" /></a>
        </div>
        <ul className="ok-liste">
          <li><a href="/ozdemir-bayraktar/hayati/">Hayatı ve ilkeleri <Ikon ad="ok" /></a></li>
          <li><a href="/ozdemir-bayraktar/onsoz/">Kitap: Bu Dünyadan Bir Akıncı Geçti <Ikon ad="ok" /></a></li>
          <li><a href="/ozdemir-bayraktar/#belgesel">Belgesel <Ikon ad="ok" /></a></li>
          <li><a href="/ozdemir-bayraktar/eserler/">Adını yaşatan eserler <Ikon ad="ok" /></a></li>
          <li><a href="/ozdemir-bayraktar/ani-defteri/">Anı Defteri <Ikon ad="ok" /></a></li>
        </ul>
      </section>

      <section className="wrap blok">
        <div className="blok-bas">
          <h2>Konuşmalar ve belgeseller</h2>
          <a className="tumu" href="/gorsel-yayinlar/">Tüm videolar <Ikon ad="ok" /></a>
        </div>
        <VideoOne ana={V[0]} yan={V.slice(1)} />
      </section>

      <section className="wrap blok">
        <div className="blok-bas"><h2>Bir yolculuğun kilometre taşları</h2></div>
        <ol className="yolculuk">
          {K.map((d) => (
            <li key={String(d.yil) + d.baslik}>
              <span className="nokta" />
              <b>{d.yil}</b>
              {d.etiket && <em>{d.etiket}</em>}
              <strong>{d.baslik}</strong>
              {d.metin && <small>{d.metin}</small>}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

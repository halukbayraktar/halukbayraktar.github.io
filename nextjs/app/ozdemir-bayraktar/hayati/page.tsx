import { OzBas } from "@/components/Ozdemir";
import { include, oku } from "@/lib/data";

export const metadata = { title: "Hayatı · Özdemir Bayraktar", description: "Özdemir Bayraktar'ın hayat hikâyesi (1949 – 2021): Garipçe'den Baykar'a, Milli SİHA'ların öncü ismi." };

export default function Page() {
  // Sözler listesi Jekyll sayfasındaki listeden okunur
  const { body } = oku("ozdemir-bayraktar/hayati/index.html");
  const sozler = (body.match(/<ul>([\s\S]*?)<\/ul>/)?.[1] || "");
  return (
    <>
      <section className="oz-hero">
        <div className="wrap oz-hero-ic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="portre" src="/ozdemir-bayraktar/portre.jpg" alt="Özdemir Bayraktar" width={600} height={600} />
          <div className="metin">
            <a className="geri" href="/ozdemir-bayraktar/">← Özdemir Bayraktar</a>
            <OzBas alt="Milli Teknoloji Hamlesi idealinin mimarlarından" />
          </div>
        </div>
      </section>
      <div className="wrap okuma govde hayat-metni" dangerouslySetInnerHTML={{ __html: include("ozdemir-hayat-giris.html") + include("ozdemir-hayat.html") }} />
      <section className="bolum acik">
        <div className="wrap">
          <a className="infografik" href="/ozdemir-bayraktar/hayati/infografik.jpg" target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ozdemir-bayraktar/hayati/infografik.jpg" alt="Özdemir Bayraktar hayat çizgisi infografiği: 1949 doğum, 1972-1984 İTÜ ve sanayi yılları, 1984 Baykar Makina, 2005-2009 Mini İHA, 2021 Karabağ Nişanı" loading="lazy" width={1600} height={1194} />
          </a>
          <p className="not">Büyütmek için görsele dokunun.</p>
        </div>
      </section>
      <section className="bolum sozler">
        <div className="wrap">
          <p className="ust">Kendi sözleriyle</p>
          <h2 className="b-baslik">Özdemir Bayraktar&apos;ın sözleri</h2>
          <ul dangerouslySetInnerHTML={{ __html: sozler }} />
          <a className="btn cizgi" href="/ozdemir-bayraktar/">← Özdemir Bayraktar sayfasına dön</a>
        </div>
      </section>
    </>
  );
}

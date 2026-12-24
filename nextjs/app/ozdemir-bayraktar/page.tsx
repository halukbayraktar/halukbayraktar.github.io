import { Baslik } from "@/components/Bits";
import EserGrid from "@/components/EserGrid";
import Galeri from "@/components/Galeri";
import AniSecki from "@/components/AniSecki";
import YtOynat from "@/components/YtOynat";
import { Kapak, OzBas, galeriListesi } from "@/components/Ozdemir";
import { ESER_TURLERI, aniSayilari, aniSecki, eserler, ilkParagraflar, include, izlenme, videolar } from "@/lib/data";

export const metadata = { title: "Özdemir Bayraktar", description: "Özdemir Bayraktar (1 Şubat 1949 – 18 Ekim 2021) · Bu Dünyadan Bir Akıncı Geçti" };

export default function Page() {
  const E = eserler();
  const B = videolar().find((v) => v.id === "pwqI5OOc5EA");
  const G = galeriListesi();
  const A = aniSayilari();
  return (
    <>
      <section className="oz-hero">
        <div className="wrap oz-hero-ic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="portre" src="/ozdemir-bayraktar/portre.jpg" alt="Özdemir Bayraktar" width={600} height={600} />
          <div className="metin">
            <OzBas alt="Milli Teknoloji Hamlesi idealinin mimarlarından" />
            <div dangerouslySetInnerHTML={{ __html: include("ozdemir-hayat-giris.html") + ilkParagraflar(include("ozdemir-hayat.html"), 2) }} />
            <a className="btn" href="/ozdemir-bayraktar/hayati/">Hayat hikâyesinin devamı →</a>
          </div>
        </div>
      </section>

      <section className="bolum" id="belgesel">
        <div className="wrap">
          <Baslik ust="Belgesel · YouTube" baslik="Bu Dünyadan Bir Akıncı Geçti" href="https://www.youtube.com/watch?v=pwqI5OOc5EA" linkYazi="YouTube'da izle" />
          <p className="bolum-giris">Özdemir Bayraktar&apos;ın (1949–2021) hayatını anlatan belgesel. {B?.sure} · YouTube&apos;da {izlenme(B?.izlenme)}</p>
          <YtOynat id="pwqI5OOc5EA" baslik="Bu Dünyadan Bir Akıncı Geçti" />
        </div>
      </section>

      <section className="bolum acik">
        <div className="wrap kitap">
          <Kapak />
          <div className="onsoz">
            <p className="ust">Kitap</p>
            <h2 className="b-baslik">&quot;Özdemir Bayraktar: Bu Dünyadan Bir Akıncı Geçti&quot; kitabı</h2>
            <p className="baslik-alt">Önsözden: Bir Akıncı&apos;nın İzinde…</p>
            <div dangerouslySetInnerHTML={{ __html: ilkParagraflar(include("ozdemir-onsoz.html"), 2) }} />
            <a className="btn" href="/ozdemir-bayraktar/onsoz/">Devamı: önsöz, kitap ve belgesel →</a>
          </div>
        </div>
      </section>

      {G.length > 0 && (
        <section className="bolum" id="galeri">
          <div className="wrap">
            <Baslik ust="Fotoğraf ve video" baslik="Resim Galerisi" />
            <p className="bolum-giris">Özdemir Bayraktar&apos;ın hayatından fotoğraflar ve videolar. Büyütmek için tıklayın.</p>
            <Galeri liste={G} />
          </div>
        </section>
      )}

      <section className="bolum acik">
        <div className="wrap">
          <Baslik ust="Onun adına" baslik="Adını yaşatan eserler" href="/ozdemir-bayraktar/eserler/" linkYazi={`Tüm eserleri gör (${E.length})`} />
          <p className="bolum-giris">Özdemir Bayraktar&apos;ın adı bugün okullarda, bilim merkezlerinde, atölyelerde ve gençlerin buluştuğu yerlerde yaşıyor.</p>
          <EserGrid eserler={E.slice(0, 4)} turler={ESER_TURLERI} tekSira />
        </div>
      </section>

      <section className="bolum" id="ani-defteri">
        <div className="wrap">
          <Baslik baslik="Anı Defteri" />
          <p className="bolum-giris">Onu tanıyanların anlattıklarından ve vefatının ardından yazılanlardan.</p>
          <AniSecki liste={aniSecki().slice(0, 3)} foto="/ozdemir-bayraktar/galeri/037-img_8608.jpg" />
          <div className="ani-dugme">
            <a className="btn" href="/ozdemir-bayraktar/ani-defteri/#ani-birak">Siz de bir anı bırakın</a>
            <a className="btn cizgi" href="/ozdemir-bayraktar/ani-defteri/">Tümünü oku ({(A.taziye + A.youtube).toLocaleString("tr")} mesaj)</a>
          </div>
        </div>
      </section>
    </>
  );
}

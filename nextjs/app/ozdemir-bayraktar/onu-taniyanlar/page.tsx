import type { Metadata } from "next";
import { SayfaBas } from "@/components/Bits";
import AniSecki from "@/components/AniSecki";
import Paylas from "@/components/Paylas";
import { aniSecki } from "@/lib/data";

const YOL = "/ozdemir-bayraktar/onu-taniyanlar/";
const BASLIK = "Onu tanıyanların gözünden Özdemir Bayraktar";
const ACIKLAMA = "Askerler, iş arkadaşları, stajyerler ve dostları Özdemir Bayraktar'ı anlatıyor.";
const GORSEL = { url: "/images/paylas/onu-taniyanlar.jpg", width: 1200, height: 630, alt: BASLIK };

export const metadata: Metadata = {
  title: BASLIK,
  description: ACIKLAMA,
  alternates: { canonical: YOL },
  openGraph: { siteName: "Haluk'un Kamarası", locale: "tr_TR", type: "article", url: YOL, title: BASLIK, description: ACIKLAMA, images: [GORSEL] },
  twitter: { card: "summary_large_image", site: "@haluk", title: BASLIK, description: ACIKLAMA, images: [GORSEL] },
};

export default function Page() {
  return (
    <>
      <SayfaBas geri={["/ozdemir-bayraktar/", "Özdemir Bayraktar"]} baslik="Onu tanıyanların gözünden"
        giris={<>Askerler, iş arkadaşları, stajyerler ve dostları Özdemir Bayraktar&apos;ı anlatıyor. Taziye defterine ve belgeselin altına yazılan hatıralardan.<span className="ani-dugme"><Paylas url={`https://halukbayraktar.com${YOL}`} baslik={BASLIK} /></span></>} />
      <section className="bolum">
        <div className="wrap">
          <AniSecki tam liste={aniSecki()} foto="/ozdemir-bayraktar/galeri/037-img_8608.jpg" />
          <div className="ani-dugme">
            <a className="btn cizgi" href="/ozdemir-bayraktar/ani-defteri/#ani-birak">Siz de bir anı bırakın</a>
          </div>
        </div>
      </section>
    </>
  );
}

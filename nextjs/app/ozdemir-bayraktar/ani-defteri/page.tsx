import { SayfaBas } from "@/components/Bits";
import AniDefteri from "@/components/AniDefteri";
import AniSecki from "@/components/AniSecki";
import { aniSayilari, aniSecki } from "@/lib/data";

export const metadata = { title: "Anı Defteri · Özdemir Bayraktar", description: "Özdemir Bayraktar'ı tanıyanların anıları, vefatının ardından yazılan mesajlar ve ziyaretçilerin bıraktığı anılar." };

export default function Page() {
  return (
    <>
      <SayfaBas geri={["/ozdemir-bayraktar/", "Özdemir Bayraktar"]} baslik="Anı Defteri" gorsel="/ozdemir-bayraktar/galeri/003-d87f8e3c.jpg"
        giris={<>Onu tanıyanların anıları ve vefatının ardından yazılan mesajlar, yazıldığı gibi. <a href="#ani-birak">Siz de bir anı bırakın.</a></>} />
      <section className="bolum">
        <div className="wrap"><AniSecki liste={aniSecki()} foto="/ozdemir-bayraktar/galeri/037-img_8608.jpg" /></div>
      </section>
      <AniDefteri sayilar={aniSayilari()} />
    </>
  );
}

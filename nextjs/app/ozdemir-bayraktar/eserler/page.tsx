import { SayfaBas } from "@/components/Bits";
import EserGrid from "@/components/EserGrid";
import { ESER_TURLERI, eserler } from "@/lib/data";

export const metadata = { title: "Adını yaşatan eserler · Özdemir Bayraktar", description: "Özdemir Bayraktar'ın adını taşıyan okullar, bilim merkezleri, atölyeler ve programlar." };

export default function Page() {
  return (
    <>
      <SayfaBas geri={["/ozdemir-bayraktar/", "Özdemir Bayraktar"]} ust="Onun adına" baslik="Adını yaşatan eserler" gorsel="/images/kapak/eserler.jpg"
        giris="Özdemir Bayraktar'ın adı bugün okullarda, bilim merkezlerinde, atölyelerde ve gençlerin buluştuğu yerlerde yaşıyor. Burslar, gezi programları ve Baykar'ın hayırları da burada. Ayrıntısı için birine dokunun." />
      <div className="wrap"><EserGrid eserler={eserler()} turler={ESER_TURLERI} filtre /></div>
    </>
  );
}

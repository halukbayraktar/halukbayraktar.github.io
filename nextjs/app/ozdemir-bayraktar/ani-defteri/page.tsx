import { SayfaBas } from "@/components/Bits";
import AniDefteri from "@/components/AniDefteri";

export const metadata = { title: "Anı Defteri · Özdemir Bayraktar", description: "Özdemir Bayraktar'ın vefatının ardından yazılan mesajlar: Baykar taziye defteri ve belgesel yorumları." };

export default function Page() {
  return (
    <>
      <SayfaBas geri={["/ozdemir-bayraktar/", "Özdemir Bayraktar"]} ust="Özdemir Bayraktar" baslik="Anı Defteri"
        giris="Vefatının ardından yazılan mesajlar, yazıldığı gibi. Sırayla okuyabilir ya da konu başlıklarına göre bakabilirsiniz." />
      <div className="wrap okuma-genis"><AniDefteri /></div>
    </>
  );
}

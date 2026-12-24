import { SayfaBas } from "@/components/Bits";
import FikirListe from "@/components/FikirListe";
import { tarihYazi, yazilar } from "@/lib/data";

export const metadata = { title: "Fikirler ve notlar", description: "Haluk Bayraktar'ın makaleleri, röportajları ve notları" };

export default function Page() {
  const Y = yazilar();
  const kategoriler = [...new Set(Y.map((p) => p.kategori).filter(Boolean))] as string[];
  return (
    <>
      <SayfaBas baslik="Fikirler ve notlar" giris="Teknoloji, savunma, gençler, ekonomi ve hayata dair yazılar." gorsel="/images/bss10.jpg" />
      <div className="wrap genis">
        <FikirListe kategoriler={kategoriler} liste={Y.map((p) => ({ url: p.url, title: p.title, summary: p.summary, kategori: p.kategori, gorsel: p.gorsel, tarih: tarihYazi(p), tur: p.tur, ek_ad: p.ek_ad, ek_url: p.ek_url }))} />
      </div>
    </>
  );
}

import { Paylasim, SayfaBas } from "@/components/Bits";
import { yazilar } from "@/lib/data";

export const metadata = { title: "Makaleler", description: "Haluk Bayraktar makaleleri ve röportajları" };

export default function Page() {
  return (
    <>
      <SayfaBas ust="Yazılar" baslik="Makaleler" giris="Makaleler, röportajlar ve kitap bölümleri. Tam metinler yeni sekmede açılır." />
      <div className="wrap dar">
        <div className="liste">{yazilar().map((p) => <Paylasim key={p.url} p={p} />)}</div>
      </div>
    </>
  );
}

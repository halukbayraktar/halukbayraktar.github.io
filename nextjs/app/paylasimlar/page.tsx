import { KonuMenu, SayfaBas } from "@/components/Bits";
import { tweets, yillar } from "@/lib/data";

export const metadata = { title: "Paylaşımlar", description: "Haluk Bayraktar'ın X, NSosyal ve LinkedIn paylaşımları, yıllara ve konulara göre." };

export default function Page() {
  const T = tweets();
  return (
    <>
      <SayfaBas ust="Arşiv" baslik="Paylaşımlar" gorsel="/images/kapak/paylasimlar.jpg" giris={`2010'dan bugüne ${T.length.toLocaleString("tr")} paylaşım. Bir yıl ya da konu seçin.`} />
      <div className="wrap arsiv">
        <KonuMenu aktif="hepsi" />
        <section>
          <h2 className="ara-baslik">Yıllara göre</h2>
          <div className="yillar">
            {yillar().map((y) => (
              <a key={y} href={`/paylasimlar/${y}/`}><b>{y}</b><span>{T.filter((t) => t.year === y).length} paylaşım</span></a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

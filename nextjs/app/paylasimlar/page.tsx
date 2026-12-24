import { GorselDuzelt, SayfaBas } from "@/components/Bits";
import { BlogYan, BlogYazisi } from "@/components/Blog";
import DevamiAc from "@/components/DevamiAc";
import { tweets, tweetsYeni } from "@/lib/data";

export const metadata = { title: "Paylaşımlar", description: "Haluk Bayraktar'ın X, NSosyal ve LinkedIn paylaşımları, yıllara ve konulara göre." };

const ADET = 20;

export default function Page() {
  const T = tweetsYeni();
  const devam = T[ADET];
  return (
    <>
      <SayfaBas baslik="Paylaşımlar" gorsel="/images/kapak/paylasimlar.jpg" giris={`Teknolojiye, gençlere ve hayata dair notlar. 2010'dan bugüne ${tweets().length.toLocaleString("tr")} paylaşım.`} />
      <div className="wrap blog">
        <section className="blog-akis">
          {T.slice(0, ADET).map((p) => <BlogYazisi key={p.id} p={p} />)}
          {devam && <p className="blog-devam"><a className="btn" href={`/paylasimlar/${devam.year}/#p${devam.id}`}>Daha eski paylaşımlar</a></p>}
        </section>
        <BlogYan />
      </div>
      <GorselDuzelt />
      <DevamiAc />
    </>
  );
}

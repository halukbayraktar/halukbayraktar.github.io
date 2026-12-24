import { SayfaBas } from "@/components/Bits";
import { etiketGruplari } from "@/lib/etiket";

export const metadata = { title: "Etiketler · Paylaşımlar", description: "Haluk Bayraktar'ın paylaşımları: ürünler, ülkeler, etkinlikler ve konulara göre etiketler." };

export default function Page() {
  return (
    <>
      <SayfaBas geri={["/paylasimlar/", "Paylaşımlar"]} baslik="Etiketler" giris="Bir etikete dokunun, o konudaki bütün paylaşımlar alt alta gelsin." />
      <div className="wrap etiket-dizin">
        {etiketGruplari().map((g) => (
          <section key={g.grup}>
            <h2>{g.grup}</h2>
            <div>{g.etiketler.map((e) => <a key={e.slug} href={`/paylasimlar/etiket/${e.slug}/`}>{e.ad}<span>{e.liste.length}</span></a>)}</div>
          </section>
        ))}
      </div>
    </>
  );
}

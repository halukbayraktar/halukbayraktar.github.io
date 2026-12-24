import { GorselDuzelt, KonuMenu, Paylasim, SayfaBas } from "@/components/Bits";
import { konular, tweets } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() { return konular().map((k) => ({ slug: k.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: konular().find((k) => k.slug === slug)?.ad };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const k = konular().find((x) => x.slug === slug)!;
  const L = tweets().filter((t) => t.konu === slug);
  const parcalar: { yil: number; l: typeof L }[] = [];
  L.forEach((p) => { const s = parcalar[parcalar.length - 1]; if (s && s.yil === p.year) s.l.push(p); else parcalar.push({ yil: p.year, l: [p] }); });
  return (
    <>
      <SayfaBas geri={["/paylasimlar/", "Paylaşımlar"]} ust="Konu" baslik={k.ad} giris={`${L.length} paylaşım`} />
      <div className="wrap arsiv">
        <KonuMenu aktif={slug} />
        <section className="liste">
          {parcalar.map((s) => (
            <div key={s.yil}>
              <div className="yil-ayrac">{s.yil}</div>
              {s.l.map((p) => <Paylasim key={p.id} p={p} />)}
            </div>
          ))}
        </section>
      </div>
      <GorselDuzelt />
    </>
  );
}

import { GorselDuzelt, KonuMenu, Paylasim, SayfaBas } from "@/components/Bits";
import { tweetsYeni, yillar } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() { return yillar().map((y) => ({ yil: String(y) })); }
export async function generateMetadata({ params }: { params: Promise<{ yil: string }> }) {
  const { yil } = await params;
  return { title: `Paylaşımlar · ${yil}` };
}

export default async function Page({ params }: { params: Promise<{ yil: string }> }) {
  const { yil } = await params;
  const L = tweetsYeni().filter((t) => String(t.year) === yil);
  return (
    <>
      <SayfaBas geri={["/paylasimlar/", "Paylaşımlar"]} baslik={yil} giris={`${L.length} paylaşım`} />
      <div className="wrap">
        <nav className="yil-nav" aria-label="Yıllar">
          {yillar().map((y) => <a key={y} href={`/paylasimlar/${y}/`} className={String(y) === yil ? "on" : undefined}>{y}</a>)}
        </nav>
      </div>
      <div className="wrap arsiv">
        <KonuMenu aktif="" />
        <section className="liste">{L.map((p) => <Paylasim key={p.id} p={p} />)}</section>
      </div>
      <GorselDuzelt />
    </>
  );
}

import { GorselDuzelt, SayfaBas } from "@/components/Bits";
import { BlogYan, BlogYazisi } from "@/components/Blog";
import DevamiAc from "@/components/DevamiAc";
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
  const onceki = yillar().find((y) => y < Number(yil));
  return (
    <>
      <SayfaBas geri={["/paylasimlar/", "Paylaşımlar"]} baslik={yil} giris={`${L.length} paylaşım`} />
      <div className="wrap blog">
        <section className="blog-akis arsiv-akis">
          {L.map((p) => <BlogYazisi key={p.id} p={p} />)}
          {onceki && <p className="blog-devam"><a className="btn" href={`/paylasimlar/${onceki}/`}>{onceki} paylaşımları</a></p>}
        </section>
        <BlogYan yil={Number(yil)} />
      </div>
      <GorselDuzelt />
      <DevamiAc />
    </>
  );
}

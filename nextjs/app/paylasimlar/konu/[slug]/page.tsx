import { GorselDuzelt, SayfaBas } from "@/components/Bits";
import { BlogYan, BlogYazisi } from "@/components/Blog";
import { konular, tweetsYeni } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() { return konular().map((k) => ({ slug: k.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: konular().find((k) => k.slug === slug)?.ad };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const k = konular().find((x) => x.slug === slug)!;
  const L = tweetsYeni().filter((t) => t.konu === slug);
  const parcalar: { yil: number; l: typeof L }[] = [];
  L.forEach((p) => { const s = parcalar[parcalar.length - 1]; if (s && s.yil === p.year) s.l.push(p); else parcalar.push({ yil: p.year, l: [p] }); });
  return (
    <>
      <SayfaBas geri={["/paylasimlar/", "Paylaşımlar"]} ust="Konu" baslik={k.ad} giris={`${L.length} paylaşım`} />
      <div className="wrap blog">
        <section className="blog-akis">
          {parcalar.map((s) => (
            <div key={s.yil}>
              <div className="yil-ayrac">{s.yil}</div>
              {s.l.map((p) => <BlogYazisi key={p.id} p={p} />)}
            </div>
          ))}
        </section>
        <BlogYan konu={slug} />
      </div>
      <GorselDuzelt />
    </>
  );
}

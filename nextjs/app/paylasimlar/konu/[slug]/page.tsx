import { GorselDuzelt, SayfaBas } from "@/components/Bits";
import { BlogYan, YilliAkis } from "@/components/Blog";
import DevamiAc from "@/components/DevamiAc";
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
  return (
    <>
      <SayfaBas geri={["/paylasimlar/", "Paylaşımlar"]} ust="Konu" baslik={k.ad} giris={`${L.length} paylaşım`} />
      <div className="wrap blog">
        <YilliAkis liste={L} />
        <BlogYan konu={slug} />
      </div>
      <GorselDuzelt />
      <DevamiAc />
    </>
  );
}

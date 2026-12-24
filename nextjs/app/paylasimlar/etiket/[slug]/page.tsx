import { GorselDuzelt, SayfaBas } from "@/components/Bits";
import { BlogYan, YilliAkis } from "@/components/Blog";
import DevamiAc from "@/components/DevamiAc";
import { etiketler } from "@/lib/etiket";

export const dynamicParams = false;
export function generateStaticParams() { return etiketler().map((e) => ({ slug: e.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: `${etiketler().find((e) => e.slug === slug)?.ad} · Paylaşımlar` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = etiketler().find((x) => x.slug === slug)!;
  return (
    <>
      <SayfaBas geri={["/paylasimlar/etiketler/", "Tüm etiketler"]} ust={e.grup} baslik={e.ad} giris={`${e.liste.length} paylaşım`} />
      <div className="wrap blog">
        <YilliAkis liste={e.liste} />
        <BlogYan etiket={slug} />
      </div>
      <GorselDuzelt />
      <DevamiAc />
    </>
  );
}

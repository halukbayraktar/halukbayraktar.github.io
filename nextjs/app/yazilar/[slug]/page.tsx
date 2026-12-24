import { oku, yaziDosyalari } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() { return yaziDosyalari().map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta } = oku(`yazilar/${slug}.html`);
  return { title: String(meta.title || "").replace(/[“”"]/g, ""), description: meta.kaynak };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { meta, body } = oku(`yazilar/${slug}.html`);
  const kaynakAd = meta.kaynak_ad || (meta.kaynak_url ? String(meta.kaynak_url).replace("https://", "").split("/")[0] : "");
  return (
    <article className="yazi">
      <header className="yazi-bas">
        <div className="wrap okuma">
          <a className="geri" href="/makaleler/">← Fikirler ve notlar</a>
          <p className="ust">{meta.date_tr} · {meta.kaynak}</p>
          <h1>{meta.title}</h1>
        </div>
      </header>
      <div className="wrap okuma">
        <div className="govde" dangerouslySetInnerHTML={{ __html: body }} />
        {meta.kaynak_url && (
          <p className="kaynak-link">Yayının aslı: <a href={meta.kaynak_url} target="_blank" rel="noopener">{kaynakAd}</a>
            {meta.kaynak2_url && <> · <a href={meta.kaynak2_url} target="_blank" rel="noopener">{meta.kaynak2_ad}</a></>}</p>
        )}
        <a className="btn cizgi" href="/makaleler/">← Tüm yazılar</a>
      </div>
    </article>
  );
}

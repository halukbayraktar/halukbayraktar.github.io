import { SayfaBas } from "@/components/Bits";
import { oku } from "@/lib/data";
import { liquid } from "@/lib/liquid";

/** Hikâyem sayfası: yanda bölüm dizini, ortada metin. Kaynak: hikayem/index.html ve en/story/index.html. */
export default function Hikaye({ dosya, en = false }: { dosya: string; en?: boolean }) {
  const { meta, body } = oku(dosya);
  const html = liquid(body);
  const bolumler = [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => [m[1], m[2].split(":")[0]]);
  return (
    <div lang={en ? "en" : undefined} className={en ? "notranslate" : undefined} translate={en ? "no" : undefined}>
      <SayfaBas baslik={meta.title} giris={meta.giris} gorsel="/images/halukprofil.jpg" dikey />
      <div className="wrap hikaye">
        <aside className="hikaye-dizin">
          <nav aria-label={en ? "Sections" : "Bölümler"}>
            {bolumler.map(([id, ad]) => <a key={id} href={`#${id}`}>{ad}</a>)}
          </nav>
          <a className="btn" href={en ? "/en/profile/" : "/ozgecmis/"} target="_blank" rel="noopener">{en ? "Résumé / PDF" : "Özgeçmiş / PDF"}</a>
          <div className="hikaye-dizin-ek">
            <a href="/madalyalar/">{en ? "Medals and honours" : "Madalya ve nişanlar"}</a>
            <a href={en ? "/spor-ve-doga/?lang=en" : "/spor-ve-doga/"}>{en ? "Sport and outdoors" : "Spor ve doğa"}</a>
          </div>
        </aside>
        <article className="govde" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}

import { blogYazi, dosyaVar } from "@/lib/blog";
import { etiketGruplari, tweetEtiketleri } from "@/lib/etiket";
import { konular, tarihYazi, tweets, yillar, type Tweet } from "@/lib/data";

const KAYNAK: Record<string, string> = { linkedin: "LinkedIn'de gör", nsosyal: "NSosyal'de gör" };

const YOUTUBE = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^"]*?&amp;)?v=|live\/|embed\/|shorts\/))([\w-]{11})/;

function Medya({ href, img, ad, yt = false, video = false }: { href: string; img: string; ad: string; yt?: boolean; video?: boolean }) {
  return (
    <a className={`by-kapak${yt ? " yt" : ""}`} href={href} target="_blank" rel="noopener" aria-label={ad}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt="" loading="lazy" data-sil="1" />
      {video && <span className="oynat" />}
    </a>
  );
}

/** Bir sosyal medya gönderisi: listede her biri aynı yükseklikte durur, "Devamı" ile yerinde açılır (bkz. DevamiAc). */
export function BlogYazisi({ p }: { p: Tweet }) {
  const { baslik, bloklar } = blogYazi(p);
  const konu = p.konu !== "genel" ? konular().find((k) => k.slug === p.konu) : undefined;
  const gorseller = (p.images || []).filter(dosyaVar);
  const etiketler = tweetEtiketleri(p.id);
  // Videolu gönderide videonun kapağı, yalnızca YouTube bağlantısı olanlarda YouTube kapağı gösterilir.
  const kapak = `/paylasimlar/img/${p.id}-kapak.jpg`;
  const videoVar = p.video && dosyaVar(kapak);
  const yt = !gorseller.length && !p.video ? p.html.match(YOUTUBE)?.[1] : undefined;
  const adet = gorseller.length + (videoVar || yt ? 1 : 0);
  const uzunluk = bloklar.flatMap((b) => b.satirlar).join(" ").replace(/<[^>]+>/g, "").length;
  const tekCumle = !baslik && !adet && bloklar.length <= 1 && uzunluk <= 130;
  return (
    <article className={`by${baslik ? "" : " basliksiz"}${adet ? " medyali" : ""}${tekCumle ? " tekcumle" : ""}`} id={`p${p.id}`}>
      <div className="by-sol">
        <div className="ust-satir">
          <time dateTime={p.date.slice(0, 10)}>{tarihYazi(p)}</time>
          {konu && <><i>|</i><a href={`/paylasimlar/konu/${konu.slug}/`}>{konu.ad}</a></>}
        </div>
        {baslik && <h2>{baslik}</h2>}
        <div className="by-metin">
          {bloklar.map((b, i) => b.tur === "ul"
            ? <ul key={i}>{b.satirlar.map((s, j) => <li key={j} dangerouslySetInnerHTML={{ __html: s }} />)}</ul>
            : <p key={i} dangerouslySetInnerHTML={{ __html: b.satirlar.join("<br>") }} />)}
        </div>
        {etiketler.length > 0 && (
          <p className="by-etiket">{etiketler.map((e) => <a key={e.slug} href={`/paylasimlar/etiket/${e.slug}/`}>{e.ad}</a>)}</p>
        )}
        <div className="by-alt">
          <button type="button" className="by-devam" aria-expanded="false" hidden>Devamı</button>
          <a className="kaynak" href={p.url} target="_blank" rel="noopener">{KAYNAK[p.kaynak || ""] || "X'te gör"} ↗</a>
        </div>
      </div>
      {adet > 0 && (
        <div className="by-medya">
          {videoVar && <Medya href={p.url} img={kapak} ad="Videoyu X'te izle" video />}
          {yt && <Medya href={`https://www.youtube.com/watch?v=${yt}`} img={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} ad="Videoyu YouTube'da izle" yt video />}
          {gorseller.map((g) => <Medya key={g} href={g} img={g} ad="Fotoğrafı büyük aç" />)}
          {adet > 1 && <span className="by-adet">{adet} görsel</span>}
        </div>
      )}
    </article>
  );
}

/** Gönderileri yıl başlıklarıyla alt alta dizer. */
export function YilliAkis({ liste }: { liste: Tweet[] }) {
  const yillar = [...new Set(liste.map((p) => p.year))];
  return (
    <section className="blog-akis arsiv-akis">
      {yillar.map((y) => (
        <div key={y}>
          <div className="yil-ayrac">{y}</div>
          {liste.filter((p) => p.year === y).map((p) => <BlogYazisi key={p.id} p={p} />)}
        </div>
      ))}
    </section>
  );
}

/** Konu, yıl ve etiket dizini. */
export function BlogYan({ konu, yil, etiket }: { konu?: string; yil?: number; etiket?: string }) {
  const T = tweets();
  return (
    <aside className="blog-yan">
      <nav className="konular" aria-label="Konular">
        <h2>Konular</h2>
        <a href="/paylasimlar/" className={!konu && !yil && !etiket ? "on" : undefined}>Tümü<span>{T.length}</span></a>
        {konular().filter((k) => k.sayi > 0).map((k) => (
          <a key={k.slug} href={`/paylasimlar/konu/${k.slug}/`} className={konu === k.slug ? "on" : undefined}>{k.ad}<span>{k.sayi}</span></a>
        ))}
      </nav>
      <div className="yan-etiket">
        {etiketGruplari().map((g) => (
          <details key={g.grup} open={g.etiketler.some((e) => e.slug === etiket)}>
            <summary>{g.grup}</summary>
            <div>{g.etiketler.map((e) => (
              <a key={e.slug} href={`/paylasimlar/etiket/${e.slug}/`} className={e.slug === etiket ? "on" : undefined}>{e.ad}<span>{e.liste.length}</span></a>
            ))}</div>
          </details>
        ))}
      </div>
      <a className="tum-etiket" href="/paylasimlar/etiketler/">Tüm etiketler</a>
      <nav className="konular blog-yillar" aria-label="Yıllar">
        <h2>Yıllar</h2>
        {yillar().map((y) => <a key={y} href={`/paylasimlar/${y}/`} className={yil === y ? "on" : undefined}>{y}</a>)}
      </nav>
    </aside>
  );
}

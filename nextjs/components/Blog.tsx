import { blogYazi } from "@/lib/blog";
import { konular, tarihYazi, tweets, VIDEO_URL, yillar, type Tweet } from "@/lib/data";

const KAYNAK: Record<string, string> = { linkedin: "LinkedIn'de gör", nsosyal: "NSosyal'de gör" };

/** Bir sosyal medya gönderisini blog yazısı olarak gösterir. */
export function BlogYazisi({ p }: { p: Tweet }) {
  const { baslik, bloklar } = blogYazi(p);
  const konu = p.konu !== "genel" ? konular().find((k) => k.slug === p.konu) : undefined;
  const gorseller = p.images || [];
  return (
    <article className={`by${baslik ? "" : " basliksiz"}`} id={`p${p.id}`}>
      <div className="ust-satir">
        <time dateTime={p.date.slice(0, 10)}>{tarihYazi(p)}</time>
        {konu && <><i>|</i><a href={`/paylasimlar/konu/${konu.slug}/`}>{konu.ad}</a></>}
      </div>
      {baslik && <h2>{baslik}</h2>}
      {gorseller.length > 0 && (
        <div className={`by-gorsel n${Math.min(gorseller.length, 4)}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {gorseller.map((g) => <img key={g} src={g} alt="" loading="lazy" data-sil="1" />)}
        </div>
      )}
      {p.video && (
        <div className="by-video" style={{ display: "none" }}>
          <img src={`${VIDEO_URL}tw/${p.id}.jpg`} alt="" hidden data-goster="1" />
          <video controls playsInline preload="none" poster={`${VIDEO_URL}tw/${p.id}.jpg`} src={`${VIDEO_URL}tw/${p.id}.mp4`} />
        </div>
      )}
      <div className="by-metin">
        {bloklar.map((b, i) => b.tur === "ul"
          ? <ul key={i}>{b.satirlar.map((s, j) => <li key={j} dangerouslySetInnerHTML={{ __html: s }} />)}</ul>
          : <p key={i} dangerouslySetInnerHTML={{ __html: b.satirlar.join("<br>") }} />)}
      </div>
      <a className="kaynak" href={p.url} target="_blank" rel="noopener">{KAYNAK[p.kaynak || ""] || "X'te gör"} ↗</a>
    </article>
  );
}

/** Konu ve yıl dizini. */
export function BlogYan({ konu, yil }: { konu?: string; yil?: number }) {
  const T = tweets();
  return (
    <aside className="blog-yan">
      <nav className="konular" aria-label="Konular">
        <h2>Konular</h2>
        <a href="/paylasimlar/" className={!konu && !yil ? "on" : undefined}>Tümü<span>{T.length}</span></a>
        {konular().filter((k) => k.sayi > 0).map((k) => (
          <a key={k.slug} href={`/paylasimlar/konu/${k.slug}/`} className={konu === k.slug ? "on" : undefined}>{k.ad}<span>{k.sayi}</span></a>
        ))}
      </nav>
      <nav className="konular blog-yillar" aria-label="Yıllar">
        <h2>Yıllar</h2>
        {yillar().map((y) => <a key={y} href={`/paylasimlar/${y}/`} className={yil === y ? "on" : undefined}>{y}</a>)}
      </nav>
    </aside>
  );
}

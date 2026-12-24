import { AYLAR, konular, tweets, tweetHtml, VIDEO_URL, tarihTr, izlenme, type Tweet, type Yazi, type Video } from "@/lib/data";

export function Baslik({ ust, baslik, href, linkYazi, h1 = false }: { ust?: string; baslik: string; href?: string; linkYazi?: string; h1?: boolean }) {
  const H = h1 ? "h1" : "h2";
  return (
    <div className="bolum-bas">
      <div>
        {ust && <p className="ust">{ust}</p>}
        <H>{href && !linkYazi ? <a href={href}>{baslik}</a> : baslik}</H>
      </div>
      {href && linkYazi && <a className="tumu" href={href}>{linkYazi} <span aria-hidden="true">→</span></a>}
    </div>
  );
}

export function SayfaBas({ ust, baslik, giris, geri, gorsel }: { ust?: string; baslik: string; giris?: React.ReactNode; geri?: [string, string]; gorsel?: string }) {
  return (
    <header className={`sayfa-kapak sayfa-bas${gorsel ? " fotolu" : ""}`}>
      <div className="sk-metin">
        {geri && <a className="geri" href={geri[0]}>← {geri[1]}</a>}
        {ust && <p className="sk-ust">{ust}</p>}
        <h1>{baslik}</h1>
        <span className="altin-cizgi" />
        {giris && <p className={`kh-slogan${typeof giris !== "string" || giris.length > 70 ? " uzun" : ""}`}>{giris}</p>}
      </div>
      {gorsel && (
        <div className="sk-foto" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={gorsel} alt="" />
        </div>
      )}
    </header>
  );
}

function tarih(p: { date: string; year: number; gun_yok?: boolean }) {
  const ay = AYLAR[parseInt(p.date.slice(5, 7), 10)];
  return `${p.gun_yok ? "" : parseInt(p.date.slice(8, 10), 10) + " "}${ay} ${p.year}`;
}

export function Paylasim({ p, kisa = false }: { p: Tweet | Yazi; kisa?: boolean }) {
  const t = p as Tweet & Yazi;
  const tw = t.type === "paylasim";
  const gorseller = t.images || [];
  return (
    <article className={`kart-satir${tw ? " tw" : " yazi-oge"}`}>
      <time className="tarih" dateTime={t.date.slice(0, 10)}>{tarih(t)}</time>
      <div className="icerik">
        {t.title ? (
          <>
            {t.tur && <div className="etiket">{t.tur}</div>}
            <h3><a href={t.url} target="_blank" rel="noopener">{t.title}</a></h3>
            {t.summary && <p>{t.summary}</p>}
            {t.ek_url && <a className="kaynak" href={t.ek_url} target="_blank" rel="noopener">{t.ek_ad} ↗</a>}
          </>
        ) : (
          <div className={`txt${kisa ? " kisa" : ""}`} dangerouslySetInnerHTML={{ __html: tweetHtml(t.html) }} />
        )}
        {gorseller.length > 0 && (
          <div className={`imgs n${gorseller.length}`}>
            {gorseller.slice(0, kisa ? 2 : 99).map((g) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={g} src={g} alt="" loading="lazy" data-sil="1" />
            ))}
          </div>
        )}
        {t.video && (
          <div className="tw-vid" data-gizli="1" style={{ display: "none" }}>
            <img src={`${VIDEO_URL}tw/${t.id}.jpg`} alt="" hidden data-goster="1" />
            <video controls playsInline preload="none" poster={`${VIDEO_URL}tw/${t.id}.jpg`} src={`${VIDEO_URL}tw/${t.id}.mp4`} />
          </div>
        )}
        {tw && (
          <a className="kaynak" href={t.url} target="_blank" rel="noopener">
            {t.kaynak === "linkedin" ? "LinkedIn'de gör" : t.kaynak === "nsosyal" ? "NSosyal'de gör" : "X'te gör"} ↗
          </a>
        )}
      </div>
    </article>
  );
}

/** Yüklenemeyen tweet görsellerini kaldırır, videoları kapak yüklenince gösterir. */
export function GorselDuzelt() {
  const js = `(function(){document.querySelectorAll('img[data-sil]').forEach(function(i){function s(){i.remove();}if(i.complete&&i.naturalWidth===0)s();else i.addEventListener('error',s);});
document.querySelectorAll('img[data-goster]').forEach(function(i){function g(){i.parentNode.style.display='';}if(i.complete&&i.naturalWidth>0)g();else i.addEventListener('load',g);});})();`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}

export function KonuMenu({ aktif }: { aktif: string }) {
  return (
    <aside className="konular">
      <h2>Konular</h2>
      <a href="/paylasimlar/" className={aktif === "hepsi" ? "on" : undefined}>Tümü<span>{tweets().length}</span></a>
      {konular().filter((k) => k.sayi > 0).map((k) => (
        <a key={k.slug} href={`/paylasimlar/konu/${k.slug}/`} className={aktif === k.slug ? "on" : undefined}>{k.ad}<span>{k.sayi}</span></a>
      ))}
    </aside>
  );
}

export function videoBilgi(v: Video, ana = false) {
  const url = v.mp4 ? `${VIDEO_URL}${v.mp4}.mp4` : `https://www.youtube.com/watch?v=${v.id}`;
  const img = v.mp4 ? `/gorsel-yayinlar/poster/${v.mp4}.jpg` : `https://i.ytimg.com/vi/${v.id}/${ana ? "maxresdefault" : "hqdefault"}.jpg`;
  return { url, img, tarih: tarihTr(v.tarih, v.gun_yok), iz: izlenme(v.izlenme) };
}

export function vKartlar(liste: Video[], ilkAna = true) {
  return liste.map((v, i) => {
    const b = videoBilgi(v, ilkAna && i === 0);
    return {
      url: b.url, img: b.img, mp4: !!v.mp4, tur: v.tur, tarih: b.tarih, baslik: v.baslik,
      ozet: v.ozet, iz: b.iz || undefined, sure: v.sure, konu: v.konu || [], youtube: !!v.id,
    };
  });
}

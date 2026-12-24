import { VIDEO_URL, tarihTr, izlenme, type Video } from "@/lib/data";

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

/** Yüklenemeyen tweet görsellerini kaldırır, videoları kapak yüklenince gösterir. */
export function GorselDuzelt() {
  const js = `(function(){document.querySelectorAll('img[data-sil]').forEach(function(i){function s(){i.remove();}if(i.complete&&i.naturalWidth===0)s();else i.addEventListener('error',s);});
document.querySelectorAll('img[data-goster]').forEach(function(i){function g(){i.parentNode.style.display='';}if(i.complete&&i.naturalWidth>0)g();else i.addEventListener('load',g);});})();`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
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

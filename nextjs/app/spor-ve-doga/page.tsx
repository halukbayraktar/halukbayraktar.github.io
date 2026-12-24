import { SayfaBas } from "@/components/Bits";
import { spor, tarihTr, type SporYili } from "@/lib/data";

export const metadata = { title: "Spor ve doğa", description: "Haluk Bayraktar'ın yıl yıl spor ve doğa etkinlikleri: koşu, açık su yüzme, triatlon ve patika yarışları." };

const sayi = (n: number) => Math.round(n).toLocaleString("tr-TR");

function Toplam({ t }: { t: SporYili["toplam"] }) {
  const satirlar: [string, string, string][] = [
    ["Koşu", `${sayi(t.kosu)} km`, `${t.kosu_sayi} koşu`],
    ["Yüzme", `${sayi(t.yuzme)} km`, `${t.yuzme_sayi} yüzme`],
    ["Bisiklet", `${sayi(t.bisiklet)} km`, `${t.bisiklet_sayi} sürüş`],
    ["Kuvvet ve kardiyo", `${t.kuvvet_sayi} seans`, ""],
    ["Toplam", `${sayi(t.saat)} saat`, `${t.gun} gün`],
  ];
  return (
    <dl className="spor-toplam">
      {satirlar.map(([ad, deger, ek]) => (
        <div key={ad}><dt>{ad}</dt><dd>{deger}{ek && <small>{ek}</small>}</dd></div>
      ))}
    </dl>
  );
}

export default function Page() {
  const Y = spor();
  const topla = (k: keyof SporYili["toplam"]) => Y.reduce((a, y) => a + y.toplam[k], 0);
  const yaris = Y.reduce((a, y) => a + y.etkinlikler.length, 0);
  const ozet: [string, string][] = [
    [`${sayi(topla("kosu"))} km`, "koşu"], [`${sayi(topla("yuzme"))} km`, "yüzme"],
    [`${sayi(topla("bisiklet"))} km`, "bisiklet"], [String(yaris), "yarış ve geçiş"],
  ];
  return (
    <>
      <SayfaBas geri={["/ozgecmis/", "Hikâyem"]} baslik="Spor ve doğa" gorsel="/paylasimlar/img/1962080855146234075-Gzq2CpQW4AAQYNP.jpg"
        giris="Koşu, açık su, bisiklet ve patika. Denizde, ormanda ve dağda geçen yılların kısa özeti." />
      <div className="wrap spor">
        <section className="spor-ozet" aria-label={`${Y[Y.length - 1].yil}–${Y[0].yil} toplamı`}>
          <p className="ust">{Y[Y.length - 1].yil}–{Y[0].yil}</p>
          {ozet.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}
          <nav aria-label="Yıllar">{Y.map((y) => <a key={y.yil} href={`#y${y.yil}`}>{y.yil}</a>)}</nav>
        </section>
        {Y.map((y) => (
          <section className="spor-yil" id={`y${y.yil}`} key={y.yil}>
            <div className="spor-yan">
              <p className="spor-no">{y.yil}</p>
              <Toplam t={y.toplam} />
              {y.not && <p className="not">{y.not}</p>}
            </div>
            <div>
              <h2>{y.baslik}</h2>
              <p className="spor-giris">{y.ozet}</p>
              {y.etkinlikler.map((e) => (
                <article className="spor-et" key={e.paylasim}>
                  <a className="se-foto" href={`/paylasimlar/${y.yil}/#p${e.paylasim}`} tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={e.foto} alt="" loading="lazy" style={e.konum ? { objectPosition: e.konum } : undefined} />
                  </a>
                  <div>
                    <div className="ust-satir"><time dateTime={e.tarih}>{tarihTr(e.tarih)}</time><i>|</i><em>{e.tur}</em></div>
                    <h3><a href={`/paylasimlar/${y.yil}/#p${e.paylasim}`}>{e.ad}</a></h3>
                    <p className="se-yer">{e.yer}</p>
                    {e.metin && <p>{e.metin}</p>}
                    <ul className="se-sonuc">
                      {e.sonuc.map(([m, s]) => <li key={m}>{m}{s && <b>{s}</b>}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        <p className="not spor-kaynak">Yıllık toplamlar Garmin saat kayıtlarından, yarış dereceleri paylaşımlardan alınmıştır.</p>
      </div>
    </>
  );
}

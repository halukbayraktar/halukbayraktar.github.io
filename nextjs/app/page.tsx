import { Paylasim, GorselDuzelt, vKartlar } from "@/components/Bits";
import VideoGaleri from "@/components/VideoGaleri";
import { konular, madalyalar, tweetsYeni, videolar, yazilar } from "@/lib/data";

export default function Home() {
  const M = madalyalar().map((m, i) => ({ ...m, i: i + 1 })).filter((m) => m.foto?.length).slice(0, 7);
  return (
    <>
      <div className="wrap">
      <section className="hero">
          <div className="hero-metin">
            <p className="ust">Bir atölyeden gökyüzüne</p>
            <h1>Teknoloji, <em>havacılık</em>, hayal, emek ve tutku.</h1>
            <p>Çocukluğum babamın atölyesinde, torna tezgâhlarının ve gece yarısına uzanan çizimlerin arasında geçti. Ondan çok şey öğrendim. Asıl mesele zafer değil, seferde olmaktır. Yaptığın işin hakkını vereceksin; kalite detaylardadır, en basit görünen işi bile özenle yapacaksın, çünkü siperde yapılan bir hata savaşın sonuna kadar seninle gelir. Prensiplerinden asla taviz vermeyecek, maddiyatı değil hakkı ve hakikati önceleyeceksin.</p>
            <p>2004&apos;ten beri Baykar&apos;da kardeşlerim ve genç mühendis arkadaşlarımla gökyüzüne yeni şeyler göndermeye çalışıyoruz. <strong>En büyük mutluluğum ise TEKNOFEST&apos;te bir uçağa dokunup gözleri parlayan çocukları görmek.</strong></p>
            <p className="hero-link"><a href="/ozgecmis/">Özgeçmiş</a><a href="/en/profile/" lang="en" translate="no" className="notranslate">English profile</a></p>
          </div>
          <figure className="hero-foto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/halukprofil.jpg" alt="Haluk Bayraktar" width={520} height={650} />
          </figure>
      </section>
      </div>

      <div className="wrap">
        <section className="sec">
          <h2><a href="/paylasimlar/">Paylaşımlar</a></h2>
          <div>
            <div className="liste">
              {tweetsYeni().slice(0, 2).map((p) => <Paylasim key={p.id} p={p} kisa />)}
            </div>
            <nav className="konu-satir" aria-label="Paylaşım konuları">
              {konular().filter((k) => k.sayi > 0).map((k) => (
                <a key={k.slug} href={`/paylasimlar/konu/${k.slug}/`}>{k.ad}</a>
              ))}
            </nav>
            <a className="more" href="/paylasimlar/">Tüm paylaşımlar →</a>
            <GorselDuzelt />
          </div>
        </section>

        <section className="sec">
          <h2><a href="/gorsel-yayinlar/">Görsel Yayınlar</a></h2>
          <div>
            <VideoGaleri videolar={vKartlar(videolar().slice(0, 3), false)} anaVar={false} kisa />
            <a className="more" href="/gorsel-yayinlar/">Tüm görsel yayınlar →</a>
          </div>
        </section>

        <section className="sec">
          <h2><a href="/makaleler/">Makaleler</a></h2>
          <div>
            <div className="liste">
              {yazilar().slice(0, 2).map((p) => <Paylasim key={p.url} p={p} />)}
            </div>
            <a className="more" href="/makaleler/">Tüm makaleler →</a>
          </div>
        </section>

        <section className="sec">
          <h2><a href="/madalyalar/">Madalya ve Nişanlar</a></h2>
          <div>
            <div className="madalya-sira">
              {M.map((m) => (
                <a key={m.i} href={`/madalyalar/#m${m.i}`} title={`${m.ad} · ${m.ulke}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/madalyalar/img/${m.foto![0]}`} alt={m.ad} loading="lazy" />
                  <span>{m.ulke}</span>
                </a>
              ))}
            </div>
            <a className="more" href="/madalyalar/">Tüm madalyalar ve açıklamaları →</a>
          </div>
        </section>
      </div>
    </>
  );
}

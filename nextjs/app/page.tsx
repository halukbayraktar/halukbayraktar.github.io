import { Baslik, Paylasim, GorselDuzelt, vKartlar } from "@/components/Bits";
import VideoGaleri from "@/components/VideoGaleri";
import { konular, madalyalar, tweetsYeni, videolar, yazilar } from "@/lib/data";

export default function Home() {
  const M = madalyalar().map((m, i) => ({ ...m, i: i + 1 })).filter((m) => m.foto?.length).slice(0, 7);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-ic">
          <div className="hero-metin">
            <p className="ust">Bir atölyeden gökyüzüne</p>
            <h1>Teknoloji, <em>havacılık</em>, hayal, emek ve tutku.</h1>
            <p>Çocukluğum babamın atölyesinde, torna tezgâhlarının ve gece yarısına uzanan çizimlerin arasında geçti. Ondan çok şey öğrendim. Asıl mesele zafer değil, seferde olmaktır. Yaptığın işin hakkını vereceksin; kalite detaylardadır, en basit görünen işi bile özenle yapacaksın, çünkü siperde yapılan bir hata savaşın sonuna kadar seninle gelir. Prensiplerinden asla taviz vermeyecek, maddiyatı değil hakkı ve hakikati önceleyeceksin.</p>
            <p>2004&apos;ten beri Baykar&apos;da kardeşlerim ve genç mühendis arkadaşlarımla gökyüzüne yeni şeyler göndermeye çalışıyoruz. <strong>En büyük mutluluğum ise TEKNOFEST&apos;te bir uçağa dokunup gözleri parlayan çocukları görmek.</strong></p>
            <div className="hero-dugmeler">
              <a className="btn" href="/ozgecmis/">Özgeçmiş</a>
              <a className="btn cizgi notranslate" href="/en/profile/" lang="en" translate="no">English profile</a>
            </div>
          </div>
          <figure className="hero-foto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/halukprofil.jpg" alt="Haluk Bayraktar" width={520} height={650} />
          </figure>
        </div>
      </section>

      <section className="bolum">
        <div className="wrap">
          <Baslik ust="X · NSosyal · LinkedIn" baslik="Paylaşımlar" href="/paylasimlar/" linkYazi="Tüm paylaşımlar" />
          <div className="ikili">
            {tweetsYeni().slice(0, 2).map((p) => <Paylasim key={p.id} p={p} kisa />)}
          </div>
          <nav className="cipler cipler-link" aria-label="Paylaşım konuları">
            {konular().filter((k) => k.sayi > 0).map((k) => (
              <a key={k.slug} href={`/paylasimlar/konu/${k.slug}/`}>{k.ad} <span>{k.sayi}</span></a>
            ))}
          </nav>
          <GorselDuzelt />
        </div>
      </section>

      <section className="bolum acik">
        <div className="wrap">
          <Baslik ust="Belgesel · röportaj · konuşma" baslik="Görsel Yayınlar" href="/gorsel-yayinlar/" linkYazi="Tüm görsel yayınlar" />
          <VideoGaleri videolar={vKartlar(videolar().slice(0, 3), false)} anaVar={false} kisa />
        </div>
      </section>

      <section className="bolum">
        <div className="wrap">
          <Baslik ust="Makale · röportaj · kitap bölümü" baslik="Makaleler" href="/makaleler/" linkYazi="Tüm makaleler" />
          <div className="liste">
            {yazilar().slice(0, 2).map((p) => <Paylasim key={p.url} p={p} />)}
          </div>
        </div>
      </section>

      <section className="bolum acik">
        <div className="wrap">
          <Baslik ust="Devlet nişanları" baslik="Madalya ve Nişanlar" href="/madalyalar/" linkYazi="Tüm madalyalar ve açıklamaları" />
          <div className="madalya-sira">
            {M.map((m) => (
              <a key={m.i} href={`/madalyalar/#m${m.i}`} title={`${m.ad} · ${m.ulke}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/madalyalar/img/${m.foto![0]}`} alt={m.ad} loading="lazy" />
                <span>{m.ulke}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

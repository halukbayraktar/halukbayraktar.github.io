import FikirListe from "@/components/FikirListe";
import { tarihYazi, yazilar } from "@/lib/data";

export const metadata = { title: "Fikirler ve notlar", description: "Haluk Bayraktar'ın makaleleri, röportajları ve notları" };

export default function Page() {
  const Y = yazilar();
  const kategoriler = [...new Set(Y.map((p) => p.kategori).filter(Boolean))] as string[];
  return (
    <>
      <header className="sayfa-kapak">
        <div className="sk-metin">
          <h1>Fikirler ve notlar</h1>
          <span className="altin-cizgi" />
          <p className="kh-slogan">Teknoloji, savunma, gençler, ekonomi ve hayata dair yazılar.</p>
        </div>
        <div className="sk-foto" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bss10.jpg" alt="" />
        </div>
      </header>
      <div className="wrap genis">
        <FikirListe kategoriler={kategoriler} liste={Y.map((p) => ({ url: p.url, title: p.title, summary: p.summary, kategori: p.kategori, gorsel: p.gorsel, tarih: tarihYazi(p), tur: p.tur, ek_ad: p.ek_ad, ek_url: p.ek_url }))} />
      </div>
    </>
  );
}

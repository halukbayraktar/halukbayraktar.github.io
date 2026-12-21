import { Kapak, OzBas } from "@/components/Ozdemir";
import { include } from "@/lib/data";

export const metadata = { title: "Önsöz · Özdemir Bayraktar", description: "Özdemir Bayraktar · Bu Dünyadan Bir Akıncı Geçti kitabının önsözü, kitap ve belgesel." };

export default function Page() {
  return (
    <section className="bolum">
      <div className="wrap kitap">
        <div className="kapak-yapiskan"><Kapak />
          <a className="belgesel" href="https://www.youtube.com/watch?v=pwqI5OOc5EA" target="_blank" rel="noopener">
            <span className="th">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://i.ytimg.com/vi/pwqI5OOc5EA/hqdefault.jpg" alt="" loading="lazy" /><i className="oynat" aria-hidden="true" /><em>1:30:12</em>
            </span>
            <span className="etiket">Belgesel · YouTube</span>
            <b>Bu Dünyadan Bir Akıncı Geçti</b>
            <small>Özdemir Bayraktar&apos;ın (1949–2021) hayatını anlatan belgesel. YouTube&apos;da 1,9 milyon görüntüleme.</small>
          </a>
        </div>
        <div className="onsoz">
          <a className="geri" href="/ozdemir-bayraktar/">← Özdemir Bayraktar</a>
          <OzBas alt="Bu Dünyadan Bir Akıncı Geçti" />
          <h2 className="b-baslik">Önsöz</h2>
          <p className="baslik-alt">Bir Akıncı&apos;nın İzinde…</p>
          <div className="govde" dangerouslySetInnerHTML={{ __html: include("ozdemir-onsoz.html") }} />
          <p className="imza">Bayraktar Ailesi</p>
        </div>
      </div>
    </section>
  );
}

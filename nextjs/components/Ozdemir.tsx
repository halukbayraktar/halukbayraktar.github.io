import { galeri } from "@/lib/data";
import type { GOge } from "./Galeri";

const D = "/ozdemir-bayraktar/galeri/";

export function galeriListesi(): GOge[] {
  return galeri().map((g) => {
    const video = !!g.video;
    const href = video ? (g.video!.includes("://") ? g.video! : D + g.video) : D + g.dosya;
    const ad = [g.aciklama, g.yil].filter(Boolean).join(" · ");
    return { f: g.dosya, href, kucuk: g.kapak || `${D}k/${g.dosya}`, video, ad, aciklama: g.aciklama };
  });
}

export function Kapak() {
  return (
    <div className="kapak">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ozdemir-bayraktar/kapak-tr.jpg" alt="Özdemir Bayraktar · Bu Dünyadan Bir Akıncı Geçti kitap kapağı" />
      <div className="indir">
        <a className="btn" href="https://www.dropbox.com/scl/fi/2p6dhgkm1spk3kdq8iyou/OZDEMIR_BAYRAKTAR_DIJITAL_CIFT.pdf?rlkey=kvwsbnp2wtlyz953v2dlomcql&dl=0">Kitabı indir · Türkçe (PDF)</a>
        <a className="btn cizgi" href="https://www.dropbox.com/scl/fi/7jtup5a2u854t10rxp7yt/Ozdemir-Bayraktar-Kitap-Eng.pdf?rlkey=vw3othhp7lgbjr9z40be3hkq3&dl=0">Download the book · English (PDF)</a>
      </div>
    </div>
  );
}

export function OzBas({ alt }: { alt: string }) {
  return (
    <>
      <div className="tarih-ust">1 Şubat 1949 – 18 Ekim 2021</div>
      <h1>Özdemir Bayraktar</h1>
      <p className="alt-baslik">{alt}</p>
    </>
  );
}

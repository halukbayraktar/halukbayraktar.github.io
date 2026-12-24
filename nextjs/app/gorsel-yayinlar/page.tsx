import { SayfaBas, vKartlar } from "@/components/Bits";
import VideoGaleri from "@/components/VideoGaleri";
import { videoKonular, videolar } from "@/lib/data";

export const metadata = { title: "Görsel Yayınlar", description: "Haluk Bayraktar belgeseller, röportajlar ve konuşmalar" };

export default function Page() {
  const V = videolar();
  const K = videoKonular().map((k) => ({ ...k, n: V.filter((v) => (v.konu || []).includes(k.kod)).length }));
  return (
    <>
      <SayfaBas ust="Video arşivi" baslik="Konuşmalar ve belgeseller" giris="Belgeseller, röportajlar ve konuşmalar." gorsel="/images/kapak/videolar.jpg" />
      <div className="wrap" id="gorsel">
        <VideoGaleri videolar={vKartlar(V)} konular={K} filtre />
      </div>
    </>
  );
}

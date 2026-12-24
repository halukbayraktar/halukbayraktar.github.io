import { SayfaBas } from "@/components/Bits";
import IletisimFormu from "@/components/IletisimFormu";

export const metadata = { title: "Bana Ulaşın", description: "Haluk Bayraktar'a mesaj gönderin." };

export default function Page() {
  return (
    <>
      <SayfaBas ust="İletişim" baslik="Bana ulaşın" giris="Mesajınızı aşağıdaki formla iletebilirsiniz." gorsel="/images/kapak/iletisim.jpg" />
      <div className="wrap iletisim-duzen">
        <IletisimFormu />
        <aside className="iletisim-yan">
          <h2>Sosyal medya</h2>
          <a href="https://x.com/haluk" target="_blank" rel="noopener">X · @haluk ↗</a>
          <a href="https://nsosyal.com/halukbayraktar" target="_blank" rel="noopener">NSosyal · @halukbayraktar ↗</a>
          <a href="https://www.linkedin.com/in/halukbayraktar" target="_blank" rel="noopener">LinkedIn ↗</a>
        </aside>
      </div>
    </>
  );
}

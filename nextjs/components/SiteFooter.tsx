import { konular } from "@/lib/data";

export default function SiteFooter() {
  const yil = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap genis">
        <div className="alt-ust">
          <div className="alt-marka">
            <a className="marka" href="/"><span className="marka-ad">Haluk Bayraktar</span><span className="marka-alt">Haluk&apos;un Kamarası</span></a>
            <p>Teknoloji, havacılık, hayal, emek ve tutku.</p>
            <nav className="sosyal" aria-label="Sosyal medya">
              <a href="https://x.com/haluk" title="X (Twitter) · @haluk" aria-label="X" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.4l4.4 5.8L18.9 2zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20z" /></svg></a>
              <a href="https://nsosyal.com/halukbayraktar" title="NSosyal · @halukbayraktar" aria-label="NSosyal" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M5 3h4.2l5.6 9.6V3H19v18h-4.2L9.2 11.4V21H5z" /></svg></a>
              <a href="https://www.linkedin.com/in/halukbayraktar" title="LinkedIn" aria-label="LinkedIn" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" /></svg></a>
            </nav>
          </div>
          <nav className="alt-sutun" aria-label="Hikâyem">
            <h2>Hikâyem</h2>
            <a href="/hikayem/" className="hakkinda-link">Hikâyem</a>
            <a href="/ozgecmis/" className="ozgecmis-link">Özgeçmiş</a>
            <a href="/madalyalar/">Madalya ve nişanlar</a>
            <a href="/spor-ve-doga/">Spor ve doğa</a>
            <a href="/en/story/" lang="en" translate="no" className="notranslate">My story (English)</a>
            <a href="/en/profile/" lang="en" translate="no" className="notranslate">English profile</a>
          </nav>
          <nav className="alt-sutun" aria-label="Yazılar ve konuşmalar">
            <h2>Yazılar ve konuşmalar</h2>
            <a href="/makaleler/">Fikirler ve notlar</a>
            <a href="/gorsel-yayinlar/">Konuşmalar ve belgeseller</a>
            <a href="/paylasimlar/">Paylaşımlar</a>
            <a href="/paylasimlar/etiketler/">Paylaşım etiketleri</a>
          </nav>
          <nav className="alt-sutun" aria-label="Paylaşım konuları">
            <h2>Paylaşım konuları</h2>
            {konular().filter((k) => k.sayi > 0).map((k) => <a key={k.slug} href={`/paylasimlar/konu/${k.slug}/`}>{k.ad}</a>)}
          </nav>
          <nav className="alt-sutun" aria-label="Hafıza">
            <h2>Hafıza</h2>
            <a href="/ozdemir-bayraktar/">Özdemir Bayraktar</a>
            <a href="/ozdemir-bayraktar/hayati/">Hayatı</a>
            <a href="/ozdemir-bayraktar/onsoz/">Kitap ve önsöz</a>
            <a href="/ozdemir-bayraktar/#belgesel">Belgesel</a>
            <a href="/ozdemir-bayraktar/eserler/">Adını yaşatan eserler</a>
            <a href="/ozdemir-bayraktar/ani-defteri/">Anı Defteri</a>
          </nav>
          <nav className="alt-sutun" aria-label="İletişim">
            <h2>İletişim</h2>
            <a href="/iletisim/">Bana ulaşın</a>
            <a href="https://x.com/haluk" target="_blank" rel="noopener">X · @haluk</a>
            <a href="https://nsosyal.com/halukbayraktar" target="_blank" rel="noopener">NSosyal</a>
            <a href="https://www.linkedin.com/in/halukbayraktar" target="_blank" rel="noopener">LinkedIn</a>
          </nav>
        </div>
        <div className="alt-son">
          <span>© {yil} Haluk Bayraktar</span>
          <a href="#">Yukarı ↑</a>
        </div>
      </div>
    </footer>
  );
}

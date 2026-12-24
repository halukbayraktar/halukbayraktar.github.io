const NAV: [string, string, string][] = [
  ["/hikayem/", "Hikâyem", "/hikayem"],
  ["/makaleler/", "Fikirler", "/makaleler"],
  ["/gorsel-yayinlar/", "Videolar", "/gorsel-yayinlar"],
  ["/ozdemir-bayraktar/", "Hafıza", "/ozdemir-bayraktar"],
];
const MENU: [string, string][] = [
  ["/", "Ana sayfa"],
  ["/hikayem/", "Hikâyem"],
  ["/spor-ve-doga/", "Spor ve doğa"],
  ["/makaleler/", "Fikirler ve notlar"],
  ["/paylasimlar/", "Paylaşımlar"],
  ["/gorsel-yayinlar/", "Konuşmalar ve belgeseller"],
  ["/ozdemir-bayraktar/", "Hafıza · Özdemir Bayraktar"],
  ["/madalyalar/", "Madalya ve nişanlar"],
  ["/ozgecmis/", "Özgeçmiş"],
  ["/iletisim/", "Bana ulaşın"],
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="bar">
        <a className="marka" href="/" aria-label="Haluk Bayraktar, ana sayfa">
          <span className="marka-ad">Haluk Bayraktar</span>
          <span className="marka-alt">Haluk&apos;un Kamarası</span>
        </a>
        <nav className="site-nav" aria-label="Ana menü">
          {NAV.map(([href, ad, b]) => (
            <a key={href} href={href} data-bolum={b} className={b === "/hikayem" ? "hakkinda-link" : undefined}>{ad}</a>
          ))}
        </nav>
        <div className="bar-sag">
          <span className="dil notranslate" translate="no"><a href="?lang=tr" className="dil-tr on">TR</a><i>/</i><a href="?lang=en" className="dil-en" lang="en">EN</a></span>
          <button className="menu-btn" type="button" aria-label="Menü" aria-expanded="false"><span /><span /><span /></button>
        </div>
      </div>
      <div className="menu-panel">
        <nav aria-label="Tüm bölümler">
          {MENU.map(([href, ad]) => <a key={href} href={href} className={href === "/hikayem/" ? "hakkinda-link" : href === "/ozgecmis/" ? "ozgecmis-link" : undefined}>{ad}</a>)}
          <a href="/en/story/" lang="en" translate="no" className="notranslate">My story (English)</a>
        </nav>
      </div>
    </header>
  );
}

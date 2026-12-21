const NAV: [string, string, string][] = [
  ["/makaleler/", "Makaleler", "/makaleler"],
  ["/paylasimlar/", "Paylaşımlar", "/paylasimlar"],
  ["/gorsel-yayinlar/", "Görsel Yayınlar", "/gorsel-yayinlar"],
  ["/ozdemir-bayraktar/", "Özdemir Bayraktar", "/ozdemir-bayraktar"],
  ["/iletisim/", "Bana Ulaşın", "/iletisim"],
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <a className="marka" href="/" aria-label="Haluk'un Kamarası, ana sayfa">
          <span className="marka-isaret" aria-hidden="true">HB</span>
          <span className="marka-ad">Haluk&apos;un Kamarası</span>
        </a>
        <nav className="site-nav" aria-label="Ana menü">
          <a href="/ozgecmis/" className="hakkinda-link" data-bolum="/ozgecmis">Hakkında</a>
          {NAV.map(([href, ad, b]) => (
            <a key={href} href={href} data-bolum={b}>{ad}</a>
          ))}
          <a href="?lang=en" className="dil-link dil notranslate" lang="en" translate="no">English</a>
        </nav>
        <button className="menu-btn" type="button" aria-label="Menü" aria-expanded="false">
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

import { DILLER } from "@/lib/diller";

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
      <nav className="dil-serit notranslate" translate="no" dir="ltr" aria-label="Dil seçimi">
        {DILLER.map((d) => (
          <a key={d.kod} href={`?lang=${d.kod}`} data-dil={d.kod} lang={d.kod} title={d.ad} aria-label={d.ad} aria-current={d.kod === "tr" ? "true" : undefined}>
            <span className="ds-ad">{d.ad}</span><span className="ds-kisa">{d.kisa}</span>
          </a>
        ))}
      </nav>
      <div className="bar">
        <a className="marka" href="/" aria-label="Haluk'un Kamarası, ana sayfa">
          <span className="marka-ana">Haluk&apos;un Kamarası</span>
          <span className="marka-kucuk">Haluk Bayraktar kişisel sayfası</span>
        </a>
        <nav className="site-nav" aria-label="Ana menü">
          {NAV.map(([href, ad, b]) => (
            <a key={href} href={href} data-bolum={b} className={b === "/hikayem" ? "hakkinda-link" : undefined}>{ad}</a>
          ))}
        </nav>
        <div className="bar-sag">
          <button className="menu-btn" type="button" aria-label="Menü" aria-expanded="false"><span /><span /><span /></button>
        </div>
      </div>
      <div className="menu-panel">
        <nav aria-label="Tüm bölümler">
          {MENU.map(([href, ad]) => <a key={href} href={href} className={href === "/hikayem/" ? "hakkinda-link" : href === "/ozgecmis/" ? "ozgecmis-link" : undefined}>{ad}</a>)}
        </nav>
      </div>
    </header>
  );
}

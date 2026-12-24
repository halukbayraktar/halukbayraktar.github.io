import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const serif = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://halukbayraktar.com"),
  title: { default: "Haluk'un Kamarası", template: "%s · Haluk'un Kamarası" },
  description: "Teknoloji, havacılık ve ruh.",
  icons: { icon: "/images/favicon.png" },
  openGraph: { siteName: "Haluk'un Kamarası", images: ["/images/halukprofil.jpg"], locale: "tr_TR", type: "website" },
  twitter: { card: "summary", site: "@haluk" },
};
export const viewport: Viewport = { themeColor: "#f7f1e8", width: "device-width", initialScale: 1 };

// Dil düğmesi (Google Çeviri çerezi), mobil menü ve başlık gölgesi. Önceki sitedeki davranışın aynısı.
const SCRIPT = `(function(){
  function cerez(){var m=document.cookie.match(/googtrans=\\/tr\\/(\\w+)/);return m?m[1]:'tr';}
  function yaz(v){var h=location.hostname,s=v?'/tr/'+v:'',e=v?'':'; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie='googtrans='+s+'; path=/'+e;document.cookie='googtrans='+s+'; path=/; domain=.'+h+e;}
  var q=new URLSearchParams(location.search).get('lang');
  if(q==='en'&&cerez()!=='en'){yaz('en');location.replace(location.pathname+location.hash);return;}
  if(q==='tr'&&cerez()==='en'){yaz('');location.replace(location.pathname+location.hash);return;}
  var en=cerez()==='en';
  // Elle çevrilmiş sayfalar: [Türkçesi, İngilizcesi]
  var CIFT=[['/hikayem','/en/story'],['/ozgecmis','/en/profile']];
  function cevir(ev){if(ev)ev.preventDefault();yaz(en?'':'en');location.reload();}
  document.querySelectorAll('.dil-tr,.dil-en').forEach(function(a){var buEn=a.classList.contains('dil-en');a.classList.toggle('on',buEn===en);a.onclick=function(ev){ev.preventDefault();var p=location.pathname;for(var i=0;i<CIFT.length;i++){if(buEn&&p.indexOf(CIFT[i][0])===0){location.href=CIFT[i][1]+'/';return;}if(!buEn&&p.indexOf(CIFT[i][1])===0){if(en)yaz('');location.href=CIFT[i][0]+'/';return;}}if(buEn!==en)cevir();};});
  if(location.pathname.indexOf('/en/')===0){document.querySelectorAll('.dil-tr,.dil-en').forEach(function(a){a.classList.toggle('on',a.classList.contains('dil-en'));});}
  if(en){document.querySelectorAll('.hakkinda-link').forEach(function(a){a.href='/en/story/';});document.querySelectorAll('.ozgecmis-link').forEach(function(a){a.href='/en/profile/';});document.documentElement.classList.add('ceviri');}
  if(en){
    // Google Çeviri metinleri değiştirdiğinde etkileşimli bölümlerin bozulmaması için
    var rc=Node.prototype.removeChild,ib=Node.prototype.insertBefore;
    Node.prototype.removeChild=function(c){if(c.parentNode!==this)return c;return rc.apply(this,arguments);};
    Node.prototype.insertBefore=function(n,r){if(r&&r.parentNode!==this)return n;return ib.apply(this,arguments);};
    window.gtInit=function(){new google.translate.TranslateElement({pageLanguage:'tr',includedLanguages:'en',autoDisplay:false},'google_translate_element');};
    var sc=document.createElement('script');sc.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.head.appendChild(sc);
  }
  var h=document.querySelector('.site-header'),m=document.querySelector('.menu-btn');
  if(m)m.addEventListener('click',function(){var o=h.classList.toggle('acik');m.setAttribute('aria-expanded',o);document.body.classList.toggle('menu-acik',o);});
  function g(){h&&h.classList.toggle('golge',scrollY>8);}addEventListener('scroll',g,{passive:true});g();
  var yk=document.querySelector('.yukari');if(yk){var ykG=function(){yk.classList.toggle('gorunur',scrollY>700&&document.documentElement.scrollHeight>innerHeight*2);};addEventListener('scroll',ykG,{passive:true});ykG();yk.onclick=function(){scrollTo({top:0,behavior:'smooth'});};}
  var yol=location.pathname;document.querySelectorAll('.site-nav a[data-bolum]').forEach(function(a){if(yol.indexOf(a.dataset.bolum)===0||(yol.indexOf('/en/story')===0&&a.dataset.bolum==='/hikayem'))a.classList.add('on');});
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="atla" href="#icerik">İçeriğe geç</a>
        <SiteHeader />
        <main id="icerik">{children}</main>
        <SiteFooter />
        <button type="button" className="yukari" aria-label="Sayfanın başına dön" title="Başa dön">
          <svg viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 19V2M2 8l6-6 6 6" /></svg>
        </button>
        <div id="google_translate_element" hidden />
        <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
        <script data-goatcounter="https://halukbayraktar.goatcounter.com/count" async src="https://gc.zgo.at/count.js" />
      </body>
    </html>
  );
}

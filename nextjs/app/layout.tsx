import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Inter, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DilUygula from "@/components/DilUygula";
import { DILLER } from "@/lib/diller";

const serif = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
// Yalnızca Arapça görünümde indirilir
const arSerif = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ar-serif", display: "swap", preload: false });
const arSans = Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-ar-sans", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://halukbayraktar.com"),
  title: { default: "Haluk'un Kamarası", template: "%s · Haluk'un Kamarası" },
  description: "Teknoloji, havacılık ve ruh.",
  icons: { icon: "/images/favicon.png" },
  openGraph: { siteName: "Haluk'un Kamarası", images: ["/images/halukprofil.jpg"], locale: "tr_TR", type: "website" },
  twitter: { card: "summary", site: "@haluk" },
};
export const viewport: Viewport = { themeColor: "#f7f1e8", width: "device-width", initialScale: 1 };

// Dil seçimi, mobil menü ve başlık gölgesi.
// Seçilen dil googtrans çerezinde durur. Sabit metinler /dil/<kod>.json'daki elle yapılmış çevirilerden
// (kaynak: _data/ceviriler.yml), kalan her şey Google Çeviri'den gelir. Çeviri, React sayfayı
// devraldıktan sonra DilUygula bileşeni window.dilUygula'yı çağırınca başlar.
const SCRIPT = `(function(){
  var KODLAR=${JSON.stringify(DILLER.map((d) => d.kod))},kok=document.documentElement;
  function cerez(){var m=document.cookie.match(/googtrans=\\/tr\\/(\\w+)/);return m&&KODLAR.indexOf(m[1])>0?m[1]:'tr';}
  function yaz(v){v=v==='tr'?'':v;var h=location.hostname,s=v?'/tr/'+v:'',e=v?'':'; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie='googtrans='+s+'; path=/'+e;document.cookie='googtrans='+s+'; path=/; domain=.'+h+e;}
  // Elle çevrilmiş sayfalar: [Türkçesi, İngilizcesi]
  var CIFT=[['/hikayem','/en/story'],['/ozgecmis','/en/profile']];
  function sec(v){yaz(v);var p=location.pathname;
    for(var i=0;i<CIFT.length;i++){if(v==='en'&&p.indexOf(CIFT[i][0])===0){p=CIFT[i][1]+'/';break;}if(v!=='en'&&p.indexOf(CIFT[i][1])===0){p=CIFT[i][0]+'/';break;}}
    if(p===location.pathname&&!location.search)location.reload();else location.replace(p+location.hash);}
  var q=new URLSearchParams(location.search).get('lang');
  if(q&&KODLAR.indexOf(q)>=0&&q!==cerez()){sec(q);return;}
  var enSayfa=location.pathname.indexOf('/en/')===0,dil=enSayfa?'en':cerez();
  document.querySelectorAll('.dil-serit a').forEach(function(a){var k=a.dataset.dil;if(k===dil)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');a.onclick=function(ev){ev.preventDefault();if(k!==dil)sec(k);};});
  if(dil==='en'){document.querySelectorAll('.hakkinda-link').forEach(function(a){a.href='/en/story/';});document.querySelectorAll('.ozgecmis-link').forEach(function(a){a.href='/en/profile/';});}
  if(dil!=='tr'){
    kok.classList.add('ceviri');kok.lang=dil;if(dil==='ar')kok.dir='rtl';
    // Çeviri metinleri değiştirdiğinde etkileşimli bölümlerin bozulmaması için
    var rc=Node.prototype.removeChild,ib=Node.prototype.insertBefore;
    Node.prototype.removeChild=function(c){if(c.parentNode!==this)return c;return rc.apply(this,arguments);};
    Node.prototype.insertBefore=function(n,r){if(r&&r.parentNode!==this)return n;return ib.apply(this,arguments);};
    var sozluk=fetch('/dil/'+dil+'.json').then(function(r){return r.ok?r.json():{};}).catch(function(){return {};});
    var AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
    var tarihRe=new RegExp('^(?:(\\\\d{1,2}) )?('+AY.join('|')+') (\\\\d{4})$');
    var yalin=function(t){return t.replace(/\\s+/g,' ').trim().replace(/[\\u2018\\u2019]/g,"'");};
    var cevir=function(S,t){
      var k=yalin(t),m;if(!k)return null;if(Object.prototype.hasOwnProperty.call(S,k))return S[k];
      if((m=k.match(tarihRe))){var o={month:'long',year:'numeric',timeZone:'UTC'};if(m[1])o.day='numeric';
        return new Intl.DateTimeFormat(dil==='ar'?'ar-u-nu-latn-ca-gregory':dil==='en'?'en-GB':dil,o).format(new Date(Date.UTC(+m[3],AY.indexOf(m[2]),+(m[1]||1))));}
      if(S['# dk']&&(m=k.match(/^(\\d+) dk$/)))return S['# dk'].replace('#',m[1]);
      return null;};
    var basladi=false;
    var isle=function(S,bolge){
      if(bolge.closest('.notranslate'))return;
      var w=document.createTreeWalker(bolge,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentElement.closest('script,style,noscript,.notranslate')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}}),L=[],n;
      while((n=w.nextNode()))L.push(n);
      L.forEach(function(n){var c=cevir(S,n.data);if(c===null)return;
        var p=n.parentElement;
        // Yanında başka metin varsa yalnız bu parça işaretlenir, kalanını Google çevirir
        if(p.childNodes.length>1&&yalin(p.textContent)!==yalin(n.data)){var s=document.createElement('span');p.insertBefore(s,n);s.appendChild(n);p=s;}
        n.data=n.data.replace(/^(\\s*)[\\s\\S]*?(\\s*)$/,function(_,a,b){return a+c+b;});
        p.classList.add('notranslate');p.setAttribute('translate','no');});
      bolge.querySelectorAll('[aria-label],[title]').forEach(function(e){['aria-label','title'].forEach(function(a){var v=e.getAttribute(a),c=v&&cevir(S,v);if(c)e.setAttribute(a,c);});});
    };
    window.dilUygula=function(){if(basladi)return;basladi=true;sozluk.then(function(S){
      isle(S,document.body);
      // Süzgeç ya da "Devamı" ile sonradan gelen parçalar
      new MutationObserver(function(M){M.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&n.isConnected&&n.tagName!=='FONT')isle(S,n);});});}).observe(document.getElementById('icerik'),{childList:true,subtree:true});
      if(enSayfa)return;
      window.gtInit=function(){new google.translate.TranslateElement({pageLanguage:'tr',includedLanguages:dil,autoDisplay:false},'google_translate_element');};
      var sc=document.createElement('script');sc.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.head.appendChild(sc);
    });};
  }
  var h=document.querySelector('.site-header'),m=document.querySelector('.menu-btn');
  if(m)m.addEventListener('click',function(){var o=h.classList.toggle('acik');m.setAttribute('aria-expanded',o);document.body.classList.toggle('menu-acik',o);});
  function g(){h&&h.classList.toggle('golge',scrollY>8);}addEventListener('scroll',g,{passive:true});g();
  var yk=document.querySelector('.yukari');if(yk){var ykG=function(){yk.classList.toggle('gorunur',scrollY>700&&document.documentElement.scrollHeight>innerHeight*2);};addEventListener('scroll',ykG,{passive:true});ykG();yk.onclick=function(){scrollTo({top:0,behavior:'smooth'});};}
  var yol=location.pathname;document.querySelectorAll('.site-nav a[data-bolum]').forEach(function(a){if(yol.indexOf(a.dataset.bolum)===0||(yol.indexOf('/en/story')===0&&a.dataset.bolum==='/hikayem'))a.classList.add('on');});
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${serif.variable} ${sans.variable} ${arSerif.variable} ${arSans.variable}`} suppressHydrationWarning>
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
        <DilUygula />
        <script data-goatcounter="https://halukbayraktar.goatcounter.com/count" async src="https://gc.zgo.at/count.js" />
      </body>
    </html>
  );
}

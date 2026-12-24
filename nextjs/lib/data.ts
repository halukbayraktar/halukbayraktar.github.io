// Sitenin bütün içeriği deponun kök klasöründen okunur (_data/*.yml, tweets.json, yazilar/*.html ...).
// Böylece haftalık paylaşım güncellemesi gibi mevcut araçlar hiç değişmeden çalışmaya devam eder.
import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";

export const ROOT = path.resolve(process.cwd(), "..");
export const VIDEO_URL = "https://halukbayraktar.com/video/";

function yml<T>(name: string): T {
  return yaml.load(fs.readFileSync(path.join(ROOT, "_data", name), "utf8")) as T;
}

export type Tweet = {
  id: string; date: string; year: number; html: string; images: string[];
  video: boolean; url: string; type: string; konu: string; kaynak?: string; gun_yok?: boolean; kapak?: string;
};
export type Yazi = {
  date: string; year: number; title: string; summary?: string; url: string;
  ek_ad?: string; ek_url?: string; tur?: string; type: string; gun_yok?: boolean; kategori?: string; gorsel?: string;
};
export type Video = {
  id?: string; mp4?: string; baslik: string; tur: string; tarih: string;
  izlenme?: number; sure?: string; ozet?: string; konu?: string[]; gun_yok?: boolean;
};
export type Madalya = {
  ad: string; tarih: string; ulke: string; foto?: string[]; aciklama?: string; hakkinda?: string;
};
export type Eser = {
  ad: string; tur: string; yer?: string; yil?: number | string; foto?: string; kisa?: string;
  detay?: string; kaynak?: string; kitabe?: string; kitabe_foto?: string;
};
export type GaleriOge = { dosya: string; yil?: string | number; aciklama?: string; video?: string; kapak?: string };
export type Konu = { slug: string; ad: string; sayi: number };

let _tweets: Tweet[] | null = null;
export function tweets(): Tweet[] {
  if (!_tweets) _tweets = JSON.parse(fs.readFileSync(path.join(ROOT, "_data", "tweets.json"), "utf8"));
  return _tweets!;
}
export const tweetsYeni = () => [...tweets()].sort((a, b) => (a.date < b.date ? 1 : -1));
export const yillar = () => [...new Set(tweets().map((t) => t.year))].sort((a, b) => b - a);
export const konular = () => yml<Konu[]>("konular.yml");
export const yazilar = () => [...yml<Yazi[]>("yazilar.yml")].sort((a, b) => (a.date < b.date ? 1 : -1));
export const videolar = () => yml<Video[]>("videolar.yml");
export const videoKonular = () => yml<{ kod: string; ad: string }[]>("video_konular.yml");
export const madalyalar = () => yml<Madalya[]>("madalyalar.yml");
export const bayraklar = () => yml<Record<string, string>>("bayraklar.yml");
export const eserler = () => yml<Eser[]>("ozdemir_eserler.yml");
export const galeri = () => yml<GaleriOge[] | null>("ozdemir_galeri.yml") || [];

export const AYLAR = ["", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

/** "2024-05-28" → "28 Mayıs 2024"; gunYok ise "Mayıs 2024"; yalnız yıl ise "2024". */
export function tarihTr(t: string, gunYok = false): string {
  if (!t) return "";
  if (t.length === 4) return t;
  const y = t.slice(0, 4), a = AYLAR[parseInt(t.slice(5, 7), 10)], g = parseInt(t.slice(8, 10), 10);
  return gunYok ? `${a} ${y}` : `${g} ${a} ${y}`;
}

export function izlenme(n?: number): string {
  if (!n) return "";
  if (n >= 1_000_000) {
    const a = Math.floor(n / 100_000), t = Math.floor(a / 10), o = a % 10;
    return `${t}${o > 0 ? "," + o : ""} Mn görüntüleme`;
  }
  if (n >= 1000) return `${Math.floor(n / 1000)} B görüntüleme`;
  return `${n} görüntüleme`;
}

export const ESER_TURLERI: [string, string][] = [
  ["egitim", "Eğitim"], ["bilim", "Bilim merkezleri"], ["teknoloji", "Teknoloji"], ["genclik", "Gençlik ve kültür"],
  ["ibadet", "İbadet"], ["burs", "Burs ve programlar"], ["kultur", "Belgesel ve kitap"], ["hayir", "Hayırlar"],
];

// ---- HTML içerik dosyaları (Jekyll ön bilgili) ----
export type Sayfa = { meta: Record<string, any>; body: string };
export function oku(rel: string): Sayfa {
  const raw = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: raw };
  return { meta: (yaml.load(m[1]) as Record<string, any>) || {}, body: m[2] };
}
export const include = (ad: string) => fs.readFileSync(path.join(ROOT, "_includes", ad), "utf8");

/** İlk n paragrafı döndürür (Jekyll'deki split: "</p>" | limit: n ile aynı). */
export function ilkParagraflar(html: string, n: number): string {
  return html.split("</p>").slice(0, n).map((p) => p + "</p>").join("\n");
}

export function yaziDosyalari(): string[] {
  return fs.readdirSync(path.join(ROOT, "yazilar")).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, ""));
}

export type Durak = { yil: string | number; etiket?: string; baslik: string; metin?: string; gorsel?: string };
export const kilometreTaslari = () => yml<Durak[]>("kilometre_taslari.yml");
export const tarihYazi = (p: { date: string; year: number; gun_yok?: boolean }) =>
  p.gun_yok ? `${AYLAR[parseInt(p.date.slice(5, 7), 10)]} ${p.year}` : `${parseInt(p.date.slice(8, 10), 10)} ${AYLAR[parseInt(p.date.slice(5, 7), 10)]} ${p.year}`;

export type SporYili = {
  yil: number; baslik: string; ozet: string; not?: string;
  toplam: {
    aktivite: number; gun: number; saat: number; kosu: number; kosu_sayi: number; yuzme: number; yuzme_sayi: number;
    bisiklet: number; bisiklet_sayi: number; kuvvet_sayi: number;
  };
  etkinlikler: {
    tarih: string; ad: string; yer: string; tur: string; metin?: string; sonuc: [string, string][];
    foto: string; konum?: string; paylasim: string;
  }[];
};
export const spor = () => yml<SporYili[]>("spor.yml");

/* Onu tanıyanların gözünden */
export type AniMesaj = { n: string; t: string; m: string; k?: string };
export type SeckiAni = { ad: string; konu: string; yer: string; alinti: string; anlatim: string; tam: string; tarih: string; kaynak: string };
const _ani: Record<string, AniMesaj[]> = {};
const aniMesajlari = (kaynak: "taziye" | "youtube") =>
  (_ani[kaynak] ??= JSON.parse(fs.readFileSync(path.join(ROOT, "ozdemir-bayraktar", "ani-defteri", `${kaynak}.json`), "utf8")) as AniMesaj[]);
const yalin = (s: string) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/ı/g, "i").replace(/[^\p{L}\p{N}]/gu, "");
export function aniSecki(): SeckiAni[] {
  return yml<{ kaynak: "taziye" | "youtube"; ad: string; gorunen?: string; konu: string; yer: string; alinti: string; asil?: string; anlatim: string }[]>("ani_secki.yml").map((s) => {
    const x = aniMesajlari(s.kaynak).find((m) => m.n.trim() === s.ad && (s.asil || s.alinti).split("…").every((b) => yalin(m.m).includes(yalin(b))));
    if (!x) throw new Error(`ani_secki.yml: "${s.ad}" alıntısı asıl mesajda bulunamadı.`);
    return {
      ad: s.gorunen || s.ad, konu: s.konu, yer: s.yer, alinti: s.alinti, anlatim: s.anlatim, tam: x.m,
      tarih: s.kaynak === "taziye" ? x.t.split(" ").slice(0, 3).join(" ") : "",
      kaynak: s.kaynak === "taziye" ? "Taziye defteri" : "Belgesel yorumu",
    };
  });
}

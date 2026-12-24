// Paylaşımların ince etiketleri (_data/etiketler.yml): kişiler, ürünler, ülkeler, etkinlikler, alt konular.
import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";
import { ROOT, tweetsYeni, type Tweet } from "@/lib/data";

type Tanim = { slug: string; ad: string; esle: string[]; haric?: string[]; yil?: number; yilEsle?: string[]; basin?: boolean };
export type Etiket = { slug: string; ad: string; grup: string; liste: Tweet[] };
export type EtiketGrubu = { grup: string; etiketler: Etiket[] };

const EN_AZ = 3;
const BASIN = /href="https?:\/\/[^"/]*(?:hurriyet|haberturk|sabah|milliyet|yenisafak|haber7|aa\.com|dunya\.com|stargazete|zaman|kokpit|dailynews|bloomberg|reuters|cnn|ntv|trt|takvim|aksam|turkiyegazetesi|star\.com)[^"]*"/i;

const HARF: Record<string, string> = { ı: "i", ç: "c", ğ: "g", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
/** Küçük harfe çevirir, Türkçe karakterleri sadeleştirir (eski paylaşımların bir kısmı Türkçe karaktersiz). */
const sade = (s: string) => s.toLocaleLowerCase("tr").replace(/[ıçğöşüâîû]/g, (h) => HARF[h]);

function duzMetin(html: string): string {
  const t = html
    .replace(/<a [^>]*>.*?<\/a>/g, " ").replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&[a-z#0-9]+;/g, " ")
    .replace(/#([\p{L}\p{N}_]+)/gu, (_, e: string) =>
      e.replace(/^(TEKNOFEST|SAHAEXPO|SAHA)(?=[\p{Lu}\d])/u, "$1 ").replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2")
        .replace(/(\p{L}{3,})(20\d\d)$/u, "$1 $2").replace(/^(\d{1,2})(?=\p{Lu}\p{Ll})/u, "$1 "));
  return sade(t).replace(/\s+/g, " ");
}

function desen(liste: string[]): RegExp {
  const kacir = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(liste.map((k) => `(?<![\\w@])${k.split("*").map(kacir).join("\\w*")}(?!\\w)`).join("|"), "g");
}

let _gruplar: EtiketGrubu[] | null = null;
const _tweetEtiket = new Map<string, Etiket[]>();

export function etiketGruplari(): EtiketGrubu[] {
  if (_gruplar) return _gruplar;
  const ham = yaml.load(fs.readFileSync(path.join(ROOT, "_data", "etiketler.yml"), "utf8")) as { grup: string; yayinda?: boolean; etiketler: Tanim[] }[];
  const T = tweetsYeni().map((t) => ({ t, m: duzMetin(t.html) }));
  _gruplar = ham.filter((g) => g.yayinda !== false).map((g) => ({
    grup: g.grup,
    etiketler: g.etiketler.map((e) => {
      const esle = desen(e.esle), haric = e.haric && desen(e.haric), yil = e.yilEsle && desen(e.yilEsle);
      const liste = T.filter(({ t, m }) => {
        const metin = haric ? m.replace(haric, " ") : m;
        return metin.search(esle) >= 0 || (yil && t.year === e.yil && m.search(yil) >= 0) || (e.basin && BASIN.test(t.html));
      }).map(({ t }) => t);
      return { slug: e.slug, ad: e.ad, grup: g.grup, liste };
    }).filter((e) => e.liste.length >= EN_AZ),
  })).filter((g) => g.etiketler.length);
  for (const g of _gruplar) for (const e of g.etiketler) for (const t of e.liste) {
    const l = _tweetEtiket.get(t.id);
    if (l) l.push(e); else _tweetEtiket.set(t.id, [e]);
  }
  return _gruplar;
}
export const etiketler = () => etiketGruplari().flatMap((g) => g.etiketler);
export function tweetEtiketleri(id: string): Etiket[] { etiketGruplari(); return _tweetEtiket.get(id) || []; }

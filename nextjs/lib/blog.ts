// Sosyal medya gönderilerini blog yazısı düzenine çevirir. _data/tweets.json değişmez; yalnızca
// gösterim değişir: başlık, paragraflar ve listeler ayrılır, emojiler ile etiket (#) ve hesap (@) işaretleri sadeleşir.
import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";
import { ROOT, type Tweet } from "@/lib/data";

export type Blok = { tur: "p" | "ul"; satirlar: string[] };
export type BlogYazi = { baslik?: string; bloklar: Blok[] };

const EMOJI = String.raw`(?:(?![©®™‼⁉])\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D\u20E3])`;
const EMOJILER = new RegExp(`${EMOJI}+`, "gu");
const MADDE = new RegExp(`^\\s*(?:${EMOJI}+|[•●▪◾*✓✔–-](?=\\s))\\s*(?=\\S)`, "u");
const ETIKET = String.raw`#[\p{L}\p{N}_]*\p{L}[\p{L}\p{N}_]*`;
const SADECE_ETIKET = new RegExp(`^(?:\\s|${EMOJI}|${ETIKET})+$`, "u");
const SON_ETIKETLER = new RegExp(`(?<=[.!?…)"”]|${EMOJI})(?:\\s|${EMOJI})*(?:${ETIKET}(?:\\s|${EMOJI})*)+$`, "u");

const ETIKET_ADI: Record<string, string> = {
  sahaexpo: "SAHA EXPO", t3vakfı: "T3 Vakfı", toyca05: "TOYCA-05", tcganadolu: "TCG Anadolu", t3gemstone: "T3 Gemstone",
  robocup2011: "RoboCup 2011",
};
const HESAP_ADI: Record<string, string> = {
  t3vakfi: "T3 Vakfı", sahaistanbul: "SAHA İstanbul", sahaexpo: "SAHA EXPO", baykartech: "Baykar", baykar_savunma: "Baykar",
  baykar: "Baykar", tubitak: "TÜBİTAK", aselsan: "ASELSAN", roketsan: "ROKETSAN", tusas_tr: "TUSAŞ", tei_tusas: "TEI",
  tcsanayi: "Sanayi ve Teknoloji Bakanlığı", savunmasanayii: "Savunma Sanayii Başkanlığı", mfatihkacir: "Mehmet Fatih Kacır",
  varank: "Mustafa Varank", zelenskyyua: "Volodymyr Zelenskyy", skydaggerdrones: "Skydagger", teknofestist: "TEKNOFEST",
  haberturktv: "Habertürk TV", youtube: "YouTube", bilimuskudar: "Bilim Üsküdar", deneyapturkiye: "Deneyap", kalearge: "Kale Arge",
};

function etiketAdi(ad: string): string {
  const ozel = ETIKET_ADI[ad.toLowerCase()];
  if (ozel) return ozel;
  return ad
    .replace(/^SAHAEXPO/i, "SAHA EXPO ")
    .replace(/^(TEKNOFEST|SAHA)(?=[\p{Lu}\d])/iu, "$1 ")
    .replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2")
    .replace(/(\p{L}{3,})(\d{4})$/u, "$1 $2")
    .replace(/^(\d{1,2})(\p{Lu}\p{Ll})/u, "$1 $2")
    .replace(/\s+/g, " ").trim();
}

function hesaplar(s: string): string {
  return s
    .replace(/\s*\(@\w+\)/g, "")
    .replace(/(^|[^\p{L}\p{N}@])@(\w+)((?:['’]\p{L}+)?)/gu, (tum, on: string, ad: string, ek: string) => {
      const isim = HESAP_ADI[ad.toLowerCase()];
      if (!isim) return tum;
      return on + isim + (isim.endsWith("ı") ? ek.replace(/i/g, "ı") : ek);
    })
    .replace(/(\p{Lu}\p{L}+ \p{Lu}[\p{L} ]+?) \1(?=\W|$)/gu, "$1");
}

const coz = (s: string) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&nbsp;", " ").replaceAll("&amp;", "&");
const kacir = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** Uzun adresi "sipri.org/publications…" biçiminde kısaltır. */
function adresYazi(href: string): string {
  const s = coz(href).replace(/^https?:\/\/(www\.)?/, "").replace(/[?#].*$/, "").replace(/\/$/, "");
  return kacir(s.length > 42 ? s.slice(0, 41) + "…" : s);
}

const YER = /\uE000(\d+)\uE001/g;
const sade = (s: string) =>
  hesaplar(s.replace(/[\uFE0F\u20E3]/g, "").replace(/(?<=[\p{L}\p{N}.!?…:;)])\uE000/gu, " \uE000").replace(new RegExp(`(^|[^\\p{L}\\p{N}&])(${ETIKET})`, "gu"), (_, on, e) => on + etiketAdi(e.slice(1))))
    .replace(EMOJILER, " ").replace(/[ \t]+/g, " ").replace(/ ([.,!?…:;])/g, "$1")
    .replace(/(?<=[\p{L}\p{N}])'(?=\p{L})/gu, "’")
    .replace(/(^|[\s(])"([^"\n]+)"/g, "$1“$2”").replace(/(^|[\s(])'(?=[^'\n]+[’'])/g, "$1‘").trim();

/** Satırın başındaki kısa cümleyi başlık olarak ayırır. */
function ilkCumle(satir: string, tekSatir: boolean): [string, string] | null {
  const m = satir.match(/^(.{12,95}?[.!?…]+["”’]?)(?:\s+(?=["“‘\p{Lu}\d])(.*))?$/u);
  if (m && !/(?:\d|\b(?:Dr|Prof|Doç|Av|St|No|vb|Mr|Mrs))\.$/u.test(m[1])) return [m[1], m[2] || ""];
  if (tekSatir && satir.length >= 8 && satir.length <= 95 && !/[,:;]$/.test(satir)) return [satir, ""];
  return null;
}

let _basliklar: Record<string, string> | null = null;
function elleBaslik(id: string): string | undefined {
  _basliklar ??= (yaml.load(fs.readFileSync(path.join(ROOT, "_data", "paylasim_basliklari.yml"), "utf8")) as Record<string, string>) || {};
  return _basliklar[id];
}

export function blogYazi(t: Tweet): BlogYazi {
  const linkler: string[] = [];
  const ham = coz(
    t.html
      .replace(/<a href="([^"]*)"[^>]*>.*?<\/a>/g, (_, href: string) => {
        linkler.push(`<a href="${href}" target="_blank" rel="noopener">${adresYazi(href)}</a>`);
        return `\uE000${linkler.length - 1}\uE001`;
      })
      .replace(/<br\s*\/?>/g, "\n")
      .replace(/<[^>]+>/g, "")
  ).replace(/[\u200B\u200E\u200F\u2060\uFEFF]/g, "").trim();

  // Yalnızca etiketten ya da emojiden oluşan satırlar ve sondaki etiketler düşer (gönderi tümüyle bundan ibaret değilse).
  const etiketsiz = ham.split("\n").filter((s) => !s.trim() || !SADECE_ETIKET.test(s)).join("\n").trim().replace(SON_ETIKETLER, "").trim();
  const metin = sade(etiketsiz) ? etiketsiz : ham;
  const temizle = (s: string) => sade(s) || s.trim();

  const paragraflar = metin.split(/\n\s*\n/).map((p) =>
    p.split("\n").filter((s) => s.trim()).map((s) => ({ madde: MADDE.test(s), yazi: temizle(s.replace(MADDE, "")) })).filter((s) => s.yazi)
  ).filter((p) => p.length).map((p) =>
    // Emojiyle başlayan tam cümleler liste değil, düz paragraftır.
    p.length > 1 && p.every((s) => s.madde && /[.!?]$/.test(s.yazi)) ? [{ madde: false, yazi: p.map((s) => s.yazi).join(" ") }] : p
  );

  let baslik = elleBaslik(t.id);
  const ilk = paragraflar[0];
  if (baslik === "Düzeltme" && ilk?.[0].yazi === "Düzeltme:") paragraflar.shift();
  if (!baslik && ilk && !ilk[0].yazi.includes("\uE000")) {
    const c = ilkCumle(ilk[0].yazi, ilk.length === 1);
    if (c && (c[1] || ilk.length > 1 || paragraflar.length > 1)) {
      baslik = c[0].replace(/(?<![.…])\.$/, "");
      if (c[1]) ilk[0] = { madde: false, yazi: c[1] };
      else if (ilk.length > 1) ilk.shift();
      else paragraflar.shift();
    }
  }

  const bloklar: Blok[] = [];
  const maddeSayisi = paragraflar.flat().filter((s) => s.madde).length;
  for (const p of paragraflar) {
    let yeni = true;
    for (const s of p) {
      const tur = s.madde && maddeSayisi > 1 ? "ul" : "p";
      const son = bloklar[bloklar.length - 1];
      const yazi = kacir(s.yazi).replace(YER, (_, i) => linkler[+i]);
      if (son && son.tur === tur && (tur === "ul" || !yeni)) son.satirlar.push(yazi);
      else bloklar.push({ tur, satirlar: [yazi] });
      yeni = false;
    }
  }
  return { baslik, bloklar };
}

/** Site içi görsel depoda var mı? (Yeni gönderilerinki derleme öncesi iner; inemediyse hiç gösterilmez.) */
export const dosyaVar = (yol: string) => !yol.startsWith("/") || fs.existsSync(path.join(ROOT, yol));

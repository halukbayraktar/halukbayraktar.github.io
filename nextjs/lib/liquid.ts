import { madalyalar } from "./data";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Sayfa dosyalarındaki birkaç basit Liquid ifadesini işler (Jekyll ile aynı çıktı). */
export function liquid(html: string): string {
  const ay = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return html
    .replace(/\{\{\s*site\.time\s*\|\s*date:\s*"%B %Y"\s*\}\}/g, ay)
    .replace(/\{\{\s*site\.time\s*\|\s*date:\s*"%Y"\s*\}\}/g, String(new Date().getFullYear()))
    .replace(/\{%\s*for m in site\.data\.madalyalar\s*%\}([\s\S]*?)\{%\s*endfor\s*%\}/g, (_, t: string) =>
      madalyalar().map((m) => t
        .replace(/\{\{\s*m\.ad\s*\}\}/g, esc(m.ad))
        .replace(/\{\{\s*m\.ulke\s*\}\}/g, esc(m.ulke))
        .replace(/\{\{\s*m\.tarih\s*\|\s*slice:\s*0,\s*4\s*\}\}/g, m.tarih.slice(0, 4))).join(""))
    .replace(/\{\{\s*site\.data\.madalyalar\s*\|\s*size\s*\}\}/g, String(madalyalar().length));
}

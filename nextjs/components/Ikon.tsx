// İnce çizgili simgeler (emoji kullanılmaz)
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Ikon({ ad }: { ad: "ucak" | "kitap" | "dag" | "insanlar" | "ok" | "ara" | "kalem" | "mesaj" | "mikrofon" }) {
  switch (ad) {
    case "ucak":
      return <svg viewBox="0 0 64 24" {...P}><path d="M4 11h56M24 11c3-3 13-3 16 0-3 3-13 3-16 0zM40 11l9-6M40 11l9 6M24 11h-6" /></svg>;
    case "kitap":
      return <svg viewBox="0 0 32 28" {...P}><path d="M16 6c-4-3-9-3-13-2v19c4-1 9-1 13 2 4-3 9-3 13-2V4c-4-1-9-1-13 2zM16 6v19" /></svg>;
    case "dag":
      return <svg viewBox="0 0 40 24" {...P}><path d="M2 22l11-15 6 8 5-6 14 13M13 7l3 6 3-2" /></svg>;
    case "insanlar":
      return <svg viewBox="0 0 40 24" {...P}><circle cx="9" cy="7" r="3.5" /><circle cx="20" cy="6" r="3.5" /><circle cx="31" cy="7" r="3.5" /><path d="M2 22c0-5 3-8 7-8s7 3 7 8M13 22c0-6 3-9 7-9s7 3 7 9M24 22c0-5 3-8 7-8s7 3 7 8" /></svg>;
    case "kalem":
      return <svg viewBox="0 0 32 28" {...P}><path d="M5 23l3-8L22 1l5 5-14 14-8 3zM8 15l5 5M19 4l5 5M4 26h24" /></svg>;
    case "mesaj":
      return <svg viewBox="0 0 34 28" {...P}><path d="M3 4h28v16H15l-7 5v-5H3zM9 10h16M9 14h11" /></svg>;
    case "mikrofon":
      return <svg viewBox="0 0 28 28" {...P}><rect x="9" y="2" width="10" height="15" rx="5" /><path d="M5 13a9 9 0 0018 0M14 22v4M9 26h10" /></svg>;
    case "ok":
      return <svg viewBox="0 0 28 12" {...P}><path d="M1 6h25M21 1l5 5-5 5" /></svg>;
    case "ara":
      return <svg viewBox="0 0 24 24" {...P} strokeWidth={1.6}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5l6 6" /></svg>;
  }
}

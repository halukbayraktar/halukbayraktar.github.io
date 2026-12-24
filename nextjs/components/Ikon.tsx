// İnce çizgili simgeler (emoji kullanılmaz)
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Ikon({ ad }: { ad: "ucak" | "kitap" | "dag" | "insanlar" | "ok" | "ara" }) {
  switch (ad) {
    case "ucak":
      return <svg viewBox="0 0 64 24" {...P}><path d="M4 11h56M24 11c3-3 13-3 16 0-3 3-13 3-16 0zM40 11l9-6M40 11l9 6M24 11h-6" /></svg>;
    case "kitap":
      return <svg viewBox="0 0 32 28" {...P}><path d="M16 6c-4-3-9-3-13-2v19c4-1 9-1 13 2 4-3 9-3 13-2V4c-4-1-9-1-13 2zM16 6v19" /></svg>;
    case "dag":
      return <svg viewBox="0 0 40 24" {...P}><path d="M2 22l11-15 6 8 5-6 14 13M13 7l3 6 3-2" /></svg>;
    case "insanlar":
      return <svg viewBox="0 0 40 24" {...P}><circle cx="9" cy="7" r="3.5" /><circle cx="20" cy="6" r="3.5" /><circle cx="31" cy="7" r="3.5" /><path d="M2 22c0-5 3-8 7-8s7 3 7 8M13 22c0-6 3-9 7-9s7 3 7 9M24 22c0-5 3-8 7-8s7 3 7 8" /></svg>;
    case "ok":
      return <svg viewBox="0 0 28 12" {...P}><path d="M1 6h25M21 1l5 5-5 5" /></svg>;
    case "ara":
      return <svg viewBox="0 0 24 24" {...P} strokeWidth={1.6}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5l6 6" /></svg>;
  }
}

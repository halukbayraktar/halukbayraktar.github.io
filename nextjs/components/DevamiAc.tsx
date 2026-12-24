"use client";
import { useEffect } from "react";

function ac(a: Element, acik: boolean) {
  a.classList.toggle("acik", acik);
  const b = a.querySelector<HTMLButtonElement>(".by-devam")!;
  b.textContent = acik ? "Kapat" : "Devamı";
  b.setAttribute("aria-expanded", String(acik));
}

/** "Devamı" düğmesi: yalnızca metni sığmayan ya da birden çok görseli olan gönderide görünür; bağlantıyla gelinen gönderi açık gelir. */
export default function DevamiAc() {
  useEffect(() => {
    const L = [...document.querySelectorAll<HTMLElement>(".by")];
    const olc = () => {
      // Önce hepsini ölç, sonra yaz: yüzlerce gönderide sayfa yerleşimi bir kez hesaplanır.
      const sonuc = L.map((a) => {
        if (a.classList.contains("acik")) return null;
        const m = a.querySelector(".by-metin")!, h = a.querySelector("h2");
        const tasan = m.scrollHeight > m.clientHeight + 2;
        return { tasan, devam: tasan || (!!h && h.scrollHeight > h.clientHeight + 4) || a.querySelectorAll(".by-kapak").length > 1 };
      });
      sonuc.forEach((r, i) => {
        if (!r) return;
        L[i].classList.toggle("tasan", r.tasan);
        L[i].querySelector<HTMLButtonElement>(".by-devam")!.hidden = !r.devam;
      });
    };
    const hedef = () => {
      const a = location.hash.startsWith("#p") ? document.getElementById(location.hash.slice(1)) : null;
      if (a && !a.querySelector<HTMLButtonElement>(".by-devam")?.hidden) ac(a, true);
    };
    const tikla = (e: MouseEvent) => {
      const a = (e.target as Element).closest(".by-devam")?.closest(".by");
      if (!a) return;
      const acik = !a.classList.contains("acik");
      ac(a, acik);
      if (!acik && a.getBoundingClientRect().top < 0) a.scrollIntoView();
    };
    let en = innerWidth, z = 0;
    const boyut = () => { if (innerWidth === en) return; en = innerWidth; clearTimeout(z); z = window.setTimeout(olc, 150); };
    olc(); hedef();
    document.fonts?.ready.then(() => { olc(); hedef(); });
    document.addEventListener("click", tikla);
    addEventListener("resize", boyut);
    addEventListener("hashchange", hedef);
    return () => { document.removeEventListener("click", tikla); removeEventListener("resize", boyut); removeEventListener("hashchange", hedef); };
  }, []);
  return <noscript><style>{".by{height:auto!important}.by .by-medya .by-kapak{display:block!important}"}</style></noscript>;
}

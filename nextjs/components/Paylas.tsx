"use client";
import { useState } from "react";

/** Telefonda paylaşım menüsünü açar, bilgisayarda bağlantıyı kopyalar. */
export default function Paylas({ url, baslik }: { url: string; baslik: string }) {
  const [yazi, setYazi] = useState("Bu sayfayı paylaş");
  async function paylas() {
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ title: baslik, url }); } catch {} // vazgeçilirse bir şey yapma
      return;
    }
    try { await navigator.clipboard.writeText(url); setYazi("Bağlantı kopyalandı"); }
    catch { setYazi(url.replace("https://", "")); }
    setTimeout(() => setYazi("Bu sayfayı paylaş"), 3000);
  }
  return <button type="button" className="btn cizgi" onClick={paylas}><span aria-live="polite">{yazi}</span></button>;
}

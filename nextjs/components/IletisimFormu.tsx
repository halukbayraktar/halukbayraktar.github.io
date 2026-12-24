"use client";
import { useEffect, useRef, useState } from "react";

const ERISIM = "1696baa2-0b89-4c4c-b8e1-6246e7c336fc"; // Web3Forms herkese açık erişim anahtarı

export default function IletisimFormu() {
  const f = useRef<HTMLFormElement>(null);
  const [durum, setDurum] = useState<{ t: string; hata?: boolean }>({ t: "" });
  const [gonderiliyor, setG] = useState(false);

  useEffect(() => {
    // hCaptcha kutusunu, React sayfayı hazırladıktan sonra Web3Forms betiği çizer.
    const s = document.createElement("script");
    s.src = "https://web3forms.com/client/script.js";
    s.async = true; s.defer = true;
    document.body.appendChild(s);
    return () => { s.remove(); };
  }, []);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    const form = f.current!;
    if ((form.elements.namedItem("botcheck") as HTMLInputElement)?.checked) return;
    const cap = form.querySelector<HTMLTextAreaElement>('[name="h-captcha-response"]');
    if (!cap || !cap.value) { setDurum({ t: 'Lütfen göndermeden önce "Ben robot değilim" doğrulamasını tamamlayın.', hata: true }); return; }
    setG(true); setDurum({ t: "" });
    const ctl = new AbortController(), zaman = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: ctl.signal });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === false || j.success === "false") throw new Error(j.message || "hata");
      location.href = "/tesekkurler/";
    } catch {
      try { (window as any).hcaptcha?.reset(); } catch {}
      setDurum({ t: "Mesajınız şu anda gönderilemedi. Form servisi yanıt vermiyor; lütfen biraz sonra tekrar deneyin.", hata: true });
      setG(false);
    } finally { clearTimeout(zaman); }
  }

  return (
    <form className="form" ref={f} action="https://api.web3forms.com/submit" method="POST" onSubmit={gonder}>
      <input type="hidden" name="access_key" value={ERISIM} />
      <input type="hidden" name="subject" value="Haluk'un Kamarası · yeni mesaj" />
      <input type="hidden" name="from_name" value="halukbayraktar.com" />
      <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <div className="form-iki">
        <label>Ad Soyad *<input type="text" name="Ad Soyad" required autoComplete="name" /></label>
        <label>Cep telefonu *<input type="tel" name="Cep telefonu" required autoComplete="tel" pattern="[0-9 +()-]{10,20}" placeholder="+90 5xx xxx xx xx" /></label>
      </div>
      <div className="form-iki">
        <label>E-posta *<input type="email" name="email" required autoComplete="email" /></label>
        <label>Konu<input type="text" name="Konu" /></label>
      </div>
      <label>Mesaj<textarea name="Mesaj" rows={6} /></label>
      <div className="h-captcha" data-captcha="true" suppressHydrationWarning />
      <div className="form-alt">
        <button className="btn" type="submit" disabled={gonderiliyor}>{gonderiliyor ? "Gönderiliyor…" : "Gönder"}</button>
        <p className="not">* ile işaretli alanlar zorunludur.</p>
      </div>
      <p className={`durum${durum.hata ? " hata" : ""}`} role="status">{durum.t}</p>
    </form>
  );
}

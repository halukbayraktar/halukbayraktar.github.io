export const metadata = { title: "Teşekkürler" };
export default function Page() {
  return (
    <section className="mesaj-sayfa">
      <div className="wrap dar">
        <p className="ust">Bana Ulaşın</p>
        <h1>Mesajınız <em>ulaştı.</em></h1>
        <p>Teşekkürler, en kısa sürede dönüş yapılacaktır.</p>
        <a className="btn" href="/">Ana sayfaya dön →</a>
      </div>
    </section>
  );
}

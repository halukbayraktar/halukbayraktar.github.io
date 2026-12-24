export const metadata = { title: "Sayfa bulunamadı" };
export default function NotFound() {
  return (
    <section className="mesaj-sayfa">
      <div className="wrap dar">
        <p className="ust">404</p>
        <h1>Sayfa <em>bulunamadı.</em></h1>
        <p>Aradığınız sayfa taşınmış ya da kaldırılmış olabilir.</p>
        <a className="btn" href="/">Ana sayfaya dön →</a>
      </div>
    </section>
  );
}

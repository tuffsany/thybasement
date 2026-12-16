export default function Hero({ title, subtitle, image }) {
  return (
    <section className="hero" style={{ backgroundImage: image ? `url(${image})` : undefined }}>
      <h1 className="hero-title">{title}</h1>
      {subtitle && <p className="hero-subtitle">{subtitle}</p>}
    </section>
  );
}
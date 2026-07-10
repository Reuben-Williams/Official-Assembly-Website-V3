type PageHeroProps = {
  label: string;
  title: string;
  text: string;
};

export function PageHero({ label, title, text }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-intro">
        <span className="section-label">{label}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

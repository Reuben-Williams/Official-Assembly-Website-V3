import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { alerts, newsItems } from "@/lib/site";

export const metadata = {
  title: "News",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        label="News & District Alerts"
        title="Updates residents can scan and trust."
        text="Static demo content is organized as structured cards so Supabase can later provide live posts, emergency alerts, and event announcements."
      />
      <section className="section">
        <div className="container news-grid">
          <div className="stack">
            {newsItems.map((item) => (
              <article className="card" key={item.title}>
                <div className="card-image">
                  <SmartImage src={item.image} alt={item.title} sizes="(max-width: 980px) 100vw, 58vw" />
                </div>
                <div className="card-body">
                  <span className="tag">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="date">{item.date}</span>
                </div>
              </article>
            ))}
          </div>
          <aside className="stack">
            {alerts.map((alert) => {
              const Icon = alert.icon;
              return (
                <article className="alert-card" key={alert.title}>
                  <Icon size={24} aria-hidden="true" />
                  <h3>{alert.title}</h3>
                  <p>{alert.text}</p>
                </article>
              );
            })}
          </aside>
        </div>
      </section>
    </>
  );
}

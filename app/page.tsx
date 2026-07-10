import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ButtonLink";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SmartImage } from "@/components/SmartImage";
import { alerts, images, newsItems, quickServices, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="section-label">{site.district}</span>
            <h1>Constituent service with a clear path forward.</h1>
            <p className="lead">
              A modern district portal for residents to follow updates, find resources, request help, and stay connected
              with Assemblywoman Carmen Morales.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/contact">Get help with an issue</ButtonLink>
              <ButtonLink href="/newsletter" variant="secondary">
                Join the newsletter
              </ButtonLink>
              <ButtonLink href="/resources" variant="outline">
                Browse resources
              </ButtonLink>
            </div>
          </div>
          <div className="hero-media" aria-label="Assemblywoman Carmen Morales portrait">
            <div className="hero-image">
              <SmartImage
                src={images.hero}
                alt="Assemblywoman Carmen Morales standing at an official district event backdrop"
                priority
                sizes="(max-width: 980px) 100vw, 46vw"
              />
            </div>
            <div className="hero-card">
              <strong>Prepared for residents first.</strong>
              <span>GitHub Pages demo now, Vercel and Supabase-ready when the final domain and data model are set.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">Quick Services</span>
              <h2>Start with the help you need.</h2>
            </div>
            <p>Clear entry points keep the website useful for residents, not just informational.</p>
          </div>
          <div className="grid-3">
            {quickServices.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card card" key={service.title}>
                  <Icon size={30} aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container news-grid">
          <div className="stack">
            <div className="section-header">
              <div>
                <span className="section-label">Latest Updates</span>
                <h2>News and district alerts.</h2>
              </div>
              <ButtonLink href="/news" variant="outline">
                View all <ArrowRight size={17} />
              </ButtonLink>
            </div>
            <article className="card">
              <div className="card-image">
                <SmartImage src={newsItems[0].image} alt={newsItems[0].title} sizes="(max-width: 980px) 100vw, 58vw" />
              </div>
              <div className="card-body">
                <span className="tag">{newsItems[0].category}</span>
                <h3>{newsItems[0].title}</h3>
                <p>{newsItems[0].summary}</p>
                <span className="date">{newsItems[0].date}</span>
              </div>
            </article>
          </div>
          <aside className="stack" aria-label="District alerts">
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

      <section className="section">
        <div className="container split-grid">
          <div className="media-frame">
            <SmartImage
              src={images.communityHall}
              alt="Community members gathered for a public district meeting"
              sizes="(max-width: 980px) 100vw, 46vw"
            />
          </div>
          <div className="copy-stack">
            <span className="section-label">Community Office</span>
            <h2>Built around events, services, and direct communication.</h2>
            <p>
              The current demo keeps the site static for GitHub Pages while structuring the content so Vercel and
              Supabase can later power live news, newsletter submissions, contact messages, and social updates.
            </p>
            <div className="stat-strip">
              <div>
                <strong>9</strong>
                <span>Static routes</span>
              </div>
              <div>
                <strong>190</strong>
                <span>Local images</span>
              </div>
              <div>
                <strong>1</strong>
                <span>Shared content system</span>
              </div>
            </div>
            <ButtonLink href="/community-spotlight">See community spotlight</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container split-grid">
          <div className="copy-stack">
            <span className="section-label">Stay Informed</span>
            <h2>Newsletter-ready, even before the database is connected.</h2>
            <p>
              In demo mode, forms confirm locally. Once Supabase credentials and public insert policies are added, the
              same form can write to the configured table.
            </p>
          </div>
          <div className="form-panel">
            <NewsletterForm compact />
          </div>
        </div>
      </section>
    </>
  );
}

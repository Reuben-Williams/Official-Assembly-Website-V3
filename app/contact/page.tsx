import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { officeContacts } from "@/lib/site";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact & Community Survey"
        title="Reach the office and share district priorities."
        text="Office contact values are intentionally marked pending until the owner confirms final public phone, email, address, and domain details."
      />
      <section className="section">
        <div className="container news-grid">
          <div className="form-panel">
            <ContactForm />
          </div>
          <aside className="stack">
            {officeContacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <article className="contact-card" key={contact.title}>
                  <Icon size={24} aria-hidden="true" />
                  <h3>{contact.title}</h3>
                  {contact.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </article>
              );
            })}
          </aside>
        </div>
      </section>
    </>
  );
}

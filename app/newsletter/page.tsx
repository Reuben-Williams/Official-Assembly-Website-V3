import { NewsletterForm } from "@/components/NewsletterForm";
import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { images } from "@/lib/site";

export const metadata = {
  title: "Newsletter",
};

export default function NewsletterPage() {
  return (
    <>
      <PageHero
        label="Newsletter"
        title="Stay informed without hunting for updates."
        text="The subscription flow helps residents receive office updates, community news, and election reminders."
      />
      <section className="section">
        <div className="container split-grid">
          <div className="media-frame">
            <SmartImage src={images.reception} alt="Campaign reception invitation" sizes="(max-width: 980px) 100vw, 46vw" />
          </div>
          <div className="form-panel">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}

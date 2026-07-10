import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { images } from "@/lib/site";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About the Assemblywoman"
        title="Leadership rooted in district service."
        text="This page is structured for a polished owner demo now and can later be updated with confirmed biography, office history, committee work, and official district facts."
      />
      <section className="section">
        <div className="container split-grid">
          <div className="media-frame">
            <SmartImage src={images.portrait} alt="Carmen Morales campaign portrait graphic" sizes="(max-width: 980px) 100vw, 46vw" />
          </div>
          <div className="copy-stack">
            <span className="section-label">Public Service</span>
            <h2>A district portal for people who need answers quickly.</h2>
            <p>
              The design emphasizes casework, resource navigation, event visibility, and plain-language updates. Final
              biography and office credentials should be reviewed with the owner before production launch.
            </p>
            <p>
              The content model keeps biography, priorities, legislation, and recognitions separate so each can become
              editable through Supabase later without rebuilding the page.
            </p>
            <ButtonLink href="/contact">Contact the office</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container grid-3">
          {["Affordability", "Education", "Community safety"].map((priority) => (
            <article className="service-card card" key={priority}>
              <h3>{priority}</h3>
              <p>
                Priority copy is ready for final campaign or official-office review before moving from demo language to
                verified public statements.
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

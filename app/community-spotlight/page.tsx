import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { spotlightItems } from "@/lib/site";

export const metadata = {
  title: "Community Spotlight",
};

export default function CommunitySpotlightPage() {
  return (
    <>
      <PageHero
        label="Community Spotlight"
        title="Show the people and partnerships behind the work."
        text="The original placeholder community portraits have been replaced with local event and service images already in the project folder."
      />
      <section className="section">
        <div className="container grid-3">
          {spotlightItems.map((item) => (
            <article className="card" key={item.title}>
              <div className="card-image">
                <SmartImage src={item.image} alt={item.title} sizes="(max-width: 980px) 50vw, 30vw" />
              </div>
              <div className="card-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

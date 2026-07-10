import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { socialPosts } from "@/lib/site";

export const metadata = {
  title: "Social Media Hub",
};

export default function SocialPage() {
  return (
    <>
      <PageHero
        label="Social Media Hub"
        title="A curated stream for public updates."
        text="Static social cards keep the GitHub Pages demo complete. Later, this page can pull curated posts or embeds once the production platform is chosen."
      />
      <section className="section">
        <div className="container grid-3">
          {socialPosts.map((post) => (
            <article className="card" key={post.title}>
              <div className="card-image">
                <SmartImage src={post.image} alt={post.title} sizes="(max-width: 980px) 50vw, 30vw" />
              </div>
              <div className="card-body">
                <span className="tag">{post.channel}</span>
                <h3>{post.title}</h3>
                <p>{post.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

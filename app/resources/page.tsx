import { PageHero } from "@/components/PageHero";
import { resourceGroups } from "@/lib/site";

export const metadata = {
  title: "Resources",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        label="District Resources"
        title="One place to begin common service requests."
        text="Resource categories are set up as structured content so the office can later manage links and descriptions from Supabase."
      />
      <section className="section">
        <div className="container grid-4">
          {resourceGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article className="resource-card" key={group.title}>
                <Icon size={28} aria-hidden="true" />
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link}>{link}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

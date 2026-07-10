import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { images } from "@/lib/site";

export const metadata = {
  title: "Voting Information",
};

export default function VotingPage() {
  return (
    <>
      <PageHero
        label="Voting Information"
        title="Clear election information for every resident."
        text="This demo keeps voting guidance high-level until the office confirms exact links, dates, and election-board resources."
      />
      <section className="section">
        <div className="container split-grid">
          <div className="media-frame">
            <SmartImage src={images.votingPlan} alt="Voters reviewing election materials" sizes="(max-width: 980px) 100vw, 46vw" />
          </div>
          <div className="copy-stack">
            <span className="section-label">Election Center</span>
            <h2>Register, prepare, and know where to vote.</h2>
            <ul className="timeline">
              <li>
                <strong>Step 1</strong>
                <span>Confirm registration status through the official election authority.</span>
              </li>
              <li>
                <strong>Step 2</strong>
                <span>Review early voting, vote-by-mail, and polling-place deadlines.</span>
              </li>
              <li>
                <strong>Step 3</strong>
                <span>Save election reminders from the office newsletter once dates are confirmed.</span>
              </li>
            </ul>
            <ButtonLink href="/newsletter" variant="secondary">
              Get election reminders
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

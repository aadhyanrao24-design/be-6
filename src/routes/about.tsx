import { createFileRoute } from "@tanstack/react-router";

import {
  PageMeta,
  CtaBand,
  PageHeader,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
} from "@/components/marketing-site";
import { AUTHOR_NAME, pageHead, SOURCE_URL, UPDATED, UPDATED_LABEL } from "@/lib/seo";

const title = "About This Project | BE 6 SPORTEQ Guide";
const description =
  "About the independent BE 6 SPORTEQ student buyer guide: project details, research sources and editorial disclosure.";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/about",
      image: photoUrl("frontGraphite", 1200),
      crumbs: [{ name: "About", path: "/about" }],
      extraSchema: [
        {
          "@type": "AboutPage",
          name: title,
          description,
          dateModified: UPDATED,
          author: { "@type": "Person", name: AUTHOR_NAME },
        },
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteFrame>
      <PageHeader
        title="About this project"
        copy="An independent student-built guide to the Mahindra BE 6 SPORTEQ."
      />

      <Section id="overview" bare>
        <SectionHead kicker="Project overview" title="Who made this guide?" />
        <dl className="compare-rows">
          <div className="compare-row"><dt>Created by</dt><dd>BBA Marketing student team</dd></div>
          <div className="compare-row"><dt>Institution</dt><dd>Atlas SkillTech University, Mumbai</dd></div>
          <div className="compare-row"><dt>Project brief</dt><dd>Schbang × Atlas</dd></div>
          <div className="compare-row"><dt>Purpose</dt><dd>Make BE 6 SPORTEQ product information easier to compare and understand</dd></div>
          <div className="compare-row"><dt>Last reviewed</dt><dd><time dateTime={UPDATED}>{UPDATED_LABEL}</time></dd></div>
        </dl>
      </Section>

      <Section id="method" bare>
        <SectionHead kicker="Research method" title="How we handle information" />
        <dl className="compare-rows">
          <div className="compare-row"><dt>Specifications, prices and warranty</dt><dd><a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">Mahindra official BE 6 SPORTEQ page</a></dd></div>
          <div className="compare-row"><dt>Independent range test</dt><dd>Autocar India road test of the 79 kWh version</dd></div>
          <div className="compare-row"><dt>Running costs</dt><dd>Illustrative calculations with assumptions shown alongside the estimates</dd></div>
          <div className="compare-row"><dt>Missing evidence</dt><dd>We do not invent test figures where no comparable result is cited</dd></div>
        </dl>
      </Section>

      <Section id="disclosure" bare>
        <SectionHead kicker="Important" title="Independent student project" />
        <div className="prose">
          <p>
            This is coursework, not Mahindra&rsquo;s official website. The project is not
            affiliated with, endorsed by or sponsored by Mahindra &amp; Mahindra. Product names
            and trademarks belong to their respective owners.
          </p>
          <p>
            The contact-page test-drive form is a demonstration only. It does not send or store
            submissions; do not enter real personal details. For binding specifications, prices
            or warranty decisions, check Mahindra&rsquo;s official material or contact an
            authorised dealer.
          </p>
          <p className="prose-byline">Written by {AUTHOR_NAME}.</p>
        </div>
      </Section>

      <CtaBand
        photo="frontGraphite"
        alt="Graphite BE 6 SPORTEQ front three-quarter view in a studio"
        title="Explore the BE 6"
      />
      <PageMeta />
    </SiteFrame>
  );
}

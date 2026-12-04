import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import {
  PageHeader,
  PageMeta,
  Section,
  SectionHead,
  SiteFrame,
} from "@/components/marketing-site";
import { pageHead, SOURCE_URL, UPDATED } from "@/lib/seo";

const title = "Press & Media | BE 6 SPORTEQ Student Guide";
const description =
  "Press information, project background, key BE 6 SPORTEQ facts and source links for the independent Atlas SkillTech University student buyer guide.";

const facts = [
  ["Project", "Independent student buyer guide to the Mahindra BE 6 SPORTEQ"],
  ["Created by", "BBA Marketing student team, Atlas SkillTech University, Mumbai"],
  ["Project context", "Schbang × Atlas student brief"],
  ["Coverage", "Battery options, claimed and road-tested range, charging costs, warranty and road-trip planning"],
  ["Published", "28 November 2026"],
  ["Last reviewed", UPDATED],
];

function PressPage() {
  return (
    <SiteFrame>
      <PageHeader
        title="Press & media"
        copy="Project information and verified facts for anyone writing about this student-built BE 6 SPORTEQ guide."
      />

      <Section id="overview" bare>
        <SectionHead kicker="About the project" title="An independent student buyer guide" />
        <div className="prose">
          <p>
            This website is a coursework project created by a BBA Marketing student team at Atlas
            SkillTech University, Mumbai, for the Schbang × Atlas brief. It explains the Mahindra
            BE 6 SPORTEQ using manufacturer information, a named independent road test and clearly
            labelled cost estimates.
          </p>
          <p>
            The project is not Mahindra&rsquo;s official website and is not affiliated with,
            endorsed by or sponsored by Mahindra &amp; Mahindra. The team does not represent the
            manufacturer or its dealers.
          </p>
        </div>
      </Section>

      <Section id="facts" bare>
        <SectionHead kicker="Quick facts" title="Project fact sheet" />
        <dl className="compare-rows">
          {facts.map(([label, value]) => (
            <div className="compare-row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="figures" bare>
        <SectionHead kicker="Evidence and figures" title="What the guide reports" />
        <div className="prose">
          <p>
            Mahindra&rsquo;s stated MIDC ranges are 557 km for the 59 kWh battery, 651 km for the
            70 kWh battery and 683 km for the 79 kWh battery. These are manufacturer-claimed,
            certified-cycle figures, not guaranteed everyday distances.
          </p>
          <p>
            The guide cites Autocar India&rsquo;s independent test of the 79 kWh version: about
            449 km overall, comprising 439 km in city driving and 459 km on the highway. The guide
            does not assign independent test results to the 59 kWh or 70 kWh versions.
          </p>
          <p>
            Running-cost examples are estimates based on stated electricity and fuel-price
            assumptions. They are not a quote for an individual driver&rsquo;s bill.
          </p>
        </div>
        <ul className="source-list">
          <li>
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
              <span>
                <strong>Mahindra BE 6 SPORTEQ official page</strong>
                Manufacturer specifications, claimed range and warranty information.
              </span>
              <ExternalLink aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="https://www.autocarindia.com/car-reviews-amp/mahindra-be-6-road-test-review-437526" target="_blank" rel="noopener noreferrer">
              <span>
                <strong>Autocar India BE 6 road test</strong>
                Independent automotive road-test figures cited in this guide.
              </span>
              <ExternalLink aria-hidden="true" />
            </a>
          </li>
        </ul>
      </Section>

      <Section id="contact" bare>
        <SectionHead kicker="Corrections and enquiries" title="Get in touch through the project team" />
        <div className="prose">
          <p>
            This student project does not publish a dedicated media inbox. For a correction,
            identify the page and passage, and include the original source that supports the change.
            Please use the project team&rsquo;s established Atlas SkillTech University communication
            channel to pass it on.
          </p>
          <p>
            Please contact Mahindra or an authorised dealer for official product statements,
            current prices, vehicle specifications and warranty decisions.
          </p>
        </div>
      </Section>
      <PageMeta />
    </SiteFrame>
  );
}

export const Route = createFileRoute("/press")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/press",
      image: "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dwc2d0ff86/BE6_SPORTEQ/GALLERY/Freedom_Still_MS_0001.jpg?sw=1200&q=80",
      crumbs: [{ name: "Press & media", path: "/press" }],
      extraSchema: [
        {
          "@type": "AboutPage",
          name: title,
          description,
          dateModified: UPDATED,
        },
      ],
    }),
  component: PressPage,
});

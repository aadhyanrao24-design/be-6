import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  PageHeader,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
  TrustLine,
} from "@/components/marketing-site";
import {
  AUTHOR_NAME,
  CONTACT_EMAIL,
  pageHead,
  SOURCE_URL,
  UPDATED,
  UPDATED_LABEL,
} from "@/lib/seo";

const title = "About This Project | BE 6 SPORTEQ Guide";
const description =
  "Who wrote this BE 6 SPORTEQ guide, how we check every figure against Mahindra's official site, and how to reach us. A student project at Atlas SkillTech University.";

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
        copy="Who wrote this guide, and how we check what goes on it."
      />

      <TrustLine />

      <Section id="who" bare>
        <SectionHead kicker="Who we are" title="A student team, not a dealership" />
        <div className="prose">
          <p>
            We are a BBA Marketing student team at Atlas SkillTech University in Mumbai. We built
            this guide for the Schbang &times; Atlas brief on Mahindra&rsquo;s Electric Origin SUVs,
            which asked us to take one real brand and make its product genuinely easy to understand
            online.
          </p>
          <p>
            We are not Mahindra, we are not a dealership, and nobody pays us. That shapes what this
            site is for: we have no reason to talk up a number, so we quote the claimed figure and
            the real-world figure side by side and tell you which test produced each one.
          </p>
        </div>
      </Section>

      <Section id="how" bare>
        <SectionHead kicker="How we work" title="Where every figure comes from" />
        <div className="prose">
          <p>
            Prices, claimed range, warranty terms and the Charge_iN network come from
            Mahindra&rsquo;s official BE 6 SPORTEQ page and press releases at{" "}
            <a href={SOURCE_URL} rel="noopener noreferrer" target="_blank">
              mahindraelectricsuv.com
            </a>
            . We read that page in full, wrote each claim down, and checked the wording again before
            publishing. Where we could not confirm something against that source, we removed it
            rather than guess.
          </p>
          <p>
            Mahindra publishes a claimed range, and the press tests a real one. The claimed figure
            is MIDC certified: 557 km for the 59 kWh pack, 651 km for 70 kWh and 683 km for 79 kWh.
            The tested figure comes from Autocar India&rsquo;s road test of the 79 kWh car, which
            covered about 449 km on a charge, 439 km in city traffic and 459 km on the highway. We
            quote both, and because only the 79 kWh pack has a published independent test, we give
            no tested figure at all for the other two rather than estimate one.
          </p>
          <p>
            All photographs on this site are Mahindra&rsquo;s own press and gallery images of the BE
            6 SPORTEQ, used to show the car accurately rather than to dress up the page.
          </p>
        </div>
      </Section>

      <Section id="disclosure" bare>
        <SectionHead kicker="Disclosure" title="What this site is, and what it is not" />
        <div className="prose">
          <p>
            This is a student project for coursework. It is not an official Mahindra website and it
            is not affiliated with, endorsed by or sponsored by Mahindra &amp; Mahindra. All
            trademarks and product images belong to Mahindra. For a binding price, specification or
            warranty term, check{" "}
            <a href={SOURCE_URL} rel="noopener noreferrer" target="_blank">
              Mahindra&rsquo;s own page
            </a>{" "}
            or an authorised dealer.
          </p>
          <p>
            The test-drive form on the contact page shows how a booking flow would work. It stores
            nothing, sends nothing and sets no tracking cookies: whatever you type stays in your own
            browser and is gone when you close the tab. Because of that, please put made-up details
            into it rather than your real email or phone number.
          </p>
          <p>
            We carry no advertising, no affiliate links and no sponsored placements. If we get
            something wrong, we would like to fix it: write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will correct the page and
            change the review date below.
          </p>
          <p className="prose-byline">
            Written by {AUTHOR_NAME}. Last reviewed <time dateTime={UPDATED}>{UPDATED_LABEL}</time>.
          </p>
        </div>
      </Section>

      <CtaBand
        photo="frontGraphite"
        alt="Graphite BE 6 SPORTEQ front three-quarter view in a studio"
        title="See the car for yourself"
      />
    </SiteFrame>
  );
}

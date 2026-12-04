import { createFileRoute } from "@tanstack/react-router";

import {
  batteries,
  BookButton,
  CtaBand,
  FeatureList,
  PageHero,
  Section,
  SectionHead,
  SiteFrame,
  TextLink,
} from "@/components/marketing-site";

const title = "BE 6 SPORTEQ Range | 59, 70 & 79 kWh Compared";
const description =
  "Compare BE 6 SPORTEQ range for the 59, 70 and 79 kWh batteries: MIDC claimed range up to 708 km and real-world range up to 500+ km.";

export const Route = createFileRoute("/be-6-real-range")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: "/be6-still-highway.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RangePage,
});

function RangePage() {
  return (
    <SiteFrame>
      <PageHero
        image="/be6-still-highway.jpg"
        alt="BE 6 driving on an open highway through green hills"
        title="BE 6 SPORTEQ"
        copy="Three battery packs, eight variants, from ₹19.45 Lakh. Here is the range, the price and what you get."
        position="60% 50%"
      />

      <Section id="compare" tone="white">
        <SectionHead
          title="Compare the batteries"
          copy="Claimed range comes from the MIDC test cycle. Real-world range comes from Mahindra's own city tests."
        />
        <div className="compare">
          {batteries.map((battery) => (
            <article
              key={battery.id}
              className={`compare-col${battery.id === "79" ? " compare-col--top" : ""}`}
            >
              <h3 className="compare-battery">{battery.label} battery</h3>
              <dl className="compare-rows">
                <div className="compare-row">
                  <dt>Claimed, MIDC</dt>
                  <dd>
                    {battery.midc} km<sup>†</sup>
                  </dd>
                </div>
                <div className="compare-row">
                  <dt>Real-world</dt>
                  <dd>
                    {battery.realWorld} km<sup>*</sup>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className="note-box">
          Real-world figures come from Mahindra internal tests at moderate temperature, city driving
          with low AC, on a dry road in the optimal drive mode. Expect less at highway speeds, in
          heat, or with the AC working hard.
        </p>
      </Section>

      <Section id="price">
        <div className="price-panel">
          <div className="split-text">
            <h2 className="h2">Price</h2>
            <p className="price-value">₹19.45 Lakh</p>
            <p className="body-lg">
              Starting ex-showroom price for the SPORTEQ One, with the battery included.
            </p>
            <div className="button-row">
              <BookButton />
            </div>
          </div>
          <dl className="price-list">
            <div>
              <dt>Variants</dt>
              <dd>One, Two, Three, Three+, Four, FE, FE Four, Launch Edition</dd>
            </div>
            <div>
              <dt>Battery packs</dt>
              <dd>59, 70 and 79 kWh, depending on variant</dd>
            </div>
            <div>
              <dt>Battery-as-a-Service</dt>
              <dd>Offered through finance partners</dd>
            </div>
            <div>
              <dt>Home charger</dt>
              <dd>11.2 kW option</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section id="features" tone="white">
        <SectionHead
          title="What you get"
          copy="The highlights Mahindra lists for the SPORTEQ."
          action={<TextLink to="/charging-road-trips">Charging &amp; road trips</TextLink>}
        />
        <FeatureList />
      </Section>

      <CtaBand
        image="/be6-still-highway-rear.jpg"
        alt="Rear view of a BE 6 on a hill road"
        title="Feel the range for yourself"
        copy="Take the BE 6 SPORTEQ out on roads you know."
      />
    </SiteFrame>
  );
}

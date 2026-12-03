import { ArrowRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ActionLink,
  ImagePlaceholder,
  PageIntro,
  PageSection,
  SiteFrame,
} from "@/components/marketing-site";

export const Route = createFileRoute("/be-6-real-range")({
  head: () => ({
    meta: [
      { title: "BE 6 Real Range | 59, 70 & 79 kWh" },
      {
        name: "description",
        content: "Compare BE 6 real range figures for 59, 70 and 79 kWh battery sizes, with Mahindra's city-test conditions explained.",
      },
      { property: "og:title", content: "BE 6 Real Range | 59, 70 & 79 kWh" },
      {
        property: "og:description",
        content: "Compare BE 6 real range figures for 59, 70 and 79 kWh battery sizes, with Mahindra's city-test conditions explained.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RangePage,
});

const ranges = [
  { battery: "59 kWh", range: "400+ km" },
  { battery: "70 kWh", range: "450+ km" },
  { battery: "79 kWh", range: "500+ km" },
];

function RangePage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Know the journey"
        title="BE 6 Real-World Range"
        description="Three battery sizes, three stated city-test range figures. The right comparison starts with the conditions behind them."
      />

      <PageSection className="pt-0">
        <div className="range-cards" aria-label="BE 6 battery sizes and stated real-world range">
          {ranges.map((item, index) => (
            <article
              className={`range-card${index === 2 ? " range-card--featured" : ""}`}
              key={item.battery}
            >
              <p className="range-card-kicker">{item.battery} battery size</p>
              <p className="range-card-value">{item.range}</p>
              <p className="range-card-unit">Stated real-world range*</p>
            </article>
          ))}
        </div>
        <p className="range-note">
          *These figures are from Mahindra internal tests in city driving, moderate temperature,
          low AC, dry road and optimal drive mode. Highway range can differ. kWh means battery
          size; your range varies with speed, weather and AC use.
        </p>
      </PageSection>

      <PageSection className="pt-0">
        <div className="feature-banner">
          <ImagePlaceholder
            label="BE 6 SPORTEQ range banner photo"
            caption="Image placeholder · Add a BE 6 photo with clear vehicle visibility"
          />
          <div className="banner-copy">
            <p className="eyebrow">Made for more miles</p>
            <h2 className="section-title">From ₹19.45 Lakh*</h2>
            <p className="banner-subtitle">Lifetime Battery Warranty**</p>
            <ActionLink />
            <p className="banner-footnote">
              *Ex-showroom. **First registered private owner, terms apply.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection className="pt-0">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Keep exploring</p>
            <h2 className="section-title">Range is one part of the route</h2>
          </div>
          <Link className="text-link" to="/charging-road-trips">
            Charging & road trips <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </PageSection>
    </SiteFrame>
  );
}
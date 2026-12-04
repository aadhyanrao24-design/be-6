import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  FeatureList,
  PageHero,
  HighlightCarousel,
  Photo,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
  StatStrip,
  TextLink,
} from "@/components/marketing-site";

const title = "BE 6 Charging Time & Road Trips | SPORTEQ";
const description =
  "BE 6 SPORTEQ charging: 20–80% in about 20 minutes on a DC fast charger, an 11.2 kW home charger option, and a simple way to plan an EV road trip.";

const chargingOptions = [
  {
    name: "DC fast charging",
    copy: "20% to 80% in about 20 minutes on a suitable fast charger, adding up to 300 km of range.",
  },
  {
    name: "Charge_iN network",
    copy: "Mahindra's own network had 50 stations and 200 charging points, all 180 kW, as of September 2026.",
  },
  {
    name: "Public chargers in Me4U",
    copy: "Find about 35,000 public charging points through the Me4U app.",
  },
  {
    name: "Home charging",
    copy: "Add the 11.2 kW wall charger for overnight top-ups.",
  },
];

const steps = [
  {
    title: "Map your route",
    copy: "Set the destination and note the long stretches between towns.",
  },
  {
    title: "Mark your stops",
    copy: "Find fast chargers on the way in Me4U and plan a break at each one.",
  },
  {
    title: "Allow for conditions",
    copy: "Speed, heat and AC use all cut range, so keep a margin.",
  },
];

export const Route = createFileRoute("/charging-road-trips")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: photoUrl("charging", 1200) },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChargingPage,
});

function ChargingPage() {
  return (
    <SiteFrame>
      <PageHero
        photo="charging"
        alt="Grey BE 6 SPORTEQ plugged into a charger in a dark studio"
        title="Charging guide"
        copy="How to charge the BE 6 SPORTEQ at home and on the highway, and how to plan a road trip."
        position="55% 50%"
      />

      <StatStrip
        label="BE 6 charging in numbers"
        stats={[
          { label: "20–80% on DC fast charging", value: "20 min", mark: "**" },
          { label: "Range added in 20 minutes", value: "300 km", mark: "**" },
          { label: "Home charger option", value: "11.2 kW" },
          { label: "Public points in Me4U", value: "35,000" },
        ]}
      />

      <Section id="ways-to-charge" tone="white">
        <div className="split">
          <div className="split-media">
            <Photo
              name="rearGraphite"
              alt="Rear three-quarter view of a graphite BE 6 SPORTEQ"
              sizes="(min-width: 900px) 40vw, 90vw"
            />
          </div>
          <div className="split-text">
            <h2 className="h2">Ways to charge</h2>
            <p className="lede">
              At home overnight, or on the highway in the time it takes to eat.
            </p>
            <FeatureList items={chargingOptions} />
          </div>
        </div>
      </Section>

      <Section id="trip-plan">
        <SectionHead
          title="Plan your trip"
          copy="Three checks before a long drive."
          action={<TextLink to="/faq">Charging FAQs</TextLink>}
        />
        <ol className="steps">
          {steps.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </Section>

      <HighlightCarousel
        id="road-trip"
        kicker="On the road"
        title="Road-trip stops"
        items={[
          {
            photo: "topDownRed",
            title: "Set off with a full charge",
            copy: "Charge overnight at home before a long day out.",
          },
          {
            photo: "frontRed",
            title: "Stop at a fast charger",
            copy: "Up to 300 km of range in about 20 minutes.**",
          },
          {
            photo: "drift",
            title: "Pick your drive mode",
            copy: "Custom Drive Mode sets power, steering and suspension.",
          },
          {
            photo: "rearRed",
            title: "Keep a margin",
            copy: "Speed, heat and AC use all cut range.",
          },
        ]}
      />

      <CtaBand
        photo="topRed"
        alt="Red BE 6 SPORTEQ seen from above in a dark studio"
        title="Try a longer drive"
        copy="Book a test drive and ask about charging at your dealer."
      />
    </SiteFrame>
  );
}

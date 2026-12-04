import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  FeatureList,
  PageHero,
  RoadTripCarousel,
  Section,
  SectionHead,
  SiteFrame,
  StatStrip,
  TextLink,
} from "@/components/marketing-site";

const title = "BE 6 Charging Time & Road Trips | SPORTEQ";
const description =
  "BE 6 SPORTEQ charging: 20–80% in about 20 minutes on a DC fast charger, 7.2 or 11.2 kW home chargers, and a simple way to plan an EV road trip.";

const chargingOptions = [
  {
    name: "DC fast charging",
    copy: "20% to 80% in about 20 minutes on a suitable fast charger, adding up to 300 km of range.",
  },
  {
    name: "Charge_iN network",
    copy: "Mahindra's own network had 50 stations with 180 kW chargers as of September 2026.",
  },
  {
    name: "Public chargers in Me4U",
    copy: "Find about 35,000 public charging points through the Me4U app.",
  },
  {
    name: "Home charging",
    copy: "Choose a 7.2 kW or 11.2 kW wall charger for overnight top-ups.",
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
      { property: "og:image", content: "/be6-still-charging-stop.jpg" },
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
        image="/be6-still-charging-stop.jpg"
        alt="A red BE 6 plugged into a roadside fast charger"
        title="Charging & road trips"
        copy="Stop for a coffee, plug in, and get back on the road."
        position="55% 50%"
      />

      <StatStrip
        label="BE 6 charging in numbers"
        stats={[
          { label: "20–80% on DC fast charging", value: "20 min", mark: "**" },
          { label: "Range added in 20 minutes", value: "300 km", mark: "**" },
          { label: "Home charger options, kW", value: "7.2 / 11.2" },
          { label: "Public points in Me4U", value: "35,000" },
        ]}
      />

      <Section tone="white">
        <div className="split">
          <div className="split-media">
            <img
              src="/be6-still-cafe.jpg"
              alt="A driver drinks coffee in a café while the BE 6 charges outside"
              width={1600}
              height={900}
              loading="lazy"
            />
          </div>
          <div className="split-text">
            <h2 className="h2">Ways to charge</h2>
            <p className="body-lg">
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

      <RoadTripCarousel />

      <CtaBand
        image="/be6-still-road.jpg"
        alt="BE 6 on a winding ghat road"
        title="Try a longer drive"
        copy="Book a test drive and ask about charging at your dealer."
      />
    </SiteFrame>
  );
}

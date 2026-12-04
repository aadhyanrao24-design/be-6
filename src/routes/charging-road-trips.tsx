import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  FeatureList,
  PageHero,
  PhotoGallery,
  HighlightCarousel,
  icons,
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
  { name: "Charge_iN network", copy: "180 kW Mahindra fast chargers.", icon: icons.Zap },
  { name: "Me4U app", copy: "About 35,000 public points.", icon: icons.MapPin },
  { name: "Home charging", copy: "11.2 kW wall charger option.", icon: icons.House },
];

const steps = [
  { title: "Map your route", icon: icons.RouteIcon },
  { title: "Mark charging stops", icon: icons.MapPin },
  { title: "Keep a range margin", icon: icons.Thermometer },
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
        copy="At home or on the highway."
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
            <FeatureList items={chargingOptions} />
          </div>
        </div>
      </Section>

      <Section id="trip-plan">
        <SectionHead
          kicker="Before you go"
          title="Plan your trip"
          action={<TextLink to="/faq">Charging FAQs</TextLink>}
        />
        <ol className="steps">
          {steps.map(({ title, icon: Icon }, index) => (
            <li className="step" key={title}>
              <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
              <Icon className="step-icon" aria-hidden="true" />
              <h3>{title}</h3>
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
          },
          {
            photo: "frontRed",
            title: "Stop at a fast charger",
          },
          {
            photo: "drift",
            title: "Pick your drive mode",
          },
          {
            photo: "rearRed",
            title: "Keep a margin",
          },
        ]}
      />

      <PhotoGallery
        id="photos"
        kicker="Gallery"
        title="Tech for the trip"
        slots={[
          {
            file: "guide-1.jpg",
            label: "Custom Drive Mode on the centre screen",
            fallback: "driveModes",
          },
          { file: "guide-2.jpg", label: "TEQ_Talk with Google Gemini on screen", fallback: "maia" },
        ]}
      />

      <CtaBand
        photo="topRed"
        alt="Red BE 6 SPORTEQ seen from above in a dark studio"
        title="Try a longer drive"
      />
    </SiteFrame>
  );
}

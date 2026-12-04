import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { TripPlanner } from "@/components/trip-planner";

import {
  PageMeta,
  CtaBand,
  FeatureList,
  PageHero,
  PhotoGallery,
  HighlightCarousel,
  icons,
  Photo,
  photoUrl,
  Section,
  SectionRail,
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
    name: "Charge_iN network",
    copy: "50 Mahindra stations with 180 kW chargers on highway corridors, open to every EV brand. The first two are Hoskote on NH75 out of Bengaluru and Murthal on NH44 out of Delhi, and Mahindra is aiming for 250 stations by December 2027.",
    icon: icons.Zap,
  },
  { name: "Me4U app", copy: "About 35,000 public points.", icon: icons.MapPin },
  { name: "Home charging", copy: "11.2 kW wall charger option.", icon: icons.House },
];

const steps = [
  { title: "Map your route", icon: icons.RouteIcon },
  { title: "Mark charging stops", icon: icons.MapPin },
  { title: "Keep a range margin", icon: icons.Thermometer },
];

export const Route = createFileRoute("/charging-road-trips")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/charging-road-trips",
      image: photoUrl("charging", 1200),
      crumbs: [{ name: "Guide", path: "/charging-road-trips" }],
      extraSchema: [
        {
          "@type": "HowTo",
          name: "How to plan a BE 6 SPORTEQ road trip",
          description:
            "Three checks before a long drive in the Mahindra BE 6 SPORTEQ electric SUV coupe.",
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "Map your route",
              text: "Set your route before you leave so you know the distance and the terrain.",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Mark charging stops",
              text: "Find Charge_iN and public chargers along the way in the Me4U app.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Keep a range margin",
              text: "Speed, heat and AC use all cut range, so leave room beyond the claimed figure.",
            },
          ],
        },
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

      <SectionRail page="/charging-road-trips" />

      <StatStrip
        label="BE 6 charging in numbers"
        stats={[
          { label: "20–80% on DC fast charging", value: "20 min", mark: "**" },
          { label: "Range added in 20 minutes", value: "300 km", mark: "**" },
          { label: "Home charger option", value: "11.2 kW" },
          { label: "Public points in Me4U", value: "35,000" },
          { label: "Charge_iN highway stations", value: "50" },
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

      <Section id="trip-planner" bare>
        <TripPlanner />
      </Section>

      <HighlightCarousel
        id="road-trip"
        kicker="On the road"
        title="Road-trip stops"
        items={[
          {
            photo: "topDownRed",
            alt: "Red BE 6 SPORTEQ seen from directly above in a dark studio",
            title: "Set off with a full charge",
          },
          {
            photo: "frontRed",
            alt: "Red BE 6 SPORTEQ Formula E Freedom Edition, front three-quarter view",
            title: "Stop at a fast charger",
          },
          {
            photo: "drift",
            alt: "BE 6 SPORTEQ kicking up dust in Drift Mode",
            title: "Pick your drive mode",
          },
          {
            photo: "rearRed",
            alt: "Rear of a red BE 6 SPORTEQ with its tail-light bar glowing",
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
      <PageMeta />
    </SiteFrame>
  );
}

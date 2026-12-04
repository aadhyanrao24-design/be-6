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
    copy: "50 highway stations with 180 kW chargers, open to all EV brands. Current locations and rollout plans can change; check the network before departure.",
    icon: icons.Zap,
  },
  { name: "Me4U app", copy: "Lists around 35,000 public charging points.", icon: icons.MapPin },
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

      <Section id="trip-planner" bare>
        <TripPlanner />
      </Section>

      <Section id="trip-plan">
        <SectionHead
          kicker="Before you go"
          title="Plan your trip"
          action={<TextLink to="/faq">Charging FAQs</TextLink>}
        />
        <dl className="compare-rows trip-checks">
          <div className="compare-row"><dt><span className="trip-check-number">01</span><span>Map your route</span></dt><dd>Check total distance, terrain and expected conditions.</dd></div>
          <div className="compare-row"><dt><span className="trip-check-number">02</span><span>Mark charging stops</span></dt><dd>Confirm live availability and connector compatibility.</dd></div>
          <div className="compare-row"><dt><span className="trip-check-number">03</span><span>Keep a range margin</span></dt><dd>Leave a buffer for speed, weather, traffic and detours.</dd></div>
        </dl>
      </Section>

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
            <p className="fine-print">Network size and station availability can change. Check the charger status and connector details in the relevant app before setting off.</p>
          </div>
        </div>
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

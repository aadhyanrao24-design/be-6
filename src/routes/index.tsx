import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";

import {
  BatteryCards,
  ButtonLink,
  Collage,
  CtaBand,
  HighlightCarousel,
  HomeHero,
  PhotoGallery,
  QuickAnswers,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
  StatStrip,
  TextLink,
  TrustLine,
} from "@/components/marketing-site";

const title = "BE 6 SPORTEQ | Range, Charging & Test Drive";
const description =
  "Mahindra BE 6 (BE 6 SPORTEQ): 683 km claimed range, about 449 km road tested, 20-80% in roughly 20 minutes, about Rs 1.6 per km. From Rs 19.45 Lakh.";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/",
      image: photoUrl("frontRed", 1200),
      extraSchema: [
        {
          "@type": "ItemList",
          name: "BE 6 SPORTEQ battery packs",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "59 kWh: 557 km claimed (MIDC)",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "70 kWh: 651 km claimed (MIDC)",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "79 kWh: 683 km claimed (MIDC), about 449 km in Autocar India road test",
            },
          ],
        },
      ],
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteFrame>
      <HomeHero />

      <TrustLine />

      <div id="numbers">
        <StatStrip
          label="BE 6 SPORTEQ in numbers"
          stats={[
            { label: "Claimed range, 79 kWh", value: "683 km", mark: "†" },
            { label: "Road tested, 79 kWh", value: "449 km", mark: "*" },
            { label: "20–80% on DC fast charging", value: "20 min", mark: "**" },
            { label: "Charging at home, per km", value: "₹1.6", mark: "‡" },
          ]}
        />
      </div>

      <Collage
        kicker="Cockpit"
        title="Three screens. One driver."
        images={[
          { name: "dashboard", alt: "Three-screen digital cockpit of the BE 6 SPORTEQ" },
          { name: "cabin", alt: "Racing Tan cabin seen from the rear seats" },
          { name: "ambient", alt: "Dashboard lit by ambient lighting at night" },
        ]}
        actions={
          <ButtonLink to="/be-6-real-range" hash="features">
            What you get
          </ButtonLink>
        }
      />

      <HighlightCarousel
        kicker="Formula E Freedom Edition"
        title="Built to be driven"
        items={[
          {
            photo: "decal",
            alt: "Tricolour Freedom Edition decal on the side of the BE 6 SPORTEQ",
            title: "Freedom decal",
          },
          {
            photo: "wheel",
            alt: "20-inch aerodynamic alloy wheel of the BE 6 SPORTEQ",
            title: "R20 alloy wheels",
          },
          {
            photo: "seats",
            alt: "Formula E inspired seat with badging and illuminated detailing",
            title: "Formula E seats",
          },
          {
            photo: "drift",
            alt: "BE 6 SPORTEQ drifting through dust with Drift Mode engaged",
            title: "Drift Mode",
          },
          {
            photo: "platform",
            alt: "Cutaway of the INGLO platform showing the adaptive suspension",
            title: "Adaptive suspension",
          },
        ]}
      />

      <PhotoGallery
        id="gallery"
        kicker="Gallery"
        title="Up close"
        slots={[
          {
            file: "home-1.jpg",
            label: "Black BE 6 SPORTEQ from above, rear view",
            fallback: "topRearGraphite",
          },
          {
            file: "home-2.jpg",
            label: "Front wheel and headlamp detail",
            fallback: "wheelGraphite",
          },
          {
            file: "home-3.jpg",
            label: "BE steering wheel and driver display",
            fallback: "steering",
          },
          {
            file: "home-4.jpg",
            label: "Top-down view of the Infinity Roof",
            fallback: "roofGraphite",
          },
        ]}
      />

      <QuickAnswers
        items={[
          {
            question: "How far does the BE 6 really go on one charge?",
            answer:
              "The 79 kWh BE 6 SPORTEQ is rated at 683 km on the official MIDC test. In Autocar India's road test it covered about 449 km on a charge: 439 km in city traffic and 459 km on the highway. That is Bengaluru to Coorg with room to spare.",
          },
          {
            question: "How long does charging take?",
            answer:
              "On a DC fast charger powerful enough for its battery, every BE 6 goes from 20% to 80% in about 20 minutes, roughly a coffee break. At home, an 11.2 kW wall charger fills it from 10% to 100% in 6 to 8 hours, so you charge overnight.",
          },
          {
            question: "What does it cost per kilometre?",
            answer:
              "Charging at home in Bengaluru works out at about ₹1.6 per km, at roughly ₹8 a unit of electricity. Public fast chargers come to about ₹3.9 per km. A petrol hatchback doing 15 km a litre costs about ₹7.4 per km at today's Bengaluru price.",
          },
          {
            question: "What does the battery warranty cover?",
            answer:
              "The first private owner gets a lifetime warranty on the high-voltage battery, the main battery that drives the car, with terms applying. If the car is sold, the battery stays covered for 10 years or 2,00,000 km from the original delivery date, whichever comes first.",
          },
        ]}
      />

      <Section id="batteries">
        <SectionHead
          kicker="Range"
          title="Choose your battery"
          action={<TextLink to="/be-6-real-range">Compare all three</TextLink>}
        />
        <BatteryCards />
      </Section>

      <CtaBand
        photo="rearRed"
        alt="Rear of a red BE 6 SPORTEQ with its tail-light bar glowing"
        title="Feel it on the road"
        position="50% 60%"
      />
    </SiteFrame>
  );
}

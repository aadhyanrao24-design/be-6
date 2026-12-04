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
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
  StatStrip,
  TextLink,
} from "@/components/marketing-site";

const title = "BE 6 SPORTEQ | Range, Charging & Test Drive";
const description =
  "Mahindra BE 6 SPORTEQ: 500+ km real-world range, 20-80% in about 20 minutes on DC fast charging, from Rs 19.45 Lakh. Book a test drive.";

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
              name: "59 kWh: 573 km claimed, 400+ km real-world",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "70 kWh: 651 km claimed, 450+ km real-world",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "79 kWh: 708 km claimed, 500+ km real-world",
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

      <div id="numbers">
        <StatStrip
          label="BE 6 SPORTEQ in numbers"
          stats={[
            { label: "Real-world range, 79 kWh", value: "500+ km", mark: "*" },
            { label: "20–80% on DC fast charging", value: "20 min", mark: "**" },
            { label: "Starting price, ex-showroom", value: "₹19.45 Lakh" },
            { label: "Variants", value: "8" },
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

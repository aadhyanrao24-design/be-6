import { createFileRoute } from "@tanstack/react-router";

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
  "Mahindra BE 6 SPORTEQ: 500+ km real-world range, 20–80% in about 20 minutes on DC fast charging, from ₹19.45 Lakh. Book a test drive.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: photoUrl("frontRed", 1200) },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
            title: "Freedom decal",
          },
          {
            photo: "wheel",
            title: "R20 alloy wheels",
          },
          {
            photo: "seats",
            title: "Formula E seats",
          },
          {
            photo: "drift",
            title: "Drift Mode",
          },
          {
            photo: "platform",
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

import { createFileRoute } from "@tanstack/react-router";

import {
  BatteryCards,
  BookButton,
  ButtonLink,
  ColourPicker,
  CtaBand,
  HeroScrollCue,
  HeroVideo,
  Mosaic,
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
      { property: "og:image", content: "/be6-still-road.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: "/be6-still-road.jpg" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteFrame>
      <section className="hero">
        <HeroVideo />
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-content">
          <h1 className="hero-title">
            BE 6 SPORTEQ
            <span className="sr-only"> electric SUV: range, charging and road trips</span>
          </h1>
          <p className="hero-sub">
            Go further on every road trip. Up to 500+ km real-world range.*
          </p>
          <div className="button-row">
            <BookButton tone="light" />
            <a className="btn btn-ghost" href="#batteries">
              Explore the range
            </a>
          </div>
        </div>
        <HeroScrollCue target="#batteries" />
      </section>

      <StatStrip
        label="BE 6 SPORTEQ in numbers"
        stats={[
          { label: "Real-world range, 79 kWh", value: "500+ km", mark: "*" },
          { label: "20–80% on DC fast charging", value: "20 min", mark: "**" },
          { label: "Starting price, ex-showroom", value: "₹19.45 Lakh" },
          { label: "Variants", value: "8" },
        ]}
      />

      <Section id="batteries" tone="white">
        <SectionHead title="Choose your battery" />
        <BatteryCards />
      </Section>

      <Section>
        <Mosaic
          title="Made for the long way round"
          copy="About 20 minutes on a fast charger, then back on the road.**"
          images={[
            { src: "/be6-still-road.jpg", alt: "BE 6 on a winding ghat road" },
            { src: "/be6-still-charging-stop.jpg", alt: "BE 6 at a roadside fast charger" },
            {
              src: "/be6-still-cafe.jpg",
              alt: "Coffee break while the car charges",
              position: "30% 50%",
            },
            { src: "/be6-still-highway.jpg", alt: "BE 6 on an open highway" },
          ]}
          actions={
            <>
              <ButtonLink to="/charging-road-trips">Charging guide</ButtonLink>
              <TextLink to="/faq">Charging FAQs</TextLink>
            </>
          }
        />
      </Section>

      <Section tone="white">
        <Mosaic
          reverse
          title="Two cockpits. One character."
          copy="Three screens, or the two-screen Formula E Freedom Edition."
          images={[
            {
              src: "/be6-banner.jpg",
              alt: "Two BE 6 SPORTEQs in a dark studio",
              position: "68% 50%",
            },
            { src: "/be6-still-front.jpg", alt: "BE 6 front view on a hill highway" },
            {
              src: "/be6-charging.jpg",
              alt: "BE 6 side profile plugged into a wall charger",
              position: "60% 50%",
            },
            {
              src: "/be6-still-packing.jpg",
              alt: "Loading bags into the BE 6 boot",
              position: "74% 50%",
            },
          ]}
          actions={
            <>
              <ButtonLink to="/be-6-real-range">See the SPORTEQ</ButtonLink>
              <TextLink to="/contact">Book a test drive</TextLink>
            </>
          }
        />
      </Section>

      <Section>
        <ColourPicker />
      </Section>

      <CtaBand
        image="/be6-still-highway-rear.jpg"
        alt="BE 6 driving away on a hill road"
        title="See how it drives"
        copy="Pick a city and a date."
      />
    </SiteFrame>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import {
  BatteryPicker,
  BookButton,
  ColourPicker,
  CtaBand,
  FeatureList,
  HeroVideo,
  RoadTripCarousel,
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
    <SiteFrame overlayHeader>
      <section className="hero">
        <HeroVideo />
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-content">
          <div className="hero-main">
            <h1 className="hero-title">
              BE 6 SPORTEQ
              <span className="sr-only"> electric SUV: range, charging and road trips</span>
            </h1>
            <p className="hero-sub">Go further on every road trip.</p>
            <div className="button-row">
              <BookButton />
              <TextLink to="/be-6-real-range">Explore range</TextLink>
            </div>
          </div>
          <dl className="hero-specs">
            <div>
              <dt>From</dt>
              <dd>₹19.45 Lakh</dd>
            </div>
            <div>
              <dt>Real-world range</dt>
              <dd>
                500+ km<sup>*</sup>
              </dd>
            </div>
            <div>
              <dt>Fast charge</dt>
              <dd>
                20 min<sup>**</sup>
              </dd>
            </div>
          </dl>
        </div>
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

      <section className="statement">
        <img
          className="statement-media"
          src="/be6-banner.jpg"
          alt="A red and a graphite BE 6 SPORTEQ in a dark studio"
          width={1920}
          height={960}
          loading="lazy"
        />
        <div className="wrap statement-content">
          <h2 className="h2">Two cockpits. One sporty character.</h2>
          <p className="body-lg">
            Choose the three-screen cockpit, or the two-screen Formula E Freedom Edition with its
            halo design and R20 wheel option.
          </p>
        </div>
      </section>

      <RoadTripCarousel />

      <Section>
        <SectionHead
          title="Pick your battery"
          copy="Three battery packs. See the claimed range next to what Mahindra measured in everyday city driving."
          action={<TextLink to="/be-6-real-range">Compare all three</TextLink>}
        />
        <BatteryPicker />
      </Section>

      <Section tone="raised">
        <SectionHead
          title="Inside the SPORTEQ"
          copy="The features you will notice on the first drive."
        />
        <FeatureList />
      </Section>

      <Section>
        <SectionHead title="Up to seven colours" />
        <ColourPicker />
      </Section>

      <CtaBand
        image="/be6-still-front.jpg"
        alt="BE 6 driving on a hill highway at dusk"
        title="See how it drives"
        copy="Pick a city and a date. It takes under a minute."
      />
    </SiteFrame>
  );
}

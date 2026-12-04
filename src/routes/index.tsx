import { ArrowDown, ArrowRight, ArrowUpRight, BatteryCharging, Clock3 } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ActionLink,
  ImagePlaceholder,
  PageSection,
  SectionHeading,
  ShowMore,
  SiteFrame,
} from "@/components/marketing-site";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BE 6 SPORTEQ | Go Further on Road Trips" },
      {
        name: "description",
        content: "Explore BE 6 SPORTEQ range, charging and road-trip details, then book a BE 6 test drive.",
      },
      { property: "og:title", content: "BE 6 SPORTEQ | Go Further on Road Trips" },
      {
        property: "og:description",
        content: "Explore BE 6 SPORTEQ range, charging and road-trip details, then book a BE 6 test drive.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteFrame>
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">Mahindra · Electric SUV</p>
          <h1 className="display-title">BE 6 SPORTEQ: Go Further on Every Road Trip</h1>
          <p className="lead-copy">
            Make the everyday electric. Make the next road trip yours. See how the BE 6 SPORTEQ
            fits the way you travel.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ActionLink />
            <a className="text-link" href="#take-the-road-trip">
              Explore the journey <ArrowDown aria-hidden="true" />
            </a>
          </div>
          <p className="hero-signature">Rise. Go further.</p>
        </div>
        <div className="home-hero-art">
          <img
            className="hero-photo"
            src="/be6-hero.png"
            width={1376}
            height={768}
            alt="Red Mahindra BE 6 SPORTEQ electric SUV beside a bar chart comparing a 459 km tested highway range for the BE 6 against 378 km for the Creta Electric and 358 km for the Curvv EV"
            fetchPriority="high"
          />
        </div>
      </section>

      <div className="section-inner">
        <ShowMore id="hero-more">
          <p>
            The BE 6 SPORTEQ is shown here with a stated 500+ km real-world range on the 79 kWh
            version*, DC fast charging from 20–80% in about 20 minutes**, and a starting price of
            ₹19.45 Lakh, ex-showroom.
          </p>
          <p>
            Range figures come from Mahindra&apos;s internal city-driving tests, so highway range
            may differ. Use the range and charging pages to plan your own journey.
          </p>
        </ShowMore>
      </div>

      <PageSection id="take-the-road-trip" className="pt-10">
        <SectionHeading
          eyebrow="The open road, recharged"
          title="Take the Road Trip"
          description="A closer look at the BE 6 SPORTEQ, made for the journeys you look forward to."
        />
        <div className="video-wrap">
          <video
            className="video-player"
            controls
            playsInline
            preload="metadata"
            poster="/be6-roadtrip-poster.jpg"
            aria-label="BE 6 SPORTEQ road-trip video"
          >
            <source src="/be6-roadtrip.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        </div>
        <p className="video-caption">
          500+ km real-world range applies to the 79 kWh version in Mahindra&apos;s internal
          city-driving tests. Highway range may differ.
        </p>
        <ActionLink />
      </PageSection>

      <section className="stats-strip" aria-label="BE 6 SPORTEQ key figures">
        <div className="section-inner stats-grid">
          <div className="stat-item">
            <p className="stat-value">500+ km*</p>
            <p className="stat-label">Real-world range on the 79 kWh version</p>
          </div>
          <div className="stat-item">
            <p className="stat-value">20–80%</p>
            <p className="stat-label">In about 20 minutes on DC fast charging**</p>
          </div>
          <div className="stat-item">
            <p className="stat-value">₹19.45 Lakh</p>
            <p className="stat-label">Starting price, ex-showroom</p>
          </div>
        </div>
      </section>

      <PageSection>
        <div className="section-inner">
          <div className="feature-banner">
            <ImagePlaceholder
              label="BE 6 SPORTEQ banner photo"
              caption="Image placeholder · Add a side-profile road-trip photo"
            />
            <div className="banner-copy">
              <p className="eyebrow">Room for the long way round</p>
              <h2 className="section-title">500+ km Real-World Range*</h2>
              <p className="banner-subtitle">79 kWh battery</p>
              <ActionLink />
              <p className="banner-footnote">*Mahindra internal city-driving tests.</p>
            </div>
          </div>
        </div>
      </PageSection>

      <PageSection className="pt-0">
        <div className="section-inner">
          <SectionHeading
            eyebrow="The road-trip question"
            title="Go Beyond the Usual Route"
            description="Range and charging are part of planning any electric road trip. Get the details, understand the conditions, and decide what works for your route."
          />
          <div className="explainer-grid">
            <article className="explainer-item">
              <span className="explainer-index">01 / RANGE</span>
              <h3 className="explainer-title">Find your range</h3>
              <p className="explainer-copy">
                Compare the 59, 70 and 79 kWh battery sizes and see how Mahindra describes their
                internal city-driving test results.
              </p>
              <Link className="text-link mt-4" to="/be-6-real-range">
                Explore BE 6 real range <ArrowRight aria-hidden="true" />
              </Link>
            </article>
            <article className="explainer-item">
              <span className="explainer-index">02 / CHARGING</span>
              <h3 className="explainer-title">Plan the pauses</h3>
              <p className="explainer-copy">
                See the stated DC fast-charging time, charging options and a simple way to think
                through a trip.
              </p>
              <Link className="text-link mt-4" to="/charging-road-trips">
                Explore charging & trips <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          </div>
          <p className="footnote mt-5">
            *500+ km applies to the 79 kWh version in Mahindra&apos;s internal city-driving tests.
            Highway range may differ. **20–80% charging time requires a suitable DC fast charger.
          </p>
        </div>
      </PageSection>
    </SiteFrame>
  );
}

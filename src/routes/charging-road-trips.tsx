import { ArrowDown, ArrowRight, PlugZap } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ActionLink,
  ImagePlaceholder,
  PageIntro,
  PageSection,
  SiteFrame,
} from "@/components/marketing-site";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/charging-road-trips")({
  head: () => ({
    meta: [
      { title: "BE 6 Charging Time & Road Trips" },
      {
        name: "description",
        content: "Learn about BE 6 charging time, home charging options and public charging details for planning a road trip.",
      },
      { property: "og:title", content: "BE 6 Charging Time & Road Trips" },
      {
        property: "og:description",
        content: "Learn about BE 6 charging time, home charging options and public charging details for planning a road trip.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChargingPage,
});

function ChargingPage() {
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="The road keeps moving"
        title="Charge, Coffee, Keep Driving"
        description="A practical look at charging options and a simple starting point for planning the next drive."
      />

      <PageSection className="pt-0">
        <div className="feature-banner">
          <ImagePlaceholder
            label="BE 6 charging banner photo"
            caption="Image placeholder · Add a BE 6 charging or road-trip photo"
          />
          <div className="banner-copy">
            <p className="eyebrow">Pause, recharge, carry on</p>
            <h2 className="section-title">20–80% in About 20 Minutes*</h2>
            <p className="banner-subtitle">On a suitable DC fast charger</p>
            <Button className="cta-button" asChild variant="outline">
              <a href="#trip-plan">
                Plan Your Trip <ArrowDown aria-hidden="true" />
              </a>
            </Button>
            <p className="banner-footnote">*On a suitable DC fast charger.</p>
          </div>
        </div>
      </PageSection>

      <PageSection className="pt-0">
        <div className="explainer-grid">
          <article className="explainer-item">
            <PlugZap className="text-primary" aria-hidden="true" />
            <h2 className="explainer-title">DC fast charging</h2>
            <p className="explainer-copy">
              The stated time to charge from 20% to 80% is about 20 minutes, subject to a suitable
              charger and conditions.
            </p>
          </article>
          <article className="explainer-item">
            <span className="explainer-index">CHARGE_iN</span>
            <h2 className="explainer-title">A growing network</h2>
            <p className="explainer-copy">
              Charge_iN has 50 stations with 180 kW charging, as of September 2026.
            </p>
          </article>
          <article className="explainer-item">
            <span className="explainer-index">ME4U APP</span>
            <h2 className="explainer-title">Public charging points</h2>
            <p className="explainer-copy">
              About 35,000 public charging points are available through the Me4U app.
            </p>
          </article>
          <article className="explainer-item">
            <span className="explainer-index">AT HOME</span>
            <h2 className="explainer-title">Choose home charging</h2>
            <p className="explainer-copy">
              Home charger options include 7.2 kW or 11.2 kW.
            </p>
          </article>
        </div>
      </PageSection>

      <PageSection id="trip-plan" className="trip-plan pt-0">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Three steps before you go</p>
            <h2 className="section-title">Plan Your Trip</h2>
          </div>
          <p className="lead-copy">
            A simple checklist to bring your route, charging and travel conditions together.
          </p>
        </div>
        <div className="trip-steps">
          <article className="trip-step">
            <span className="trip-step-number">01</span>
            <h3>Map your route</h3>
            <p>Set your destination and identify the stretches you plan to drive.</p>
          </article>
          <article className="trip-step">
            <span className="trip-step-number">02</span>
            <h3>Check charging</h3>
            <p>Look up public charging points on your route and the charging options available.</p>
          </article>
          <article className="trip-step">
            <span className="trip-step-number">03</span>
            <h3>Allow for conditions</h3>
            <p>Plan with speed, weather and AC use in mind; highway range can differ.</p>
          </article>
        </div>
        <p className="footnote mt-5">
          **20–80% charging time requires a suitable DC fast charger.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <ActionLink />
          <Link className="text-link" to="/faq">
            Read charging FAQs <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </PageSection>
    </SiteFrame>
  );
}
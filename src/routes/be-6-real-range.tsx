import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { FaqAssistant } from "@/components/faq-assistant";

import {
  PageMeta,
  batteries,
  BookButton,
  ButtonLink,
  ColourPicker,
  Collage,
  CtaBand,
  FeatureList,
  PageHero,
  PhotoGallery,
  Photo,
  FeatureTiles,
  photoUrl,
  Section,
  SectionRail,
  SectionHead,
  SiteFrame,
  TextLink,
} from "@/components/marketing-site";

const title = "BE 6 SPORTEQ Range | 59, 70 & 79 kWh Compared";
const description =
  "Compare BE 6 (BE 6 SPORTEQ) range for the 59, 70 and 79 kWh batteries: up to 683 km claimed on MIDC and about 449 km in Autocar India road testing.";

export const Route = createFileRoute("/be-6-real-range")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/be-6-real-range",
      image: photoUrl("sideRed", 1200),
      crumbs: [{ name: "Product", path: "/be-6-real-range" }],
      extraSchema: [
        {
          "@type": "Product",
          name: "Mahindra BE 6 SPORTEQ",
          description,
          brand: { "@type": "Brand", name: "Mahindra" },
          category: "Electric SUV coupe",
          offers: {
            "@type": "Offer",
            price: "1945000",
            highPrice: "2695000",
            lowPrice: "1945000",
            priceCurrency: "INR",
            availability: "https://schema.org/PreOrder",
            url: "https://sporteq.lovable.app/be-6-real-range",
            description: "Starting ex-showroom price for the SPORTEQ One, battery included.",
          },
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Road-tested range (79 kWh)",
              value: "About 449 km combined in Autocar India road testing",
            },
            {
              "@type": "PropertyValue",
              name: "DC fast charging",
              value: "20-80% in about 20 minutes",
            },
            { "@type": "PropertyValue", name: "Variants", value: "8" },
          ],
        },
      ],
    }),
  component: RangePage,
});

function RangePage() {
  return (
    <SiteFrame>
      <PageHero
        photo="sideRed"
        alt="Red BE 6 SPORTEQ side view in a dark studio"
        title="BE 6 SPORTEQ"
        copy="Three batteries. Eight variants. From ₹19.45 Lakh."
        position="50% 60%"
      />

      <SectionRail page="/be-6-real-range" />

      <Section id="compare" tone="white">
        <SectionHead kicker="Batteries" title="Compare the range" />
        <div className="compare">
          {batteries.map((battery) => (
            <article
              key={battery.id}
              className={`compare-col${battery.id === "79" ? " compare-col--top" : ""}`}
            >
              <h3 className="compare-battery">{battery.label} battery</h3>
              <dl className="compare-rows">
                <div className="compare-row">
                  <dt>Claimed, MIDC</dt>
                  <dd>
                    {battery.midc} km<sup>†</sup>
                  </dd>
                </div>
                <div className="compare-row">
                  <dt>Road tested</dt>
                  <dd>
                    {battery.realWorld ? (
                      <>
                        {battery.realWorld} km<sup>*</sup>
                      </>
                    ) : (
                      <span className="card-untested">No independent test published</span>
                    )}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className="fine-print">
          † Claimed range on the MIDC test cycle. * Autocar India road test of the 79 kWh car: 449
          km combined, 439 km in the city and 459 km on the highway. Only the 79 kWh pack has a
          published independent test, so we quote none for the other two.
        </p>
      </Section>

      <Section id="running-cost" bare>
        <SectionHead
          kicker="Running cost"
          title="About ₹1.6 a kilometre"
          copy="Charged at home in Bengaluru, against about ₹7.4 for a petrol hatchback."
        />
        <div className="cost-grid">
          <div className="cost-item">
            <p className="cost-value">₹1.6</p>
            <p className="cost-label">per km, charging at home</p>
            <p className="cost-note">At about ₹8 a unit on the BESCOM domestic tariff.</p>
          </div>
          <div className="cost-item">
            <p className="cost-value">₹3.9</p>
            <p className="cost-label">per km, public fast charging</p>
            <p className="cost-note">At about ₹22 a unit, the usual public DC price.</p>
          </div>
          <div className="cost-item cost-item--compare">
            <p className="cost-value">₹7.4</p>
            <p className="cost-label">per km, petrol hatchback</p>
            <p className="cost-note">At 15 km a litre and the November 2026 Bengaluru price.</p>
          </div>
        </div>
        <p className="cost-saving">
          Charge mostly at home and the BE 6 works out at roughly ₹2 a kilometre once the odd fast
          charge is counted in, which is about ₹5,400 less than petrol over 1,000 km. The battery
          itself is covered for life for the first private owner, so the running cost is not traded
          against a battery bill later.
        </p>
        <p className="fine-print">
          ‡ Worked out for Bengaluru in November 2026 at 5.68 km per kWh, a 10% home-charging loss,
          and petrol at ₹110.93 a litre. Your own cost depends on your tariff and how you drive.
        </p>
      </Section>

      <Section id="price">
        <div className="price-panel">
          <div className="split-text">
            <h2 className="h2">Price</h2>
            <p className="price-value">₹19.45 Lakh</p>
            <p className="lede">Ex-showroom, battery included.</p>
            <div className="button-row">
              <BookButton />
            </div>
          </div>
          <dl className="price-list">
            <div>
              <dt>Variants</dt>
              <dd>One, Two, Three, Three+, Four, FE, FE Four, Launch Edition</dd>
            </div>
            <div>
              <dt>Battery packs</dt>
              <dd>59, 70 and 79 kWh, depending on variant</dd>
            </div>
            <div>
              <dt>Full range</dt>
              <dd>₹19.45 Lakh to ₹26.95 Lakh ex-showroom</dd>
            </div>
            <div>
              <dt>Battery rental (BaaS)</dt>
              <dd>From ₹11.45 Lakh, plus a per-km battery fee: buy the car, rent the battery</dd>
            </div>
            <div>
              <dt>Battery warranty</dt>
              <dd>
                Lifetime for the first registered private owner, terms applying. 10 years or
                2,00,000 km from first delivery if the car is sold.
              </dd>
            </div>
            <div>
              <dt>Battery-as-a-Service</dt>
              <dd>Offered through finance partners</dd>
            </div>
            <div>
              <dt>Home charger</dt>
              <dd>11.2 kW option</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section id="features" tone="white">
        <SectionHead
          kicker="Features"
          title="What you get"
          action={<TextLink to="/charging-road-trips">Charging &amp; road trips</TextLink>}
        />
        <FeatureList />
      </Section>

      <Section id="colours">
        <ColourPicker />
      </Section>

      <Section id="ask" bare>
        <SectionHead
          kicker="Electric assistant"
          title="Ask it anything"
          copy="Range, charging, running cost, warranty, variants. Straight answers from this car's own numbers."
        />
        <div className="ask-panel">
          <div className="ask-visual">
            <Photo
              name="frontGraphite"
              alt="Graphite BE 6 SPORTEQ, front three-quarter view"
              sizes="(min-width: 960px) 40vw, 90vw"
            />
          </div>
          <FaqAssistant
            hint="Ask about this car. Every answer comes from the figures on this page."
            openers={[
              "Which battery should I pick?",
              "What does the 79 kWh cost?",
              "Is it cheaper than petrol?",
              "What colours are there?",
            ]}
            tilted={false}
          />
        </div>
      </Section>

      <FeatureTiles
        id="photos"
        kicker="Inside and out"
        title="The details that matter"
        items={[
          {
            photo: "seats",
            name: "Formula E seats",
            copy: "Exclusive badging and illuminated detailing.",
          },
          {
            photo: "wheel",
            name: "R20 alloy wheels",
            copy: "Aerodynamic design on a race-ready stance.",
          },
          {
            photo: "decal",
            name: "Freedom decal",
            copy: "A tricolour stripe down the flank.",
          },
          {
            photo: "steering",
            name: "Driver display",
            copy: "Range, mode and navigation at a glance.",
          },
          {
            photo: "platform",
            name: "Adaptive suspension",
            copy: "Reads the road and adjusts as you drive.",
          },
          {
            photo: "drift",
            name: "Drift Mode",
            copy: "Turns off ESP for controlled drifts.",
          },
        ]}
      />

      <Collage
        kicker="Cockpit"
        title="Three screens. One driver."
        images={[
          { name: "dashboard", alt: "Three-screen digital cockpit of the BE 6 SPORTEQ" },
          { name: "cabin", alt: "Racing Tan cabin seen from the rear seats" },
          { name: "ambient", alt: "Dashboard lit by ambient lighting at night" },
        ]}
        actions={<ButtonLink to="/charging-road-trips">Charging and road trips</ButtonLink>}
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

      <CtaBand
        photo="rearRed"
        alt="Rear of a red BE 6 SPORTEQ with its tail-light bar glowing"
        title="Feel the range for yourself"
      />
      <PageMeta />
    </SiteFrame>
  );
}

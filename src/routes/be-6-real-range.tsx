import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";

import {
  batteries,
  BookButton,
  ColourPicker,
  CtaBand,
  FeatureList,
  PageHero,
  PhotoGallery,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
  TextLink,
} from "@/components/marketing-site";

const title = "BE 6 SPORTEQ Range | 59, 70 & 79 kWh Compared";
const description =
  "Compare BE 6 SPORTEQ range for the 59, 70 and 79 kWh batteries: MIDC claimed range up to 708 km and real-world range up to 500+ km.";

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
            priceCurrency: "INR",
            availability: "https://schema.org/PreOrder",
            url: "https://sporteq.lovable.app/be-6-real-range",
            description: "Starting ex-showroom price for the SPORTEQ One, battery included.",
          },
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Real-world range (79 kWh)",
              value: "500+ km, Mahindra internal city tests",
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
                  <dt>Real-world</dt>
                  <dd>
                    {battery.realWorld} km<sup>*</sup>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className="fine-print">* Mahindra city tests. Expect less on the highway.</p>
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

      <PhotoGallery
        id="photos"
        kicker="Gallery"
        title="In the details"
        slots={[
          {
            file: "product-1.jpg",
            label: "Graphite BE 6 SPORTEQ, front three-quarter",
            fallback: "frontGraphiteSide",
          },
          { file: "product-2.jpg", label: "Dual-screen race-ready cockpit", fallback: "feCockpit" },
          {
            file: "product-3.jpg",
            label: "Roof spoiler and rear side detail",
            fallback: "sideDetailGraphite",
          },
        ]}
      />

      <CtaBand
        photo="rearRed"
        alt="Rear of a red BE 6 SPORTEQ with its tail-light bar glowing"
        title="Feel the range for yourself"
      />
    </SiteFrame>
  );
}

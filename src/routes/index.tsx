import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";

import {
  PageMeta,
  BatteryCards,
  CtaBand,
  HighlightCarousel,
  HomeHero,
  QuickAnswers,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
  StatStrip,
  TextLink,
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

      <Section id="range-anxiety" className="anxiety">
        <div className="anxiety-head">
          <span className="anxiety-mark" aria-hidden="true">
            ?
          </span>
          <p className="kicker">Mumbai → Goa road trip</p>
          <h2 className="h2">Range Anxiety? Let’s Put It to the Test.</h2>
          <p className="lede">
            Worried about running out of charge on your road trip? See how far you can really go.
          </p>
        </div>
        <video
          className="anxiety-video"
          controls
          playsInline
          preload="metadata"
          width={848}
          height={478}
          poster="/mumbai-goa-poster.jpg"
          aria-label="Mumbai to Goa road trip film"
        >
          <source src="/mumbai-goa-roadtrip.mp4" type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        <p className="anxiety-note">
          Illustrative film. Check chargers along your route before a long trip.
        </p>
      </Section>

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

      <QuickAnswers
        items={[
          {
            question: "How far does the BE 6 really go on one charge?",
            answer:
              "How far does the Mahindra BE 6 SPORTEQ go on one charge? The answer depends on which battery and which test you mean. Mahindra claims 557 km for the 59 kWh pack, 651 km for the 70 kWh pack and 683 km for the 79 kWh pack under the MIDC cycle. Autocar India's independent test of the 79 kWh version recorded about 449 km overall: 439 km in city driving and 459 km on the highway. That is 234 km, or roughly 34%, below the 683 km MIDC claim; the road test delivered about 66% of the certified figure. The city and highway results differed by 20 km in that test. These figures describe one test, not a guarantee: speed, traffic, temperature, gradients, tyre pressure, passenger load and air-conditioning affect range. No comparable independent result is stated for the 59 or 70 kWh packs. Use 449 km as a reference for the tested 79 kWh car and keep a charging buffer.",
          },
          {
            question: "What does it cost to drive the BE 6 per kilometre?",
            answer:
              "The Mahindra BE 6 SPORTEQ costs an estimated ₹1.6 per kilometre to charge at home in Bengaluru. This worked example uses an electricity rate of about ₹8 per unit, an assumed efficiency of 5.68 km per kWh and a 10% allowance for charging losses. Using a public DC fast charger at approximately ₹22 per unit raises the estimate to around ₹3.9 per kilometre. For context, a petrol hatchback delivering 15 km per litre costs about ₹7.4 per kilometre at the November 2026 Bengaluru petrol price. The comparison is based on energy or fuel cost only, not purchase price, servicing, insurance or depreciation. Your actual cost depends on your BESCOM tariff slab, charger, driving conditions, efficiency and current fuel prices.",
          },
          {
            question: "How far does the 79 kWh BE 6 go in a real-world test?",
            answer:
              "Autocar India tested the 79 kWh BE 6 at about 449 km per charge. Mahindra's MIDC claim for that pack is 683 km. The result was 439 km in city driving and 459 km on the highway: a 20 km difference in that particular test. The road-test distance was about 66% of the MIDC claim, a gap of 234 km. MIDC is a standardised certification cycle; Autocar's figure reflects one independently tested car and route, not a guaranteed result for every owner. Speed, traffic, temperature, gradients, tyre pressure, passenger load and air-conditioning can change energy use. This is the only independent road-test result we cite for the three packs. We do not estimate tested ranges for the 59 kWh or 70 kWh versions. For a practical journey plan, use the 449 km result as a reference, check chargers along the route and retain a safety buffer rather than planning to arrive with an empty battery.",
          },
          {
            question: "What does the Mahindra BE 6 battery warranty cover?",
            answer:
              "The BE 6 battery warranty depends on ownership. First private owners receive lifetime cover, subject to the written terms. Mahindra states that the high-voltage traction battery is covered for the lifetime of the first private owner, subject to the written warranty terms. This is coverage for the main battery pack that powers the electric motor—not a lifetime warranty on the complete vehicle, motor, electronics or every electrical component. If ownership changes, the stated cover for the subsequent owner is 10 years or 2,00,000 km from the original delivery date, whichever comes first. The time and distance limits are alternatives: reaching either limit ends the stated period. Before buying new or used, ask for the warranty booklet and verify the original delivery date, current odometer reading, eligibility, exclusions, servicing requirements and transfer conditions. In short: first private owner means lifetime battery cover under the terms; a later owner should work from the 10-year/2,00,000-km limit, not assume the lifetime benefit transfers.",
          },
        ]}
      />

      <Section id="batteries">
        <SectionHead
          kicker="Range"
          title="Choose your battery"
          copy="Which Mahindra BE 6 SPORTEQ battery should you choose: 59, 70 or 79 kWh? Mahindra quotes MIDC ranges of 557 km, 651 km and 683 km respectively. Moving from 59 to 70 kWh adds 94 km of claimed range; moving from 70 to 79 kWh adds another 32 km. The 79 kWh pack is the only one in this comparison with a published independent road test: Autocar India recorded about 449 km, 234 km below its 683 km MIDC claim. No equivalent road-test result is stated for the 59 or 70 kWh packs. Choose by matching the pack to your weekly distance, home-charging access and frequency of long journeys—not by treating the largest MIDC number as a guaranteed trip distance. If most journeys are short and you can charge overnight, compare the smaller pack's lower capacity with your actual travel needs. If you regularly cover long intercity distances, the 79 kWh pack offers the highest certified range, but still plan charging stops with a buffer."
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
      <PageMeta />
    </SiteFrame>
  );
}

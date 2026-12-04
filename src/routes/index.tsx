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
              "The Mahindra BE 6 SPORTEQ with the 79 kWh battery has a claimed range of 683 km under the MIDC test cycle. That is a laboratory-certified figure, not a promise of the distance every driver will cover. In Autocar India's independent road test, the same battery covered about 449 km overall: 439 km in city driving and 459 km on the highway. The 59 kWh and 70 kWh versions are rated at 557 km and 651 km respectively, but we have not found a published independent road-test result for either smaller pack. For planning a journey, use the tested figure as a more cautious reference and leave a charging buffer for speed, weather, passengers and air-conditioning.",
          },
          {
            question: "What does it cost to drive the BE 6 per kilometre?",
            answer:
              "The Mahindra BE 6 SPORTEQ costs an estimated ₹1.6 per kilometre to charge at home in Bengaluru. This worked example uses an electricity rate of about ₹8 per unit, an assumed efficiency of 5.68 km per kWh and a 10% allowance for charging losses. Using a public DC fast charger at approximately ₹22 per unit raises the estimate to around ₹3.9 per kilometre. For context, a petrol hatchback delivering 15 km per litre costs about ₹7.4 per kilometre at the November 2026 Bengaluru petrol price. The comparison is based on energy or fuel cost only, not purchase price, servicing, insurance or depreciation. Your actual cost depends on your BESCOM tariff slab, charger, driving conditions, efficiency and current fuel prices.",
          },
          {
            question: "How far does the 79 kWh BE 6 go in a real-world test?",
            answer:
              "For the 79 kWh Mahindra BE 6 SPORTEQ, the official claimed range is 683 km on the MIDC test cycle; Autocar India's independent road test recorded about 449 km on a charge. That test reported 439 km in city driving and 459 km on the highway. These figures answer different questions: MIDC is a standardised certification test, while the road test reflects one set of real driving conditions. Neither is a guaranteed distance for every owner. Speed, traffic, temperature, gradients, tyre pressure, passenger load and air-conditioning can change energy consumption. We quote a tested figure only for the 79 kWh pack because we have not identified a comparable published independent test for the 59 kWh or 70 kWh packs. For trip planning, treat 449 km as a reference point, not a promise, and keep a charging buffer.",
          },
          {
            question: "What does the Mahindra BE 6 battery warranty cover?",
            answer:
              "The Mahindra BE 6 battery warranty depends on who owns the vehicle. For the first private owner, Mahindra states that the high-voltage traction battery is covered for the owner's lifetime, subject to the warranty terms. This lifetime cover applies to the main battery pack that powers the electric motor; it is not a lifetime warranty on the entire vehicle or every electrical component. If the car is transferred to a subsequent owner, the stated battery cover is 10 years or 2,00,000 km from the original delivery date, whichever comes first. Before purchase or resale, check the warranty booklet for eligibility, exclusions, servicing requirements and the exact transfer conditions applicable to the vehicle and variant.",
          },
        ]}
      />

      <Section id="batteries">
        <SectionHead
          kicker="Range"
          title="Choose your battery"
          copy="The BE 6 SPORTEQ is offered with 59, 70 and 79 kWh battery packs. Their claimed MIDC ranges are 557 km, 651 km and 683 km respectively. Only the 79 kWh version has a published independent road-test figure in our sources: about 449 km in Autocar India's test. Compare the certified figures separately from real-world results, and choose based on your typical daily distance, access to home charging and how often you make longer trips."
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

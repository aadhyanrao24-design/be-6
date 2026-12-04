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
              "In Bengaluru, charging a Mahindra BE 6 SPORTEQ at home is estimated to cost about ₹1.6 per kilometre. This estimate uses electricity at roughly ₹8 per unit, an efficiency assumption of 5.68 km per kWh and a 10% allowance for charging losses. Public DC fast charging is more expensive: at about ₹22 per unit, the estimate is roughly ₹3.9 per kilometre. For comparison, a petrol hatchback returning 15 km per litre costs about ₹7.4 per kilometre at the November 2026 Bengaluru petrol price. These are worked examples, not fixed tariffs; your bill will change with your electricity slab, charger, driving style and local fuel price.",
          },
          {
            question: "How far does the 79 kWh BE 6 go in a real-world test?",
            answer:
              "The 79 kWh Mahindra BE 6 SPORTEQ has a claimed MIDC range of 683 km, while Autocar India's independent road test recorded about 449 km on a charge. The road-test result included 439 km in city conditions and 459 km on the highway. The difference matters: MIDC is a standardised test cycle used to compare certified range, whereas a road test reflects driving conditions outside the laboratory. Neither number guarantees the range on every trip. Highway speed, traffic, temperature, terrain, tyre pressure, passenger load and climate control can all affect energy use. We quote the 449 km result only for the 79 kWh battery because we have not found a comparable published independent test for the 59 kWh or 70 kWh versions.",
          },
          {
            question: "What does the Mahindra BE 6 battery warranty cover?",
            answer:
              "Mahindra states that the BE 6 high-voltage traction battery is covered for the lifetime of the first private owner, subject to the warranty's terms and conditions. The high-voltage battery is the main rechargeable pack that powers the electric motor; this is the component the lifetime statement refers to, not an unlimited warranty on every vehicle part. If the car is sold to a subsequent owner, the battery warranty is stated as 10 years or 2,00,000 km from the original delivery date, whichever comes first. Check the warranty booklet and the terms for the exact eligibility, exclusions and transfer conditions that apply to the specific variant and purchase.",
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

import { useEffect, useState } from "react";
import { createFileRoute, useRouterState } from "@tanstack/react-router";

import {
  PageMeta,
  CtaBand,
  PageHeader,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
} from "@/components/marketing-site";
import { FaqAssistant } from "@/components/faq-assistant";
import { pageHead } from "@/lib/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * The five AEO answers from the team's workbook, 48 to 58 words each, written
 * in plain language for Google's answer box and voice search. They are quoted
 * here word for word and are also published as FAQPage structured data.
 */
const faqs = [
  {
    question: "What is the real-world range of the Mahindra BE 6?",
    answer:
      "The Mahindra BE 6 with the 79 kWh battery has an official claimed range of 683 km under the MIDC test cycle. In Autocar India's independent road test, the same battery covered about 449 km on one charge: 439 km in city driving and 459 km on the highway. The 683 km figure is a certified test-cycle result, while 449 km is the distance recorded in that road test; neither guarantees the range on every journey. Speed, traffic, temperature, terrain, tyre pressure, passenger load and air-conditioning can all affect actual range. No comparable independent road-test figure is stated here for the 59 kWh or 70 kWh packs.",
  },
  {
    question: "How long does the BE 6 take to charge?",
    answer:
      "At a fast (DC) charger that is powerful enough for its battery, every BE 6 goes from 20% to 80% in about 20 minutes, roughly a coffee break. At home, an 11.2 kW wall charger fills it from 10% to 100% in 6 to 8 hours, so you can simply charge overnight.",
  },
  {
    question: "What does the BE 6 cost per km to run?",
    answer:
      "The Mahindra BE 6 costs an estimated ₹1.6 per kilometre to charge at home in Bengaluru, using an electricity rate of about ₹8 per unit (one unit equals one kWh), an assumed efficiency of 5.68 km per kWh and a 10% allowance for charging losses. Public DC fast charging at approximately ₹22 per unit works out to about ₹3.9 per kilometre. For comparison, a petrol hatchback returning 15 km per litre costs about ₹7.4 per kilometre at the November 2026 Bengaluru petrol price. These are energy-cost estimates, not total ownership costs; actual bills vary by tariff, charger, driving style and fuel price.",
  },
  {
    question: "What is the BE 6 battery warranty?",
    answer:
      "Mahindra states that the BE 6 high-voltage traction battery is covered for the lifetime of the first private owner, subject to the warranty's terms and conditions. This cover applies to the main rechargeable battery pack that powers the electric motor, not to every part of the vehicle. If the car is sold to a subsequent owner, the stated battery cover is 10 years or 2,00,000 km from the original delivery date, whichever comes first. Buyers and second owners should check the vehicle's warranty booklet for eligibility, exclusions, servicing requirements and transfer conditions before relying on the cover.",
  },
  {
    question: "Can I take the BE 6 on a highway road trip?",
    answer:
      "Yes, the Mahindra BE 6 can be used for highway journeys, but a road trip needs charging stops planned around the route rather than the claimed range alone. Autocar India's road test recorded about 459 km in highway driving for the 79 kWh version; this is a test result, not a guaranteed distance in every condition. A compatible DC fast charger can take the battery from 20% to 80% in about 20 minutes, depending on the charger and conditions. Mahindra's Charge_iN network and the Me4U app can help drivers locate public charging points. Check live charger availability, connector compatibility and a backup stop before departure.",
  },
];

const title = "BE 6 FAQ | Range, Charging & Warranty";
const description =
  "Clear answers on BE 6 SPORTEQ real range, charging time, cost per km, battery warranty and road trips.";

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/faq",
      image: photoUrl("rearGraphite", 1200),
      crumbs: [{ name: "FAQ", path: "/faq" }],
      extraSchema: [
        {
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    }),
  component: FAQPage,
});

function FAQPage() {
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [openItem, setOpenItem] = useState("faq-0");
  useEffect(() => {
    if (/^faq-\d$/.test(hash)) setOpenItem(hash);
  }, [hash]);

  return (
    <SiteFrame>
      <PageHeader title="BE 6 questions, answered" copy="Range, charging, cost and warranty." />

      <Section id="assistant" bare>
        <SectionHead
          kicker="Ask first"
          title="Not in the list? Ask."
          copy="The assistant answers from the figures published on this site."
        />
        <div className="assistant-stage">
          <FaqAssistant />
        </div>
      </Section>

      <Section className="faq-section">
        <Accordion
          className="faq-list"
          type="single"
          collapsible
          value={openItem}
          onValueChange={setOpenItem}
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              id={`faq-${index}`}
              className="faq-item"
              value={`faq-${index}`}
              key={faq.question}
            >
              <AccordionTrigger className="faq-trigger">{faq.question}</AccordionTrigger>
              <AccordionContent className="faq-answer">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <CtaBand
        photo="rearGraphite"
        alt="Graphite BE 6 SPORTEQ from the rear"
        title="Still have a question?"
      />
      <PageMeta />
    </SiteFrame>
  );
}

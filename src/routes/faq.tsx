import { useEffect, useState } from "react";
import { createFileRoute, useRouterState } from "@tanstack/react-router";

import {
  CtaBand,
  PageHeader,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
  TrustLine,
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
      "The BE 6 with the 79 kWh battery (the size of its 'fuel tank' of electricity) is rated at 683 km on the official MIDC test. In Autocar India's real-world test, it went about 449 km on one charge: 439 km in city traffic and 459 km on the highway. That's Bengaluru to Coorg with plenty to spare.",
  },
  {
    question: "How long does the BE 6 take to charge?",
    answer:
      "At a fast (DC) charger that is powerful enough for its battery, every BE 6 goes from 20% to 80% in about 20 minutes, roughly a coffee break. At home, an 11.2 kW wall charger fills it from 10% to 100% in 6 to 8 hours, so you can simply charge overnight.",
  },
  {
    question: "What does the BE 6 cost per km to run?",
    answer:
      "Charging at home in Bengaluru costs about ₹1.6 per km, at roughly ₹8 per unit of electricity (one unit is one kWh). Public fast chargers work out to about ₹3.9 per km. For comparison, a petrol hatchback doing 15 km per litre costs about ₹7.4 per km at today's Bengaluru petrol price.",
  },
  {
    question: "What is the BE 6 battery warranty?",
    answer:
      "The first private owner of a BE 6 gets a lifetime warranty on its high-voltage battery, the main battery that powers the car (terms apply). If the car is sold, the battery stays covered for 10 years or 2,00,000 km from the original delivery date, whichever comes first.",
  },
  {
    question: "Can I take the BE 6 on a highway road trip?",
    answer:
      "Yes. The BE 6 went about 459 km on the highway in real-world testing, and a fast charger adds 20% to 80% in about 20 minutes. Mahindra's Charge_iN network has 50 highway fast-charging stations, including Hoskote on the Bengaluru–Chennai highway, and the Me4U app finds about 35,000 public charging points.",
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

      <TrustLine />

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
    </SiteFrame>
  );
}

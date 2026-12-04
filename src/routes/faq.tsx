import { useEffect, useState } from "react";
import { createFileRoute, useRouterState } from "@tanstack/react-router";

import { CtaBand, PageHeader, Section, SiteFrame } from "@/components/marketing-site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is the real-world range?",
    answer:
      "Mahindra states 400+ km for 59 kWh, 450+ km for 70 kWh and 500+ km for 79 kWh, based on internal city-driving tests. Your range varies with speed, weather and AC use.",
  },
  {
    question: "How long does charging take?",
    answer:
      "DC fast charging takes the battery from 20% to 80% in about 20 minutes, subject to a suitable charger and conditions.",
  },
  {
    question: "What does it cost per km?",
    answer:
      "It depends on your electricity tariff and driving. Divide the cost of a full charge by the kilometres you get from it.",
  },
  {
    question: "What is the battery warranty?",
    answer:
      "Mahindra offers a lifetime battery warranty to the first registered owner on private registration. If ownership changes, the battery is covered for 10 years or 2,00,000 km from first delivery, whichever is earlier.",
  },
  {
    question: "Is it the best electric SUV for road trips?",
    answer:
      "It depends on your route and budget. The BE 6 SPORTEQ offers fast charging and 500+ km real-world range on the 79 kWh version in Mahindra's internal city tests.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "BE 6 FAQ | Range, Charging & Warranty" },
      {
        name: "description",
        content:
          "Find clear answers about BE 6 real range, charging time, cost per km, battery warranty and road trips.",
      },
      { property: "og:title", content: "BE 6 FAQ | Range, Charging & Warranty" },
      {
        property: "og:description",
        content:
          "Find clear answers about BE 6 real range, charging time, cost per km, battery warranty and road trips.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }),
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

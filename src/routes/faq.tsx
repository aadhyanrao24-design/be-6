import { ArrowRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ActionLink, PageIntro, PageSection, SiteFrame } from "@/components/marketing-site";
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
      "Mahindra offers a lifetime battery warranty to the first registered private owner. Terms and conditions apply.",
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
        content: "Find clear answers about BE 6 real range, charging time, cost per km, battery warranty and road trips.",
      },
      { property: "og:title", content: "BE 6 FAQ | Range, Charging & Warranty" },
      {
        property: "og:description",
        content: "Find clear answers about BE 6 real range, charging time, cost per km, battery warranty and road trips.",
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
  return (
    <SiteFrame>
      <PageIntro
        eyebrow="Clear answers, confident plans"
        title="Your BE 6 Questions, Answered"
        description="The details you need to think about range, charging and your next road trip."
      />

      <PageSection className="pt-0">
        <Accordion className="faq-list" type="single" collapsible defaultValue="faq-0">
          {faqs.map((faq, index) => (
            <AccordionItem className="faq-item" value={`faq-${index}`} key={faq.question}>
              <AccordionTrigger className="faq-trigger">{faq.question}</AccordionTrigger>
              <AccordionContent className="faq-answer">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <ActionLink />
          <Link className="text-link" to="/be-6-real-range">
            Explore BE 6 real range <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </PageSection>
    </SiteFrame>
  );
}
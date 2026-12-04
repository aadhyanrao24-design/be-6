import { useEffect, useState } from "react";
import { createFileRoute, useRouterState } from "@tanstack/react-router";

import {
  PageMeta,
  ReadMoreText,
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
      "The 79 kWh BE 6 has a claimed MIDC range of 683 km. Autocar India's independent test recorded about 449 km: 439 km in the city and 459 km on the highway. Real range varies with speed, traffic, weather, terrain, load and air-conditioning. No comparable independent test figure is cited here for the 59 or 70 kWh packs.",
  },
  {
    question: "How long does the BE 6 take to charge?",
    answer:
      "A compatible DC fast charger can take the BE 6 from 20% to 80% in about 20 minutes. With the optional 11.2 kW home wall charger, a 10%–100% charge takes approximately 6–8 hours. Actual times vary with charger output, battery temperature and conditions.",
  },
  {
    question: "What does the BE 6 cost per km to run?",
    answer:
      "Illustrative Bengaluru energy costs: home charging about ₹1.6/km, public DC charging about ₹3.9/km and a 15 km/l petrol hatchback about ₹7.4/km. The EV estimates assume ₹8/kWh at home, ₹22/kWh on public DC and 5.68 km/kWh with 10% charging losses. These are energy costs, not total ownership costs; actual bills vary.",
  },
  {
    question: "What is the BE 6 battery warranty?",
    answer:
      "Mahindra states that the high-voltage battery has lifetime cover for the first private owner, subject to written terms. For a subsequent owner, the stated cover is 10 years or 2,00,000 km from original delivery, whichever comes first. This applies to the traction battery, not the entire vehicle. Check the warranty booklet for eligibility, exclusions and transfer conditions.",
  },
  {
    question: "Can I take the BE 6 on a highway road trip?",
    answer:
      "Yes. Plan charging stops around your route rather than relying on the claimed range. Autocar India recorded about 459 km in highway driving with the 79 kWh version; this is one test, not a guarantee. Check live charger availability, connector compatibility and a backup stop before departure. A compatible DC charger may take the battery from 20% to 80% in about 20 minutes.",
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

      <Section id="answers" className="faq-section">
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
              <AccordionContent className="faq-answer"><ReadMoreText text={faq.answer} /></AccordionContent>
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

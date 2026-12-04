import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import {
  CtaBand,
  PageHeader,
  PageMeta,
  photoUrl,
  Section,
  SectionHead,
  SiteFrame,
} from "@/components/marketing-site";
import { pageHead, SOURCE_URL, UPDATED } from "@/lib/seo";

const title = "Press, Sources & Official Channels | BE 6 SPORTEQ";
const description =
  "Every page Mahindra publishes that this guide draws on, plus Mahindra's own social channels. Where each figure on this site comes from.";

/** Mahindra's own pages, taken from the links on their BE 6 SPORTEQ page. */
const pages = [
  {
    name: "BE 6 SPORTEQ, official page",
    url: SOURCE_URL,
    note: "Prices, claimed range, variants and warranty terms. The source for most figures here.",
  },
  {
    name: "Autocar India, BE 6 road test",
    url: "https://www.autocarindia.com/car-reviews-amp/mahindra-be-6-road-test-review-437526",
    note: "Independent road-test measurements for the 79 kWh BE 6: 439 km city, 459 km highway and 449 km combined.",
  },
  {
    name: "BE 6 SPORTEQ student project repository",
    url: "https://github.com/aadhyanrao24-design/be-6",
    note: "Public source-code repository for this student-built buyer guide; not an official Mahindra account.",
  },
  {
    name: "Charge_iN charging network",
    url: "https://www.mahindraelectricsuv.com/technology/Charge_IN.html",
    note: "Mahindra's own highway fast-charging network, station by station.",
  },
  {
    name: "INGLO platform",
    url: "https://www.mahindraelectricsuv.com/technology/inglo.html",
    note: "The electric platform underneath the car, including the suspension.",
  },
  {
    name: "MAIA and TEQ_Talk",
    url: "https://www.mahindraelectricsuv.com/technology/maia.html",
    note: "The Google Gemini voice assistant quoted in the features list.",
  },
];

/** Mahindra's official accounts, as linked from their own site. */
const channels = [
  { name: "Instagram", url: "https://www.instagram.com/mahindraelectricsuvs/" },
  { name: "YouTube", url: "https://www.youtube.com/@mahindraelectricsuvs/" },
  { name: "X", url: "https://x.com/mahindraesuvs" },
  { name: "Facebook", url: "https://www.facebook.com/MahindraElectricOriginSUVs" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/mahindraelectricsuvs" },
];

export const Route = createFileRoute("/sources")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/sources",
      image: photoUrl("rearGraphite", 1200),
      crumbs: [{ name: "Press and sources", path: "/sources" }],
      extraSchema: [
        {
          "@type": "CollectionPage",
          name: title,
          description,
          dateModified: UPDATED,
          hasPart: pages.map((page) => ({
            "@type": "WebPage",
            name: page.name,
            url: page.url,
          })),
        },
      ],
    }),
  component: SourcesPage,
});

function SourcesPage() {
  return (
    <SiteFrame>
      <PageHeader
        title="Press and sources"
        copy="Where every figure on this site comes from, and the official channels behind the car."
      />

      <Section id="published" bare>
        <SectionHead
          kicker="Published by Mahindra"
          title="The pages we read"
          copy="We checked each of these on 28 November 2026 and quoted them directly."
        />
        <ul className="source-list">
          {pages.map((page) => (
            <li key={page.url}>
              <a href={page.url} rel="noopener noreferrer" target="_blank">
                <span>
                  <strong>{page.name}</strong>
                  {page.note}
                </span>
                <ExternalLink aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tested" bare>
        <SectionHead kicker="Independently tested" title="The road test we quote" />
        <div className="prose">
          <p>
            Every tested range figure on this site comes from <a href="https://www.autocarindia.com/car-reviews-amp/mahindra-be-6-road-test-review-437526" target="_blank" rel="noopener noreferrer">Autocar India&rsquo;s independent BE 6 road test</a> of the
            79 kWh BE 6: about 449 km on a charge, 439 km in city traffic and 459 km on the highway.
            Mahindra&rsquo;s own claimed figures are higher, and we print both side by side rather
            than choosing the flattering one. Only the 79 kWh pack has a published independent test,
            so we give no tested figure for the 59 kWh or 70 kWh packs.
          </p>
          <p>
            The running costs come from the BESCOM domestic tariff and the November 2026 Bengaluru
            petrol price, worked out at 5.68 km per kWh with a 10% home-charging loss.
          </p>
        </div>
      </Section>

      <Section id="channels" bare>
        <SectionHead
          kicker="Official channels"
          title="Mahindra, in their own words"
          copy="These accounts belong to Mahindra Electric Origin SUVs, not to this project. For anything official, go to them."
        />
        <ul className="channel-list">
          {channels.map((channel) => (
            <li key={channel.url}>
              <a href={channel.url} rel="noopener noreferrer" target="_blank">
                {channel.name}
                <ExternalLink aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        photo="rearGraphite"
        alt="Rear three-quarter view of a graphite BE 6 SPORTEQ"
        title="Read it, then drive it"
      />
      <PageMeta />
    </SiteFrame>
  );
}

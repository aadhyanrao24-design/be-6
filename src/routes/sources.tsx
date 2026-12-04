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

const title = "Sources & Official Channels | BE 6 SPORTEQ";
const description =
  "Primary manufacturer information, independent road-test source and official Mahindra channels referenced by this student guide.";

const pages = [
  { name: "Mahindra BE 6 SPORTEQ", type: "Manufacturer", url: SOURCE_URL, note: "Variants, prices, claimed range and warranty" },
  { name: "Autocar India BE 6 road test", type: "Independent test", url: "https://www.autocarindia.com/car-reviews-amp/mahindra-be-6-road-test-review-437526", note: "79 kWh test: 439 km city, 459 km highway, 449 km combined" },
  { name: "Charge_iN network", type: "Manufacturer", url: "https://www.mahindraelectricsuv.com/technology/Charge_IN.html", note: "Mahindra public charging network information" },
  { name: "INGLO platform", type: "Manufacturer", url: "https://www.mahindraelectricsuv.com/technology/inglo.html", note: "Electric vehicle platform information" },
  { name: "MAIA and TEQ_Talk", type: "Manufacturer", url: "https://www.mahindraelectricsuv.com/technology/maia.html", note: "Connected technology and voice assistant" },
  { name: "Student project repository", type: "Project", url: "https://github.com/aadhyanrao24-design/be-6", note: "Website source code; not an official Mahindra account" },
];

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
      crumbs: [{ name: "Sources", path: "/sources" }],
      extraSchema: [
        {
          "@type": "CollectionPage",
          name: title,
          description,
          dateModified: UPDATED,
          hasPart: pages.map((page) => ({ "@type": "WebPage", name: page.name, url: page.url })),
        },
      ],
    }),
  component: SourcesPage,
});

function SourcesPage() {
  return (
    <SiteFrame>
      <PageHeader title="Sources" copy="The references behind the guide, in one place." />

      <Section id="references" bare>
        <SectionHead kicker="Research references" title="Sources used" />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Source</th><th>Type</th><th>Used for</th><th>Link</th></tr></thead>
            <tbody>
              {pages.map((page) => (
                <tr key={page.url}>
                  <td>{page.name}</td><td>{page.type}</td><td>{page.note}</td>
                  <td><a href={page.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${page.name}`}><ExternalLink aria-hidden="true" /></a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="method" bare>
        <SectionHead kicker="How to read the numbers" title="Claimed range is not road-tested range" />
        <dl className="compare-rows">
          <div className="compare-row"><dt>MIDC range</dt><dd>Manufacturer-claimed certified-cycle figure</dd></div>
          <div className="compare-row"><dt>Road-test range</dt><dd>One independent Autocar India test of the 79 kWh version</dd></div>
          <div className="compare-row"><dt>Running cost</dt><dd>Illustrative estimate; assumptions and limitations are shown on the relevant page</dd></div>
        </dl>
      </Section>

      <Section id="channels" bare>
        <SectionHead kicker="Official accounts" title="Mahindra Electric Origin SUVs" />
        <ul className="channel-list">
          {channels.map((channel) => (
            <li key={channel.url}>
              <a href={channel.url} rel="noopener noreferrer" target="_blank">
                {channel.name}<ExternalLink aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand photo="rearGraphite" alt="Rear three-quarter view of a graphite BE 6 SPORTEQ" title="Explore the BE 6" />
      <PageMeta />
    </SiteFrame>
  );
}

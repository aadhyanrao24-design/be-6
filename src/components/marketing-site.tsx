import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Armchair,
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  BookOpen,
  Car,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Gauge,
  House,
  ImagePlus,
  IndianRupee,
  Lightbulb,
  MapPin,
  Menu,
  X,
  MessageSquareText,
  MonitorSmartphone,
  Mountain,
  Palette,
  PlugZap,
  Route as RouteIcon,
  ShieldCheck,
  Sparkles,
  Speaker,
  Thermometer,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

import mahindraEmblem from "@/assets/mahindra-emblem.png.asset.json";
import { cn } from "@/lib/utils";
import { AUTHOR_NAME, SOURCE_URL, UPDATED, UPDATED_LABEL } from "@/lib/seo";

/* ------------------------------------------------------------------ */
/* Official photos, served and resized by Mahindra's own image server. */
/* Source: mahindraelectricsuv.com BE 6 SPORTEQ page gallery.          */
/* ------------------------------------------------------------------ */

const IMAGE_BASE =
  "https://www.mahindraelectricsuv.com/dw/image/v2/BKRC_PRD/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/";

export const photos = {
  frontRed: "dwc2d0ff86/BE6_SPORTEQ/GALLERY/Freedom_Still_MS_0001.jpg",
  topRed: "dw62a81924/BE6_SPORTEQ/GALLERY/Freedom_Still_MS_0019.jpg",
  topDownRed: "dwd597bb72/BE6_SPORTEQ/GALLERY/Freedom_Still_MS_0029.jpg",
  rearRed: "dw9cae9f73/BE6_SPORTEQ/GALLERY/Freedom_Still_MS_0111.jpg",
  sideRed: "dw8f796099/BE6_SPORTEQ/GALLERY/Freedom_Still_MS_0037.jpg",
  frontGraphite: "dw7d822d5b/BE6_SPORTEQ/GALLERY/LS_CineCameraActor40_308_0000.png",
  rearGraphite: "dwa8ec9dbd/BE6_SPORTEQ/GALLERY/LS_CineCameraActor4_734_0000.png",
  charging: "dwded44f5b/BE6_SPORTEQ/KEY_HIGHLIGHTS/DC_Charging_Wide.jpg",
  dashboard: "dwc4d0d7ed/BE6_SPORTEQ/KEY_HIGHLIGHTS/Dynamic_Dashboard_3Screen_Wide.jpg",
  cabin: "dwe9aa5e47/BE6_SPORTEQ/KEY_HIGHLIGHTS/LE_Cockpit_View_Wide.jpg",
  ambient: "dwaa11074f/BE6_SPORTEQ/KEY_HIGHLIGHTS/Ambient_Light_Wide.jpg",
  decal: "dw4645e0ce/BE6_SPORTEQ/BE6FE/Decals_Wide.jpg",
  wheel: "dwdfc37227/BE6_SPORTEQ/BE6FE/R20_Alloywheel_Wide.jpg",
  seats: "dwe7ad0cf8/BE6_SPORTEQ/BE6FE/FE_EliteView_Wide.jpg",
  drift: "dw60f0be03/BE6_SPORTEQ/KEY_HIGHLIGHTS/BE6_Sporteq_Drift.jpg",
  platform: "dw453f775a/BE6_SPORTEQ/KEY_HIGHLIGHTS/Suspension_wide.jpg",
  topRearGraphite: "dw84505e30/BE6_SPORTEQ/GALLERY/LS_CineCameraActor43_112_0000.png",
  frontGraphiteSide: "dw7178e3a2/BE6_SPORTEQ/GALLERY/LS_CineCameraActor3_397_0000.png",
  sideDetailGraphite: "dw8ef04811/BE6_SPORTEQ/GALLERY/LS_CineCameraActor11_357_0000.png",
  wheelGraphite: "dw76045f3f/BE6_SPORTEQ/GALLERY/LS_CineCameraActor29_687_0000.png",
  roofGraphite: "dw52369e00/BE6_SPORTEQ/GALLERY/LS_CineCameraActor18_190_0000.png",
  maia: "dwf5c209fc/BE6_SPORTEQ/KEY_HIGHLIGHTS/Hey_MAIA_Wide.jpg",
  driveModes: "dw42628614/BE6_SPORTEQ/KEY_HIGHLIGHTS/Custom_Drive_mode_wide.jpg",
  steering: "dwaf28e99b/BE6_SPORTEQ/KEY_HIGHLIGHTS/ReviveMode_Wide.jpg",
  feCockpit: "dw2eb92025/BE6_SPORTEQ/BE6FE/FE_Cockpit_view_Wide.jpg",
  lineup: "dwf3bde4fd/BE6_SPORTEQ/BANNERS/BE_6_LATEST_BANNER_Desktop.jpg",
} as const;

export type PhotoKey = keyof typeof photos;

export function photoUrl(key: PhotoKey, width = 1600) {
  return `${IMAGE_BASE}${photos[key]}?sw=${width}&q=80`;
}

export function Photo({
  name,
  alt,
  className,
  sizes = "100vw",
  eager = false,
  position,
}: {
  name: PhotoKey;
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
  position?: string | undefined;
}) {
  return (
    <img
      className={className}
      src={photoUrl(name, 1600)}
      srcSet={[800, 1400, 2200].map((w) => `${photoUrl(name, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={1600}
      height={900}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Facts used across pages. Source: mahindraelectricsuv.com           */
/* ------------------------------------------------------------------ */

/**
 * Battery packs. Claimed range is the MIDC figure. Only the 79 kWh pack has a
 * published independent road test, so the other two carry no tested figure
 * rather than an invented one.
 */
export const batteries = [
  { id: "59", label: "59 kWh", midc: 557, realWorld: "", photo: "frontGraphite" as PhotoKey },
  { id: "70", label: "70 kWh", midc: 651, realWorld: "", photo: "rearGraphite" as PhotoKey },
  { id: "79", label: "79 kWh", midc: 683, realWorld: "449", photo: "frontRed" as PhotoKey },
];

export const features: readonly { name: string; copy: string; icon: LucideIcon }[] = [
  { name: "Coast-to-coast cockpit", copy: "Three connected screens.", icon: MonitorSmartphone },
  { name: "Racing Tan interiors", copy: "Leatherette, beige headliner.", icon: Armchair },
  { name: "TEQ_Talk with Gemini", copy: "Ask in plain language.", icon: MessageSquareText },
  { name: "Harman Kardon audio", copy: "16 speakers, Dolby Atmos.", icon: Speaker },
  { name: "Infinity Roof", copy: "16 million ambient hues.", icon: Lightbulb },
  { name: "Adaptive suspension", copy: "Reads the road for you.", icon: Waves },
  { name: "Drift & Custom modes", copy: "Your power, your steering.", icon: Gauge },
  { name: "Secure 360 Pro", copy: "360° view and a dashcam.", icon: ShieldCheck },
];

/** The five pages, always visible in one row under the logo. Product and Guide
 * also open a short dropdown of shortcuts to sections on that page. */
type SubLink = { label: string; hint: string; hash: string; icon: LucideIcon };
type Page = { label: string; to: string; icon?: LucideIcon; hint?: string; sections?: SubLink[] };

const pages: Page[] = [
  { label: "Home", to: "/" },
  { label: "Contact Us", to: "/contact" },
  {
    label: "Product",
    to: "/be-6-real-range",
    icon: Car,
    hint: "The whole car",
    sections: [
      { label: "Ask", hint: "The assistant", hash: "ask", icon: MessageSquareText },
      { label: "Batteries", hint: "Range by pack", hash: "compare", icon: BatteryCharging },
      { label: "Running cost", hint: "About ₹1.6 a km", hash: "running-cost", icon: IndianRupee },
      { label: "Price", hint: "From ₹19.45 Lakh", hash: "price", icon: IndianRupee },
      { label: "Features", hint: "What you get", hash: "features", icon: Sparkles },
      { label: "Colours", hint: "Pick a shade", hash: "colours", icon: Palette },
    ],
  },
  {
    label: "Guide",
    to: "/charging-road-trips",
    icon: BookOpen,
    hint: "Charging made easy",
    sections: [
      { label: "Trip planner", hint: "Your route", hash: "trip-planner", icon: RouteIcon },
      { label: "Plan a trip", hint: "Three checks", hash: "trip-plan", icon: RouteIcon },
      { label: "Ways to charge", hint: "Home and highway", hash: "ways-to-charge", icon: PlugZap },
      { label: "Road-trip stops", hint: "On the way", hash: "road-trip", icon: Mountain },
    ],
  },
  {
    label: "FAQ",
    to: "/faq",
    icon: CircleHelp,
    hint: "All questions",
    sections: [
      { label: "Ask the assistant", hint: "Ask a question", hash: "assistant", icon: MessageSquareText },
      { label: "Browse FAQs", hint: "All answers", hash: "answers", icon: CircleHelp },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Frame                                                               */
/* ------------------------------------------------------------------ */

/** Fades sections in as they scroll into view. Content stays visible without JS. */
function useReveal(pathname: string) {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
}

export function SiteFrame({ children }: { children: ReactNode; overlayHeader?: boolean }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useReveal(pathname);

  return (
    <div className="site">
      <SiteHeader pathname={pathname} />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

function Wordmark() {
  return (
    <span className="wordmark" aria-hidden="true">
      BE 6 SPORTEQ
    </span>
  );
}

function SiteHeader({ pathname }: { pathname: string }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-top">
        <Link className="brand" to="/" aria-label="Mahindra BE 6 SPORTEQ home">
          <img className="brand-emblem" src={mahindraEmblem.url} alt="" aria-hidden="true" />
          <Wordmark />
        </Link>
        <button className="mobile-menu-toggle" type="button" aria-label={mobileOpen ? "Close site menu" : "Open site menu"} aria-expanded={mobileOpen} aria-controls="site-main-navigation" onClick={() => setMobileOpen((open) => !open)}>
        {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {mobileOpen ? <button className="mobile-menu-backdrop" aria-label="Close site menu" onClick={() => setMobileOpen(false)} /> : null}
      <nav id="site-main-navigation" className={cn("header-nav", mobileOpen && "header-nav--mobile-open")} aria-label="Main navigation">
        {pages.map((page) => {
          if (!page.sections?.length) {
            return (
              <Link
                key={page.to}
                className="nav-link"
                to={page.to}
                aria-current={pathname === page.to ? "page" : undefined}
              >
                {page.label}
              </Link>
            );
          }

          return (
            <details className="nav-item" key={page.to} open={openMenu === page.to}>
              <summary
                className="nav-link nav-dropdown-trigger"
                aria-current={pathname === page.to ? "page" : undefined}
                aria-expanded={openMenu === page.to}
                onClick={(event) => {
                  event.preventDefault();
                  setOpenMenu((current) => current === page.to ? null : page.to);
                }}
              >
                {page.label}
                <ChevronDown className="nav-caret" aria-hidden="true" />
              </summary>
              <div className="nav-menu">
                <Link className="nav-menu-main" to={page.to} onClick={() => { setOpenMenu(null); setMobileOpen(false); }}>
                  Explore {page.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
                {page.sections?.map((section) => (
                  <Link
                    className="nav-menu-link"
                    key={section.hash}
                    to={page.to}
                    hash={section.hash}
                    onClick={() => { setOpenMenu(null); setMobileOpen(false); }}
                  >
                    {section.label}
                  </Link>
                ))}
              </div>
            </details>
          );
        })}
      </nav>
      </div>
    </header>
  );
}

/**
 * The sections of the page you are on, pinned under the header. It marks the
 * one you are reading and jumps to any other, so a long page can be scanned
 * and navigated without scrolling it blind.
 */
export function SectionRail({ page }: { page: string }) {
  const entry = pages.find((item) => item.to === page);
  const sections = entry?.sections ?? [];
  const [active, setActive] = useState(sections[0]?.hash ?? "");
  const [top, setTop] = useState<number | null>(null);

  useEffect(() => {
    if (sections.length === 0) return;

    const read = () => {
      const header = document.querySelector(".site-header");
      const rail = document.querySelector(".section-rail");
      const line =
        (header?.getBoundingClientRect().height ?? 0) +
        (rail?.getBoundingClientRect().height ?? 0) +
        // A little past the rail, so a section jumped to counts as the one
        // you are reading rather than the one above it.
        64;

      let current = sections[0]?.hash ?? "";
      for (const section of sections) {
        const element = document.getElementById(section.hash);
        if (element && element.getBoundingClientRect().top <= line) current = section.hash;
      }
      setActive(current);
    };

    // Pin the rail to the header's real height rather than a guess, so no
    // sliver of the page shows through between the two.
    const measure = () => {
      const header = document.querySelector(".site-header");
      setTop(header ? Math.round(header.getBoundingClientRect().height) : null);
    };

    read();
    measure();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      window.removeEventListener("resize", measure);
    };
  }, [sections]);

  if (sections.length === 0) return null;

  return (
    <nav
      className="section-rail"
      aria-label="Sections on this page"
      style={top === null ? undefined : { top: `${top}px` }}
    >
      <details className="section-rail-mobile-menu">
        <summary><Menu aria-hidden="true" /> <span>On this page</span><ChevronDown aria-hidden="true" /></summary>
        <ul>
          {sections.map((section) => (
          <li key={section.hash}>
            <a
              aria-current={active === section.hash ? "true" : undefined}
              href={`#${section.hash}`}
              onClick={(event) => {
                const element = document.getElementById(section.hash);
                if (!element) return;
                event.preventDefault();
                element.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${section.hash}`);
              }}
            >
              {section.label}
            </a>
          </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

export const CHANNELS = [
  { label: "Instagram", href: "https://www.instagram.com/mahindraelectricsuvs/" },
  { label: "YouTube", href: "https://www.youtube.com/@mahindraelectricsuvs/" },
  { label: "X", href: "https://x.com/mahindraesuvs" },
  { label: "Facebook", href: "https://www.facebook.com/MahindraElectricOriginSUVs" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/mahindraelectricsuvs" },
] as const;

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-panel">
          <details className="footer-mobile-details">
            <summary className="footer-mobile-summary">Site information &amp; sources</summary>
            <div className="footer-mobile-content">
            <div className="footer-top">
              <Link className="brand" to="/" aria-label="BE 6 SPORTEQ home">
                <Wordmark />
              </Link>
              <ul className="footer-links">
                {pages.map((page) => (
                  <li key={page.to}>
                    <Link to={page.to}>{page.label}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/about">About this project</Link>
                </li>
                <li>
                  <Link to="/sources">Press and sources</Link>
                </li>
                <li>
                  <Link to="/press">Press &amp; media</Link>
                </li>
              </ul>
            </div>
            <div className="footer-channels">
              <p className="footer-channels-label">
                Mahindra&rsquo;s official channels &mdash; they belong to Mahindra Electric Origin
                SUVs, not to this student project
              </p>
              <ul className="channel-row">
                {CHANNELS.map((channel) => (
                  <li key={channel.href}>
                    <a href={channel.href} rel="nofollow noopener noreferrer" target="_blank">
                      {channel.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <details className="footer-about">
              <summary className="footer-heading">About this project</summary>
              <div className="footer-about-body">
                <p>
                  We are a BBA Marketing student team at{" "}
                  <strong>Atlas SkillTech University, Mumbai</strong>. We built this guide for the
                  Schbang &times; Atlas brief on Mahindra&rsquo;s Electric Origin SUVs. We read the
                  official BE 6 SPORTEQ pages, drove the numbers through our own comparison, and wrote
                  every answer here in plain language so a first-time EV buyer can act on it.
                </p>
                <p>
                  Prices, claimed range, warranty terms and the Charge_iN network come from
                  Mahindra&rsquo;s official site,{" "}
                  <a href={SOURCE_URL} rel="noopener noreferrer" target="_blank">
                    mahindraelectricsuv.com
                  </a>
                  , and its press releases. Independently measured range comes from Autocar
                  India&rsquo;s road test, and running costs from the BESCOM tariff and the November
                  2026 Bengaluru petrol price. We publish nothing we cannot point back to a named
                  source.
                </p>
                <p>
                  Where Mahindra gives a claimed figure and a road-tested one, we quote both and say
                  which test produced each. <Link to="/about">How we check the facts</Link>.
                </p>
                <p className="footer-byline">
                  Researched and written by {AUTHOR_NAME}. Last reviewed{" "}
                  <time dateTime={UPDATED}>{UPDATED_LABEL}</time>.
                </p>
              </div>
            </details>
  
            <div className="footer-notes">
              <p><ReadMoreText text="† Claimed range on the MIDC test cycle. * Autocar India road test of the 79 kWh car: 449 km combined, 439 km city, 459 km highway. Only the 79 kWh pack has a published independent test. ** 20–80% on a DC charger rated for that battery; times vary with battery, charger and conditions. ‡ Running cost worked out for Bengaluru in November 2026 at about ₹8 a unit, 5.68 km per kWh and a 10% charging loss; public fast charging at ₹22 a unit comes to about ₹3.9 per km. Prices are ex-showroom. Colours on screen are indicative." /></p>
              <p><ReadMoreText text="Student project for Atlas SkillTech University. Not an official Mahindra website and not affiliated with Mahindra & Mahindra. Facts and images are from mahindraelectricsuv.com, Mahindra press releases and Autocar India road tests, each listed on the about page. The test-drive form stores nothing, sends nothing and shares nothing." /></p>
            </div>
            </div>
          </details>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Trust line and citable answers                                      */
/* ------------------------------------------------------------------ */

/**
 * One line closing the page: when it was published and last checked, who
 * wrote it and what qualifies them, that we verified the figures ourselves,
 * and how to reach us. It lives in the page body rather than the footer
 * because that is where both readers and machines look for provenance.
 */
export function PageMeta() {
  return (
    <div className="page-meta">
      <details className="page-meta-more">
        <summary>Project notes &amp; sources</summary>
        <div className="page-meta-content">
          <p className="page-meta-line">
            Independent BE 6 SPORTEQ buyer guide by the BBA Marketing student team at Atlas SkillTech University for the Schbang × Atlas brief. Published <time dateTime="2026-11-28">28 November 2026</time>; reviewed <time dateTime={UPDATED}>{UPDATED_LABEL}</time>. Manufacturer claims, Autocar India road-test results and estimated running costs are labelled separately and linked to their sources. This is a student project, not a Mahindra publication. Verify current specifications, prices, charger availability and warranty eligibility with official sources.
          </p>
          <p>
            This guide was prepared by a BBA Marketing student team at Atlas SkillTech University for the Schbang × Atlas brief. Mahindra is the source for specifications, claimed MIDC ranges, prices and warranty statements. Autocar India supplies the cited 79 kWh road-test result. Running costs are estimates based on stated assumptions. See <Link to="/sources">the source list</Link> for references. Corrections should identify the page and passage and include a supporting source.
          </p>
        </div>
      </details>
    </div>
  );
}


function sentenceParts(value: string) {
  return value.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((part) => part.trim()).filter(Boolean) ?? [value];
}

/** Keeps the first two sentences visible and places supporting detail behind a native disclosure. */
export function ReadMoreText({ text, label = "Read more" }: { text: string; label?: string }) {
  const parts = sentenceParts(text);
  if (parts.length <= 2) return <>{text}</>;
  return (
    <>
      {parts.slice(0, 2).join(" ")}{" "}
      <details className="read-more">
        <summary>{label}</summary>
        <span>{parts.slice(2).join(" ")}</span>
      </details>
    </>
  );
}

/**
 * Short, self-contained answers. Each block states the question in its
 * heading and answers it in full in the paragraph, without relying on the
 * rest of the page, which is what makes a passage quotable on its own.
 */
export function QuickAnswers({
  title = "Straight answers",
  kicker = "The questions buyers ask",
  items,
}: {
  title?: string;
  kicker?: string;
  items: { question: string; answer: string }[];
}) {
  return (
    <Section id="answers" bare>
      <SectionHead kicker={kicker} title={title} />
      <div className="answer-grid">
        {items.map((item) => (
          <article className="answer-block" key={item.question} data-reveal>
            <h3 className="answer-question">{item.question}</h3>
            <p className="answer-copy"><ReadMoreText text={item.answer} /></p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/**
 * Small feature tiles: a compact photo, the feature's name and one line on
 * what it does. Used where a wall of large photos would push the page long
 * without telling the reader anything.
 */
export function FeatureTiles({
  id,
  kicker,
  title,
  items,
}: {
  id?: string;
  kicker?: string;
  title: string;
  items: { photo: PhotoKey; name: string; copy: string; position?: string }[];
}) {
  return (
    <Section id={id} bare>
      <SectionHead kicker={kicker} title={title} />
      <ul className="tile-grid">
        {items.map((item) => (
          <li className="tile" key={item.name} data-reveal>
            <Photo
              className="tile-media"
              name={item.photo}
              alt={item.name}
              position={item.position}
              sizes="(min-width: 1100px) 22vw, (min-width: 700px) 30vw, 45vw"
            />
            <h3 className="tile-name">{item.name}</h3>
            <p className="tile-copy"><ReadMoreText text={item.copy} /></p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

export function BookButton({
  className,
  label = "Book a test drive",
  tone = "accent",
}: {
  className?: string;
  label?: string;
  tone?: "accent" | "ghost";
}) {
  return (
    <Link
      className={cn("btn", tone === "ghost" ? "btn-ghost" : "btn-accent", className)}
      to="/contact"
    >
      {label} <ArrowRight aria-hidden="true" />
    </Link>
  );
}

export function ButtonLink({
  to,
  hash,
  children,
  tone = "accent",
}: {
  to: string;
  hash?: string;
  children: ReactNode;
  tone?: "accent" | "ghost";
}) {
  return (
    <Link
      className={cn("btn", tone === "ghost" ? "btn-ghost" : "btn-accent")}
      to={to}
      {...(hash ? { hash } : {})}
    >
      {children} <ArrowRight aria-hidden="true" />
    </Link>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="text-link" to={to}>
      {children} <ChevronRight aria-hidden="true" />
    </Link>
  );
}

/** A rounded panel centred on the page. The page background never changes. */
export function Section({
  children,
  id,
  className,
  bare = false,
}: {
  children: ReactNode;
  id?: string | undefined;
  className?: string;
  /** Content sits straight on the page background, with no panel. */
  bare?: boolean;
  tone?: string;
}) {
  return (
    <section id={id} className={cn("section", className)}>
      <div className="wrap">
        <div className={cn(bare ? "bare" : "panel")} data-reveal>
          {children}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  title,
  copy,
  action,
  kicker,
}: {
  title: string;
  copy?: string;
  action?: ReactNode;
  kicker?: string | undefined;
}) {
  return (
    <div className="section-head">
      <div className="section-head-text">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h2 className="h2">{title}</h2>
        {copy ? <p className="lede"><ReadMoreText text={copy} /></p> : null}
      </div>
      {action ? <div className="section-head-action">{action}</div> : null}
    </div>
  );
}

/** Rounded photo header for inner pages. */
export function PageHero({
  photo,
  alt,
  title,
  copy,
  position = "center",
}: {
  photo: PhotoKey;
  alt: string;
  title: string;
  copy: string;
  position?: string;
  image?: string;
}) {
  return (
    <section className="page-hero-section">
      <div className="wrap">
        <div className="page-hero">
          <Photo
            className="page-hero-media"
            name={photo}
            alt={alt}
            eager
            position={position}
            sizes="(min-width: 1360px) 1312px, 100vw"
          />
          <div className="page-hero-shade" aria-hidden="true" />
          <div className="page-hero-content">
            <h1 className="h1">{title}</h1>
            <p className="lede"><ReadMoreText text={copy} /></p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Plain header for pages without a photo. */
export function PageHeader({ title, copy }: { title: string; copy: string }) {
  return (
    <section className="page-header">
      <div className="wrap">
        <h1 className="h1">{title}</h1>
        <p className="lede">{copy}</p>
      </div>
    </section>
  );
}

/** Counts a figure up from zero when it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const prefix = match[1] ?? "";
    const numText = match[2] ?? "0";
    const suffix = match[3] ?? "";
    const target = parseFloat(numText.replace(/,/g, ""));
    const decimals = numText.includes(".") ? (numText.split(".")[1] ?? "").length : 0;
    const format = (n: number) =>
      `${prefix}${n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
    setShown(format(0));
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1200);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(t < 1 ? format(target * eased) : value);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span ref={ref}>{shown}</span>;
}

export function StatStrip({
  stats,
  label,
}: {
  stats: { value: string; mark?: string; label: string }[];
  label: string;
}) {
  return (
    <section className="section stat-section" aria-label={label}>
      <div className="wrap">
        <dl className="stat-grid" data-reveal>
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt className="stat-label">{stat.label}</dt>
              <dd className="stat-value">
                <CountUp value={stat.value} />
                {stat.mark ? <sup>{stat.mark}</sup> : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function FeatureList({
  items = features,
}: {
  items?: readonly { name: string; copy: string; icon: LucideIcon }[];
}) {
  return (
    <ul className="feature-list">
      {items.map(({ name, copy, icon: Icon }) => (
        <li className="feature-item" key={name}>
          <span className="feature-icon" aria-hidden="true">
            <Icon />
          </span>
          <div>
            <h3 className="feature-name">{name}</h3>
            <p className="feature-copy"><ReadMoreText text={copy} /></p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({
  photo,
  alt,
  title,
  copy,
  position,
}: {
  photo: PhotoKey;
  alt: string;
  title: string;
  copy?: string;
  position?: string;
  image?: string;
}) {
  return (
    <section className="section cta-section">
      <div className="wrap">
        <div className="cta-card" data-reveal>
          <Photo
            className="cta-media"
            name={photo}
            alt={alt}
            position={position}
            sizes="(min-width: 1360px) 1312px, 100vw"
          />
          <div className="cta-shade" aria-hidden="true" />
          <div className="cta-content">
            <h2 className="h2">{title}</h2>
            {copy ? <p className="lede">{copy}</p> : null}
            <BookButton />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Text with three overlapping photos of different sizes. */
export function Collage({
  kicker,
  title,
  copy,
  images,
  actions,
  reverse = false,
}: {
  kicker?: string;
  title: string;
  copy?: string;
  images: [
    { name: PhotoKey; alt: string; position?: string },
    { name: PhotoKey; alt: string; position?: string },
    { name: PhotoKey; alt: string; position?: string },
  ];
  actions?: ReactNode;
  reverse?: boolean;
}) {
  return (
    <section className="section">
      <div className="wrap">
        <div className={cn("collage", reverse && "collage--reverse")} data-reveal>
          <div className="collage-text">
            {kicker ? <p className="kicker">{kicker}</p> : null}
            <h2 className="h2">{title}</h2>
            {copy ? <p className="lede">{copy}</p> : null}
            {actions ? <div className="action-stack">{actions}</div> : null}
          </div>
          <div className="collage-stack">
            {images.map((image, index) => (
              <Photo
                key={image.name}
                className={`collage-img collage-img--${index + 1}`}
                name={image.name}
                alt={image.alt}
                position={image.position}
                sizes="(min-width: 900px) 40vw, 90vw"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Big, swipeable photo cards. */
export function HighlightCarousel({
  id,
  title,
  kicker,
  items,
}: {
  id?: string;
  title: string;
  kicker?: string;
  items: { photo: PhotoKey; title: string; alt: string; copy?: string; position?: string }[];
}) {
  const trackRef = useRef<HTMLOListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      setAtStart(track.scrollLeft < 8);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 8);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  }

  return (
    <section id={id} className="section highlights">
      <div className="wrap" data-reveal>
        <SectionHead
          kicker={kicker}
          title={title}
          action={
            <div className="carousel-controls">
              <button
                type="button"
                className="icon-button"
                onClick={() => scrollByCard(-1)}
                disabled={atStart}
                aria-label="Previous"
              >
                <ArrowLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-button"
                onClick={() => scrollByCard(1)}
                disabled={atEnd}
                aria-label="Next"
              >
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          }
        />
      </div>
      <ol className="highlight-track" ref={trackRef} aria-label={title}>
        {items.map((item) => (
          <li className="highlight-card" key={item.title}>
            <Photo
              name={item.photo}
              alt={item.alt}
              position={item.position}
              sizes="(min-width: 1024px) 34rem, 85vw"
            />
            <div className="highlight-text">
              <h3 className="highlight-title">{item.title}</h3>
              {item.copy ? <p className="highlight-copy"><ReadMoreText text={item.copy} /></p> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Home-page pieces                                                    */
/* ------------------------------------------------------------------ */

export function HomeHero() {
  return (
    <section className="hero-section">
      <div className="wrap">
        <div className="hero">
          {/* Mahindra's launch photograph of the two cars. Their own file carries
              a white BE 6 SPORTEQ wordmark across the top, which would fight the
              headline, so the band holding it is cropped out of both versions.
              A phone gets the tighter crop, where the grey car still reads whole. */}
          <picture>
            <source media="(max-width: 719px)" srcSet="/photos/hero-lineup-tall.jpg" />
            <img
              className="hero-media"
              src="/photos/hero-lineup-wide.jpg"
              alt="Stealth Black and Tango Red BE 6 SPORTEQ side by side in a dark studio"
              decoding="async"
              fetchPriority="high"
              height={590}
              loading="eager"
              width={1600}
            />
          </picture>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <p className="kicker">Mahindra · Electric SUV coupé</p>
            <h1 className="hero-title">
              BE 6 SPORTEQ
              <span className="sr-only"> electric SUV: range, charging and road trips</span>
            </h1>
            <p className="hero-sub">683 km claimed, 449 km road tested.* From ₹19.45 Lakh.</p>
            <div className="button-row">
              <BookButton />
              <ButtonLink to="/be-6-real-range" tone="ghost">
                Explore
              </ButtonLink>
            </div>
          </div>
          <a className="hero-cue" href="#numbers" aria-label="Scroll to the next section">
            <ChevronDown aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function BatteryCards() {
  return (
    <ul className="cards">
      {batteries.map((battery) => (
        <li className="card" key={battery.id}>
          <div className="card-media">
            <Photo
              name={battery.photo}
              alt={`Mahindra BE 6 SPORTEQ with the ${battery.label} battery pack`}
              sizes="(min-width: 720px) 30vw, 85vw"
            />
          </div>
          <h3 className="card-title">{battery.label}</h3>
          <dl className="card-specs">
            <div>
              <dt>Claimed range</dt>
              <dd>
                {battery.midc} km<sup>†</sup>
              </dd>
            </div>
            <div>
              <dt>Road tested</dt>
              <dd>
                {battery.realWorld ? (
                  <>
                    {battery.realWorld} km<sup>*</sup>
                  </>
                ) : (
                  <span className="card-untested">Not independently tested</span>
                )}
              </dd>
            </div>
          </dl>
          <TextLink to="/be-6-real-range">Explore</TextLink>
        </li>
      ))}
    </ul>
  );
}

const colours: { name: string; hex: string }[] = [
  { name: "Tango Red", hex: "#a3161c" },
  { name: "Ruby Velvet", hex: "#5e1222" },
  { name: "Firestorm Orange", hex: "#c9501d" },
  { name: "Desert Myst", hex: "#a99880" },
  { name: "Deep Forest", hex: "#2e3a31" },
  { name: "Everest White", hex: "#ecebe7" },
  { name: "Stealth Black", hex: "#141518" },
];

export function ColourPicker() {
  const [selected, setSelected] = useState(colours[0] ?? { name: "Tango Red", hex: "#a3161c" });

  return (
    <div className="colours">
      <div className="colour-preview" style={{ background: selected.hex }} aria-hidden="true">
        <span className="colour-preview-sheen" />
      </div>
      <div className="colour-side">
        <p className="kicker">Colours</p>
        <p className="colour-name" aria-live="polite">
          {selected.name}
        </p>
        <div className="swatches" role="radiogroup" aria-label="Exterior colour">
          {colours.map((colour) => (
            <button
              key={colour.name}
              type="button"
              role="radio"
              aria-checked={colour.name === selected.name}
              aria-label={colour.name}
              title={colour.name}
              className="swatch"
              style={{ background: colour.hex }}
              onClick={() => setSelected(colour)}
            />
          ))}
        </div>
        <p className="fine-print">Up to seven colours, depending on the variant.</p>
      </div>
    </div>
  );
}

/**
 * A photo space. A file in public/photos/ with the name given (for example
 * public/photos/home-1.jpg) is shown first. Without one, the official photo
 * named in `fallback` is shown; without that, a dashed placeholder.
 */
export function PhotoSlot({
  file,
  label,
  fallback,
  className,
}: {
  file: string;
  label: string;
  fallback?: PhotoKey | undefined;
  className?: string;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"trying" | "local" | "fallback" | "empty">("trying");

  const fail = () => setState(fallback ? "fallback" : "empty");

  useEffect(() => {
    const img = ref.current;
    if (!img?.complete) return;
    if (img.naturalWidth > 0) setState("local");
    else fail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <figure className={cn("photo-slot", className)} data-state={state}>
      {state === "fallback" && fallback ? (
        <Photo name={fallback} alt={label} sizes="(min-width: 900px) 50vw, 100vw" />
      ) : (
        <img
          ref={ref}
          src={`/photos/${file}`}
          alt={label}
          loading="lazy"
          decoding="async"
          onLoad={(event) => (event.currentTarget.naturalWidth > 0 ? setState("local") : fail())}
          onError={fail}
        />
      )}
      {state === "empty" || (state === "trying" && !fallback) ? (
        <figcaption className="photo-slot-empty">
          <ImagePlus aria-hidden="true" />
          <span className="photo-slot-label">{label}</span>
          <span className="photo-slot-file">photos/{file}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Four photo spaces in an offset layout, for photos added later. */
export function PhotoGallery({
  id,
  kicker,
  title,
  slots,
}: {
  id?: string;
  kicker?: string;
  title: string;
  slots: { file: string; label: string; fallback?: PhotoKey }[];
}) {
  return (
    <Section id={id} bare>
      <SectionHead kicker={kicker} title={title} />
      <div className={`gallery gallery--${slots.length}`}>
        {slots.map((slot) => (
          <PhotoSlot
            key={slot.file}
            file={slot.file}
            label={slot.label}
            fallback={slot.fallback}
            className="gallery-item"
          />
        ))}
      </div>
    </Section>
  );
}

export const icons = { Zap, MapPin, House, Thermometer, RouteIcon };

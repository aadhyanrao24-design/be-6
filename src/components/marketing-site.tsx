import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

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
} as const;

export type PhotoKey = keyof typeof photos;

export function photoUrl(key: PhotoKey, width = 1600) {
  const path = photos[key];
  const format = path.endsWith(".png") ? "&sfrm=jpg" : "";
  return `${IMAGE_BASE}${path}?sw=${width}&q=80${format}`;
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

export const batteries = [
  { id: "59", label: "59 kWh", midc: 573, realWorld: "400+", photo: "frontGraphite" as PhotoKey },
  { id: "70", label: "70 kWh", midc: 651, realWorld: "450+", photo: "rearGraphite" as PhotoKey },
  { id: "79", label: "79 kWh", midc: 708, realWorld: "500+", photo: "frontRed" as PhotoKey },
];

export const features = [
  {
    name: "Coast-to-coast Digital Cockpit",
    copy: "Three connected displays run across the dashboard.",
  },
  { name: "Racing Tan Interiors", copy: "Leatherette upholstery with a Light Beige headliner." },
  {
    name: "TEQ_Talk with Google Gemini",
    copy: "Ask for things in plain language, like the nearest café.",
  },
  { name: "Harman Kardon Audio", copy: "1400 watts through 16 speakers, with Dolby Atmos." },
  { name: "Infinity Roof & LightMeUp", copy: "Ambient lighting in 16 million hues." },
  {
    name: "Intelligent Adaptive Suspension",
    copy: "Adjusts to the road for ride comfort and control.",
  },
  {
    name: "Drift Mode & Custom Drive Mode",
    copy: "Set your own power, steering and suspension feel.",
  },
  { name: "Secure 360 Pro", copy: "360° monitoring, live location tracking and a dashcam." },
] as const;

/** The five pages, always visible in one row under the logo. Product and Guide
 * also open a short dropdown of shortcuts to sections on that page. */
type SubLink = { label: string; hash: string };
type Page = { label: string; to: string; sections?: SubLink[] };

const pages: Page[] = [
  { label: "Home", to: "/" },
  { label: "Contact Us", to: "/contact" },
  {
    label: "Product",
    to: "/be-6-real-range",
    sections: [
      { label: "Compare batteries", hash: "compare" },
      { label: "Price and variants", hash: "price" },
      { label: "What you get", hash: "features" },
    ],
  },
  {
    label: "Guide",
    to: "/charging-road-trips",
    sections: [
      { label: "Ways to charge", hash: "ways-to-charge" },
      { label: "Plan your trip", hash: "trip-plan" },
      { label: "Road-trip stops", hash: "road-trip" },
    ],
  },
  { label: "FAQ", to: "/faq" },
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
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event instanceof MouseEvent && navRef.current?.contains(event.target as Node)) return;
      setOpen(null);
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  useEffect(() => setOpen(null), [pathname]);

  return (
    <header className="site-header">
      <div className="header-top">
        <Link className="brand" to="/" aria-label="BE 6 SPORTEQ home">
          <Wordmark />
        </Link>
      </div>
      <nav className="header-nav" aria-label="Main navigation" ref={navRef}>
        {pages.map((page) => {
          const current = pathname === page.to ? "page" : undefined;
          if (!page.sections) {
            return (
              <Link key={page.to} className="nav-link" to={page.to} aria-current={current}>
                {page.label}
              </Link>
            );
          }
          const isOpen = open === page.to;
          const menuId = `menu-${page.label.toLowerCase()}`;
          return (
            <div key={page.to} className="nav-item" data-open={isOpen}>
              <Link
                className="nav-link nav-link--parent"
                to={page.to}
                aria-current={current}
                aria-haspopup="true"
                aria-expanded={isOpen}
                aria-controls={menuId}
                onClick={(event) => {
                  // On touch screens the first tap opens the list; the list has an
                  // Overview link for the page itself.
                  if (window.matchMedia("(hover: none)").matches && !isOpen) {
                    event.preventDefault();
                    setOpen(page.to);
                  }
                }}
              >
                {page.label}
                <ChevronDown className="nav-caret" aria-hidden="true" />
              </Link>
              <ul id={menuId} className="nav-menu">
                <li>
                  <Link to={page.to} onClick={() => setOpen(null)}>
                    Overview
                  </Link>
                </li>
                {page.sections.map((section) => (
                  <li key={section.hash}>
                    <Link to={page.to} hash={section.hash} onClick={() => setOpen(null)}>
                      {section.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="panel footer-panel">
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
            </ul>
          </div>
          <div className="footer-notes">
            <p>
              † Claimed range, MIDC certified. * Real-world range from Mahindra internal tests:
              moderate temperature, city drive with low AC, dry road and optimal drive mode. Highway
              range may differ. ** DC fast charging needs a suitable fast charger; times vary with
              battery, charger and conditions. Prices are ex-showroom. Colours on screen are
              indicative.
            </p>
            <p>
              Student project for Atlas SkillTech University. Not an official Mahindra website and
              not affiliated with Mahindra &amp; Mahindra. Facts and images are from
              mahindraelectricsuv.com. The test-drive form is a demo and does not store or send
              anything.
            </p>
          </div>
        </div>
      </div>
    </footer>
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
  id?: string;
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
        {copy ? <p className="lede">{copy}</p> : null}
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
            <p className="lede">{copy}</p>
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
        <dl className="panel stat-grid" data-reveal>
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
  items?: readonly { name: string; copy: string }[];
}) {
  return (
    <ul className="feature-list">
      {items.map((item) => (
        <li className="feature-item" key={item.name}>
          <h3 className="feature-name">{item.name}</h3>
          <p className="feature-copy">{item.copy}</p>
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
  copy: string;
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
            <p className="lede">{copy}</p>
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
  copy: string;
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
        <div className={cn("panel collage", reverse && "collage--reverse")} data-reveal>
          <div className="collage-text">
            {kicker ? <p className="kicker">{kicker}</p> : null}
            <h2 className="h2">{title}</h2>
            <p className="lede">{copy}</p>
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
  items: { photo: PhotoKey; title: string; copy: string; position?: string }[];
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
              alt=""
              position={item.position}
              sizes="(min-width: 1024px) 34rem, 85vw"
            />
            <div className="highlight-text">
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-copy">{item.copy}</p>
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
          <Photo
            className="hero-media"
            name="frontRed"
            alt="Red BE 6 SPORTEQ Formula E Freedom Edition in a dark studio"
            eager
            position="60% 55%"
            sizes="(min-width: 1360px) 1312px, 100vw"
          />
          <div className="hero-shade" aria-hidden="true" />
          <p className="hero-backword" aria-hidden="true">
            SPORTEQ
          </p>
          <div className="hero-content">
            <p className="kicker">Mahindra · Electric SUV coupé</p>
            <h1 className="hero-title">
              BE 6 SPORTEQ
              <span className="sr-only"> electric SUV: range, charging and road trips</span>
            </h1>
            <p className="hero-sub">Up to 500+ km real-world range.* From ₹19.45 Lakh.</p>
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
            <Photo name={battery.photo} alt="" sizes="(min-width: 720px) 30vw, 85vw" />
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
              <dt>Real-world</dt>
              <dd>
                {battery.realWorld} km<sup>*</sup>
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

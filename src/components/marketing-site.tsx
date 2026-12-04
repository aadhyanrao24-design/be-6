import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, Pause, Play } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Facts used across pages. Source: mahindraelectricsuv.com           */
/* ------------------------------------------------------------------ */

export const batteries = [
  { id: "59", label: "59 kWh", midc: 573, realWorld: "400+", image: "/be6-still-road.jpg" },
  { id: "70", label: "70 kWh", midc: 651, realWorld: "450+", image: "/be6-still-highway-rear.jpg" },
  { id: "79", label: "79 kWh", midc: 708, realWorld: "500+", image: "/be6-still-front.jpg" },
] as const;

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

type SubLink = { label: string; hash: string };
type Page = { label: string; to: string; sections?: SubLink[] };

/** The five pages, always visible in one row under the logo. Product and Guide
 * also open a short dropdown of shortcuts to sections on that page. */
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

export function SiteFrame({ children }: { children: ReactNode; overlayHeader?: boolean }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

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
        <div className="footer-top">
          <Link className="brand brand--footer" to="/" aria-label="BE 6 SPORTEQ home">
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
            Student project for Atlas SkillTech University. Not an official Mahindra website and not
            affiliated with Mahindra &amp; Mahindra. Facts are taken from mahindraelectricsuv.com.
            The test-drive form is a demo and does not store or send anything.
          </p>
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
  tone = "dark",
}: {
  className?: string;
  label?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      className={cn("btn", tone === "light" ? "btn-light" : "btn-dark", className)}
      to="/contact"
    >
      <ArrowRight aria-hidden="true" /> {label}
    </Link>
  );
}

export function ButtonLink({
  to,
  children,
  tone = "dark",
}: {
  to: string;
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <Link className={cn("btn", tone === "light" ? "btn-light" : "btn-dark")} to={to}>
      <ArrowRight aria-hidden="true" /> {children}
    </Link>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="text-link" to={to}>
      <ChevronRight aria-hidden="true" /> {children}
    </Link>
  );
}

export function Section({
  children,
  id,
  className,
  tone = "grey",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  tone?: "grey" | "white";
}) {
  return (
    <section id={id} className={cn("section", `section--${tone}`, className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({
  title,
  copy,
  action,
}: {
  title: string;
  copy?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-head">
      <div className="section-head-text">
        <h2 className="h2">{title}</h2>
        {copy ? <p className="lede">{copy}</p> : null}
      </div>
      {action ? <div className="section-head-action">{action}</div> : null}
    </div>
  );
}

/** Full-bleed image header for inner pages. */
export function PageHero({
  image,
  alt,
  title,
  copy,
  position = "center",
}: {
  image: string;
  alt: string;
  title: string;
  copy: string;
  position?: string;
}) {
  return (
    <section className="page-hero">
      <img
        className="page-hero-media"
        src={image}
        alt={alt}
        width={1600}
        height={900}
        fetchPriority="high"
        style={{ objectPosition: position }}
      />
      <div className="page-hero-shade" aria-hidden="true" />
      <div className="wrap page-hero-content">
        <h1 className="h1">{title}</h1>
        <p className="lede">{copy}</p>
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

export function StatStrip({
  stats,
  label,
}: {
  stats: { value: string; mark?: string; label: string }[];
  label: string;
}) {
  return (
    <section className="stat-strip stat-strip--red" aria-label={label}>
      <div className="wrap">
        <dl className="stat-grid">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt className="stat-label">{stat.label}</dt>
              <dd className="stat-value">
                {stat.value}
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
  image,
  alt,
  title,
  copy,
}: {
  image: string;
  alt: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="cta-band">
      <img
        className="cta-band-media"
        src={image}
        alt={alt}
        width={1600}
        height={900}
        loading="lazy"
      />
      <div className="cta-band-shade" aria-hidden="true" />
      <div className="wrap cta-band-content">
        <h2 className="h2">{title}</h2>
        <p className="lede">{copy}</p>
        <BookButton tone="light" />
      </div>
    </section>
  );
}

/** Text on one side, a four-photo collage on the other. */
export function Mosaic({
  title,
  copy,
  images,
  actions,
  reverse = false,
}: {
  title: string;
  copy: string;
  images: { src: string; alt: string; position?: string }[];
  actions: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className={cn("mosaic", reverse && "mosaic--reverse")}>
      <div className="mosaic-text">
        <h2 className="h2">{title}</h2>
        <p className="lede">{copy}</p>
        <div className="action-stack">{actions}</div>
      </div>
      <div className="mosaic-grid">
        {images.slice(0, 4).map((image, index) => (
          <img
            key={image.src}
            className={`mosaic-img mosaic-img--${index + 1}`}
            src={image.src}
            alt={image.alt}
            width={1600}
            height={900}
            loading="lazy"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home-page pieces                                                    */
/* ------------------------------------------------------------------ */

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }
    const small = window.matchMedia("(max-width: 767px)").matches;
    setSrc(small ? "/be6-hero-loop-mobile.mp4" : "/be6-hero-loop.mp4");
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        className="hero-media"
        src={src ?? undefined}
        poster="/be6-still-road.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      {src ? (
        <button
          type="button"
          className="hero-toggle"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      ) : null}
    </>
  );
}

export function HeroScrollCue({ target }: { target: string }) {
  return (
    <a className="hero-cue" href={target} aria-label="Scroll to the next section">
      <ChevronDown aria-hidden="true" />
    </a>
  );
}

export function BatteryCards() {
  return (
    <ul className="cards">
      {batteries.map((battery) => (
        <li className="card" key={battery.id}>
          <img src={battery.image} alt="" width={1600} height={900} loading="lazy" />
          <h3 className="card-title">{battery.label} battery</h3>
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
          <div className="action-stack">
            <ButtonLink to="/be-6-real-range">Explore</ButtonLink>
            <TextLink to="/contact">Book a test drive</TextLink>
          </div>
        </li>
      ))}
    </ul>
  );
}

const tripStops = [
  {
    image: "/be6-still-packing.jpg",
    title: "Load up",
    copy: "Bags in. The weekend starts at the kerb.",
  },
  {
    image: "/be6-still-road.jpg",
    title: "Take the long way",
    copy: "Ghat roads, highways, whatever the route brings.",
  },
  {
    image: "/be6-still-charging-stop.jpg",
    title: "Plug in",
    copy: "Up to 300 km of range in about 20 minutes.**",
  },
  {
    image: "/be6-still-cafe.jpg",
    title: "Grab a coffee",
    copy: "The stop lasts about as long as a cup of chai.",
  },
  {
    image: "/be6-still-highway.jpg",
    title: "Keep going",
    copy: "Back on the road with the next stretch planned.",
  },
];

export function RoadTripCarousel() {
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
    const step = card ? card.getBoundingClientRect().width + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  }

  return (
    <section id="road-trip" className="section section--white trip">
      <div className="wrap">
        <SectionHead
          title="One road trip, five stops"
          action={
            <div className="carousel-controls">
              <button
                type="button"
                className="icon-button"
                onClick={() => scrollByCard(-1)}
                disabled={atStart}
                aria-label="Previous stop"
              >
                <ArrowLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-button"
                onClick={() => scrollByCard(1)}
                disabled={atEnd}
                aria-label="Next stop"
              >
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          }
        />
      </div>
      <ol className="trip-track" ref={trackRef} aria-label="Road-trip stops">
        {tripStops.map((stop, index) => (
          <li className="trip-card" key={stop.title}>
            <img src={stop.image} alt="" width={1600} height={900} loading="lazy" />
            <div className="trip-card-text">
              <span className="trip-card-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="trip-card-title">{stop.title}</h3>
              <p className="trip-card-copy">{stop.copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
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
        <h2 className="h2">Colours</h2>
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

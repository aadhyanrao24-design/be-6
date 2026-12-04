import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, Pause, Play, X } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Facts used across pages. Source: mahindraelectricsuv.com           */
/* ------------------------------------------------------------------ */

export const batteries = [
  { id: "59", label: "59 kWh", midc: 573, realWorld: "400+" },
  { id: "70", label: "70 kWh", midc: 651, realWorld: "450+" },
  { id: "79", label: "79 kWh", midc: 708, realWorld: "500+" },
] as const;

export const features = [
  {
    name: "Coast-to-coast Digital Cockpit",
    copy: "Three connected displays run across the dashboard.",
  },
  {
    name: "Racing Tan Interiors",
    copy: "Leatherette upholstery with a Light Beige headliner.",
  },
  {
    name: "TEQ_Talk with Google Gemini",
    copy: "Ask for things in plain language, like the nearest café.",
  },
  {
    name: "Harman Kardon Audio",
    copy: "1400 watts through 16 speakers, with Dolby Atmos.",
  },
  {
    name: "Infinity Roof & LightMeUp",
    copy: "Ambient lighting in 16 million hues.",
  },
  {
    name: "Intelligent Adaptive Suspension",
    copy: "Adjusts to the road for ride comfort and control.",
  },
  {
    name: "Drift Mode & Custom Drive Mode",
    copy: "Set your own power, steering and suspension feel.",
  },
  {
    name: "Secure 360 Pro",
    copy: "360° monitoring, live location tracking and a dashcam.",
  },
] as const;

const navigation = [
  { label: "BE 6 SPORTEQ", to: "/be-6-real-range" },
  { label: "Charging & Trips", to: "/charging-road-trips" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Frame                                                               */
/* ------------------------------------------------------------------ */

export function SiteFrame({
  children,
  overlayHeader = false,
}: {
  children: ReactNode;
  /** Header sits transparent over a full-bleed image until the page scrolls. */
  overlayHeader?: boolean;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className={cn("site", !overlayHeader && "site--solid-header")}>
      <SiteHeader pathname={pathname} overlay={overlayHeader} />
      <main>{children}</main>
      <SiteFooter />
      <MobileActionBar pathname={pathname} />
    </div>
  );
}

function SiteHeader({ pathname, overlay }: { pathname: string; overlay: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = !overlay || scrolled || menuOpen;

  return (
    <>
      <header className={cn("site-header", solid && "site-header--solid")}>
        <div className="wrap header-bar">
          <Link className="brand" to="/" aria-label="BE 6 SPORTEQ home">
            <img src="/be6-sporteq-wordmark.png" width={335} height={63} alt="" />
          </Link>

          <nav className="nav-desktop" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                className="nav-link"
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className="btn btn-outline header-cta" to="/contact">
            Book a test drive
          </Link>

          <button
            type="button"
            className="menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>
      {menuOpen ? (
        <nav id="mobile-menu" className="nav-mobile" aria-label="Main navigation">
          <div className="wrap">
            <Link className="nav-mobile-link" to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            {navigation.map((item) => (
              <Link
                key={item.to}
                className="nav-mobile-link"
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </>
  );
}

function MobileActionBar({ pathname }: { pathname: string }) {
  return (
    <nav className="action-bar" aria-label="Quick actions">
      <Link
        className="action-bar-link"
        to="/be-6-real-range"
        aria-current={pathname === "/be-6-real-range" ? "page" : undefined}
      >
        Range
      </Link>
      <Link
        className="action-bar-link"
        to="/charging-road-trips"
        aria-current={pathname === "/charging-road-trips" ? "page" : undefined}
      >
        Charging
      </Link>
      <Link className="action-bar-link action-bar-link--primary" to="/contact">
        Book test drive
      </Link>
    </nav>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Link className="brand brand--footer" to="/" aria-label="BE 6 SPORTEQ home">
            <img src="/be6-sporteq-wordmark.png" width={335} height={63} alt="" />
          </Link>
          <ul className="footer-links">
            <li>
              <Link to="/be-6-real-range">BE 6 SPORTEQ</Link>
            </li>
            <li>
              <Link to="/charging-road-trips">Charging &amp; Trips</Link>
            </li>
            <li>
              <Link to="/faq">FAQ</Link>
            </li>
            <li>
              <Link to="/contact">Book a test drive</Link>
            </li>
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
}: {
  className?: string;
  label?: string;
}) {
  return (
    <Link className={cn("btn btn-primary", className)} to="/contact">
      {label} <ArrowUpRight aria-hidden="true" />
    </Link>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="text-link" to={to}>
      {children} <ArrowRight aria-hidden="true" />
    </Link>
  );
}

export function Section({
  children,
  id,
  className,
  tone = "default",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  tone?: "default" | "raised" | "light";
}) {
  return (
    <section id={id} className={cn("section", tone !== "default" && `section--${tone}`, className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({
  title,
  copy,
  action,
  as: Heading = "h2",
}: {
  title: string;
  copy?: string;
  action?: ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <div className="section-head">
      <div className="section-head-text">
        <Heading className="h2">{title}</Heading>
        {copy ? <p className="body-lg">{copy}</p> : null}
      </div>
      {action ? <div className="section-head-action">{action}</div> : null}
    </div>
  );
}

/** Full-bleed image header for inner pages. The site header floats over it. */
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
        <p className="body-lg">{copy}</p>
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
        <p className="body-lg">{copy}</p>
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
    <section className="stat-strip" aria-label={label}>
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
        <p className="body-lg">{copy}</p>
        <div className="button-row">
          <BookButton />
          <TextLink to="/faq">Read the FAQ</TextLink>
        </div>
      </div>
    </section>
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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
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

const tripStops = [
  {
    image: "/be6-still-packing.jpg",
    title: "Load up",
    copy: "Bags in, and the weekend starts at the kerb.",
  },
  {
    image: "/be6-still-road.jpg",
    title: "Take the long way",
    copy: "Ghat roads, highway stretches, whatever the route throws at you.",
  },
  {
    image: "/be6-still-charging-stop.jpg",
    title: "Plug in",
    copy: "Up to 300 km of range in about 20 minutes on a DC fast charger.**",
  },
  {
    image: "/be6-still-cafe.jpg",
    title: "Grab a coffee",
    copy: "The stop is about as long as a cup of chai.",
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
    <section className="section trip">
      <div className="wrap">
        <SectionHead
          title="One road trip, five stops"
          copy="Range and charging matter most once you leave the city. Here is how a day out looks."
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

export function BatteryPicker() {
  const [selected, setSelected] = useState<(typeof batteries)[number]["id"]>("79");
  const battery = batteries.find((item) => item.id === selected) ?? batteries[2];
  const maxRange = 708;

  return (
    <div className="picker">
      <div className="segmented" role="radiogroup" aria-label="Battery pack">
        {batteries.map((item) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={item.id === selected}
            className="segment"
            onClick={() => setSelected(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="picker-readout" aria-live="polite">
        <div className="picker-figure">
          <p className="picker-label">Claimed range, MIDC</p>
          <p className="picker-value">
            {battery.midc} km<sup>†</sup>
          </p>
          <div className="range-bar" aria-hidden="true">
            <span style={{ width: `${(battery.midc / maxRange) * 100}%` }} />
          </div>
        </div>
        <div className="picker-figure">
          <p className="picker-label">Real-world range</p>
          <p className="picker-value">
            {battery.realWorld} km<sup>*</sup>
          </p>
          <div className="range-bar range-bar--muted" aria-hidden="true">
            <span style={{ width: `${(parseInt(battery.realWorld, 10) / maxRange) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

const colours: { name: string; hex: string }[] = [
  { name: "Tango Red", hex: "#a3161c" },
  { name: "Ruby Velvet", hex: "#5e1222" },
  { name: "Firestorm Orange", hex: "#c9501d" },
  { name: "Desert Myst", hex: "#a99880" },
  { name: "Deep Forest", hex: "#2e3a31" },
  { name: "Everest White", hex: "#e9e7e2" },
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
        <p className="picker-label">Selected</p>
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
        <p className="fine-print">
          Colour choice depends on the variant. Shades on screen are indicative.
        </p>
      </div>
    </div>
  );
}

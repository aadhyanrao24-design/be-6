import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Image as ImageIcon,
  Menu,
  X,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Real Range", to: "/be-6-real-range" },
  { label: "Charging & Trips", to: "/charging-road-trips" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className="site-frame">
      <SiteHeader pathname={pathname} />
      <PageBar pathname={pathname} />
      <main>{children}</main>
      <HelpStrip />
      <SiteFooter />
      <div className="mobile-booking-bar">
        <ActionLink />
      </div>
    </div>
  );
}

function PageBar({ pathname }: { pathname: string }) {
  const current = navigation.find((item) => item.to === pathname);
  const onSubPage = current !== undefined && pathname !== "/";

  return (
    <div className="page-bar">
      <div className="page-bar-inner">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb">
            <li>
              {onSubPage ? (
                <Link to="/">Home</Link>
              ) : (
                <span aria-current="page">Home</span>
              )}
            </li>
            {onSubPage ? (
              <li>
                <ChevronRight aria-hidden="true" />
                <span aria-current="page">{current.label}</span>
              </li>
            ) : null}
          </ol>
        </nav>
        <Button className="page-bar-cta cta-button" asChild>
          <Link to="/contact">
            Book Now <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

function HelpStrip() {
  return (
    <section className="help-strip" aria-label="Need help?">
      <div className="help-inner">
        <div>
          <p className="help-title">Need help?</p>
          <p className="help-copy">
            Find quick answers on range and charging, or book a demo test drive.
          </p>
        </div>
        <div className="help-links">
          <Link className="text-link" to="/faq">
            Read the FAQ <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="text-link" to="/contact">
            Book a test drive <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ShowMore({ id, children }: { id: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="show-more">
      <div id={id} className="show-more-body" hidden={!open}>
        {children}
      </div>
      <button
        type="button"
        className="show-more-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Show less" : "Show more"}
        <ChevronDown aria-hidden="true" data-open={open} />
      </button>
    </div>
  );
}

function SiteHeader({ pathname }: { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-mark" to="/" aria-label="BE 6 SPORTEQ home">
          <span aria-hidden="true">BE</span>
          <span>
            BE 6 SPORTEQ
            <small>MAHINDRA ELECTRIC</small>
          </span>
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              className="navigation-link"
              to={item.to}
              aria-current={pathname === item.to ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button
          className="menu-toggle"
          variant="ghost"
          size="icon"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {menuOpen ? (
        <nav id="mobile-site-navigation" className="mobile-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              className="navigation-link"
              to={item.to}
              aria-current={pathname === item.to ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button className="mobile-navigation-cta cta-button" asChild>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Book Test Drive <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div className="footer-column">
            <p className="footer-heading">BE 6 SPORTEQ</p>
            <p className="footer-note">
              A student project exploring range, charging and road trips for the BE 6.
            </p>
          </div>
          <div className="footer-column">
            <p className="footer-heading">Explore</p>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/be-6-real-range">Real Range</Link>
              </li>
              <li>
                <Link to="/charging-road-trips">Charging &amp; Trips</Link>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <p className="footer-heading">Support</p>
            <ul className="footer-links">
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/contact">Book Test Drive</Link>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <p className="footer-heading">Disclosures</p>
            <p className="footer-disclosures">
              *500+ km applies to 79 kWh, Mahindra internal city-driving tests.
              <br />
              **20–80% charging time requires a suitable DC fast charger.
            </p>
          </div>
        </div>
        <div className="footer-legal">
          <p className="footer-note">Student project. Not an official Mahindra website.</p>
          <p className="footer-note">Demo content only. No details are stored or sent.</p>
        </div>
      </div>
    </footer>
  );
}

export function ActionLink({ className }: { className?: string }) {
  return (
    <Button className={cn("cta-button", className)} asChild>
      <Link to="/contact">
        Book Test Drive <ArrowUpRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function ImagePlaceholder({
  label,
  caption,
  className,
}: {
  label: string;
  caption: string;
  className?: string;
}) {
  return (
    <div className={cn("media-placeholder", className)} role="img" aria-label={`${label} image placeholder`}>
      <div>
        <ImageIcon className="media-placeholder-icon" aria-hidden="true" />
        <p className="media-placeholder-label">Image placeholder</p>
        <p className="media-placeholder-caption">{caption}</p>
      </div>
    </div>
  );
}

export function PageSection({
  children,
  id,
  className,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={cn("page-section", className)}>
      <div className="section-inner">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading-row">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
      </div>
      {description ? <p className="lead-copy">{description}</p> : null}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display-title">{title}</h1>
      <p className="lead-copy">{description}</p>
    </div>
  );
}
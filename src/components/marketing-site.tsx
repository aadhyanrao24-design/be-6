import { useState, type ReactNode } from "react";
import { ArrowUpRight, Image as ImageIcon, Menu, X } from "lucide-react";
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
      <main>{children}</main>
      <SiteFooter />
      <div className="mobile-booking-bar">
        <ActionLink />
      </div>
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
        <Button className="header-cta" asChild>
          <Link to="/contact">
            Book Test Drive <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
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
        <p className="footer-note">Student project. Not an official Mahindra website.</p>
        <p className="footer-disclosures">
          *500+ km applies to 79 kWh, Mahindra internal city-driving tests.
          <br />
          **20–80% charging time requires a suitable DC fast charger.
        </p>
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
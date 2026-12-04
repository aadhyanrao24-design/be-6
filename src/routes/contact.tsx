import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import {
  PageHeader,
  Photo,
  photoUrl,
  Section,
  SiteFrame,
  TrustLine,
} from "@/components/marketing-site";
import { CONTACT_EMAIL, pageHead, PUBLISHER_NAME } from "@/lib/seo";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const title = "Contact Us | Book a BE 6 SPORTEQ Test Drive";
const description =
  "Request a BE 6 SPORTEQ test drive. Tell us your name, city and state and how to reach you. A student project, so nothing you type is stored or sent.";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/contact",
      image: photoUrl("lineup", 1200),
      crumbs: [{ name: "Contact Us", path: "/contact" }],
      extraSchema: [
        {
          "@type": "ContactPage",
          name: title,
          description,
          mainEntity: {
            "@type": "Organization",
            name: PUBLISHER_NAME,
            email: CONTACT_EMAIL,
            url: "https://sporteq.lovable.app/contact",
          },
        },
      ],
    }),
  component: ContactPage,
});

const cities = ["Bengaluru", "Mumbai", "Delhi NCR", "Pune", "Hyderabad", "Chennai"];
const states = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

function ContactPage() {
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setCity("");
    setState("");
    setSubmitted(true);
  }

  return (
    <SiteFrame>
      <PageHeader
        title="Contact us"
        copy="Tell us where you are and how to reach you, and we will take it from there."
      />

      <TrustLine />

      <Section className="contact-section">
        <div className="contact">
          <aside className="contact-aside">
            <Photo
              name="lineup"
              alt="Stealth Black and Firestorm Red BE 6 SPORTEQ side by side, seen from above"
              sizes="(min-width: 960px) 40vw, 90vw"
            />
            <ul className="contact-points">
              <li>
                <strong>Drive your own roads</strong>
                See how the BE 6 handles your commute and the routes you take on weekends.
              </li>
              <li>
                <strong>Ask about charging</strong>
                Home charger options and fast charging on the highway.
              </li>
              <li>
                <strong>Compare batteries</strong>
                59, 70 or 79 kWh, depending on the variant.
              </li>
            </ul>
          </aside>

          <div className="form-panel">
            <p className="form-notice" role="note">
              This is a student project, not a Mahindra booking service. Nothing you type is stored,
              sent or shared, so please use made-up details.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field form-field--wide">
                  <Label className="form-label" htmlFor="name">
                    Name
                  </Label>
                  <Input
                    className="form-control"
                    id="name"
                    name="name"
                    autoComplete="off"
                    placeholder="Test name"
                    required
                  />
                </div>

                <div className="form-field">
                  <Label className="form-label" htmlFor="city">
                    City
                  </Label>
                  <Select name="city" required value={city} onValueChange={setCity}>
                    <SelectTrigger className="form-control" id="city" aria-label="City">
                      <SelectValue placeholder="Choose a city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((cityName) => (
                        <SelectItem value={cityName} key={cityName}>
                          {cityName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-field">
                  <Label className="form-label" htmlFor="state">
                    State
                  </Label>
                  <Select name="state" required value={state} onValueChange={setState}>
                    <SelectTrigger className="form-control" id="state" aria-label="State">
                      <SelectValue placeholder="Choose a state" />
                    </SelectTrigger>
                    <SelectContent>
                      {states.map((stateName) => (
                        <SelectItem value={stateName} key={stateName}>
                          {stateName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-field">
                  <Label className="form-label" htmlFor="email">
                    Email ID
                  </Label>
                  <Input
                    autoComplete="off"
                    className="form-control"
                    id="email"
                    inputMode="email"
                    name="email"
                    placeholder="name@example.com"
                    required
                    type="email"
                  />
                </div>

                <div className="form-field">
                  <Label className="form-label" htmlFor="mobile">
                    Mobile number
                  </Label>
                  <Input
                    aria-describedby="mobile-hint"
                    autoComplete="off"
                    className="form-control"
                    id="mobile"
                    inputMode="numeric"
                    maxLength={10}
                    name="mobile"
                    pattern="[6-9][0-9]{9}"
                    placeholder="10 digits"
                    required
                    title="A 10-digit Indian mobile number, starting 6, 7, 8 or 9."
                    type="tel"
                  />
                  <p className="form-hint" id="mobile-hint">
                    10 digits, no country code.
                  </p>
                </div>

                <div className="form-field form-field--wide">
                  <button className="btn btn-accent form-submit" type="submit">
                    Book test drive <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>
            {submitted ? (
              <p className="form-success" role="status">
                <CheckCircle2 aria-hidden="true" />
                Request complete. Nothing was stored or sent.
              </p>
            ) : null}
          </div>
        </div>
      </Section>
    </SiteFrame>
  );
}

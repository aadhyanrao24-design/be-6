import { useEffect, useRef, useState, type FormEvent } from "react";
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
  "Request a BE 6 SPORTEQ test drive: pick a city, a date and a battery. A demo form for a student project, so nothing is stored or sent.";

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
const variants = ["59 kWh", "70 kWh", "79 kWh", "Not sure yet"];

/** yyyy-mm-dd in the visitor's own timezone, not UTC. */
function isoDate(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function ContactPage() {
  const dateRef = useRef<HTMLInputElement>(null);
  const [dateError, setDateError] = useState("");
  const [city, setCity] = useState("");
  const [variant, setVariant] = useState("");
  const [submitted, setSubmitted] = useState(false);

  /**
   * A test drive can only be booked from today up to a year ahead. The bounds
   * are set after mount rather than rendered, because they depend on today's
   * date and the server and the browser can be on different days.
   *
   * A date input accepts any year the visitor types, including a five-digit
   * one such as 20000, so min and max are what stop it: the field goes
   * invalid and the browser blocks the booking. checkDate explains why.
   */
  useEffect(() => {
    const input = dateRef.current;
    if (!input) return;
    const today = new Date();
    const latest = new Date(today);
    latest.setFullYear(latest.getFullYear() + 1);
    input.min = isoDate(today);
    input.max = isoDate(latest);
  }, []);

  function checkDate(input: HTMLInputElement) {
    const year = Number(input.value.slice(0, input.value.indexOf("-")));
    if (input.value && (year < 1000 || year > 9999)) {
      setDateError("Enter a four-digit year.");
      input.setCustomValidity("Enter a four-digit year.");
      return;
    }
    if (input.validity.rangeUnderflow) {
      setDateError("Pick a date from today onwards.");
    } else if (input.validity.rangeOverflow) {
      setDateError("Pick a date within the next year.");
    } else {
      setDateError("");
    }
    input.setCustomValidity("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setCity("");
    setVariant("");
    setSubmitted(true);
  }

  return (
    <SiteFrame>
      <PageHeader
        title="Contact us"
        copy="Book a demo test drive. Choose a city, a date and the battery you are curious about."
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
            <p className="demo-notice" role="note">
              Demo form for a student project. Please do not enter real personal details.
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
                  <Label className="form-label" htmlFor="preferred-date">
                    Preferred date
                  </Label>
                  <Input
                    aria-describedby="preferred-date-hint"
                    className="form-control"
                    id="preferred-date"
                    name="preferred-date"
                    onChange={(event) => checkDate(event.currentTarget)}
                    ref={dateRef}
                    required
                    type="date"
                  />
                  <p className="form-hint" id="preferred-date-hint">
                    {dateError || "Any date from today up to a year ahead."}
                  </p>
                </div>

                <div className="form-field form-field--wide">
                  <Label className="form-label" htmlFor="variant">
                    Battery
                  </Label>
                  <Select name="variant" required value={variant} onValueChange={setVariant}>
                    <SelectTrigger className="form-control" id="variant" aria-label="Battery">
                      <SelectValue placeholder="Choose a battery" />
                    </SelectTrigger>
                    <SelectContent>
                      {variants.map((variantName) => (
                        <SelectItem value={variantName} key={variantName}>
                          {variantName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                Demo request complete. Nothing was stored or sent.
              </p>
            ) : null}
          </div>
        </div>
      </Section>
    </SiteFrame>
  );
}

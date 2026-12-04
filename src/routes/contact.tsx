import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { PageHeader, Section, SiteFrame } from "@/components/marketing-site";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Book a BE 6 SPORTEQ Test Drive" },
      {
        name: "description",
        content:
          "Choose your city, date and BE 6 battery size interest in this demo test-drive booking form.",
      },
      { property: "og:title", content: "Contact Us | Book a BE 6 SPORTEQ Test Drive" },
      {
        property: "og:description",
        content:
          "Choose your city, date and BE 6 battery size interest in this demo test-drive booking form.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const cities = ["Bengaluru", "Mumbai", "Delhi NCR", "Pune", "Hyderabad", "Chennai"];
const variants = ["59 kWh", "70 kWh", "79 kWh", "Not sure yet"];

function ContactPage() {
  const [city, setCity] = useState("");
  const [variant, setVariant] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

      <Section className="contact-section">
        <div className="contact">
          <aside className="contact-aside">
            <img
              src="/be6-still-packing.jpg"
              alt="Two people loading bags into the boot of a red BE 6"
              width={1600}
              height={780}
              loading="lazy"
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
                    className="form-control"
                    id="preferred-date"
                    name="preferred-date"
                    type="date"
                    required
                  />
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
                  <button className="btn btn-dark form-submit" type="submit">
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

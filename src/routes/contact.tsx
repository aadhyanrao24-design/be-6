import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, PageSection, SiteFrame } from "@/components/marketing-site";
import { Button } from "@/components/ui/button";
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
      { title: "Book a BE 6 Test Drive | Mahindra SPORTEQ" },
      {
        name: "description",
        content: "Choose your city, date and BE 6 battery size interest in this demo test-drive booking form.",
      },
      { property: "og:title", content: "Book a BE 6 Test Drive | Mahindra SPORTEQ" },
      {
        property: "og:description",
        content: "Choose your city, date and BE 6 battery size interest in this demo test-drive booking form.",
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
      <PageIntro
        eyebrow="Your next drive starts here"
        title="Book Your BE 6 Test Drive"
        description="Choose a city, tell us when you would prefer to drive, and explore the BE 6 SPORTEQ for yourself."
      />

      <PageSection className="pt-0">
        <div className="contact-layout">
          <aside className="contact-aside">
            <p className="eyebrow">Take the wheel</p>
            <h2 className="section-title">Feel the road. Find your range.</h2>
            <p className="lead-copy">
              A test drive is a chance to see how the BE 6 fits your everyday drives and the road
              trips you have in mind.
            </p>
          </aside>

          <div className="form-panel">
            <p className="demo-notice" role="note">
              Demo form. Do not enter real personal details.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field form-field--wide">
                  <Label className="form-label" htmlFor="name">Name</Label>
                  <Input className="form-control" id="name" name="name" autoComplete="name" placeholder="Your name" required />
                </div>

                <div className="form-field">
                  <Label className="form-label" htmlFor="city">City</Label>
                  <Select name="city" required value={city} onValueChange={setCity}>
                    <SelectTrigger className="form-control" id="city" aria-label="City">
                      <SelectValue placeholder="Choose a city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((cityName) => (
                        <SelectItem value={cityName} key={cityName}>{cityName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-field">
                  <Label className="form-label" htmlFor="preferred-date">Preferred date</Label>
                  <Input className="form-control" id="preferred-date" name="preferred-date" type="date" required />
                </div>

                <div className="form-field form-field--wide">
                  <Label className="form-label" htmlFor="variant">Variant interest</Label>
                  <Select name="variant" required value={variant} onValueChange={setVariant}>
                    <SelectTrigger className="form-control" id="variant" aria-label="Variant interest">
                      <SelectValue placeholder="Choose a battery size" />
                    </SelectTrigger>
                    <SelectContent>
                      {variants.map((variantName) => (
                        <SelectItem value={variantName} key={variantName}>{variantName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-field form-field--wide">
                  <Button className="cta-button w-full" type="submit">
                    Book Test Drive <ArrowUpRight aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </form>
            {submitted ? (
              <p className="form-success" role="status">
                <CheckCircle2 aria-hidden="true" />
                Your demo request is complete. No details were stored or sent.
              </p>
            ) : null}
          </div>
        </div>
      </PageSection>
    </SiteFrame>
  );
}
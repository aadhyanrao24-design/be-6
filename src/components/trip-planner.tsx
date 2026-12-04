import { useState, type FormEvent } from "react";
import { ExternalLink, Loader2, MapPin, Navigation, PlugZap, Sparkles } from "lucide-react";

import { planTrip } from "@/lib/assistant.server";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const preferences = ["Fastest", "Cheapest", "Most scenic", "Fewest stops"];

/** Turn-by-turn driving directions for the route the visitor typed. */
function directionsUrl(from: string, to: string) {
  const params = new URLSearchParams({
    api: "1",
    origin: from,
    destination: to,
    travelmode: "driving",
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * Google Maps has no public link that filters a route to charging stops, so
 * this searches for charging stations along the corridor between the two
 * places, which is the closest a link can get without an API key.
 */
function chargersUrl(from: string, to: string) {
  const params = new URLSearchParams({
    api: "1",
    query: `EV charging stations between ${from} and ${to}`,
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

/**
 * Asks where the driver is going and returns a charging plan for that route,
 * written from the range and charging figures on this site.
 */
export function TripPlanner() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [preference, setPreference] = useState(preferences[0] as string);
  const [plan, setPlan] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [route, setRoute] = useState<{ from: string; to: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setFailed(false);
    setPlan("");
    try {
      const result = await planTrip({ data: { from, to, preference } });
      setPlan(result.plan);
      setRoute({ from, to });
    } catch (error) {
      console.error(error);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="planner" data-reveal>
      <div className="planner-head">
        <span className="planner-badge">
          <Sparkles aria-hidden="true" /> Trip planner
        </span>
        <h3 className="planner-title">Where are you headed?</h3>
        <p className="planner-sub">
          Tell us the route and we will work out where to charge, using this car&rsquo;s own range
          and charging figures.
        </p>
      </div>

      <form className="planner-form" onSubmit={handleSubmit}>
        <div className="planner-field">
          <Label className="form-label" htmlFor="trip-from">
            Starting point
          </Label>
          <div className="planner-input">
            <MapPin aria-hidden="true" />
            <Input
              className="form-control"
              id="trip-from"
              maxLength={80}
              onChange={(event) => setFrom(event.target.value)}
              placeholder="Bengaluru"
              required
              value={from}
            />
          </div>
        </div>

        <div className="planner-field">
          <Label className="form-label" htmlFor="trip-to">
            Destination
          </Label>
          <div className="planner-input">
            <Navigation aria-hidden="true" />
            <Input
              className="form-control"
              id="trip-to"
              maxLength={80}
              onChange={(event) => setTo(event.target.value)}
              placeholder="Coorg"
              required
              value={to}
            />
          </div>
        </div>

        <fieldset className="planner-prefs">
          <legend className="form-label">What matters most</legend>
          <div className="planner-chips">
            {preferences.map((option) => (
              <button
                aria-pressed={preference === option}
                className="planner-chip"
                key={option}
                onClick={() => setPreference(option)}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>

        <button className="btn btn-accent planner-submit" disabled={busy} type="submit">
          {busy ? (
            <>
              <Loader2 aria-hidden="true" className="spin" /> Working it out
            </>
          ) : (
            <>
              Plan my charging stops <Sparkles aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {failed ? (
        <p className="planner-error" role="status">
          That did not go through. Try again in a moment.
        </p>
      ) : null}

      {plan && route ? (
        <div className="planner-result" role="status">
          {plan.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}

          {/* The plan says how often to stop. These open the actual road and the
              actual chargers on it, which only a live map can know. */}
          <div className="planner-links">
            <a
              className="planner-link"
              href={directionsUrl(route.from, route.to)}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Navigation aria-hidden="true" />
              <span>
                <strong>Open the route in Google Maps</strong>
                Turn-by-turn from {route.from} to {route.to}
              </span>
              <ExternalLink aria-hidden="true" className="planner-link-out" />
            </a>
            <a
              className="planner-link"
              href={chargersUrl(route.from, route.to)}
              rel="noopener noreferrer"
              target="_blank"
            >
              <PlugZap aria-hidden="true" />
              <span>
                <strong>Charging points along the way</strong>
                Every public charger Google knows on this road
              </span>
              <ExternalLink aria-hidden="true" className="planner-link-out" />
            </a>
            <a
              className="planner-link"
              href="https://www.mahindraelectricsuv.com/technology/Charge_IN.html"
              rel="noopener noreferrer"
              target="_blank"
            >
              <MapPin aria-hidden="true" />
              <span>
                <strong>Mahindra Charge_iN network</strong>
                The 180 kW highway stations, on Mahindra&rsquo;s own site
              </span>
              <ExternalLink aria-hidden="true" className="planner-link-out" />
            </a>
          </div>

          <p className="planner-note">
            Distances and charger locations come from Google Maps, not from us. Check a charger is
            working in the Me4U app before you rely on it.
          </p>
        </div>
      ) : null}
    </div>
  );
}

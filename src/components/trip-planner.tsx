import { useState, type FormEvent } from "react";
import { Loader2, MapPin, Navigation, Sparkles } from "lucide-react";

import { planTrip } from "@/lib/assistant.server";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const preferences = ["Fastest", "Cheapest", "Most scenic", "Fewest stops"];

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setFailed(false);
    setPlan("");
    try {
      const result = await planTrip({ data: { from, to, preference } });
      setPlan(result.plan);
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

      {plan ? (
        <div className="planner-result" role="status">
          {plan.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          <p className="planner-note">
            A guide, not a route map. Check live charger availability in the Me4U app before you set
            off.
          </p>
        </div>
      ) : null}
    </div>
  );
}

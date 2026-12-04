import { createServerFn } from "@tanstack/react-start";

import { KNOWLEDGE } from "./knowledge";

/**
 * Both AI features run here, on the server, so the gateway key is never sent
 * to a browser. Lovable manages the key as a secret named LOVABLE_API_KEY; set
 * it in the Lovable project and both features start answering with the model.
 *
 * Without the key the features still work: they fall back to an answer built
 * from the same facts, so the page is never broken, it is just less fluent.
 */
const GATEWAY = "https://ai.gateway.lovable.dev/v1/chat/completions";
const MODEL = "google/gemini-2.5-flash";

type Message = { role: "user" | "assistant"; content: string };

function apiKey(): string | undefined {
  try {
    return typeof process !== "undefined" ? process.env?.["LOVABLE_API_KEY"] : undefined;
  } catch {
    return undefined;
  }
}

/** Calls the gateway. Returns undefined when there is no key or the call fails. */
async function askModel(system: string, messages: Message[]): Promise<string | undefined> {
  const key = apiKey();
  if (!key) return undefined;

  try {
    const response = await fetch(GATEWAY, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "system", content: system }, ...messages],
        max_tokens: 700,
        temperature: 0.4,
      }),
    });
    if (!response.ok) {
      console.error(`AI gateway returned ${response.status}`);
      return undefined;
    }
    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text && text.length > 0 ? text : undefined;
  } catch (error) {
    console.error(error);
    return undefined;
  }
}

const VOICE = `You are the assistant on a student-built guide to the Mahindra BE 6 SPORTEQ
electric SUV. Sound bold, confident and practical. Make the technology simple
and useful, never showy. Never sound defensive about electric range, and never
mock petrol or diesel cars. Explain any battery term in plain words the first
time you use it.

Answer only from the facts below. If the facts do not cover something, say so
plainly and point the reader to mahindraelectricsuv.com or a Mahindra dealer.
Never invent a number, a price, a date or a charging station. Make clear when
asked that this is a student project and not an official Mahindra site.

FACTS
${KNOWLEDGE}`;

/* ------------------------------------------------------------------ */
/* FAQ assistant                                                       */
/* ------------------------------------------------------------------ */

/** The answers used when the model is unavailable, matched on keywords. */
const CANNED: { keys: string[]; answer: string }[] = [
  {
    keys: ["range", "far", "km on", "distance", "mileage"],
    answer:
      "The 79 kWh BE 6 is rated at 683 km on the official MIDC test, and Autocar India measured about 449 km in real driving: 439 km in the city and 459 km on the highway. The 59 kWh pack claims 557 km and the 70 kWh claims 651 km, though neither has a published independent test.",
  },
  {
    keys: ["charg", "plug", "fast", "home charger", "how long"],
    answer:
      "On a fast charger rated for the battery, 20% to 80% takes about 20 minutes. At home an 11.2 kW wall charger fills it overnight: roughly 6 hours for the 59 kWh, 7 for the 70 kWh and 8 for the 79 kWh. Mahindra's Charge_iN network has 50 highway stations, and the Me4U app lists about 35,000 public points.",
  },
  {
    keys: ["cost", "per km", "cheap", "expensive", "running", "petrol", "save"],
    answer:
      "Charging at home in Bengaluru works out at about ₹1.6 per km. Public fast charging is about ₹3.9 per km. A petrol hatchback doing 15 km a litre costs about ₹7.4 per km, so charging mostly at home saves roughly ₹5,400 over 1,000 km.",
  },
  {
    keys: ["warrant", "battery cover", "guarantee"],
    answer:
      "The first registered private owner gets a lifetime warranty on the high-voltage battery, the main battery that drives the car, with terms applying. If the car is sold, the battery stays covered for 10 years or 2,00,000 km from first delivery, whichever comes first.",
  },
  {
    keys: ["price", "cost of", "lakh", "how much", "baas", "rental", "variant"],
    answer:
      "Prices run from ₹19.45 Lakh to ₹26.95 Lakh ex-showroom with the battery included, across eight variants. With battery rental it starts at ₹11.45 Lakh plus a per-km battery fee: you buy the car and rent the battery.",
  },
  {
    keys: ["road trip", "highway", "long drive", "trip"],
    answer:
      "Yes. The 79 kWh car covered 459 km on the highway in Autocar India's test, and a fast charger adds 20% to 80% in about 20 minutes. Charge_iN has 50 highway stations including Hoskote on the Bengaluru–Chennai highway, and the Me4U app finds about 35,000 public points.",
  },
  {
    keys: ["colour", "color", "paint"],
    answer:
      "Seven colours: Stealth Black, Desert Myst, Deep Forest, Tango Red, Ruby Velvet, Everest White and Firestorm Orange.",
  },
  {
    keys: ["feature", "screen", "audio", "sound", "interior", "seat", "drift", "mode"],
    answer:
      "Three connected screens, Racing Tan interiors, TEQ_Talk built on Google Gemini, 16-speaker Harman Kardon audio with Dolby Atmos, an Infinity Roof with 16 million ambient hues, adaptive suspension, Drift and Custom drive modes, and Secure 360 Pro with a dashcam.",
  },
];

function cannedAnswer(question: string): string {
  const text = question.toLowerCase();
  const hit = CANNED.find((entry) => entry.keys.some((key) => text.includes(key)));
  if (hit) return hit.answer;
  return "I can answer on range, charging, running cost, the battery warranty, price and features, all from the figures on this site. Ask me one of those, or take a look at the FAQ below.";
}

export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((input: { messages: Message[] }) => {
    const messages = Array.isArray(input?.messages) ? input.messages.slice(-8) : [];
    return {
      messages: messages
        .filter((m) => m && typeof m.content === "string" && m.content.trim().length > 0)
        .map((m) => ({
          role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
          content: m.content.slice(0, 600),
        })),
    };
  })
  .handler(async ({ data }) => {
    const last = data.messages[data.messages.length - 1];
    if (!last) return { answer: cannedAnswer(""), byModel: false };

    const answer = await askModel(
      `${VOICE}\n\nAnswer in at most 90 words, in plain prose with no headings or bullet points.`,
      data.messages,
    );
    return answer
      ? { answer, byModel: true }
      : { answer: cannedAnswer(last.content), byModel: false };
  });

/* ------------------------------------------------------------------ */
/* Trip planner                                                        */
/* ------------------------------------------------------------------ */

type TripInput = { from: string; to: string; preference: string };

/** A usable plan built from the site's own figures, for when the model is off. */
function fallbackPlan({ from, to, preference }: TripInput): string {
  const note =
    preference === "Fastest"
      ? "Keep each stop short: 20 minutes on a fast charger takes you from 20% to 80%, which is the quickest part of the curve."
      : preference === "Most scenic"
        ? "Plan the stops around places worth stopping at anyway, since you will be off the car for 20 to 30 minutes each time."
        : "Charge at the hotel or at home overnight wherever you can, because at about ₹1.6 per km that is the cheapest electricity you will buy.";

  return [
    `${from} to ${to}`.replace(/^\w/, (c) => c.toUpperCase()),
    "",
    `Before you go. Charge to 100% overnight at home. On an 11.2 kW wall charger that is about 8 hours for the 79 kWh battery, so plug in after dinner.`,
    "",
    `On the way. Autocar India measured about 459 km on the highway for the 79 kWh car, so plan a charging stop every 300 to 350 km and arrive with room to spare rather than running the battery flat. Find chargers on the route in the Me4U app, which lists about 35,000 public points, and look for Charge_iN stations, which run at 180 kW.`,
    "",
    `At the stop. On a charger rated for the battery, 20% to 80% takes about 20 minutes. ${note}`,
    "",
    `What changes the number. Speed, heat and heavy air-conditioning all cut range, so leave a margin beyond the claimed figure, especially in summer.`,
  ].join("\n");
}

export const planTrip = createServerFn({ method: "POST" })
  .inputValidator((input: TripInput) => ({
    from: String(input?.from ?? "").slice(0, 80),
    to: String(input?.to ?? "").slice(0, 80),
    preference: String(input?.preference ?? "").slice(0, 40),
  }))
  .handler(async ({ data }) => {
    if (!data.from.trim() || !data.to.trim()) {
      return { plan: "Tell me where you are starting and where you are going.", byModel: false };
    }

    const plan = await askModel(
      `${VOICE}

Write a road-trip plan for a BE 6 driver. Use this shape, with no markdown and
no bullet characters:
a first line naming the route, then four short paragraphs headed
"Before you go.", "On the way.", "At the stop." and "What changes the number."
Keep the whole thing under 220 words. Work from the charging and range figures
in the facts. You do not know the real distance between these two places or
which chargers exist on that road, so never state a distance, a driving time or
the name of a charging station unless it appears in the facts. Talk in terms of
how often to stop and what to do at each stop.`,
      [
        {
          role: "user",
          content: `Starting point: ${data.from}. Destination: ${data.to}. What matters most to me: ${data.preference || "a balance of time and cost"}.`,
        },
      ],
    );

    return plan ? { plan, byModel: true } : { plan: fallbackPlan(data), byModel: false };
  });

/**
 * Everything the assistant is allowed to say, drawn from the pages of this
 * site and the team's verified fact sheet (checked 28 November 2026).
 *
 * The assistant answers from this text and nothing else. Keeping the facts in
 * one place means an answer can never drift from what the pages themselves
 * say, and when a figure changes it changes here too.
 */
export const KNOWLEDGE = `
BE 6 SPORTEQ, also sold as the Mahindra BE 6. An electric SUV coupe. The SPORTEQ
name has been used since 15 August 2026; both names mean the same car. Sister
model: XEV 9e.

RANGE
Claimed range on the official MIDC test cycle: 557 km for the 59 kWh battery,
651 km for the 70 kWh, 683 km for the 79 kWh.
Independently road tested: Autocar India drove the 79 kWh car about 449 km on
one charge, 439 km in city traffic and 459 km on the highway.
Only the 79 kWh pack has a published independent test. There is no tested
figure for the 59 kWh or 70 kWh packs.
Range falls with speed, heat and heavy air-conditioning use.

CHARGING
DC fast charging: 20% to 80% in about 20 minutes on a charger rated for that
battery (160 kW for the 70 kWh, 180 kW for the 79 kWh).
Home charging on an 11.2 kW wall charger, 10% to 100%: about 6 hours for the
59 kWh, 7 hours for the 70 kWh, 8 hours for the 79 kWh. On a 7.2 kW charger it
is about 8.7, 10.2 and 11.7 hours.
Charge_iN is Mahindra's own network: 50 stations live as of September 2026 with
180 kW chargers on highway corridors, open to every EV brand, with a target of
250 stations by December 2027. The first stations are Hoskote on NH75 outside
Bengaluru and Murthal on NH44 outside Delhi.
The Me4U app lists about 35,000 public charging points.

PRICE
₹19.45 Lakh to ₹26.95 Lakh ex-showroom, battery included. From ₹11.45 Lakh with
battery rental (BaaS), which adds a per-km battery fee. Eight variants: One,
Two, Three, Three+, Four, FE, FE Four and Launch Edition.

RUNNING COST
Charging at home in Bengaluru: about ₹1.6 per km, at roughly ₹8 a unit.
Public fast charging: about ₹3.9 per km, at roughly ₹22 a unit.
Blended, mostly charging at home: about ₹2 per km.
A petrol hatchback doing 15 km a litre costs about ₹7.4 per km at the November
2026 Bengaluru price, so the saving is roughly ₹5,400 over 1,000 km.

WARRANTY
Lifetime warranty on the high-voltage battery for the first registered private
owner, terms applying. If the car is sold, the battery stays covered for 10
years or 2,00,000 km from first delivery, whichever comes first.

FEATURES
Three connected screens across the dash. Racing Tan leatherette interiors with a
light beige headliner. TEQ_Talk, a voice assistant built on Google Gemini.
A 16-speaker Harman Kardon system with Dolby Atmos. Infinity Roof with ambient
lighting in 16 million hues. Intelligent adaptive suspension. Drift Mode and
Custom Drive Mode. Secure 360 Pro with a 360-degree view and a dashcam.
Seven colours: Stealth Black, Desert Myst, Deep Forest, Tango Red, Ruby Velvet,
Everest White and Firestorm Orange.

ABOUT THIS SITE
A student marketing project by a BBA Marketing team at Atlas SkillTech
University, Mumbai, built for the Schbang brief. It is not an official Mahindra
site and is not affiliated with Mahindra & Mahindra. Figures come from
mahindraelectricsuv.com, Mahindra press releases and Autocar India road tests.
The test-drive form stores nothing and sends nothing.
`.trim();

/** Pages the assistant can point someone to. */
export const SITE_PAGES = [
  { path: "/be-6-real-range", label: "Product: batteries, price, features and colours" },
  { path: "/charging-road-trips", label: "Guide: charging and road trips" },
  { path: "/faq", label: "FAQ" },
  { path: "/contact", label: "Book a test drive" },
  { path: "/about", label: "About this project" },
];

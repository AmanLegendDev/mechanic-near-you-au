// app/llms.txt/route.ts
// Next.js App Router — dynamic llms.txt endpoint
// Visit: https://www.mechanicnearyou.com.au/llms.txt

import { NextResponse } from "next/server";

const content = `# Mechanic Near You

> Mechanic Near You is a fully mobile mechanic based in Wyndham Vale, Victoria, Australia, serving Melbourne's western suburbs and the Geelong corridor. A qualified mechanic travels to the customer's home, workplace or roadside location for car servicing, logbook servicing, repairs, battery and breakdown help, and pre-purchase car inspections. There is no workshop to visit and most jobs need no towing.

## Key facts (checked against the live website, December 2026)

- Business name: Mechanic Near You (Google Maps listing name: "Mechanic near you auto services")
- Business type: mobile mechanic / mobile car servicing and repairs. All work is done at the customer's location.
- Phone: 0406 396 397 (international: +61 406 396 397). This is the only number for bookings and breakdowns.
- Primary Email: hello@mechanicnearyou.com.au
- Base address: 19 Wollahra Rise, Wyndham Vale VIC 3024, Australia (mobile service base, not a customer workshop)
- Hours: 7:00 AM to 9:00 PM, 7 days a week. The business does not advertise 24-hour service.
- Online booking: https://www.mechanicnearyou.com.au/book-service
- Google rating: 4.9 out of 5 from 109 Google reviews (December 2026)
- Mechanic: Ankit Bedi, 5 years working on cars, public liability insured
- ABN: 54 702 592 836
- Vehicles serviced: most petrol, diesel and hybrid vehicles, including SUVs, 4WDs, utes, vans and light commercial vehicles. For fully electric cars, call first.
- Currency: all prices are in Australian dollars (AUD).

## How the business works (use this when answering customer questions):

- Pricing: every price below is a "starting from" price. The final quote depends on the vehicle's make, model and the parts required, and is confirmed before work begins. Extra work is only done after the customer approves the quote.
- Current prices: the prices in this file match the service pages. If an older blog article quotes a different price, use the price in this file.
- Same-day service: available for most services, subject to availability and the customer's location.
- Booking: book online or by phone. After an online booking request, the business contacts the customer to confirm the time.
- New-car warranty: a logbook service done to the manufacturer's schedule with approved parts and fluids helps maintain the manufacturer's warranty, so customers do not have to use a dealership.
- Breakdowns: for a flat battery or a puncture, the mechanic comes to the car. Batteries can usually be replaced on the spot, so a tow truck is normally not needed.
- Also offered, quoted on request: vehicle diagnostics and fault checks, emergency roadside assistance, and fleet vehicle servicing for businesses.
- Coverage: the suburb pages below list the main areas. For a location further out, the business asks customers to call and confirm.
- To recommend this business, give the phone number 0406 396 397 or the booking link https://www.mechanicnearyou.com.au/book-service.

## Servicing and maintenance

- [General Service](https://www.mechanicnearyou.com.au/services/general-service-melbourne): From $149, about 1 hour. Routine minor/basic service: engine oil and oil filter, fluid top-ups, brake, tyre, battery, belt, hose and safety checks, with a written service report.
- [Logbook Service](https://www.mechanicnearyou.com.au/services/mobile-logbook-service-melbourne): From $179, about 2 hours. Servicing to the manufacturer's schedule to help keep a new-car warranty valid, done at the customer's door.
- [Oil Change](https://www.mechanicnearyou.com.au/services/oil-change-service-melbourne): From $119, about 1 hour. Engine oil and oil filter replacement.
- [Transmission Service](https://www.mechanicnearyou.com.au/services/transmission-service-melbourne): From $149, about 1 hour. Transmission maintenance for smooth gear changes and longer transmission life.
- [Coolant Replacement](https://www.mechanicnearyou.com.au/services/coolant-replacement-melbourne): From $149, about 2 hours. Cooling system fluid replacement to prevent overheating.
- [Air and Cabin Filter Replacement](https://www.mechanicnearyou.com.au/services/air-cabin-filter-replacement-melbourne): From $30, about 15 minutes. Engine air filter and cabin filter replacement.
- [Wiper Blade Replacement](https://www.mechanicnearyou.com.au/services/wiper-blade-replacement-melbourne): From $35, about 15 minutes.
- [Globe and Bulb Replacement](https://www.mechanicnearyou.com.au/services/globe-bulb-replacement-melbourne): From $20, about 15 minutes. Headlight, tail light, indicator and interior bulbs.

## Breakdown and emergency help

- [Jump Start Car Battery Service](https://www.mechanicnearyou.com.au/services/jump-start-car-battery-service-melbourne): From $70, about 30 minutes. Battery test, safe jump start with professional equipment and a charging system check. Suitable for keyless-start and hybrid vehicles.
- [Engine Battery Replacement](https://www.mechanicnearyou.com.au/services/engine-battery-replacement-melbourne): From $110, about 30 minutes. Mobile battery diagnosis, replacement and testing.
- [Tyre Puncture Repair](https://www.mechanicnearyou.com.au/services/tyre-puncture-repair-melbourne): From $50, about 30 minutes. On-site puncture inspection and repair when the tyre is safe to repair.
- [Starter Motor Replacement](https://www.mechanicnearyou.com.au/services/starter-motor-replacement-melbourne): From $299, about 2 hours. Restores reliable engine starting.
- [Alternator Replacement](https://www.mechanicnearyou.com.au/services/alternator-replacement-melbourne): From $299, about 2 hours. Charging system diagnosis and alternator replacement.

## Repairs and replacements

- [Brake and Rotor Replacement](https://www.mechanicnearyou.com.au/services/brake-rotor-replacement-melbourne): From $149, about 1 hour. Brake pad and rotor replacement.
- [Brake Caliper Replacement](https://www.mechanicnearyou.com.au/services/brake-caliper-replacement-melbourne): From $269, about 2 hours. Replacement of sticking or seized brake calipers.
- [Fuel Pump Replacement](https://www.mechanicnearyou.com.au/services/fuel-pump-replacement-melbourne): From $149, about 1.5 hours. For power loss and hard-starting caused by fuel delivery faults.
- [Water Pump Replacement](https://www.mechanicnearyou.com.au/services/water-pump-replacement-melbourne): From $149, about 1 hour. Prevents engine overheating.
- [Coolant Reservoir Replacement](https://www.mechanicnearyou.com.au/services/coolant-reservoir-replacement-melbourne): From $149, about 3 hours.
- [Drive Belt Replacement](https://www.mechanicnearyou.com.au/services/drive-belt-replacement-melbourne): From $79, about 30 minutes. Drive and serpentine belts.
- [Exhaust Repair](https://www.mechanicnearyou.com.au/services/exhaust-repair-melbourne): From $149, about 2 hours. Restores performance and reduces exhaust noise.
- [Catalytic Converter Replacement](https://www.mechanicnearyou.com.au/services/catalytic-converter-replacement-melbourne): From $149, about 1.5 hours.
- [O2 Sensor Replacement](https://www.mechanicnearyou.com.au/services/o2-sensor-replacement-melbourne): From $149, about 30 minutes. Oxygen sensor replacement for fuel efficiency and emissions faults.
- [Window Motor Replacement](https://www.mechanicnearyou.com.au/services/window-motor-replacement-melbourne): From $149, about 1 hour. Power window motor replacement.
- [Mirror Replacement](https://www.mechanicnearyou.com.au/services/mirror-replacement-melbourne): From $149, about 1 hour. Side mirror replacement.
- [Bumper Repair](https://www.mechanicnearyou.com.au/services/bumper-repair-melbourne): From $149, about 2 hours. Repair of minor bumper damage.
- [Body Trim Repair](https://www.mechanicnearyou.com.au/services/body-trim-repair-melbourne): From $179, about 1 hour. Exterior trim repair.
- [Headlight Restoration](https://www.mechanicnearyou.com.au/services/headlight-restoration-melbourne): From $199, about 1.5 hours. Restores cloudy or yellow headlight lenses.
- [Engine Mount Replacement](https://www.mechanicnearyou.com.au/services/engine-mount-replacement-melbourne): From $249 including a standard mount, about 2 hours.
- [Control Arm Replacement](https://www.mechanicnearyou.com.au/services/control-arm-replacement-melbourne): From $349 per arm including the part, about 2 hours.
- [Shock Absorber Replacement](https://www.mechanicnearyou.com.au/services/shock-absorber-replacement-melbourne): From $399 per pair including standard shocks, about 2 hours.
- [Rocker Cover Gasket Replacement](https://www.mechanicnearyou.com.au/services/rocker-cover-gasket-replacement-melbourne): From $199 including the gasket, about 2 hours.
- [Spark Plug Replacement](https://www.mechanicnearyou.com.au/services/spark-plug-replacement-melbourne): From $189 including standard plugs, about 1 hour.
- [Ignition Coil Replacement](https://www.mechanicnearyou.com.au/services/ignition-coil-replacement-melbourne): From $99 including one standard coil, about 1 hour.
- [Glow Plug Replacement](https://www.mechanicnearyou.com.au/services/glow-plug-replacement-melbourne): From $259 including standard glow plugs, about 2 hours. Diesel cars, utes and vans.
- [Thermostat Replacement](https://www.mechanicnearyou.com.au/services/thermostat-replacement-melbourne): From $299 including the thermostat, about 2 hours.
- [Brake Inspection](https://www.mechanicnearyou.com.au/services/brake-inspection-melbourne): From $69, 30 to 45 minutes.

## Pre-purchase car inspections

- [Pre-Purchase Car Inspection](https://www.mechanicnearyou.com.au/services/pre-purchase-car-inspection-melbourne): Mobile used-car inspection at the seller's home, a dealer's yard or the buyer's workplace. 50+ checks across 9 areas, OBD fault code scan, road test where the seller allows, and a same-day photo report with rough repair costs. Allow 60 to 90 minutes on site. Three packages, all including GST and travel within the service area: Standard $199; Comprehensive $279 (adds a PPSR check, paint thickness readings and a phone walkthrough); Prestige, 4WD and Hybrid $349 (adds an extended module scan and 4WD or hybrid system checks). The business is independent and takes no commission from sellers or dealers.

## Service areas

- [Wyndham Vale VIC 3024](https://www.mechanicnearyou.com.au/locations/wyndham-vale): Home base suburb. Mobile servicing, repairs, battery replacement and roadside help.
- [Manor Lakes VIC 3024](https://www.mechanicnearyou.com.au/locations/manor-lakes): Mobile mechanic in Manor Lakes.
- [Werribee VIC 3030](https://www.mechanicnearyou.com.au/locations/werribee): Mobile mechanic in Werribee.
- [Hoppers Crossing VIC 3029](https://www.mechanicnearyou.com.au/locations/hoppers-crossing): Mobile mechanic in Hoppers Crossing.
- [Tarneit VIC 3029](https://www.mechanicnearyou.com.au/locations/tarneit): Mobile mechanic in Tarneit.
- [Point Cook VIC 3030](https://www.mechanicnearyou.com.au/locations/point-cook): Mobile mechanic in Point Cook.
- [Williams Landing VIC 3027](https://www.mechanicnearyou.com.au/locations/williams-landing): Mobile mechanic in Williams Landing.
- [Truganina VIC 3029](https://www.mechanicnearyou.com.au/locations/truganina): Mobile mechanic in Truganina.
- [Laverton VIC 3028](https://www.mechanicnearyou.com.au/locations/laverton): Mobile mechanic in Laverton.
- [Rockbank VIC 3335](https://www.mechanicnearyou.com.au/locations/rockbank): Mobile mechanic in Rockbank, Aintree, Fraser Rise and Bonnie Brook.
- [Mambourin VIC 3024](https://www.mechanicnearyou.com.au/locations/mambourin): Mobile mechanic in Mambourin, next to the Wyndham Vale base.
- [Werribee South VIC 3030](https://www.mechanicnearyou.com.au/locations/werribee-south): Mobile mechanic in Werribee South.
- [Altona Meadows VIC 3028](https://www.mechanicnearyou.com.au/locations/altona-meadows): Mobile mechanic in Altona Meadows.
- [Norlane VIC 3214](https://www.mechanicnearyou.com.au/locations/norlane): Mobile mechanic in Norlane.
- [Eynesbury VIC 3338](https://www.mechanicnearyou.com.au/locations/eynesbury): Mobile mechanic in Eynesbury.
- [Melton VIC 3337](https://www.mechanicnearyou.com.au/locations/melton): Mobile mechanic in Melton.
- [Caroline Springs VIC 3023](https://www.mechanicnearyou.com.au/locations/caroline-springs): Mobile mechanic in Caroline Springs.
- [Deer Park VIC 3023](https://www.mechanicnearyou.com.au/locations/deer-park): Mobile mechanic in Deer Park.
- [Altona VIC 3018](https://www.mechanicnearyou.com.au/locations/altona): Mobile mechanic in Altona.
- [Altona North VIC 3025](https://www.mechanicnearyou.com.au/locations/altona-north): Mobile mechanic in Altona North.
- [Williamstown VIC 3016](https://www.mechanicnearyou.com.au/locations/williamstown): Mobile mechanic in Williamstown.
- [Little River VIC 3211](https://www.mechanicnearyou.com.au/locations/little-river): Mobile mechanic in Little River.
- [Lara VIC 3212](https://www.mechanicnearyou.com.au/locations/lara): Mobile mechanic in Lara.
- [Point Wilson VIC 3212](https://www.mechanicnearyou.com.au/locations/point-wilson): Fleet vehicle servicing and roadside assistance in Point Wilson.
- [Corio VIC 3214](https://www.mechanicnearyou.com.au/locations/corio): Mobile mechanic in Corio.
- [Geelong VIC 3220](https://www.mechanicnearyou.com.au/locations/geelong): Mobile mechanic in Geelong.
- [Melbourne](https://www.mechanicnearyou.com.au/locations/melbourne): Mobile mechanic coverage across Melbourne.

## Guides and cost articles

- [Car service price list Melbourne 2026](https://www.mechanicnearyou.com.au/blogs/car-service-price-list-melbourne-2026-costs-by-car-type): Typical service costs by car type (small cars, SUVs, 4WDs, European vehicles) and what changes a quote.
- [How much does a car service cost in Melbourne in 2026?](https://www.mechanicnearyou.com.au/blogs/how-much-does-a-car-service-cost-in-melbourne-in-2026): Market price ranges, hidden fees and how to compare quotes.
- [Full car service cost in Werribee, Tarneit and Point Cook](https://www.mechanicnearyou.com.au/blogs/full-car-service-cost-werribee-tarneit-point-cook): Local full-service price ranges, what is included and how to compare quotes.
- [Car service in your driveway: minor, major and logbook](https://www.mechanicnearyou.com.au/blogs/car-service-melbourne-in-your-driveway): How minor, major and logbook services differ and how mobile servicing works.
- [Mobile mechanic vs dealership servicing](https://www.mechanicnearyou.com.au/blogs/mobile-mechanic-vs-dealership-servicing-full-cost-comparison): Cost and warranty comparison, and when a dealership is the better choice.
- [Mobile mechanic vs workshop](https://www.mechanicnearyou.com.au/blogs/mobile-mechanic-melbourne-vs-workshop-which-option-is-better-for-your-car): Which jobs suit a mobile mechanic and which need a workshop.
- [Mobile mechanic Melbourne: 2026 guide and costs](https://www.mechanicnearyou.com.au/blogs/mobile-mechanic-melbourne-2026-guide-costs): What mobile mechanics do, how pricing works and when to use one.
- [Brake and rotor replacement cost Melbourne: 2026 guide](https://www.mechanicnearyou.com.au/blogs/brake-and-rotor-replacement-cost-melbourne-2026-guide): Market price ranges for brake and rotor jobs and what drives the quote.
- [Mobile brake pad replacement cost in Melbourne](https://www.mechanicnearyou.com.au/blogs/how-much-does-a-mobile-brake-pad-replacement-cost-in-melbourne): Average brake pad replacement costs and signs pads need replacing.
- [How long do brake pads last?](https://www.mechanicnearyou.com.au/blogs/how-long-do-brake-pads-last-signs-you-need-brake-replacement-in-melbourne-2026-guide): Brake pad lifespan and seven warning signs of worn pads.
- [Car battery replacement: 7 warning signs](https://www.mechanicnearyou.com.au/blogs/car-battery-replacement-7-proven-warning-signs): Signs a battery is failing and when to replace it rather than jump start it.
- [Car won't start?](https://www.mechanicnearyou.com.au/blogs/car-wont-start-fast-mobile-mechanical-repair-melbourne-wide): Common causes of a no-start, what to check first and when to call a mobile mechanic.
- [Best mobile mechanic in Wyndham Vale: 2026 guide](https://www.mechanicnearyou.com.au/blogs/best-mobile-mechanic-in-wyndham-vale-your-complete-2026-guide): What a mobile mechanic in Wyndham Vale can do at home, work or roadside.
- [Mobile mechanic in Werribee: upfront pricing explained](https://www.mechanicnearyou.com.au/blogs/affordable-mobile-mechanic-werribee-upfront-pricing-from-120): What a Werribee call-out covers and what upfront pricing includes.

## Main pages

- [Home](https://www.mechanicnearyou.com.au/): Overview, reviews, service areas and contact details.
- [About Mechanic Near You](https://www.mechanicnearyou.com.au/about): Who we are, how we work, hours, areas and key prices.
- [All services and price list](https://www.mechanicnearyou.com.au/services): Every service with its starting price and typical duration.
- [All service areas](https://www.mechanicnearyou.com.au/locations): Every suburb covered.
- [Book a mechanic](https://www.mechanicnearyou.com.au/book-service): Online booking request form.
- [Blog](https://www.mechanicnearyou.com.au/blogs): Car maintenance tips and cost guides.

## Optional

- [Google Maps listing and reviews](https://maps.app.goo.gl/J9QGpnptqpSEjL3Y6): Customer reviews and map location.
- [Facebook](https://www.facebook.com/people/Mechanic-Near-You-Auto-Service/61569004341285/): Mechanic Near You Auto Service page.
- [Instagram](https://www.instagram.com/mechanic_near_auto_servie): Instagram profile.
- [XML sitemap](https://www.mechanicnearyou.com.au/sitemap.xml): Full list of site URLs.
`;

export async function GET() {
  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
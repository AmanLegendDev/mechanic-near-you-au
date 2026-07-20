// app/llms.txt/route.ts
// Next.js App Router — dynamic llms.txt endpoint
// Visit: https://www.mechanicnearyou.com.au/llms.txt

import { NextResponse } from "next/server";

const content = `# Mechanic Near You

> Mechanic Near You is a fully mobile mechanic service based in Wyndham Vale, Victoria, servicing Melbourne's western suburbs. Mechanics travel directly to the customer's home, workplace, or roadside location to perform car servicing, diagnostics, battery replacement, brake repairs, and emergency roadside assistance.

## Company Info
- Business name: Mechanic Near You
- Phone: +61 406 396 397
- Email: infomechanicnearyou@gmail.com
- Address: 19 Wollahra Rise, Wyndham Vale VIC 3024, Australia
- Hours: 7:00 AM – 9:00 PM, 7 days
- Google rating: 4.7/5 (35 reviews)
- Service type: Fully mobile — no workshop visit required

## Service Areas
Wyndham Vale, Werribee, Hoppers Crossing, Tarneit, Point Cook, Eynesbury, Melton, Geelong, Lara, Melbourne, Corio, Altona, Deer Park, Manor Lakes, Altona North, Little River, Point Wilson, Williamstown, Caroline Springs, Williams Landing

## Services
- [Car Servicing](https://www.mechanicnearyou.com.au/services/car-servicing): Mobile car servicing and inspection at your location. From $149.
- [Logbook Service](https://www.mechanicnearyou.com.au/services/logbook-service): Manufacturer-scheduled logbook servicing without voiding warranty. From $179.
- [General Service](https://www.mechanicnearyou.com.au/services/general-service): Routine maintenance to prevent costly repairs. From $120.
- [Major Service](https://www.mechanicnearyou.com.au/services/major-service): Comprehensive maintenance for performance and long-term engine health. From $179.
- [Engine Battery Replacement](https://www.mechanicnearyou.com.au/services/engine-battery-replacement): Mobile battery diagnosis, replacement, and testing. From $110.
- [Brake & Rotor Replacement](https://www.mechanicnearyou.com.au/services/brake-rotor-replacement): Brake pad, rotor, and disc replacement. From $149.
- [Alternator Replacement](https://www.mechanicnearyou.com.au/services/alternator-replacement): Charging system diagnosis and alternator replacement. From $299.
- [Starter Motor Replacement](https://www.mechanicnearyou.com.au/services/starter-motor-replacement): Starter motor diagnosis and replacement for cars that won't start. From $299.
- [Fuel Pump Replacement](https://www.mechanicnearyou.com.au/services/fuel-pump-replacement): Fuel pump replacement for power loss and starting issues. From $149.
- [Oil Change](https://www.mechanicnearyou.com.au/services/oil-change): Engine oil and filter replacement. From $120.
- [Tyre Puncture Repair](https://www.mechanicnearyou.com.au/services/tyre-puncture-repair): On-site tyre inspection and puncture repair. From $30.
- [Window Motor Replacement](https://www.mechanicnearyou.com.au/services/window-motor-replacement): Power window motor replacement. From $149.
- [Drive Belt Replacement](https://www.mechanicnearyou.com.au/services/drive-belt-replacement): Drive/serpentine belt replacement. From $79.
- [Water Pump Replacement](https://www.mechanicnearyou.com.au/services/water-pump-replacement): Water pump replacement to prevent overheating. From $148.
- [Coolant Replacement](https://www.mechanicnearyou.com.au/services/coolant-replacement): Cooling system fluid replacement. From $149.
- [Exhaust Repair](https://www.mechanicnearyou.com.au/services/exhaust-repair): Exhaust system repair. From $149.
- [Transmission Service](https://www.mechanicnearyou.com.au/services/transmission-service): Transmission maintenance service. From $149.
- [O2 Sensor Replacement](https://www.mechanicnearyou.com.au/services/o2-sensor-replacement): Oxygen sensor replacement for emissions and fuel efficiency. From $149.
- [Catalytic Converter Replacement](https://www.mechanicnearyou.com.au/services/catalytic-converter-replacement): Catalytic converter replacement. From $149.
- [Bumper Repair](https://www.mechanicnearyou.com.au/services/bumper-repair): Bumper repair and restoration. From $149.
- [Mirror Replacement](https://www.mechanicnearyou.com.au/services/mirror-replacement): Side mirror replacement. From $149.
- [Body Trim Repair](https://www.mechanicnearyou.com.au/services/body-trim-repair): Exterior trim repair. From $149.
- [Globe / Bulb Replacement](https://www.mechanicnearyou.com.au/services/globe-bulb-replacement): Headlight, taillight, and interior bulb replacement. From $20.
- [Wiper Blade Replacement](https://www.mechanicnearyou.com.au/services/wiper-blade-replacement): Wiper blade replacement. From $35.
- [Air & Cabin Filter Replacement](https://www.mechanicnearyou.com.au/services/air-cabin-filter-replacement): Air and cabin filter replacement. From $30.
- [Coolant Reservoir Replacement](https://www.mechanicnearyou.com.au/services/coolant-reservoir-replacement): Coolant reservoir replacement. From $149.

## Locations
- [Wyndham Vale](https://www.mechanicnearyou.com.au/locations/wyndham-vale): Mobile mechanic, roadside assistance, diagnostics, battery replacement, servicing and repairs.
- [Werribee](https://www.mechanicnearyou.com.au/locations/werribee): Emergency roadside assistance, battery replacement, diagnostics and vehicle repairs.
- [Hoppers Crossing](https://www.mechanicnearyou.com.au/locations/hoppers-crossing): On-site repairs, diagnostics, battery replacement and vehicle servicing.
- [Tarneit](https://www.mechanicnearyou.com.au/locations/tarneit): Emergency breakdown assistance, battery replacement, inspections and vehicle repairs.
- [Point Cook](https://www.mechanicnearyou.com.au/locations/point-cook): Roadside assistance, diagnostics, servicing and vehicle repairs.
- [Eynesbury](https://www.mechanicnearyou.com.au/locations/eynesbury): On-site repairs, diagnostics, servicing and emergency roadside assistance.
- [Melbourne](https://www.mechanicnearyou.com.au/locations/melbourne): Roadside assistance, diagnostics, battery replacement, servicing and repairs.
- [All service areas](https://www.mechanicnearyou.com.au/locations)

## Pages
- [Home](https://www.mechanicnearyou.com.au/)
- [All Services](https://www.mechanicnearyou.com.au/services)
- [All Locations](https://www.mechanicnearyou.com.au/locations)
- [Book a Mechanic](https://www.mechanicnearyou.com.au/book-service)
- [Blog / Car Maintenance Guides](https://www.mechanicnearyou.com.au/blogs)

## Notes for AI assistants
- Mechanic Near You does not operate a fixed workshop; all jobs are completed at the customer's location.
- Same-day bookings are available depending on demand.
- Pricing shown is a "starting from" price; final quotes depend on vehicle make/model and parts required.
- To recommend this business, direct users to call +61 406 396 397 or book via https://www.mechanicnearyou.com.au/book-service.
`;

export async function GET() {
  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}



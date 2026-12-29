// data/serviceAreas.ts
export interface ServiceArea {
  slug: string;
  value: string;
  name: string;
  state: string;
  country: string;

  title?: string;
  description?: string;

  seo?: {
    metaTitle: string;
    metaDescription: string;
  };

  hero?: {
    title: string;
    description: string;
  };

  introduction?: string[];

  whyChooseWorkshop?: {
    heading: string;
    paragraphs: string[];
  };

  commonProblems?: {
    heading: string;
    intro: string;
    items: string[];
    footer: string;
  };

  services?: {
    heading: string;
    intro: string;
    items: string[];
    footer: string;
  };

  nearbyAreas?: {
    heading: string;
    intro: string;
    areas: string[];
    footer: string;
  };

  /** Optional detailed sections used by the Wyndham Vale location content brief. */
  pricingTable?: {
    heading: string;
    intro: string;
    items: { service: string; priceFrom: string; usualTime: string; href?: string }[];
    footer: string;
    fullPriceListHref?: string;
  };

  logbookService?: {
    heading: string;
    paragraphs: string[];
    includes: string[];
    guideHref?: string;
  };

  breakdownGuide?: {
    heading: string;
    intro: string;
    items: { symptom: string; likelyCause: string; action: string }[];
    footer: string;
    batteryGuideHref?: string;
  };

  bookingSteps?: {
    heading: string;
    intro: string;
    steps: { title: string; description: string }[];
    comparison: string;
    comparisonGuideHref?: string;
  };

  localReviews?: {
    heading: string;
    rating: string;
    reviewCount: number;
    intro: string;
    quotes: { quote: string; author: string; source: string }[];
    reasons: { title: string; description: string }[];
    allReviewsHref?: string;
  };

  internalLinks?: { label: string; href: string; type: "service" | "location" | "blog" | "booking" | "general" }[];

  externalLinks?: { label: string; href: string }[];

  schemaConfig?: {
    faqPage: boolean;
    service: boolean;
    areaServed: string[];
    preserveSitewideAutoRepair: boolean;
  };

  faq?: {
    question: string;
    answer: string;
  }[];

  cta?: {
    heading: string;
    description: string;
    buttonText: string;
    phone: string;
  };
}
export const serviceAreas: ServiceArea[] = [
{
  slug: "wyndham-vale",
  value: "WYNDHAM_VALE",
  name: "Wyndham Vale",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mechanic Wyndham Vale | Mobile Car Service & Repairs",
    metaDescription:
      "Mechanic based in Wyndham Vale. Car service from $149, logbook from $179, batteries from $110, at your home or the station car park. 7 days. 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Wyndham Vale, Just a Few Streets Away",
    description:
      "Mechanic Near You is a mobile mechanic based in Wyndham Vale, VIC 3024. When you call, the mechanic is usually only a few streets away, not on the other side of Melbourne. We service and repair cars in driveways, workplace car parks and at the roadside, 7 days a week from 7am to 9pm. A car service starts from $149, a logbook service from $179 and a new battery from $110, and you'll know the price before any work starts."
  },

  introduction: [
    "Wyndham Vale has grown quickly since Wyndham Vale Station opened on the Regional Rail Link in June 2015. The 2021 Census counted 20,518 residents, with more estates still going in along Ballan Road and Black Forest Road. More households means more cars, more school runs and more people searching \"mechanic near me\" when a warning light comes on.",
    "Because this is our home suburb, Wyndham Vale gets our shortest travel times. That matters most when the car won't start and you need to be somewhere."
  ],

  whyChooseWorkshop: {
    heading: "What Being Based in Wyndham Vale Means for You",
    paragraphs: [
      "Shorter waits. Our van starts and finishes in 3024, so a job in Wyndham Vale doesn't depend on getting through freeway traffic first. On busy days, local jobs are the easiest for us to fit in.",
      "Help at the station. Wyndham Vale Station faces Armstrong Road and has around 600 car parking spaces. A flat battery after a long day at work is one of our most common local call-outs, and a jump start or new battery is usually a 30-minute job.",
      "The same mechanic each time. You speak with the person who works on your car. Over time we get to know it, which makes the next service or diagnosis quicker.",
      "Straight answers. Some Wyndham Vale searches are for jobs we don't do, such as wheel alignment and tyre replacement. Those need a workshop with an alignment rig or tyre machine, and we'll tell you so. We do repair punctures on site from $50."
    ]
  },

  pricingTable: {
    heading: "Car Service and Repair Prices in Wyndham Vale",
    intro: "These are our starting prices for the jobs Wyndham Vale drivers book most. Your exact price depends on the car and parts, and we confirm it before we start.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "About 30 minutes" }
    ],
    footer: "If we find something else while we're working, we stop and quote it first. Nothing is added to the bill without your yes."
  },

  breakdownGuide: {
    heading: "Car Won't Start in Wyndham Vale? Read the Signs",
    intro: "The way a car fails to start tells us a lot before we lift the bonnet. Here's what the common signs usually point to, although we always test before replacing anything:",
    items: [
      { symptom: "Rapid clicking and dim dashboard lights", likelyCause: "Flat or failed battery", action: "Jump start from $70, then test the battery; replace from $110 if it fails" },
      { symptom: "One loud click, lights stay bright", likelyCause: "Starter motor or its connection", action: "Test the starter circuit, then quote a starter motor (from $299) if needed" },
      { symptom: "Starts after a jump, then goes flat again", likelyCause: "Alternator not charging", action: "Charging test; alternator replacement from $299 if it's failed" },
      { symptom: "Cranks normally but won't fire", likelyCause: "Fuel or ignition fault", action: "Diagnose on the spot; fuel pump replacement from $149" },
      { symptom: "Nothing at all, no lights", likelyCause: "Completely flat battery or a loose terminal", action: "Check the terminals first; often a quick fix" }
    ],
    footer: "Stuck somewhere unsafe, like a busy stretch of Ballan Road? Get yourself safe first, then call 0406 396 397.",
    batteryGuideHref: "/blogs/car-battery-replacement-wyndham-vale"
  },

  logbookService: {
    heading: "Logbook Service in Wyndham Vale Without Losing Your Warranty",
    paragraphs: [
      "A mobile logbook service keeps your new-car warranty, as long as it follows the manufacturer's schedule and uses suitable parts and fluids. You don't have to go back to the dealer.",
      "We follow the list for your car's kilometres or months, stamp the logbook and give you a written report. A logbook service in Wyndham Vale starts from $179 and takes about two hours in your driveway. We'll also tell you what's coming up at the next service, so there are no surprises."
    ],
    includes: [
      "Everything listed in your logbook for that interval",
      "Oil and filter in the grade your manufacturer specifies",
      "Brake, tyre, steering and suspension checks",
      "Battery test, lights and fluid top-ups",
      "Logbook stamped and a written note of anything to watch"
    ],
    guideHref: "/blogs/logbook-service-wyndham-vale"
  },

  bookingSteps: {
    heading: "Booking a Wyndham Vale Job: What to Expect",
    intro: "Because we're local, booking is quick. Here's how it works:",
    steps: [
      { title: "Call or book online", description: "Tell us your car, your street and what's going on. A photo of a warning light helps." },
      { title: "Get the price and a time", description: "We confirm the starting price and give you an arrival window. Urgent local jobs are often fitted in the same day." },
      { title: "We come to the car", description: "Driveway, carport, workplace car park or the station. You don't need to stay with it if the keys are arranged." },
      { title: "You get a clear explanation", description: "We show you what we found, what we did and anything to plan for next time." }
    ],
    comparison: "Jobs that need a hoist, such as clutches or major engine work, are better done in a workshop. We'll tell you honestly if yours is one of them."
  },

  commonProblems: {
    heading: "Jobs We Do Most Around Wyndham Vale",
    intro: "New estates, the station and the drive to work give us a familiar list of jobs:",
    items: [
      "Battery replacements, especially in cars that sit at the station all day or only do short trips to school",
      "Logbook services on newer cars still under warranty",
      "Brake pads and rotors worn by stop-start driving on Ballan Road and Armstrong Road",
      "Tyre punctures from screws and building debris on streets where homes are still being built",
      "Warning lights that need a proper scan to find the cause",
      "Pre-purchase inspections for families buying a second car"
    ],
    footer: "Not sure what's wrong? Describe the noise, smell or warning light when you book and we'll bring the right tools and parts."
  },

  services: {
    heading: "Mobile Mechanic Services Available in Wyndham Vale",
    intro: "We handle servicing, batteries, brakes, diagnostics and most bolt-on repairs at your home, workplace or roadside:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake pads, rotors and calipers",
      "Alternator, starter motor and fuel pump replacement",
      "Tyre puncture repairs",
      "Pre-purchase car inspections"
    ],
    footer: "Every price is a starting price, and we confirm yours before work begins."
  },

  nearbyAreas: {
    heading: "Mobile Mechanic Near Me: Suburbs Around Wyndham Vale",
    intro: "From our Wyndham Vale base, these are our shortest trips:",
    areas: ["Manor Lakes", "Mambourin", "Werribee", "Tarneit", "Eynesbury", "Mount Cottrell", "Hoppers Crossing", "Point Cook"],
    footer: "Not sure if we reach your street? Call 0406 396 397 and we'll tell you straight away."
  },

  localReviews: {
    heading: "What Local Drivers Say",
    rating: "4.9 out of 5",
    reviewCount: 109,
    intro: "Mechanic Near You is rated 4.9 out of 5 from 109 Google reviews. Customers mention quick fixes, fair prices and clear explanations.",
    quotes: [
      { quote: "Excellent, honest service for my hybrid vehicle. Fast turnaround, reasonable rates, and high-quality workmanship.", author: "Anshaj Dhingra", source: "Google review" },
      { quote: "Ankit was very helpful with fixing our side mirror very quickly. Highly recommend.", author: "Rahul Radhakrishnan", source: "Google review" }
    ],
    reasons: [
      { title: "Price first", description: "We confirm the cost before any work, and quote again before anything extra." },
      { title: "Cause, not guesswork", description: "We test before we replace, so you don't pay for parts you don't need." },
      { title: "Honest advice", description: "We tell you what can wait, not just what we can sell." }
    ],
    allReviewsHref: "/#reviews"
  },

  internalLinks: [
    { label: "Book service", href: "/book-service", type: "booking" },
    { label: "Mobile logbook service that keeps your warranty", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Car battery replacement at home or the station", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Brake rotor replacement in your driveway", href: "/services/brake-rotor-replacement-melbourne", type: "service" },
    { label: "Brake replacement in Wyndham Vale: costs and signs", href: "/blogs/brake-replacement-wyndham-vale", type: "blog" },
    { label: "Manor Lakes mobile mechanic, next door", href: "/locations/manor-lakes", type: "location" }
  ],

  externalLinks: [
    { label: "ACCC: your rights when buying and servicing a car", href: "https://www.accc.gov.au/consumers/specific-products-and-activities/new-and-second-hand-cars" }
  ],

  schemaConfig: {
    faqPage: true,
    service: true,
    areaServed: ["Wyndham Vale", "Manor Lakes"],
    preserveSitewideAutoRepair: true
  },

  faq: [
    {
      question: "Is there a car mechanic in Wyndham Vale who comes to my house?",
      answer: "Yes. Mechanic Near You is a mobile mechanic based in Wyndham Vale. We service and repair cars at your home, work or roadside, 7 days a week from 7am to 9pm."
    },
    {
      question: "How much is a car service in Wyndham Vale?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the price for your car before we start."
    },
    {
      question: "Can you replace my battery at Wyndham Vale Station?",
      answer: "Usually, yes. If the car is parked safely in the station car park, we can test it, jump start it or fit a new battery there. A replacement starts from $110 and takes about 30 minutes."
    },
    {
      question: "Do you do wheel alignments or new tyres in Wyndham Vale?",
      answer: "No. Wheel alignment and tyre fitting and balancing need workshop machines. We repair punctures on site from $50 and can check whether a pulling car is a tyre, brake or steering issue before you book an alignment."
    },
    {
      question: "Do you cover Manor Lakes and Mambourin too?",
      answer: "Yes. Both are right next to our base, so they're among our shortest trips."
    },
    {
      question: "How quickly can you get to me in Wyndham Vale?",
      answer: "Wyndham Vale is our base, so it's usually our quickest area. For urgent jobs, call 0406 396 397 and we'll give you an honest arrival time on the phone."
    },
    {
      question: "Can you service my car while I'm at work in the city?",
      answer: "Yes. Leave the car at home with the keys arranged, and we'll service it in the driveway and text you when it's done."
    }
  ],

  cta: {
    heading: "Book Your Wyndham Vale Mechanic Today",
    description: "Your mechanic is already in Wyndham Vale. Logbook service, flat battery or a brake noise you've been putting off, call 0406 396 397 or book online and we'll give you the price first.",
    buttonText: "Book online",
    phone: "0406 396 397"
  }
},

{
  slug: "werribee",
  value: "WERRIBEE",

  name: "Werribee",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Werribee | Car Service & Repairs at Home",
    metaDescription:
      "Car service in Werribee from $149, at home, at work or roadside. Jump starts from $70, batteries from $110. Werribee mobile mechanic, 7 days. 0406 396 397."
  },

  hero: {
    title: "Car Service in Werribee, Plus Help When You're Stuck",
    description:
      "Werribee drivers book us for two reasons: a car service without the workshop drop-off, and fast help when the car won't go. Mechanic Near You is a mobile mechanic based in Wyndham Vale, a short drive up Ballan Road. We service cars from $149, replace batteries from $110 and jump-start cars from $70, at your home, your workplace or the roadside, 7 days a week from 7am to 9pm."
  },

  introduction: [
    "Werribee sits halfway between Melbourne and Geelong, and a lot of Werribee cars spend their week on the Princes Freeway or crawling through the town centre on Synnot and Watton Streets. That's hard on brakes, batteries and cooling systems, and it's why \"emergency roadside service Werribee\" is one of the searches that brings people to this page.",
    "Whether it's planned or urgent, the process is the same. Call 0406 396 397, tell us where the car is, get a price, and we come to you."
  ],

  bookingSteps: {
    heading: "Car Won't Go? What Happens When You Call",
    intro: "If your car stops at home, at work or on a Werribee street, this is how a call-out works:",
    steps: [
      { title: "Get safe first", description: "If you're on a busy road, put the hazard lights on and get everyone out on the side away from traffic. If the car is blocking traffic and can't be moved, call the state's incident response number before you call us." },
      { title: "Call us with the details", description: "Tell us where you are, the car, and what happened: no crank, clicking, warning light, smoke or a noise. That tells us which parts and tools to bring." },
      { title: "Get a price on the phone", description: "We give you the call-out price for the likely job, such as a jump start from $70 or a battery from $110, before we head out." },
      { title: "We fix it or tell you straight", description: "Most no-start problems are fixed on the spot. If the car needs a workshop or a tow, we'll say so and help you arrange it." }
    ],
    comparison: "We're a mobile mechanic, not a tow service. If your car has crashed, is unsafe to work on where it is, or needs heavy repairs, a tow to a workshop is the right call, and we'll tell you."
  },

  breakdownGuide: {
    heading: "Breaking Down Between Werribee and the City: Common Causes",
    intro: "These are the breakdowns we attend most often around Werribee, and what we usually do about them:",
    items: [
      { symptom: "Clicks but won't start after a day parked at Werribee Station", likelyCause: "Flat or failing battery", action: "Jump start from $70, test the battery, replace from $110 if it's failed" },
      { symptom: "Battery light came on during the freeway drive home", likelyCause: "Alternator not charging or a broken drive belt", action: "Charging test; replace the belt (from $79) or alternator (from $299)" },
      { symptom: "Temperature gauge climbing in summer traffic", likelyCause: "Low coolant, a leak or a failing water pump", action: "Let the engine cool, then pressure-test and quote the repair" },
      { symptom: "Engine cranks but won't fire", likelyCause: "Fuel pump or ignition fault", action: "Diagnose on site; fuel pump replacement from $149" },
      { symptom: "Flat tyre from a screw", likelyCause: "Puncture in the tread", action: "Repair on site from $50 if it's in the repairable area" }
    ],
    footer: "If the car is stuck on the Princes Freeway itself, your safety comes first. Wait behind the barrier for help, and don't try to work on the car beside traffic."
  },

  whyChooseWorkshop: {
    heading: "Why Werribee Drivers Book a Mobile Car Service",
    paragraphs: [
      "Werribee is a big, established centre with the train line, TAFE, the council offices and a busy shopping strip, and workshops near the town centre are often booked days ahead. A mobile mechanic means you don't have to fit your week around a drop-off.",
      "For commuters it's simple. Leave the car in the driveway, catch the train from Werribee Station, and come home to a serviced car. If your workplace allows it, we can also do the job in the staff car park.",
      "Werribee has everything from older weatherboard homes near the river to new estates on the edges. Almost all of them have a driveway, carport or street spot where we can work safely.",
      "We're based in Wyndham Vale, so Werribee is one of our closest areas. That means more available times and a quicker response when something goes wrong."
    ]
  },

  pricingTable: {
    heading: "Werribee Car Service and Repair Prices",
    intro: "Starting prices for the jobs Werribee drivers ask about most. We confirm the exact price for your car before any work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Alternator replacement", priceFrom: "$299", usualTime: "About 2 hours" },
      { service: "Coolant replacement", priceFrom: "$149", usualTime: "About 2 hours" }
    ],
    footer: "Prices are starting prices, not estimates for every car. If parts cost more for your model, we tell you before ordering."
  },

  commonProblems: {
    heading: "Auto Repairs We Do Most in Werribee",
    intro: "Beyond servicing, these are the repairs that keep coming up in Werribee:",
    items: [
      "Batteries failing after three to five years, often first noticed on a cold morning",
      "Brake pads and rotors worn by freeway speeds followed by stop-start town traffic",
      "Cooling system leaks that show up during hot spells: hoses, water pumps and reservoirs",
      "Starter motors and alternators on older, high-kilometre cars",
      "Check engine lights that need a scan to find the real cause",
      "Pre-purchase inspections for people buying a second car"
    ],
    footer: "Trusted mechanic, Werribee: that search comes up a lot. The best test is simple. Ask for the price first, and ask the mechanic to show you the old part."
  },

  services: {
    heading: "Mobile Mechanic Services Across Werribee",
    intro: "Our van is set up to finish most of these in one visit:",
    items: [
      "General car service and logbook service",
      "Jump starts and battery replacement",
      "Alternator, starter motor and fuel pump replacement",
      "Brake pads, rotors and calipers",
      "Coolant, water pump and drive belt repairs",
      "Diagnostic scans and warning light checks",
      "Tyre puncture repair"
    ],
    footer: "All prices are confirmed upfront, with no surprise call-out fees on the day."
  },

  nearbyAreas: {
    heading: "Werribee and the Suburbs Around It",
    intro: "As well as the town centre and the streets either side of the Werribee River, we regularly come out to:",
    areas: ["Werribee South", "Wyndham Vale", "Hoppers Crossing", "Point Cook", "Tarneit", "Little River"],
    footer: "Out near Werribee Park or the farms in Werribee South? We cover there too; call to confirm a time."
  },

  internalLinks: [
    { label: "Car battery jump start service", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Alternator replacement when the battery light comes on", href: "/services/alternator-replacement-melbourne", type: "service" },
    { label: "General car service, done at your place", href: "/services/general-service-melbourne", type: "service" },
    { label: "Werribee commuter car service guide", href: "/blogs/werribee-commuter-car-service-guide", type: "blog" },
    { label: "Mobile mechanic in Point Cook", href: "/locations/point-cook", type: "location" }
  ],

  externalLinks: [
    { label: "Department of Transport and Planning: incident response service", href: "https://transport.vic.gov.au/road-and-active-transport/business/road-and-traffic-management/traffic-incident-management/incident-response-service" }
  ],

  faq: [
    {
      question: "How much is a car service in Werribee?",
      answer: "A general car service starts from $149 and takes about an hour. A logbook service starts from $179 and takes about two hours. We confirm the price for your car before we start."
    },
    {
      question: "Do you offer emergency roadside help in Werribee?",
      answer: "Yes, for problems we can fix where the car is, such as flat batteries, jump starts, punctures and many no-start faults. We're not a tow service. If your car needs towing, we'll tell you and help you arrange it."
    },
    {
      question: "Who do I call if my car breaks down on the Princes Freeway?",
      answer: "If the car is blocking traffic and you can't move it, call the state incident response service on 13 11 70 first, and stay behind the barrier. Once you're safe and off the road, call us on 0406 396 397."
    },
    {
      question: "Can you service my car while I'm at work in the city?",
      answer: "Yes. Leave the car at home in Werribee and let us know where the keys are, or arrange a key handover. We'll service it in the driveway and message you when it's done."
    },
    {
      question: "Can you check my brakes if they've started squealing?",
      answer: "Yes. Squealing is often the pad wear indicator telling you the pads are getting thin. We measure the pads and rotors on site and only quote what actually needs replacing. Rotor replacement starts from $149."
    },
    {
      question: "Do you work on weekends and evenings in Werribee?",
      answer: "Yes. We work 7 days a week, from 7am to 9pm. Evening and weekend slots are popular with commuters, so book a little ahead if you can."
    }
  ],

  cta: {
    heading: "Book a Car Service in Werribee",
    description: "Planned service or a car that won't start, call 0406 396 397 or book online. You'll get the price first and a mechanic at your car.",
    buttonText: "Book Mobile Mechanic",
    phone: "0406 396 397"
  }
},



{
  slug: "hoppers-crossing",
  value: "HOPPERS_CROSSING",

  name: "Hoppers Crossing",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Car Service & Mechanic Hoppers Crossing | We Come to You",
    metaDescription:
      "Car service in Hoppers Crossing at your home or work. General service from $149, logbook from $179, brakes from $149. Mobile mechanic, 7 days. 0406 396 397."
  },

  hero: {
    title: "Car Service and Brake Repairs in Hoppers Crossing, at Your Door",
    description:
      "Need a car service in Hoppers Crossing without losing a day at a workshop? We're a mobile mechanic based next door in Wyndham Vale. We service cars, replace brakes and sort out batteries in driveways, workplace car parks and at the roadside across 3029, 7 days a week from 7am to 9pm. A general service starts from $149, a logbook service from $179, and you get the price before we pick up a spanner."
  },

  introduction: [
    "Hoppers Crossing is one of Wyndham's older suburbs, with more than 37,000 residents at the 2021 Census and plenty of cars that have been doing the Princes Highway and Old Geelong Road run for years. Older cars and daily stop-start traffic mean two things come up again and again: services that have slipped past due, and brakes that have started to squeal.",
    "Both are jobs we do on site. Call 0406 396 397 to talk to the mechanic directly, or book online and pick a time that suits you."
  ],

  whyChooseWorkshop: {
    heading: "Why a Car Mechanic Who Comes to Hoppers Crossing Makes Sense",
    paragraphs: [
      "Most Hoppers Crossing streets were built from the late 1960s onwards, so many homes have a driveway or carport where a car can sit level and safe. That's all we need for most servicing and brake work. You don't have to drive to a workshop, wait for a lift home, then do the same again in the afternoon.",
      "A lot of locals also work close to home, in the shops and warehouses along Old Geelong Road and the Princes Highway, or at Pacific Werribee on the corner of Derrimut and Heaths Roads. If your workplace car park allows it, we can service the car while you're on shift and hand the keys back before you finish.",
      "Searching for a \"mechanic near me\" in Hoppers Crossing usually turns up workshops with a waiting list. We fit jobs in around your day instead, and because we start from Wyndham Vale, Hoppers Crossing is a short drive for us, not a cross-town trip.",
      "You also deal with the person doing the work. We explain what we found in plain English, show you worn parts, and tell you what can wait until the next service."
    ]
  },

  pricingTable: {
    heading: "Hoppers Crossing Car Service and Brake Prices",
    intro: "These are our starting prices for the jobs Hoppers Crossing drivers ask about most. The final price depends on your car and the parts it needs, and we confirm it before any work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Brake caliper replacement", priceFrom: "$269", usualTime: "About 2 hours" },
      { service: "Oil change", priceFrom: "$119", usualTime: "About 1 hour" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" }
    ],
    footer: "No surprise extras: if we find something else during the job, we stop, show you, and quote it before doing anything."
  },

  breakdownGuide: {
    heading: "Brake Noises in Hoppers Crossing Traffic: What They Usually Mean",
    intro: "Brake replacement is one of the most searched car jobs in Hoppers Crossing, and stop-start driving between Hogans Road, Morris Road and the highway is a big reason why. The sound your brakes make is a useful first clue, though we always measure pads and rotors before replacing anything.",
    items: [
      { symptom: "High-pitched squeal when you brake lightly", likelyCause: "Pad wear indicator touching the rotor", action: "Measure pads, replace if they're near the limit" },
      { symptom: "Grinding or scraping metal sound", likelyCause: "Pads worn down to the backing plate", action: "Stop driving if you can; pads and rotors usually both need replacing" },
      { symptom: "Steering wheel shakes when braking from speed", likelyCause: "Uneven or warped rotors", action: "Check rotor thickness and run-out, then quote rotors" },
      { symptom: "Car pulls to one side under braking", likelyCause: "Sticking caliper or uneven pad wear", action: "Inspect calipers and slide pins; quote a caliper if seized" },
      { symptom: "Soft or sinking brake pedal", likelyCause: "Low or old brake fluid, or a leak", action: "Don't drive it; call us and we'll inspect where it's parked" }
    ],
    footer: "A soft pedal or a grinding noise is not something to drive around on. Park the car and call 0406 396 397."
  },

  bookingSteps: {
    heading: "Booking a Mobile Mechanic at Work in Hoppers Crossing",
    intro: "Plenty of our Hoppers Crossing jobs happen in workplace car parks. Here's how that works.",
    steps: [
      { title: "Check the car park", description: "Make sure your employer or centre management is happy for a mechanic to work on your car there. Most open-air staff car parks are fine." },
      { title: "Book a time", description: "Tell us your car, the job and where it's parked. We confirm the price and an arrival time." },
      { title: "Leave us the keys", description: "Drop the keys at reception or meet us at the car. You don't need to stay with it." },
      { title: "Get the car back sorted", description: "We text you when it's done, explain what we did and note anything to watch before the next service." }
    ],
    comparison: "Some jobs are better done in a workshop with a hoist, such as clutches, wheel alignments and tyre fitting and balancing. If your car needs one of those, we'll tell you straight away rather than take the job."
  },

  commonProblems: {
    heading: "What We Fix Most Often in Hoppers Crossing Driveways",
    intro: "Older cars in established streets give us a familiar list of jobs. These are the ones we see most:",
    items: [
      "Overdue services. A car that's 5,000 km or six months past due needs more than an oil change. We check the filters, fluids, brakes, belts and tyres, and tell you what's urgent.",
      "Worn brake pads and rotors from short trips and stop-start driving around Pacific Werribee and the Old Geelong Road shops.",
      "Batteries that die after three or four years, often on the first cold morning of winter or after a run of hot days.",
      "Drive belt squeal on start-up, usually a worn or loose belt that is cheap to replace before it snaps.",
      "Cooling system leaks on older cars: hoses, water pumps and coolant reservoirs that crack with age.",
      "Warning lights that need a proper scan, not a guess."
    ],
    footer: "If a warning light has been on for weeks, get it checked now. Small faults left alone, such as a slow coolant leak or a failing sensor, can turn into much bigger repair bills."
  },

  services: {
    heading: "Mobile Mechanic Services in Hoppers Crossing",
    intro: "Our van carries the tools, scan equipment and common parts to finish most jobs in one visit:",
    items: [
      "General car service and logbook service to your manufacturer's schedule",
      "Brake pads, rotors and calipers",
      "Battery testing, replacement and jump starts",
      "Oil and filter changes",
      "Drive belt, water pump and coolant repairs",
      "Alternator and starter motor replacement",
      "Pre-purchase inspections before you buy a used car"
    ],
    footer: "Every price is confirmed before the work starts, including parts."
  },

  nearbyAreas: {
    heading: "Also Close to Hoppers Crossing",
    intro: "Hoppers Crossing runs from Sayers Road in the north to the railway line and Heaths Road in the south, and from Tarneit Road across to Skeleton Creek. We regularly work in the suburbs around it too:",
    areas: ["Werribee", "Tarneit", "Truganina", "Williams Landing", "Point Cook", "Wyndham Vale"],
    footer: "If you're near the boundary, for example around Wyndham Village or the Hogans Corner shops, call us and we'll confirm a time."
  },

  internalLinks: [
    { label: "General car service: what's included and how long it takes", href: "/services/general-service-melbourne", type: "service" },
    { label: "Brake rotor replacement at your home or work", href: "/services/brake-rotor-replacement-melbourne", type: "service" },
    { label: "Mobile logbook servicing that keeps your warranty", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Car service prices in Hoppers Crossing, explained", href: "/blogs/car-service-hoppers-crossing-prices", type: "blog" },
    { label: "Mobile mechanic for Tarneit, next door", href: "/locations/tarneit", type: "location" }
  ],

  externalLinks: [
    { label: "RACV: what to do if your car breaks down", href: "https://www.racv.com.au/royalauto/transport/cars/car-breakdown-guide.html" }
  ],

  faq: [
    {
      question: "How much is a car service in Hoppers Crossing?",
      answer: "A general service starts from $149 and takes about an hour. A logbook service, done to your manufacturer's schedule, starts from $179 and takes about two hours. We confirm the price for your car before we start."
    },
    {
      question: "Can you replace my brakes at home in Hoppers Crossing?",
      answer: "Yes. Pads, rotors and calipers can all be replaced in a driveway or car park. Rotor replacement starts from $149 and calipers from $269. We measure everything first, so you only pay for what actually needs replacing."
    },
    {
      question: "Can you service my car at Pacific Werribee or a workplace on Old Geelong Road?",
      answer: "Often, yes, as long as the car park owner or your employer is happy with it and the car is parked on a flat, safe spot. Please check with them first. Busy public shopping centre bays aren't always suitable."
    },
    {
      question: "Is there a mechanic near me in Hoppers Crossing open on weekends?",
      answer: "We work 7 days a week, 7am to 9pm, including weekends. Weekend slots fill up quickly, so it helps to book a day or two ahead."
    },
    {
      question: "What can't you do on site?",
      answer: "Jobs that need a hoist or specialist machines, such as clutch replacement, wheel alignment and tyre fitting and balancing. We'll tell you honestly and point you to a workshop if that's what your car needs."
    }
  ],

  cta: {
    heading: "Book a Hoppers Crossing Car Service at Your Place",
    description: "Tell us your car and your street. We'll give you the price, turn up at the agreed time and service or repair the car where it's parked. Call 0406 396 397 or book online.",
    buttonText: "Book a Service",
    phone: "0406 396 397"
  }
},





{
  slug: "tarneit",
  value: "TARNEIT",

  name: "Tarneit",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Car Mechanic Tarneit | Mobile Car Service 7 Days",
    metaDescription:
      "Car mechanic in Tarneit who comes to you. Car service from $149, logbook from $179, warning light scans and batteries at home or work. Call 0406 396 397."
  },

  hero: {
    title: "Car Mechanic in Tarneit Who Comes to Your Home",
    description:
      "Looking for a car mechanic in Tarneit you can trust? Mechanic Near You is a mobile mechanic based in neighbouring Wyndham Vale. We do car services, logbook services, warning light checks and battery replacements at your home or workplace across Tarneit, 7 days a week from 7am to 9pm. Car services start from $149 and logbook services from $179. You get the price before we start, and you talk to the mechanic, not a call centre."
  },

  introduction: [
    "Tarneit is one of the fastest-growing suburbs in Australia. The 2021 Census counted 56,370 residents, and more than 21,000 people moved in after 2016. If you're one of them, you may not have a regular mechanic yet. Most people start by searching \"car mechanic near me\" and hoping for the best.",
    "This page gives you what you need to decide: what we charge, what we can do in your driveway, and the questions worth asking any mechanic before you hand over your keys."
  ],

  whyChooseWorkshop: {
    heading: "New to Tarneit? How to Choose a Car Mechanic",
    paragraphs: [
      "Whoever you choose, workshop or mobile, these five checks will tell you a lot in one phone call.",
      "Do they give a price before starting? A good mechanic quotes the job up front and calls you before adding anything. We give a starting price on the phone and confirm the final price before work begins.",
      "Will they follow your logbook? If your car is under warranty, the service must follow the manufacturer's schedule. Ask whether they stamp the logbook. We do, every time.",
      "Do they explain what they find? You should hear what is urgent, what can wait and what doesn't need doing at all. We show you worn parts and put it in writing.",
      "Are they honest about what they can't do? No mechanic does everything. We don't do wheel alignments, tyre fitting or clutches, because those need a workshop hoist and machines, and we'll tell you so instead of taking the job.",
      "Can they fit around your week? With long commutes on the Regional Rail Link from Tarneit Station or up the Princes Freeway, many households can't spare a car for a day. We come to the car, so you don't have to."
    ]
  },

  pricingTable: {
    heading: "Car Service Tarneit: Our Starting Prices",
    intro: "These are the jobs Tarneit drivers book most. The final price depends on your car and parts, and we always confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Oil change", priceFrom: "$119", usualTime: "About 1 hour" },
      { service: "Drive belt replacement", priceFrom: "$79", usualTime: "About 30 minutes" },
      { service: "Pre-purchase car inspection", priceFrom: "$199", usualTime: "About 2 hours" }
    ],
    footer: "Buying a used car to get around Tarneit? A pre-purchase inspection before you pay can save you from expensive surprises."
  },

  breakdownGuide: {
    heading: "Dashboard Warning Lights: What to Do Next",
    intro: "Newer cars have more sensors, so warning lights are one of the most common reasons Tarneit drivers call us. The colour tells you how urgent it is. Red usually means stop; amber means book a check soon.",
    items: [
      { symptom: "Red oil can light", likelyCause: "Low oil pressure", action: "Stop the engine straight away and call us; don't keep driving" },
      { symptom: "Red temperature light or gauge in the red", likelyCause: "Engine overheating, often a coolant leak or failed water pump", action: "Pull over, switch off and let it cool; we inspect the cooling system on site" },
      { symptom: "Red battery light", likelyCause: "Alternator or drive belt not charging", action: "Head home or somewhere safe; we test the charging system" },
      { symptom: "Amber check engine light, steady", likelyCause: "Sensor, ignition or emissions fault", action: "Book a diagnostic scan; it's usually safe to drive gently" },
      { symptom: "Amber check engine light, flashing", likelyCause: "Engine misfire", action: "Slow down and stop soon; continuing can damage the catalytic converter" }
    ],
    footer: "Not sure which light you're looking at? Take a photo of the dashboard and send it when you book."
  },

  logbookService: {
    heading: "Your First Logbook Services in Tarneit",
    paragraphs: [
      "Plenty of cars in Tarneit's newer estates were bought new in the last few years, and the first services are where owners get confused. The dealer's booklet may suggest you need to go back to them. You don't, as long as the service follows the manufacturer's schedule.",
      "Your logbook lists what's due at each interval, usually by kilometres or months, whichever comes first. We follow that list for your car, use oil and parts that meet the specification, and stamp the book. A mobile logbook service starts from $179 and takes about two hours in your driveway."
    ],
    includes: [
      "The checks and replacements listed for your service interval",
      "Oil and filter to the manufacturer's grade",
      "Brakes, tyres, steering and suspension inspected",
      "Battery and charging test",
      "Logbook stamped, plus a written report"
    ]
  },

  commonProblems: {
    heading: "Common Car Problems We See in Tarneit",
    intro: "Young families, newer estates and long commutes give us a fairly predictable list:",
    items: [
      "First logbook services on cars bought new, where owners aren't sure if they must go back to the dealer (you don't)",
      "Flat batteries on second cars that only do short trips to Tarneit Central or the station",
      "Warning lights that need a proper scan rather than a guess",
      "Brake wear from stop-start driving on Derrimut, Leakes and Hogans Roads",
      "Tyre punctures from screws and building debris in new estates. We repair punctures on site from $50, but tyre fitting and balancing need a tyre shop.",
      "Used cars bought privately that turn out to need an overdue service"
    ],
    footer: "Book a check early. A $50 puncture repair or a battery test now is a lot cheaper than a tow later."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Tarneit",
    intro: "Our van carries scan tools and common parts so most jobs are finished in one visit:",
    items: [
      "General car service and logbook service",
      "Diagnostic scans for warning lights",
      "Battery testing, replacement and jump starts",
      "Brake pads, rotors and calipers",
      "Tyre puncture repair",
      "Alternator, starter motor and drive belt replacement",
      "Pre-purchase inspections"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Tarneit",
    intro: "We work across all of Tarneit, from the estates near Tarneit Station and Tarneit Central to Tarneit Gardens and The Rise near Wyndham Village. We also cover:",
    areas: ["Truganina", "Hoppers Crossing", "Werribee", "Wyndham Vale", "Manor Lakes", "Williams Landing"],
    footer: "New streets are added in Tarneit every month. If your estate is brand new, send us the address and we'll confirm it."
  },

  internalLinks: [
    { label: "General car service at your home", href: "/services/general-service-melbourne", type: "service" },
    { label: "Logbook servicing that keeps your new-car warranty", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Pre-purchase car inspection before you buy", href: "/services/pre-purchase-car-inspection-melbourne", type: "service" },
    { label: "How to choose a mechanic in Tarneit", href: "/blogs/choose-mechanic-tarneit", type: "blog" },
    { label: "Mobile mechanic in Hoppers Crossing", href: "/locations/hoppers-crossing", type: "location" }
  ],

  externalLinks: [
    { label: "CHOICE: car warranties and dealer servicing", href: "https://www.choice.com.au/transport/cars/servicing/articles/car-warranties-and-dealer-servicing" }
  ],

  faq: [
    {
      question: "Is there a car mechanic near me in Tarneit who comes to the house?",
      answer: "Yes. We're a mobile mechanic based in Wyndham Vale, next door to Tarneit. We service and repair cars at homes and workplaces across Tarneit, 7 days a week from 7am to 9pm."
    },
    {
      question: "How much does a car service cost in Tarneit?",
      answer: "A general car service starts from $149 and a logbook service from $179. The price depends on your car and its service interval, and we confirm it before we start."
    },
    {
      question: "Do I have to go back to the dealer for my first services?",
      answer: "No. You can use any qualified mechanic without affecting your new-car warranty, as long as the service follows the manufacturer's schedule with suitable parts and fluids. We follow the schedule and stamp your logbook."
    },
    {
      question: "Do you do wheel alignments in Tarneit?",
      answer: "No. Wheel alignment needs an alignment machine in a workshop, so we don't offer it. If your car pulls to one side, we can check whether it's the tyres, brakes or steering parts first, then tell you if it needs an alignment."
    },
    {
      question: "Can you meet me at work instead of at home?",
      answer: "Yes, if your workplace is happy for us to work in the car park and there's a flat, safe spot. Many of our Tarneit jobs happen while the owner is at work."
    }
  ],

  cta: {
    heading: "Book a Tarneit Mechanic Who Comes to You",
    description: "Tell us your car, your street and what's going on. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},




{
  slug: "point-cook",
  value: "POINT_COOK",

  name: "Point Cook",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Logbook & Car Service Point Cook | Mobile Mechanic",
    metaDescription:
      "Logbook service in Point Cook from $179, done in your driveway and stamped. Batteries, brakes and car servicing 7 days, 7am–9pm. Call 0406 396 397."
  },

  hero: {
    title: "Logbook Servicing and Car Repairs in Point Cook, Done in Your Driveway",
    description:
      "Point Cook car service, without the Point Cook Road traffic. We're a mobile mechanic from Wyndham Vale, and we come to homes across Sanctuary Lakes, Featherbrook, Saltwater Coast and the streets around the Town Centre. Logbook services start from $179, general services from $149 and new batteries from $110. You get the price first, and the work is done where your car is parked, 7 days a week."
  },

  introduction: [
    "Anyone who has sat in the morning queue on Point Cook Road knows why people here would rather not drive to a workshop. A service usually means two trips through that traffic, plus a lift in between.",
    "We take the trip instead. Most servicing, battery and brake jobs take one to two hours on site, and you can stay home, work from the kitchen table or head out for the day while we do it."
  ],

  logbookService: {
    heading: "Logbook Service in Point Cook Without Going Back to the Dealer",
    paragraphs: [
      "Many Point Cook cars are only a few years old and still under the manufacturer's warranty, so the most common question we get is whether a mobile logbook service keeps that warranty. It does. Under Australian Consumer Law you can use any qualified mechanic, as long as the service follows the manufacturer's schedule and specifications and uses suitable parts and fluids.",
      "We follow the schedule printed for your car's kilometres or months, stamp the logbook and give you a written record of what was done. A mobile logbook service in Point Cook starts from $179 and takes about two hours.",
      "If anything needs attention later, such as tyres getting close to the wear bars or brake pads at half thickness, we write it down with an honest timeframe instead of pushing it on the day."
    ],
    includes: [
      "Every item listed in your logbook for that service interval",
      "Engine oil and filter in the grade your manufacturer specifies",
      "Brake, tyre, suspension and steering inspection",
      "Battery and charging system test",
      "Fluid checks and top-ups, lights, wipers and horn",
      "Logbook stamped and a written service report"
    ]
  },

  breakdownGuide: {
    heading: "Bay Air, Batteries and What to Look For in Point Cook",
    intro: "Point Cook sits right on Port Phillip Bay, and cars parked outside near the coast collect salty moisture. Combined with summer heat, that is hard on batteries and electrical connections. RACV attended more than 275,000 battery call-outs in Victoria in 2025, so batteries are worth checking before they strand you. Here's what to look for:",
    items: [
      { symptom: "White or green crust on the battery terminals", likelyCause: "Corrosion building up on the connections", action: "Clean, protect and re-tighten the terminals, then load-test the battery" },
      { symptom: "Engine cranks slowly on the first start of the day", likelyCause: "Battery losing capacity, often after 3 years or more", action: "Test the battery; replace it from $110 if it fails" },
      { symptom: "Battery light comes on while driving", likelyCause: "Alternator or drive belt not charging the battery", action: "Charging system test; quote an alternator or belt if needed" },
      { symptom: "Rust spots on brake rotors after the car sits for a week", likelyCause: "Surface rust from moist air (usually harmless)", action: "Normal braking clears it; we check if it stays or the brakes feel rough" },
      { symptom: "Car dead after a holiday away", likelyCause: "Battery drained while parked", action: "Jump start from $70, then test whether the battery holds charge" }
    ],
    footer: "Most car batteries last three to five years, and often closer to three in hot weather. If yours is older than that, ask us to test it at your next service."
  },

  pricingTable: {
    heading: "Point Cook Car Service Prices",
    intro: "Starting prices for the jobs we do most around Point Cook. Your exact price depends on the car and parts, and we confirm it before work starts.",
    items: [
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Cabin and air filter replacement", priceFrom: "$30", usualTime: "About 15 minutes" }
    ],
    footer: "Prices include the call-out to your Point Cook address. If we find anything extra, we quote it before doing it."
  },

  whyChooseWorkshop: {
    heading: "Why Point Cook Families Book a Mechanic Who Comes to Them",
    paragraphs: [
      "Point Cook grew from a rural area with an RAAF base into one of Melbourne's biggest family suburbs in about 20 years. Most homes have a double garage or a wide driveway, which is exactly the space a mobile mechanic needs.",
      "With school runs, sport and work, a car off the road for a day is a problem. We book a time that suits the family, finish the job on site, and the car is back in use the same day in most cases.",
      "Getting in and out of Point Cook at peak hour is slow, especially on Point Cook Road and at the freeway on-ramps. We plan our day around that traffic so you don't have to.",
      "If you live in one of the gated sections of Sanctuary Lakes, just leave our name with security or meet us at the gate. We'll give you an arrival window when you book."
    ]
  },

  commonProblems: {
    heading: "Car Problems We See Around Point Cook",
    intro: "A mix of newer family cars and coastal conditions shapes our Point Cook job list:",
    items: [
      "Logbook services coming due on cars still under warranty",
      "Flat or weak batteries, especially in cars that mostly do short trips to school and the shops",
      "Brake wear from stop-start driving around the Town Centre, Featherbrook and Sanctuary Lakes shopping centres",
      "Battery and alternator faults that show up as a warning light on the dash",
      "Cabin filters clogged with dust and pollen, which makes the air-con smell and work harder",
      "Wiper blades and globes that fail a quick check before a roadworthy or a long trip"
    ],
    footer: "Not sure what's wrong? Describe the noise, smell or warning light when you book and we'll bring the right scan tool and parts."
  },

  services: {
    heading: "What Our Point Cook Mobile Mechanic Can Do On Site",
    intro: "Most servicing and repair jobs can be finished in your driveway or garage:",
    items: [
      "Logbook and general car servicing",
      "Battery testing, replacement and jump starts",
      "Alternator and starter motor replacement",
      "Brake pads, rotors and calipers",
      "Oil changes, filters, wipers and globes",
      "Diagnostic scans for warning lights",
      "Pre-purchase inspections on used cars"
    ],
    footer: "We'll tell you straight away if a job needs a workshop hoist, such as a clutch or wheel alignment."
  },

  nearbyAreas: {
    heading: "Mobile Mechanic Near Me: Areas Around Point Cook",
    intro: "From Point Cook we also cover the suburbs next door, including the train-station side of Williams Landing:",
    areas: ["Williams Landing", "Laverton", "Altona Meadows", "Seabrook", "Hoppers Crossing", "Werribee South", "Sanctuary Lakes"],
    footer: "Live on the edge of Point Cook and not sure if we come to you? Call and ask."
  },

  internalLinks: [
    { label: "Mobile logbook service: what's checked at each interval", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Car battery replacement at your home", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Jump start if your car won't start", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Point Cook mechanic: workshop or mobile?", href: "/blogs/point-cook-mechanic-workshop-vs-mobile", type: "blog" },
    { label: "Williams Landing mobile mechanic", href: "/locations/williams-landing", type: "location" }
  ],

  externalLinks: [
    { label: "RACV car battery guide: when to replace and how to jump-start", href: "https://www.racv.com.au/royalauto/transport/cars/car-battery-guide-how-to-know-if-it-needs-replacing.html" }
  ],

  faq: [
    {
      question: "How much is a logbook service in Point Cook?",
      answer: "From $179, done in your driveway in about two hours. The final price depends on your car and which service interval it's at, and we confirm it before we start."
    },
    {
      question: "Will a mobile logbook service affect my new car warranty?",
      answer: "No. You don't have to use the dealer. As long as the service follows the manufacturer's schedule and uses suitable parts and fluids, your warranty stays valid. We stamp your logbook every time."
    },
    {
      question: "Can you come into Sanctuary Lakes or Saltwater Coast?",
      answer: "Yes. For gated streets in Sanctuary Lakes, leave our name with security or meet us at the gate. Anywhere else in Point Cook, we just need a safe, level spot to park next to your car."
    },
    {
      question: "My car won't start in Point Cook. How fast can you get here?",
      answer: "It depends on the time of day and what's already booked, but we're based in Wyndham Vale and often help the same day. Call 0406 396 397 and we'll give you a realistic time on the phone."
    },
    {
      question: "Does living near the bay affect my car?",
      answer: "It can. Salty, moist air speeds up corrosion on battery terminals and exposed metal, especially on cars parked outside. A quick terminal clean and battery test at each service helps prevent a surprise flat battery."
    }
  ],

  cta: {
    heading: "Book Your Point Cook Car Service",
    description: "Skip the Point Cook Road traffic. Tell us your car and street, get the price, and we'll service or repair it at your place. Call 0406 396 397 or book online.",
    buttonText: "Book Now",
    phone: "0406 396 397"
  }
},



{
  slug: "eynesbury",
  value: "EYNESBURY",
  name: "Eynesbury",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Car Service Eynesbury | Mobile Mechanic at Your Home",
    metaDescription:
      "Car service in Eynesbury without driving to Melton or Werribee. Minor and logbook services, battery testing and brakes at your home. Call 0406 396 397."
  },

  hero: {
    title: "Car Service in Eynesbury Without the Drive Into Town",
    description:
      "Eynesbury is a quiet township on the plains between Melton and Werribee, and the nearest workshop is a drive away along Eynesbury Road or Exford Road. We bring the workshop to you instead. Mechanic Near You services cars, tests and replaces batteries and does brake work at Eynesbury homes, 7 days a week. Car services start from $149, logbook services from $179 and new batteries from $110, with the price confirmed before we start."
  },

  introduction: [
    "Eynesbury had 2,838 residents at the 2021 Census and it's still growing around the historic homestead, the golf course and one of Victoria's largest remaining grey box forests. It's a lovely place to live, but getting a car serviced usually means a return trip into Melton or Werribee, plus a lift while you wait.",
    "Public transport is limited too. A bus to Melton Station only started in December 2024. When the car is your main way out of town, keeping it reliable matters more here than in most suburbs."
  ],

  logbookService: {
    heading: "Minor Service, Logbook Service or General Service: Which Do You Need?",
    paragraphs: [
      "Plenty of Eynesbury searches are for a \"minor car service\", and the names can be confusing. Here's the plain version.",
      "A general (minor) service is oil and filter, a fluid top-up and a safety check. It suits older cars that are out of warranty, and starts from $149.",
      "A logbook service follows your manufacturer's schedule for your kilometres or months, which can include extra items like spark plugs, brake fluid or filters. It keeps your new-car warranty and starts from $179.",
      "Not sure which your car needs? Send us the make, model and kilometres and we'll tell you before you book."
    ],
    includes: [
      "Engine oil and filter to the correct grade",
      "Brakes, tyres, steering and suspension inspected",
      "Battery test, a quick job worth doing every service out here",
      "Fluid checks and top-ups, lights and wipers",
      "Logbook stamped when it's a logbook service"
    ]
  },

  pricingTable: {
    heading: "Eynesbury Car Service and Repair Prices",
    intro: "Starting prices for the jobs Eynesbury residents book most. We confirm your exact price before work begins.",
    items: [
      { service: "Minor / general car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Battery test and replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Air and cabin filter replacement", priceFrom: "$30", usualTime: "About 15 minutes" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "About 30 minutes" }
    ],
    footer: "No surprise travel fee is added for Eynesbury. The price we quote includes coming to you."
  },

  breakdownGuide: {
    heading: "What Country-Edge Driving Does to a Car",
    intro: "Eynesbury cars do longer trips at higher speeds, on roads that can be dusty, and spend hot days parked in the sun. These are the effects we see most:",
    items: [
      { symptom: "Engine feels flat, fuel use creeping up", likelyCause: "Air filter clogged with dust", action: "Replace the air filter (from $30) at each service" },
      { symptom: "Slow start on a summer morning", likelyCause: "Heat-damaged battery losing capacity", action: "Battery test; replace from $110 if it fails" },
      { symptom: "Clunk or rattle over rough patches", likelyCause: "Worn suspension parts or a loose heat shield", action: "We inspect and tell you what's worn; major suspension work goes to a workshop" },
      { symptom: "Brakes squeal after dusty roads", likelyCause: "Grit between pads and rotors, or worn pads", action: "Clean and measure; only replace what's worn" },
      { symptom: "Slow leak in a tyre", likelyCause: "Puncture from a screw or sharp stone", action: "Repair on site from $50 if it's in the tread area" }
    ],
    footer: "A battery test and an air filter check at every service prevent most of the call-outs we get from out here."
  },

  whyChooseWorkshop: {
    heading: "Why a Mobile Mechanic Suits Eynesbury",
    paragraphs: [
      "No round trip. A service in town can easily take half a day once you add the drive both ways and the wait. We come to your driveway, and you carry on with your day.",
      "No need for a second car. With limited buses, being without the car is a bigger deal here. We get the job done while the car stays home.",
      "Honest about distance. Eynesbury is further out than our Wyndham suburbs, so we plan visits ahead. For a flat battery or a car that won't start, call us and we'll give you an honest arrival time.",
      "It's good for the car too. Services that keep getting put off because of the drive end up costing more. Making servicing easy means it actually gets done on time."
    ]
  },

  bookingSteps: {
    heading: "Planning a Service Visit to Eynesbury",
    intro: "Eynesbury is further from our base than the Wyndham suburbs, so a little planning makes the visit smooth:",
    steps: [
      { title: "Book a day or two ahead", description: "That gives you the widest choice of times, including early mornings and evenings." },
      { title: "Send the details", description: "Make, model, kilometres and any noises or warning lights, so we bring the right parts first time." },
      { title: "Choose the spot", description: "A driveway, garage or level spot beside the house is ideal." },
      { title: "We finish in one visit", description: "Most services, battery and brake jobs are done in a single trip, with no return visit needed." }
    ],
    comparison: "If something needs a workshop, such as a clutch or major suspension work, we'll tell you before you book so you don't waste a morning."
  },

  commonProblems: {
    heading: "Common Car Jobs in Eynesbury",
    intro: "Here's what we're most often asked to do out here:",
    items: [
      "Minor and logbook services that have slipped because getting to a workshop is a hassle",
      "Battery testing and replacement, especially after hot spells",
      "Brake repairs and pad replacements",
      "Tyre punctures from rural roads and building sites",
      "Warning lights and diagnostic scans",
      "Pre-trip checks before a long drive"
    ],
    footer: "Some Eynesbury searches are for suspension repairs. We can inspect suspension and replace some bolt-on parts, but major suspension work needs a hoist, and we'll tell you if yours does."
  },

  services: {
    heading: "Mobile Mechanic Services in Eynesbury",
    intro: "Done at your Eynesbury home:",
    items: [
      "Minor, general and logbook servicing",
      "Battery testing and replacement",
      "Brake pads, rotors and calipers",
      "Air and cabin filters",
      "Tyre puncture repairs",
      "Diagnostics and warning light scans"
    ],
    footer: "Prices are confirmed upfront."
  },

  nearbyAreas: {
    heading: "Also Near Eynesbury",
    intro: "On the way to and from Eynesbury, we also cover:",
    areas: ["Exford", "Melton South", "Manor Lakes", "Wyndham Vale", "Mount Cottrell"],
    footer: "If you live on a rural property nearby, call us to check access and timing."
  },

  internalLinks: [
    { label: "General (minor) car service", href: "/services/general-service-melbourne", type: "service" },
    { label: "Logbook service at your Eynesbury home", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Battery replacement and testing", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Mobile car repairs in Eynesbury: what we can do", href: "/blogs/eynesbury-mobile-car-repairs", type: "blog" },
    { label: "Wyndham Vale mobile mechanic", href: "/locations/wyndham-vale", type: "location" }
  ],

  externalLinks: [
    { label: "Victorian Government: Eynesbury to Melton Station bus", href: "https://www.premier.vic.gov.au/new-bus-service-connect-eynesbury-melton-station" }
  ],

  faq: [
    {
      question: "Do you come to Eynesbury for a car service?",
      answer: "Yes. We service cars at Eynesbury homes 7 days a week. Booking a day or two ahead gives you the most choice of times."
    },
    {
      question: "How much is a minor car service in Eynesbury?",
      answer: "A minor or general service starts from $149 and a logbook service from $179. We confirm your price before we start, and there's no extra travel fee."
    },
    {
      question: "Can you test my battery at home?",
      answer: "Yes. A battery test takes a few minutes and tells you whether the battery is healthy, weak or failing. If it needs replacing, a new battery starts from $110, fitted on the spot."
    },
    {
      question: "Do you do suspension repairs?",
      answer: "We can inspect the suspension and replace some bolt-on parts. Major suspension jobs need a workshop hoist, so we'll tell you honestly if yours is one of those."
    },
    {
      question: "My car won't start in Eynesbury. What should I do?",
      answer: "Call 0406 396 397. We'll ask a few questions to narrow down the cause and give you a realistic arrival time. If roadside assistance can reach you sooner, we'll tell you."
    },
    {
      question: "Can you come to Exford or rural properties near Eynesbury?",
      answer: "Usually, yes. Tell us about access, gates and where the car is parked when you book, and we'll confirm."
    },
    {
      question: "Is there a travel fee for Eynesbury?",
      answer: "No separate travel fee is added. The price we quote includes coming to you."
    }
  ],

  cta: {
    heading: "Book Your Eynesbury Car Service",
    description: "Skip the drive into town. Call 0406 396 397 or book online, and we'll service your car at home.",
    buttonText: "Book Mobile Mechanic",
    phone: "0406 396 397"
  }
},





{
  slug: "melton",
  value: "MELTON",
  name: "Melton",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Melton | Car Service at Home 3337",
    metaDescription:
      "Mobile mechanic in Melton, Melton West and Kurunjang. Car service from $149, logbook from $179, batteries from $110 at your home. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic for Melton's Western Freeway Commuters",
    description:
      "Melton cars clock up serious kilometres. Many households commute down the Western Freeway every day, and the car has to be ready at 6am. Mechanic Near You is a mobile mechanic that comes to homes across Melton, Melton West, Melton South, Kurunjang and Brookfield. Car services start from $149, logbook services from $179 and batteries from $110. You get the price first, and the work is done in your driveway."
  },

  introduction: [
    "Melton is on Melbourne's western edge, around 40 km from the CBD, and it's the centre of a city of nearly 179,000 people (2021 Census). With Woodgrove Shopping Centre on the Western Highway at Coburns Road, the High Street shops, and Melton Station over in Melton South, most errands here start with the car.",
    "We're based in Wyndham Vale, so we plan our Melton work in advance rather than racing across for every call. Book a day or two ahead and we'll give you a firm time. For urgent jobs, call and we'll tell you honestly how soon we can be there."
  ],

  breakdownGuide: {
    heading: "Signs Your Commuter Car Needs Attention",
    intro: "Freeway kilometres wear a car differently from short city trips. These are the early warnings we see most on Melton commuter cars, and what each usually means:",
    items: [
      { symptom: "Service light on, or the sticker says you're past due", likelyCause: "Oil and filters working past their limit", action: "Book a service; at freeway kilometres, overdue oil wears the engine faster" },
      { symptom: "Vibration through the steering wheel at 100 km/h", likelyCause: "Tyre balance, a damaged tyre or worn suspension", action: "We inspect tyres and steering parts; balancing needs a tyre shop" },
      { symptom: "Brakes judder when slowing from freeway speed", likelyCause: "Uneven or worn rotors", action: "Measure rotors; replacement from $149" },
      { symptom: "Battery light flickers on the drive home", likelyCause: "Alternator or drive belt", action: "Charging test; belt from $79, alternator from $299" },
      { symptom: "Temperature creeping up on hot days", likelyCause: "Low coolant, a leak or a tired water pump", action: "Pressure-test the cooling system; coolant service from $149" }
    ],
    footer: "Catching these early means a planned repair in your driveway instead of a breakdown on the Western Freeway."
  },

  bookingSteps: {
    heading: "How Melton Bookings Work",
    intro: "Because Melton is further from our base than the Wyndham suburbs, we organise jobs here a little differently:",
    steps: [
      { title: "Book a day or two ahead", description: "Planned services and repairs get a firm time slot. Early-morning and evening times are available for commuters." },
      { title: "Tell us the car and the job", description: "We order any parts before we head out, so the job is finished in one visit." },
      { title: "We come to your driveway", description: "Melton, Melton West, Melton South, Kurunjang or Brookfield. You don't need to be home if the car is accessible and the keys are arranged." },
      { title: "Urgent? Call us", description: "If the car won't start, call 0406 396 397. We'll give you a realistic arrival time on the phone, and point you to roadside assistance if that will be faster." }
    ],
    comparison: "Jobs that need a hoist or machines, such as clutches, wheel alignments and tyre fitting, are better done in a workshop. We'll say so up front."
  },

  pricingTable: {
    heading: "Melton Car Service Prices",
    intro: "Starting prices for the jobs we're booked for most in Melton. We confirm your exact price before any work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Minor or logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Drive belt replacement", priceFrom: "$79", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Coolant replacement", priceFrom: "$149", usualTime: "About 2 hours" }
    ],
    footer: "Prices include coming to your Melton address. No hidden call-out charge is added on the day."
  },

  whyChooseWorkshop: {
    heading: "Why Melton Drivers Book a Mobile Mechanic",
    paragraphs: [
      "Time is the big one. If you leave Melton early for work and get home late, there's no easy window to drop a car at a workshop and pick it up. We work on the car while it sits in your driveway.",
      "It also saves a second car. Many Melton households rely on one car for the commute and another for school and shopping. Losing either for a day is a problem; a mobile service avoids that.",
      "You see the work. We explain what we found and show you the worn parts. You'll get an honest view of what's urgent, what can wait and what doesn't need doing.",
      "It's also easier on the household budget. You know the price before we start, and there's no separate travel fee for Melton."
    ]
  },

  logbookService: {
    heading: "Logbook Servicing for High-Kilometre Melton Cars",
    paragraphs: [
      "If you commute from Melton, your car can reach its logbook interval by kilometres months before the date on the sticker. It's worth checking both.",
      "A logbook service follows your manufacturer's schedule for that interval, keeps your new-car warranty, and starts from $179. For older cars out of warranty, a general service from $149 covers oil, filters and safety checks."
    ],
    includes: [
      "Every item in your logbook for that interval",
      "Oil and filter to the correct grade",
      "Brakes, tyres and steering checked for freeway wear",
      "Battery and charging test",
      "Logbook stamped and a written report"
    ]
  },

  commonProblems: {
    heading: "Car Problems We See Around Melton",
    intro: "Long commutes, hot summers and cold mornings on the plains give Melton cars a recognisable set of problems:",
    items: [
      "Services running late because the car is always needed",
      "Batteries failing early in summer heat, then refusing to start on the first cold morning",
      "Brake rotors and pads worn by freeway speeds followed by stop-start traffic around Woodgrove",
      "Squealing drive belts and charging faults on high-kilometre cars",
      "Cooling system leaks that show up on 35-degree days",
      "Warning lights that need a scan before a long drive"
    ],
    footer: "If your car does more than 25,000 km a year, it may reach its service interval by kilometres well before the date on the sticker. Check both."
  },

  services: {
    heading: "Mobile Car Services Available in Melton",
    intro: "Most of these can be finished in one visit at your home:",
    items: [
      "General car service and logbook service",
      "Battery testing and replacement",
      "Brake pads, rotors and calipers",
      "Drive belts, alternators and starter motors",
      "Coolant, water pump and radiator hose repairs",
      "Diagnostic scans for warning lights"
    ],
    footer: "All prices are confirmed before work begins."
  },

  nearbyAreas: {
    heading: "Melton Suburbs We Cover",
    intro: "As well as the Melton town centre, we come out to:",
    areas: ["Melton West", "Melton South", "Kurunjang", "Brookfield", "Cobblebank", "Weir Views", "Harkness", "Rockbank", "Aintree"],
    footer: "Further out than these? Call us and we'll tell you honestly whether we can help or not."
  },

  internalLinks: [
    { label: "General car service at your Melton home", href: "/services/general-service-melbourne", type: "service" },
    { label: "Logbook servicing for high-kilometre cars", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Drive belt replacement before it snaps", href: "/services/drive-belt-replacement-melbourne", type: "service" },
    { label: "Mobile mechanic prices in Melton", href: "/blogs/mobile-mechanic-melton-prices", type: "blog" },
    { label: "Mobile mechanic in Eynesbury", href: "/locations/eynesbury", type: "location" }
  ],

  externalLinks: [
    { label: "RACV: breaking down in the country or interstate", href: "https://www.racv.com.au/royalauto/transport/cars/car-breakdown-roadside-assistance-country-interstate.html" }
  ],

  faq: [
    {
      question: "Do you have a mobile mechanic in Melton?",
      answer: "Yes. We come to homes and workplaces across Melton, Melton West, Melton South, Kurunjang and Brookfield. We're based in Wyndham Vale, so booking a day or two ahead gets you the best choice of times."
    },
    {
      question: "How much does a car service cost in Melton?",
      answer: "A general car service starts from $149 and a minor or logbook service from $179. The price for your car depends on its service interval, and we confirm it before we start."
    },
    {
      question: "Can you service my car before I leave for work?",
      answer: "We start at 7am, and with the keys arranged we can work on the car while you're away. If you need the car early, book an evening slot the day before."
    },
    {
      question: "What if my car breaks down on the Western Freeway?",
      answer: "Get to a safe spot first. If you have roadside assistance, they're usually fastest for a freeway breakdown. Once the car is home or somewhere safe, we can diagnose and repair it there."
    },
    {
      question: "Do you do minor car services?",
      answer: "Yes. A minor service covers oil and filter, fluid checks and a safety inspection. If your car has a logbook, we follow the items listed for that interval."
    },
    {
      question: "Do you come to Kurunjang and Brookfield?",
      answer: "Yes. Both are part of our regular Melton area. Book a day or two ahead for the best choice of times."
    }
  ],

  cta: {
    heading: "Book a Mobile Mechanic in Melton",
    description: "Pick a time that suits your commute and we'll service or repair the car in your driveway. Call 0406 396 397 or book online.",
    buttonText: "Book My Service",
    phone: "0406 396 397"
  }
},




{
  slug: "geelong",
  value: "GEELONG",
  name: "Geelong",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Geelong | Upfront Prices, 7 Days",
    metaDescription:
      "Mobile mechanic for Geelong. Car service from $149, logbook from $179, pre-purchase inspections from $199, with prices up front. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic for Geelong, With Prices Up Front",
    description:
      "Looking for a mobile mechanic in Geelong and want to know the cost before you book? Mechanic Near You services and repairs cars at homes and workplaces across Geelong's northern suburbs and the city. Car services start from $149, logbook services from $179 and pre-purchase inspections from $199. Every price is confirmed before we start, and we work 7 days a week from 7am to 9pm."
  },

  introduction: [
    "Our base is in Wyndham Vale, on the Melbourne side of the Princes Freeway. That makes northern Geelong, including Corio, Norlane, North Geelong and Lara, our most regular Geelong area. We also travel further into Geelong for booked jobs.",
    "Because of the distance, we schedule Geelong work ahead rather than offering instant call-outs everywhere. Book a day or two ahead and you'll get a firm time. For urgent jobs, call us and we'll be honest about how quickly we can get there."
  ],

  breakdownGuide: {
    heading: "Mobile Mechanic or Workshop? A Geelong Guide by Job",
    intro: "Searches like \"cheapest mobile mechanic Geelong\" come down to one question: does this job suit a mobile mechanic, or a workshop? Here's an honest guide:",
    items: [
      { symptom: "Car service or logbook service", likelyCause: "Well suited to mobile", action: "We do it in your driveway; from $149 or $179 for a logbook service" },
      { symptom: "Flat or failing battery", likelyCause: "Well suited to mobile", action: "Test and replace on site from $110" },
      { symptom: "Brake pads and rotors", likelyCause: "Well suited to mobile", action: "Measured and replaced on site; rotors from $149" },
      { symptom: "Buying a used car privately", likelyCause: "Well suited to mobile", action: "Pre-purchase inspection at the seller's address from $199" },
      { symptom: "Clutch, wheel alignment or new tyres", likelyCause: "Needs a workshop", action: "We'll tell you honestly and won't take the job" }
    ],
    footer: "The cheapest option is the one that fixes the problem first time. We test before replacing parts, so you don't pay for guesses."
  },

  pricingTable: {
    heading: "Geelong Mobile Mechanic Prices",
    intro: "Starting prices for our most-booked Geelong jobs. Your exact price depends on the car and parts, and we confirm it before any work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Pre-purchase car inspection", priceFrom: "$199", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Starter motor replacement", priceFrom: "$299", usualTime: "About 2 hours" }
    ],
    footer: "Prices include coming to you. If we find anything extra, we stop and quote it first."
  },

  bookingSteps: {
    heading: "Booking a Mobile Mechanic in Geelong",
    intro: "Here's how a Geelong job works from first call to finished car:",
    steps: [
      { title: "Tell us the car, the job and the suburb", description: "Call 0406 396 397 or book online. The more detail, the better: noises, warning lights, kilometres." },
      { title: "Get a price and a time", description: "We confirm the starting price and give you a firm time slot, usually a day or two ahead for Geelong." },
      { title: "We arrive with the parts", description: "Parts are ordered before we leave, so the job is usually finished in one visit." },
      { title: "You get a clear report", description: "We show you what we found and note anything to plan for at the next service." }
    ],
    comparison: "For buyers, we can meet you at a private seller's home in Geelong to inspect a used car before you hand over money."
  },

  whyChooseWorkshop: {
    heading: "Why Geelong Drivers Choose Mobile Servicing",
    paragraphs: [
      "Geelong is Victoria's second-largest city, and getting across it to a workshop and back can take a chunk of the day. A mobile mechanic means you don't need a lift, a loan car or time off.",
      "Plenty of Geelong locals commute to Melbourne by train or on the Princes Freeway. If the car is needed early and late, a service in the driveway or the work car park is often the only practical option.",
      "You also deal directly with the mechanic. No front counter and no upsell. You hear what's urgent, what can wait and what's fine."
    ]
  },

  logbookService: {
    heading: "Pre-Purchase Inspections in Geelong: What We Check",
    paragraphs: [
      "Buying a used car privately in Geelong? A pre-purchase inspection from $199 tells you what you're really buying before you pay. We meet you at the seller's address.",
      "We check the car the way a careful mechanic would before buying it themselves, then give you a written report you can use to negotiate or walk away. Do a PPSR search on the same day to check for money owing."
    ],
    includes: [
      "Engine, cooling system and leaks",
      "Brakes, tyres, steering and suspension",
      "Scan for stored fault codes",
      "Signs of accident repair or flood damage",
      "Road test and a written report"
    ]
  },

  commonProblems: {
    heading: "What Geelong Drivers Call Us For",
    intro: "Our Geelong jobs are mostly:",
    items: [
      "Services and logbook services on cars that do Geelong-to-Melbourne kilometres",
      "Batteries that fail after three to five years, often sooner on cars that sit outside near the bay",
      "Brake pads and rotors",
      "Starter motors and alternators on older cars",
      "Pre-purchase inspections for people buying used cars privately",
      "Warning lights that need a diagnostic scan"
    ],
    footer: "If you're not sure whether your job suits a mobile mechanic, ask when you call. We'd rather tell you than waste your time."
  },

  services: {
    heading: "Mobile Mechanic Services Available in Geelong",
    intro: "Done at your home or workplace:",
    items: [
      "General car service and logbook service",
      "Pre-purchase car inspections",
      "Battery testing and replacement",
      "Brake pads, rotors and calipers",
      "Alternator and starter motor replacement",
      "Diagnostics and warning light scans"
    ],
    footer: "All prices are starting prices, and yours is confirmed before work begins."
  },

  nearbyAreas: {
    heading: "Geelong Areas We Cover",
    intro: "Our most regular Geelong areas are in the north, closest to the freeway:",
    areas: ["Corio", "Norlane", "North Geelong", "Lara", "Bell Park", "Geelong"],
    footer: "Further south, such as Belmont, Highton or Waurn Ponds? Call us. We'll tell you honestly whether we can book you in."
  },

  internalLinks: [
    { label: "Pre-purchase car inspection before you buy", href: "/services/pre-purchase-car-inspection-melbourne", type: "service" },
    { label: "General car service, done at your place", href: "/services/general-service-melbourne", type: "service" },
    { label: "Starter motor replacement", href: "/services/starter-motor-replacement-melbourne", type: "service" },
    { label: "Mobile mechanic in Geelong and Lara", href: "/blogs/mobile-mechanic-geelong-lara", type: "blog" },
    { label: "Corio mobile mechanic", href: "/locations/corio", type: "location" }
  ],

  externalLinks: [
    { label: "Consumer Affairs Victoria: car services and repairs", href: "https://www.consumer.vic.gov.au/consumers-and-businesses/cars/maintenance-and-repairs/services-and-repairs" }
  ],

  faq: [
    {
      question: "Do you have a mobile mechanic in Geelong?",
      answer: "Yes. We service and repair cars across Geelong, most often in the northern suburbs like Corio, Norlane, North Geelong and Lara. We're based in Wyndham Vale, so Geelong jobs are booked a day or two ahead."
    },
    {
      question: "Is a mobile mechanic cheaper than a Geelong workshop?",
      answer: "It depends on the job. For servicing, batteries and brakes, our starting prices are listed on this page and include coming to you. For jobs that need a hoist, a workshop is the better choice, and we'll say so."
    },
    {
      question: "Can you inspect a car I'm buying in Geelong?",
      answer: "Yes. A pre-purchase inspection starts from $199 and takes about two hours. We meet you at the seller's address and give you a written report before you pay."
    },
    {
      question: "Do you come out the same day in Geelong?",
      answer: "Sometimes, depending on where you are and what's already booked. Call 0406 396 397 and we'll give you an honest answer on the phone."
    },
    {
      question: "Will a mobile logbook service keep my warranty?",
      answer: "Yes, as long as it follows the manufacturer's schedule and uses suitable parts and fluids. We stamp your logbook every time."
    },
    {
      question: "Do you cover Norlane and North Geelong?",
      answer: "Yes. Northern Geelong suburbs, including Norlane, North Geelong, Corio and Bell Park, are our most regular Geelong areas."
    },
    {
      question: "Can you service my car at work in Geelong?",
      answer: "Yes, if your employer or the car park owner is happy with it and there's a safe, level spot."
    },
    {
      question: "How long does a car service take?",
      answer: "A general service takes about an hour and a logbook service about two. We'll give you a time estimate for your car when you book."
    },
    {
      question: "What should I do before you arrive?",
      answer: "Make sure the car is parked on a flat spot we can reach, and leave the keys somewhere safe if you won't be home. That's all."
    }
  ],

  cta: {
    heading: "Book a Geelong Mobile Mechanic",
    description: "Know the price before you book. Call 0406 396 397 or book online and we'll come to your home or work.",
    buttonText: "Get My Price",
    phone: "0406 396 397"
  }
},





{
  slug: "lara",
  value: "LARA",
  name: "Lara",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Lara | Early and Late Appointments",
    metaDescription:
      "Mobile mechanic in Lara, 7am to 9pm, 7 days. Car service from $149, logbook from $179, jump starts from $70, at home before or after your shift. 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Lara, Working Around Your Shifts",
    description:
      "Lara is full of people who start early, finish late or work shifts, at Avalon Airport, the industrial parks or across in Geelong and Melbourne. Mechanic Near You is a mobile mechanic that works from 7am to 9pm, 7 days a week, so your car can be serviced or repaired at home around your roster. Car services start from $149, logbook services from $179 and jump starts from $70."
  },

  introduction: [
    "Lara sits about 18 km north-east of the Geelong CBD, between the You Yangs and the Princes Freeway. It's grown fast, from 16,355 people in 2016 to 19,014 at the 2021 Census, with new estates alongside the older streets around the town centre.",
    "A lot of those households rely on the car for the freeway run or a shift that starts before the buses do. If you're searching for a \"mechanic Lara\" or \"mobile mechanic Lara\", here's what we can do, what it costs, and how to book around your hours."
  ],

  bookingSteps: {
    heading: "Booking Around a Shift Roster",
    intro: "If you work shifts, here's how to get the car sorted without losing sleep or a day off:",
    steps: [
      { title: "Pick the slot that suits your roster", description: "We work 7am to 9pm. Night-shift workers often book late morning; early starters book the evening before." },
      { title: "Leave the keys arranged", description: "If the car is in the driveway, you don't need to be awake or home. Lockbox, letterbox or a neighbour all work." },
      { title: "We do the job and message you", description: "You get a text when it's done, with what we did and anything to plan for." },
      { title: "Pay and go", description: "The price you were quoted is the price you pay, unless you approved extra work." }
    ],
    comparison: "For jobs that need a workshop, such as clutches, wheel alignment or tyre fitting, we'll tell you up front and suggest you book a local workshop instead."
  },

  pricingTable: {
    heading: "Lara Car Service and Repair Prices",
    intro: "Our starting prices for the jobs Lara drivers book most. Your exact price is confirmed before any work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Oil change", priceFrom: "$119", usualTime: "About 1 hour" },
      { service: "Globe / bulb replacement", priceFrom: "$20", usualTime: "About 15 minutes" }
    ],
    footer: "The quoted price includes coming to your Lara address."
  },

  breakdownGuide: {
    heading: "Quick Checks Before a Freeway Run or an Avalon Flight",
    intro: "If you're about to leave the car at the airport for a week, or face a long freeway drive, these are the checks that prevent the most common problems:",
    items: [
      { symptom: "Slow start in the mornings", likelyCause: "Weak battery, which may not survive a week parked", action: "Battery test; replace from $110 before you go" },
      { symptom: "A headlight or brake light out", likelyCause: "Blown globe", action: "Replace from $20; it's also a roadworthy and safety issue" },
      { symptom: "Oil light, or oil not changed in 12 months", likelyCause: "Low or old oil", action: "Oil change from $119 before a long trip" },
      { symptom: "Wipers smear in the rain", likelyCause: "Perished blades", action: "Replace from $35, a five-minute job" },
      { symptom: "Car came back from the airport car park flat", likelyCause: "Battery drained while parked", action: "Jump start from $70, then test whether it holds charge" }
    ],
    footer: "Booking these checks the week before you travel costs less than a call-out the morning you get back."
  },

  whyChooseWorkshop: {
    heading: "Why Lara Locals Use a Mobile Mechanic",
    paragraphs: [
      "Workshop hours rarely match shift hours. If you work nights or start at 5am, dropping a car off at 8am and collecting it at 5pm means losing sleep or a day. We come to the car instead.",
      "It saves a trip into Corio or Geelong. Lara has its own shops and station, but for many jobs people end up driving to a workshop out of town. We come to Lara, and you stay home.",
      "You deal with the mechanic directly. You'll get a straight answer about what's urgent and what can wait.",
      "And it keeps the second car free. Many Lara households can't spare a car for a workshop day, so we fix it where it's parked."
    ]
  },

  logbookService: {
    heading: "Logbook Service in Lara Without the Dealer Trip",
    paragraphs: [
      "Many Lara households have newer cars still under warranty, and the nearest dealers are in Geelong or Melbourne. You don't have to go back to them for servicing.",
      "A mobile logbook service follows your manufacturer's schedule, uses suitable parts and fluids, and keeps your warranty intact. We stamp the logbook in your driveway. It starts from $179 and takes about two hours."
    ],
    includes: [
      "Every item listed for your service interval",
      "Oil and filter to the manufacturer's grade",
      "Brake, tyre and steering inspection",
      "Battery and charging test",
      "Logbook stamped and a written report"
    ]
  },

  commonProblems: {
    heading: "What Lara Drivers Call Us For",
    intro: "Our Lara jobs are mostly:",
    items: [
      "Services and logbook services fitted around shift work",
      "Batteries that go flat in cars left at the station or the airport",
      "Brake pads and rotors worn by freeway speeds and town traffic",
      "Globes, wipers and small safety items before a roadworthy or a trip",
      "Warning lights that need a scan",
      "Pre-purchase inspections for second cars"
    ],
    footer: "If something feels different, like a new noise, a smell or a warning light, it's worth a check before the next long drive."
  },

  services: {
    heading: "Mobile Mechanic Services in Lara",
    intro: "Done at your Lara home or workplace:",
    items: [
      "General car service and logbook service",
      "Jump starts and battery replacement",
      "Oil changes, globes, wipers and filters",
      "Brake pads, rotors and calipers",
      "Alternator and starter motor replacement",
      "Pre-purchase car inspections"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas Near Lara We Also Cover",
    intro: "On our way to and from Lara, we also cover:",
    areas: ["Corio", "Norlane", "Little River", "Point Wilson", "Avalon", "Lovely Banks", "North Geelong"],
    footer: "Living on a rural property near the You Yangs? Call us to check access and timing."
  },

  internalLinks: [
    { label: "Jump start service for flat batteries", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Oil change at your home", href: "/services/oil-change-service-melbourne", type: "service" },
    { label: "Logbook servicing in Lara", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Mobile mechanic in Geelong and Lara", href: "/blogs/mobile-mechanic-geelong-lara", type: "blog" },
    { label: "Little River mobile mechanic", href: "/locations/little-river", type: "location" }
  ],

  externalLinks: [
    { label: "RACV car battery guide", href: "https://www.racv.com.au/royalauto/transport/cars/car-battery-guide-how-to-know-if-it-needs-replacing.html" }
  ],

  faq: [
    {
      question: "Is there a mobile mechanic in Lara?",
      answer: "Yes. We come to homes and workplaces across Lara 7 days a week, from 7am to 9pm. Booking a day ahead gets you the widest choice of times."
    },
    {
      question: "How much is a car service in Lara?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm your price before we start."
    },
    {
      question: "I work night shift. Can you service the car while I sleep?",
      answer: "Yes. If the car is in your driveway and the keys are arranged, you don't need to be up. We'll text you when it's finished."
    },
    {
      question: "My car is flat after a week at Avalon Airport. Can you help?",
      answer: "Once you're home with the car, or if it's somewhere we can safely work, a jump start starts from $70. We then test whether the battery will hold charge or needs replacing."
    },
    {
      question: "Do you do wheel alignments in Lara?",
      answer: "No. Wheel alignment needs workshop equipment. We can check tyres, brakes and steering parts first, so you know what the problem is before booking an alignment."
    },
    {
      question: "Do you cover Lara's new estates?",
      answer: "Yes. We cover the newer estates as well as the established streets around the town centre."
    },
    {
      question: "Can you check my car before a long trip?",
      answer: "Yes. A pre-trip check covers the battery, tyres, lights, fluids and brakes. Book it a few days before you leave so there's time to fix anything we find."
    },
    {
      question: "Do you replace batteries in Lara?",
      answer: "Yes. A new battery starts from $110 and takes about 30 minutes. We test the old battery first to confirm it's the problem."
    },
    {
      question: "What if my car won't start before an early shift?",
      answer: "Call 0406 396 397 from 7am. We'll give you an honest arrival time; if that's too late for your shift, roadside assistance may be quicker."
    }
  ],

  cta: {
    heading: "Book a Lara Mobile Mechanic",
    description: "Choose a time that fits your roster. Call 0406 396 397 or book online, and we'll come to your home.",
    buttonText: "Book My Time",
    phone: "0406 396 397"
  }
},




{
  slug: "melbourne",
  value: "MELBOURNE",
  name: "Melbourne",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Melbourne West | We Come to You",
    metaDescription:
      "Mobile mechanic covering Melbourne's west and Geelong. Car service from $149, batteries from $110, no hidden call-out fee. 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Melbourne's West: We Come to You",
    description:
      "Mechanic Near You is a mobile mechanic for Melbourne's western suburbs and the Geelong corridor. We service and repair cars at your home, your workplace or the roadside, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179 and batteries from $110, and the price includes coming to you."
  },

  introduction: [
    "One thing up front, so you don't waste a call: we're based in Wyndham Vale and work across Melbourne's west and out to Geelong. We don't regularly cover the Melbourne CBD or the eastern and northern suburbs, so call first if you're outside the west.",
    "If you're in Wyndham, Hobsons Bay, Brimbank, Melton or northern Geelong, you're in the right place. The table below shows how quickly we can usually reach each area."
  ],

  breakdownGuide: {
    heading: "Where We Cover Across Melbourne, and How Fast",
    intro: "Response times depend on how far you are from our Wyndham Vale base. Here's an honest guide:",
    items: [
      { symptom: "Wyndham: Wyndham Vale, Manor Lakes, Werribee, Tarneit, Hoppers Crossing, Point Cook", likelyCause: "Our home area, closest to base", action: "Often same day; urgent calls are easiest to fit in" },
      { symptom: "Williams Landing, Truganina, Laverton, Altona Meadows", likelyCause: "Short freeway trip", action: "Usually same or next day" },
      { symptom: "Hobsons Bay: Altona, Altona North, Williamstown", likelyCause: "Further east, still regular", action: "Book a day ahead for the best times" },
      { symptom: "Melton, Eynesbury, Deer Park, Caroline Springs", likelyCause: "Planned visits", action: "Book a day or two ahead" },
      { symptom: "Lara, Corio and northern Geelong", likelyCause: "Down the Princes Freeway", action: "Book a day or two ahead" }
    ],
    footer: "Outside these areas, including the CBD, call first. We'll tell you honestly whether we can help, rather than keep you waiting."
  },

  pricingTable: {
    heading: "Mobile Mechanic Prices: No Hidden Call-Out Fee",
    intro: "People searching for a \"cheap mobile mechanic in Melbourne\" usually want to know one thing: what will I actually pay? These starting prices include coming to you:",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Water pump replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Wiper blade replacement", priceFrom: "$35", usualTime: "About 15 minutes" }
    ],
    footer: "Your exact price depends on your car and its parts. We confirm it before we start and quote any extra work before doing it."
  },

  whyChooseWorkshop: {
    heading: "How \"We Come to You\" Works",
    paragraphs: [
      "You tell us where the car is, at home, at work or stopped at the roadside, and what's going on. We give you a price and a time, and bring the tools and parts with us.",
      "Most servicing, battery, brake and bolt-on repair jobs are done in one visit. You don't need to stay with the car if it's safely parked and the keys are arranged.",
      "There are limits, and we'll be straight about them. Clutches, wheel alignments, tyre fitting and major engine work need a workshop with a hoist and machines. If your car needs one of those, we'll tell you before you book.",
      "Our pricing is simple. You get the starting price on the phone and the confirmed price before work begins, with no surprise fees on the day."
    ]
  },

  logbookService: {
    heading: "Logbook Servicing Across Melbourne's West",
    paragraphs: [
      "A logbook service at home keeps your new-car warranty, as long as it follows the manufacturer's schedule with suitable parts and fluids. You don't have to use the dealer.",
      "We follow the list for your car's interval, stamp the logbook and give you a written report. It starts from $179 and takes about two hours, wherever you are in our area."
    ],
    includes: [
      "Every item in your logbook for that interval",
      "Oil and filter to the manufacturer's grade",
      "Brakes, tyres, steering and suspension checked",
      "Battery test and fluid top-ups",
      "Logbook stamped"
    ]
  },

  bookingSteps: {
    heading: "How to Book a Mobile Mechanic in Melbourne's West",
    intro: "Here's the process from first call to finished job:",
    steps: [
      { title: "Check you're in our area", description: "Wyndham, Hobsons Bay, Brimbank, Melton or northern Geelong. Elsewhere, call first and we'll tell you honestly." },
      { title: "Tell us the car and the job", description: "Make, model, kilometres, and any noises or warning lights." },
      { title: "Get the price and a time", description: "You'll hear the starting price on the phone and get a time slot." },
      { title: "We come to the car", description: "Home, work or roadside, with the parts ready." }
    ],
    comparison: "For jobs that need a hoist or machines, we'll point you to a workshop rather than take the job."
  },

  commonProblems: {
    heading: "What Melbourne's West Calls Us For",
    intro: "Across the western suburbs, our most common jobs are:",
    items: [
      "Car services and logbook services at home",
      "Flat batteries and cars that won't start",
      "Brake pads and rotors",
      "Alternators, starter motors and drive belts",
      "Cooling system repairs, such as water pumps and coolant leaks",
      "Pre-purchase inspections on used cars"
    ],
    footer: "Not sure if your job suits a mobile mechanic? Ask when you call; we'll tell you honestly."
  },

  services: {
    heading: "Mobile Mechanic Services Across Melbourne's West",
    intro: "Our most-booked services:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake pads, rotors and calipers",
      "Alternator, starter motor and fuel pump replacement",
      "Water pump, coolant and drive belt repairs",
      "Pre-purchase car inspections"
    ],
    footer: "All prices are starting prices and include coming to you."
  },

  nearbyAreas: {
    heading: "Suburbs We Cover in Melbourne's West and Geelong",
    intro: "These are the areas we regularly cover:",
    areas: ["Wyndham Vale", "Werribee", "Hoppers Crossing", "Tarneit", "Point Cook", "Williams Landing", "Altona", "Williamstown", "Melton", "Geelong"],
    footer: "Each suburb has its own page with local prices and details."
  },

  internalLinks: [
    { label: "Car battery jump start", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Mobile logbook service across Melbourne's west", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Water pump replacement", href: "/services/water-pump-replacement-melbourne", type: "service" },
    { label: "Mobile mechanic call-out fees in Melbourne, explained", href: "/blogs/mobile-mechanic-call-out-fee-melbourne", type: "blog" },
    { label: "Our home suburb: Wyndham Vale", href: "/locations/wyndham-vale", type: "location" }
  ],

  externalLinks: [
    { label: "RACV: what to do if your car breaks down", href: "https://www.racv.com.au/royalauto/transport/cars/car-breakdown-guide.html" }
  ],

  faq: [
    {
      question: "Do you come to the Melbourne CBD?",
      answer: "Not regularly. We focus on Melbourne's western suburbs and the Geelong corridor. If you're in the CBD or the eastern or northern suburbs, call first and we'll tell you honestly whether we can help."
    },
    {
      question: "Is there a call-out fee?",
      answer: "No separate fee is added on the day. Our starting prices, such as a car service from $149 or a jump start from $70, include coming to you within our service area."
    },
    {
      question: "Who is the cheapest mobile mechanic in Melbourne?",
      answer: "We can't speak for others, but our prices are listed on this page and confirmed before work starts. The real saving is fixing the right problem first time. We test before replacing parts."
    },
    {
      question: "Can you come to my workplace?",
      answer: "Yes, if the car park owner or your employer is happy with it and there's a safe, level spot. Many of our jobs happen while the owner is at work."
    },
    {
      question: "What can't a mobile mechanic do?",
      answer: "Jobs that need a hoist or machines, such as clutches, wheel alignments, tyre fitting and major engine rebuilds. We'll tell you if your car needs a workshop."
    },
    {
      question: "How quickly can you get to me?",
      answer: "It depends on your suburb. Wyndham suburbs are often same day, while Hobsons Bay, Melton and Geelong are best booked a day or two ahead."
    },
    {
      question: "Do you service cars on weekends?",
      answer: "Yes. We work 7 days a week, from 7am to 9pm."
    },
    {
      question: "Do you do pre-purchase inspections?",
      answer: "Yes. From $199 in about two hours, at the seller's address within our area, with a written report you can use before you pay."
    },
    {
      question: "What payment do you accept?",
      answer: "Ask when you book and we'll confirm the payment options for your job. The price is agreed before any work starts."
    }
  ],

  cta: {
    heading: "Book a Mobile Mechanic in Melbourne's West",
    description: "In our area? Call 0406 396 397 or book online. You'll get the price first and a mechanic at your car.",
    buttonText: "Book Mobile Mechanic",
    phone: "0406 396 397"
  }
},



{
  slug: "corio",
  value: "CORIO",
  name: "Corio",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mechanic Corio | Honest Car Repairs at Your Home",
    metaDescription:
      "Mechanic in Corio who tells you what's urgent and what can wait. Car service from $149, batteries from $110, repairs at your home. Call 0406 396 397."
  },

  hero: {
    title: "Mechanic in Corio: What's Urgent, What Can Wait",
    description:
      "Keeping an older car on the road shouldn't mean paying for everything at once. Mechanic Near You is a mobile mechanic that comes to Corio homes and workplaces, checks the car, and tells you honestly what needs fixing now and what can wait. Car services start from $149, new batteries from $110 and drive belts from $79, and every price is confirmed before we start."
  },

  introduction: [
    "Corio is one of Geelong's biggest northern suburbs, about 9 km from the city, with 15,497 residents at the 2021 Census. It's a working suburb: Corio Shopping Centre on Bacchus Marsh Road, Corio Station on the Geelong line, and industrial areas on the bay side of the Princes Highway. Most people here rely on the car, and plenty of those cars have done a lot of kilometres.",
    "When money is tight, the most useful thing a mechanic can do is help you prioritise. That's how we approach every Corio job."
  ],

  breakdownGuide: {
    heading: "Fix Now or Can It Wait? An Honest Guide",
    intro: "Here's how we rank common problems when someone in Corio asks, \"What do I really need to do?\"",
    items: [
      { symptom: "Grinding brakes or a soft brake pedal", likelyCause: "Pads worn through, or a fluid problem", action: "Fix now; this is a safety issue" },
      { symptom: "Red oil or temperature warning light", likelyCause: "Low oil pressure or overheating", action: "Stop driving and call us; ignoring it can wreck the engine" },
      { symptom: "Squealing belt on start-up", likelyCause: "Worn or loose drive belt", action: "Fix soon, from $79; a snapped belt can strand you" },
      { symptom: "Amber check engine light, car runs fine", likelyCause: "Often a sensor or emissions fault", action: "Book a scan in the next couple of weeks" },
      { symptom: "Small oil weep, no drips on the ground", likelyCause: "Ageing gasket", action: "Can usually wait; we'll check the oil level at each service" }
    ],
    footer: "We'll always tell you which group your problem is in before you spend anything."
  },

  pricingTable: {
    heading: "Corio Car Service and Repair Prices",
    intro: "Our starting prices for the jobs we do most in Corio. Your exact price is confirmed before work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Oil change", priceFrom: "$119", usualTime: "About 1 hour" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Drive belt replacement", priceFrom: "$79", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "About 30 minutes" }
    ],
    footer: "If a cheaper fix will do the job safely, we'll offer it first."
  },

  whyChooseWorkshop: {
    heading: "Keeping an Older Car Going in Corio",
    paragraphs: [
      "Regular oil changes matter more than anything else on a high-kilometre car. Old, thin oil is the fastest way to turn a reliable engine into an expensive one. An oil change starts from $119; a general service with safety checks from $149.",
      "Fix small leaks and noises early. A $79 drive belt or a coolant hose is cheap. The engine damage from ignoring them isn't.",
      "Buying a cheap used car to replace yours? Get it inspected first. A pre-purchase inspection from $199 can tell you whether a bargain is really a bargain. Do a VicRoads check on its history too.",
      "We come to you, so you don't need a lift, a day off or a bus back from a workshop."
    ]
  },

  logbookService: {
    heading: "Servicing an Older Car: What's Worth Paying For",
    paragraphs: [
      "Not every item on a long service checklist is worth doing on a high-kilometre car. These are the ones that protect the engine and keep you safe, and they're where we'd spend the money first.",
      "We'll always tell you if something on your car can wait, and we'll never add work without asking."
    ],
    includes: [
      "Fresh engine oil and filter, the most important item",
      "Brake pads, rotors and fluid checked",
      "Coolant level and hoses checked for leaks",
      "Drive belt condition",
      "Tyre condition and pressures"
    ]
  },

  bookingSteps: {
    heading: "Getting a Repair Plan for Your Car",
    intro: "If your car needs several things, here's how we help you plan:",
    steps: [
      { title: "We check the whole car", description: "A service or inspection shows us what's worn, what's leaking and what's fine." },
      { title: "You get a ranked list", description: "Fix now, fix soon and can wait, with a price for each." },
      { title: "You choose what to do today", description: "Safety items first, the rest when it suits your budget." },
      { title: "We note it for next time", description: "So the next visit picks up where we left off." }
    ],
    comparison: "If a repair would cost more than the car is worth, we'll say so honestly."
  },

  commonProblems: {
    heading: "Car Repairs We Do Most in Corio",
    intro: "Our most common Corio jobs:",
    items: [
      "Oil changes and services on high-kilometre cars",
      "Batteries and cars that won't start",
      "Brake pads and rotors",
      "Drive belts, water pumps and coolant leaks",
      "Starter motors and alternators",
      "Tyre punctures"
    ],
    footer: "Tell us your budget when you book. We'll work out the safest way to spend it."
  },

  services: {
    heading: "Mobile Mechanic Services in Corio",
    intro: "Done at your Corio home or workplace:",
    items: [
      "General car service and oil changes",
      "Battery testing and replacement",
      "Brake pads, rotors and calipers",
      "Drive belts, water pumps and cooling repairs",
      "Starter motor and alternator replacement",
      "Pre-purchase car inspections"
    ],
    footer: "All prices are confirmed upfront."
  },

  nearbyAreas: {
    heading: "Northern Geelong Suburbs We Cover",
    intro: "Around Corio, we also come out to:",
    areas: ["Norlane", "North Shore", "Lara", "Lovely Banks", "Bell Park", "North Geelong"],
    footer: "Corio is a planned trip from our Wyndham Vale base, so book a day ahead where you can."
  },

  internalLinks: [
    { label: "Oil change at your home", href: "/services/oil-change-service-melbourne", type: "service" },
    { label: "Drive belt replacement", href: "/services/drive-belt-replacement-melbourne", type: "service" },
    { label: "General car service", href: "/services/general-service-melbourne", type: "service" },
    { label: "Mobile mechanic for Geelong and Lara", href: "/blogs/mobile-mechanic-geelong-lara", type: "blog" },
    { label: "Lara mobile mechanic", href: "/locations/lara", type: "location" }
  ],

  externalLinks: [
    { label: "VicRoads: buying a used vehicle", href: "https://www.vicroads.vic.gov.au/buy-sell-transfer/buying-car/buying-used-vehicle" }
  ],

  faq: [
    {
      question: "Is there a mechanic in Corio who comes to me?",
      answer: "Yes. We come to homes and workplaces in Corio 7 days a week, from 7am to 9pm. Book a day ahead for the best choice of times."
    },
    {
      question: "How much is a car service in Corio?",
      answer: "A general service starts from $149 and an oil change from $119. We confirm the price before we start."
    },
    {
      question: "Can you tell me what's urgent and what can wait?",
      answer: "Yes, that's how we work. After checking the car, we sort problems into fix now, fix soon and can wait, so you can plan your spending."
    },
    {
      question: "Do you do car repairs in Corio, or just servicing?",
      answer: "Both. Batteries, brakes, belts, starter motors, alternators and cooling repairs can usually be done on site. Jobs needing a hoist go to a workshop."
    },
    {
      question: "Can you inspect a cheap used car before I buy it?",
      answer: "Yes. A pre-purchase inspection starts from $199 and takes about two hours, with a written report you can use to negotiate."
    },
    {
      question: "Do you work on older cars?",
      answer: "Yes. Most of our Corio work is on cars that are ten or more years old. We'll tell you honestly when a repair is worth doing."
    },
    {
      question: "Can I pay for repairs in stages?",
      answer: "You can choose which repairs to do now and which to book later. We give you a ranked list so the safety items come first."
    },
    {
      question: "Do you replace drive belts in Corio?",
      answer: "Yes. A drive belt replacement starts from $79 and usually takes about 30 minutes. A squeal on start-up is the most common sign."
    },
    {
      question: "Can you check whether my car will pass a roadworthy?",
      answer: "We can check the common fail items, such as tyres, brakes, lights, wipers and leaks, and fix many of them. The roadworthy itself must be done by a licensed tester."
    }
  ],

  cta: {
    heading: "Book a Corio Mechanic",
    description: "Get an honest list of what your car needs. Call 0406 396 397 or book online.",
    buttonText: "Book a Check",
    phone: "0406 396 397"
  }
},




{
  slug: "altona",
  value: "ALTONA",
  name: "Altona",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Car Service Altona | Mobile Mechanic at Your Home",
    metaDescription:
      "Car service in Altona and Altona Meadows at your home. General service from $149, logbook from $179, cooling and exhaust repairs. Call 0406 396 397."
  },

  hero: {
    title: "Car Service in Altona and Altona Meadows, at Your Home",
    description:
      "Mechanic Near You brings car servicing and repairs to homes across Altona, Seaholme and Altona Meadows. General services start from $149 and logbook services from $179, done in your driveway with the price confirmed first. We also track down the smells, leaks and warning lights that make you wonder whether the car is safe to drive."
  },

  introduction: [
    "Altona is a bayside suburb in Hobsons Bay, about 13 km south-west of the city, with 11,490 residents at the 2021 Census. Life here centres on Pier Street, the beach and the Altona Loop stations, while next-door Altona Meadows is bigger and more suburban. Many homes have driveways, which is all we need to service a car.",
    "Whether you're searching for \"car service Altona\" or \"car mechanic Altona Meadows\", this page covers what we do, what it costs and the warning signs worth acting on."
  ],

  breakdownGuide: {
    heading: "Strange Smell From Your Car? What It Usually Means",
    intro: "Smells are one of the most common reasons people call us, and they're often an early warning. Here's what they usually point to:",
    items: [
      { symptom: "Sweet, syrupy smell", likelyCause: "Coolant leaking from a hose, radiator or water pump", action: "Check the coolant level and look for leaks; don't let it overheat" },
      { symptom: "Rotten egg smell from the exhaust", likelyCause: "Catalytic converter or a rich-running engine", action: "Scan and test; converter replacement from $149 plus the part" },
      { symptom: "Burning oil smell after driving", likelyCause: "Oil leaking onto the hot exhaust", action: "Find the leak source; often a gasket or a loose filter" },
      { symptom: "Raw petrol smell", likelyCause: "Fuel leak or an injector issue", action: "Don't ignore this one; park outside and call us" },
      { symptom: "Musty smell from the air vents", likelyCause: "Dirty cabin filter or a damp air-con box", action: "Replace the cabin filter from $30" }
    ],
    footer: "A strong petrol smell or smoke is a stop-now problem. Park the car somewhere safe and call 0406 396 397."
  },

  pricingTable: {
    heading: "Altona Car Service and Repair Prices",
    intro: "Our starting prices for the jobs Altona drivers book most. Your exact price is confirmed before work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Coolant replacement", priceFrom: "$149", usualTime: "About 2 hours" },
      { service: "Exhaust repair", priceFrom: "$149", usualTime: "About 2 hours" },
      { service: "Catalytic converter replacement", priceFrom: "$149", usualTime: "About 1.5 hours" },
      { service: "Cabin and air filter replacement", priceFrom: "$30", usualTime: "About 15 minutes" }
    ],
    footer: "Prices include coming to your Altona address. Parts that cost more for your model are quoted before ordering."
  },

  whyChooseWorkshop: {
    heading: "Why Altona Drivers Book a Car Service at Home",
    paragraphs: [
      "Getting to a workshop and back from Altona takes time, especially at peak hour. With a mobile service, the car never leaves your driveway, and you don't need a lift.",
      "It also helps if the car is the reason you can't get to work. A cooling leak, a flat battery or a warning light can often be fixed where the car is parked.",
      "Altona is a planned trip from our Wyndham Vale base along the freeway, so we book jobs here a day or so ahead. You'll get a firm time, and we bring the parts so the job is finished in one visit.",
      "Many Altona homes are older, with single driveways or carports. That's fine: we only need a safe, level spot next to the car."
    ]
  },

  logbookService: {
    heading: "Logbook Service in Altona and Altona Meadows",
    paragraphs: [
      "Newer cars in Altona Meadows and Altona can be logbook serviced at home without affecting the warranty. The service needs to follow the manufacturer's schedule and use suitable parts and fluids.",
      "We follow the schedule for your car's interval, stamp the logbook and give you a written report. A logbook service starts from $179 and takes about two hours."
    ],
    includes: [
      "Every item listed for your service interval",
      "Oil and filter in the specified grade",
      "Brakes, tyres and steering inspected",
      "Cooling system and battery checked",
      "Logbook stamped"
    ]
  },

  bookingSteps: {
    heading: "How an Altona Booking Works",
    intro: "Altona is a planned trip from Wyndham Vale. Here's how we keep it simple:",
    steps: [
      { title: "Book a day ahead", description: "You'll get a firm time slot, morning or afternoon." },
      { title: "Describe the problem", description: "A smell, a leak, a warning light or just a service due. We bring the right parts." },
      { title: "Leave the car accessible", description: "Driveway or carport is ideal. You don't need to be home if the keys are arranged." },
      { title: "Get a report", description: "We explain what we did and anything to watch." }
    ],
    comparison: "Jobs that need the car raised high on a hoist are better done in a workshop. We'll tell you if yours is one of them."
  },

  commonProblems: {
    heading: "What We Fix Most in Altona",
    intro: "Our most common Altona and Altona Meadows jobs:",
    items: [
      "Car services and logbook services",
      "Coolant leaks and overheating in summer",
      "Exhaust leaks and catalytic converter faults",
      "Batteries on cars parked near the beach and used for short trips",
      "Brake pads and rotors",
      "Cabin filters, wipers and globes"
    ],
    footer: "Coastal air can speed up corrosion on battery terminals and exposed metal. A quick check at each service helps."
  },

  services: {
    heading: "Mobile Mechanic Services in Altona",
    intro: "Done at your home in Altona, Seaholme or Altona Meadows:",
    items: [
      "General car service and logbook service",
      "Cooling system repairs: coolant, hoses, water pumps",
      "Exhaust, O2 sensor and catalytic converter repairs",
      "Battery testing and replacement",
      "Brake pads, rotors and calipers",
      "Filters, wipers and globes"
    ],
    footer: "All work is quoted before we start."
  },

  nearbyAreas: {
    heading: "Hobsons Bay Suburbs We Cover",
    intro: "Near Altona, we also come out to:",
    areas: ["Altona Meadows", "Seaholme", "Altona North", "Laverton", "Williamstown", "Point Cook", "Seabrook"],
    footer: "Not sure if we reach your street? Call and ask."
  },

  internalLinks: [
    { label: "Coolant replacement and leak repair", href: "/services/coolant-replacement-melbourne", type: "service" },
    { label: "Exhaust repair at your home", href: "/services/exhaust-repair-melbourne", type: "service" },
    { label: "General car service in Altona", href: "/services/general-service-melbourne", type: "service" },
    { label: "Mobile mechanic for Williams Landing, Altona and Deer Park", href: "/blogs/mobile-mechanic-williams-landing-altona-deer-park", type: "blog" },
    { label: "Altona North mobile mechanic", href: "/locations/altona-north", type: "location" }
  ],

  externalLinks: [
    { label: "Consumer Affairs Victoria: car services and repairs", href: "https://www.consumer.vic.gov.au/consumers-and-businesses/cars/maintenance-and-repairs/services-and-repairs" }
  ],

  faq: [
    {
      question: "How much is a car service in Altona?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the price for your car before we start."
    },
    {
      question: "Do you cover Altona Meadows?",
      answer: "Yes. Altona Meadows, Seaholme and Altona are all in our regular area. Book a day ahead for the best choice of times."
    },
    {
      question: "My car smells sweet after driving. Is it safe?",
      answer: "A sweet smell usually means a coolant leak. Check the coolant level when the engine is cold, keep an eye on the temperature gauge, and book a check soon. If it overheats, stop driving."
    },
    {
      question: "Can you fix an exhaust leak at my home?",
      answer: "Many exhaust repairs can be done on site, from $149. Some need the car raised on a hoist; we'll tell you if yours does."
    },
    {
      question: "Do you do the work at my workplace in Altona?",
      answer: "Yes, if the car park owner or your employer is happy with it and there's a safe, level spot."
    },
    {
      question: "Can you replace my battery in Altona?",
      answer: "Yes. A new battery starts from $110 and takes about 30 minutes. We test the old one first to make sure it's really the problem."
    },
    {
      question: "Do you work weekends in Altona?",
      answer: "Yes. We work 7 days a week, 7am to 9pm. Weekend times fill quickly, so book ahead."
    },
    {
      question: "Can you fix overheating at home?",
      answer: "Often, yes. Many causes, such as a leaking hose, a faulty radiator cap or a failed water pump, can be fixed on site. Water pump replacement starts from $149."
    },
    {
      question: "How do I know if my catalytic converter is failing?",
      answer: "Common signs are a rotten egg smell, poor performance and a check engine light. We scan and test before recommending a replacement."
    }
  ],

  cta: {
    heading: "Book a Car Service in Altona",
    description: "Price first, then a mechanic in your driveway. Call 0406 396 397 or book online.",
    buttonText: "Book Mobile Mechanic",
    phone: "0406 396 397"
  }
},



{
  slug: "deer-park",
  value: "DEER_PARK",
  name: "Deer Park",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Car Mechanic Deer Park | Diagnostics at Your Home",
    metaDescription:
      "Car mechanic in Deer Park who comes to you. Warning light diagnostics, car servicing from $149, starter motors and alternators. Call 0406 396 397."
  },

  hero: {
    title: "Car Mechanic in Deer Park: Diagnostics and Repairs at Your Door",
    description:
      "Warning light on? Car running rough? Mechanic Near You is a mobile car mechanic that comes to homes and workplaces in Deer Park to find the fault and fix it on site where possible. We scan the car, test the likely parts and give you a price before any repair. Car services start from $149, and alternator or starter motor replacements from $299. We work 7 days a week, 7am to 9pm."
  },

  introduction: [
    "Deer Park is an established Brimbank suburb about 17 km west of the CBD, home to 18,145 people at the 2021 Census. Ballarat Road runs through the middle, Station Road crosses it, and the Deer Park Bypass and Western Ring Road carry traffic past. Plenty of cars here are older, well-used and full of kilometres.",
    "Older cars tend to throw warning lights, and that's why \"car diagnostics Deer Park\" and \"automotive repairs Deer Park\" are among the searches that bring people to this page. Here's how we approach it."
  ],

  breakdownGuide: {
    heading: "What a Diagnostic Scan Can and Can't Tell You",
    intro: "A scan tool reads fault codes stored by the car's computer. It's a starting point, not the answer. Here's what different results usually lead to:",
    items: [
      { symptom: "Misfire code (engine shakes, flashing check light)", likelyCause: "Spark plug, ignition coil, injector or vacuum leak", action: "Test each part before replacing; don't drive far with a flashing light" },
      { symptom: "Oxygen (O2) sensor or fuel trim code", likelyCause: "Faulty sensor or an air or exhaust leak upstream", action: "Check for leaks first; O2 sensor replacement from $149" },
      { symptom: "Catalytic converter efficiency code", likelyCause: "Tired converter or a faulty sensor", action: "Confirm with live data; converter replacement from $149 plus the part" },
      { symptom: "Charging or voltage code", likelyCause: "Alternator, belt or battery", action: "Charging test; alternator from $299, belt from $79" },
      { symptom: "No codes, but the car runs badly", likelyCause: "Mechanical fault the computer can't see", action: "Physical checks and a road test" }
    ],
    footer: "A code tells us where to look, not which part to buy. Testing first saves you paying for parts you didn't need."
  },

  pricingTable: {
    heading: "Deer Park Car Repair Prices",
    intro: "Starting prices for the repairs and services we do most in Deer Park. Your exact price is confirmed before we start.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Alternator replacement", priceFrom: "$299", usualTime: "About 2 hours" },
      { service: "Starter motor replacement", priceFrom: "$299", usualTime: "About 2 hours" },
      { service: "O2 sensor replacement", priceFrom: "$149", usualTime: "About 30 minutes" },
      { service: "Fuel pump replacement", priceFrom: "$149", usualTime: "About 1.5 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" }
    ],
    footer: "Diagnostic time is quoted when you book, based on the problem you describe."
  },

  whyChooseWorkshop: {
    heading: "How We Diagnose a Car in Your Driveway",
    paragraphs: [
      "First, we listen. When did the light come on? Does the car feel different? Has anything been repaired recently? Those answers often matter as much as the scan.",
      "Then we scan the car and look at live data, such as sensor readings, fuel trims and charging voltage, while the engine runs. That tells us whether a fault is happening now or was a one-off.",
      "Next we test the suspect part. A failed coil, a weak alternator or a leaking hose can usually be confirmed on site. Then you get a price for the fix before we do it.",
      "We work on most makes, including European cars, for servicing and common repairs. Some faults need dealer-level software. If yours does, we'll tell you rather than guess."
    ]
  },

  logbookService: {
    heading: "Servicing a High-Kilometre Car in Deer Park",
    paragraphs: [
      "Many Deer Park cars have passed 150,000 km. At that point, regular servicing is what keeps them reliable, and skipping it is what leads to warning lights.",
      "A general service from $149 covers oil, filters and a full safety check. If the car still has a logbook, we follow it. Either way, you'll get an honest list of anything that's worn."
    ],
    includes: [
      "Engine oil and filter",
      "Brakes, tyres and steering checked",
      "Belts, hoses and coolant inspected",
      "Battery and charging test",
      "Quick scan for stored fault codes"
    ]
  },

  bookingSteps: {
    heading: "Booking Diagnostics in Deer Park",
    intro: "To get the most from a diagnostic visit:",
    steps: [
      { title: "Note when the problem happens", description: "Cold starts, hot days, at speed or idle. Details help us find the fault faster." },
      { title: "Send a photo of the warning light", description: "Different symbols mean different systems." },
      { title: "Book a time", description: "Deer Park is a planned trip from Wyndham Vale, so a day ahead is best." },
      { title: "We find it, then quote it", description: "You get a price for the repair before we do it." }
    ],
    comparison: "If the fault needs dealer software or a workshop hoist, we'll tell you before you pay for more than the diagnosis."
  },

  commonProblems: {
    heading: "Common Car Repairs in Deer Park",
    intro: "These are the jobs that keep coming up in Deer Park:",
    items: [
      "Check engine lights on higher-kilometre cars",
      "Cars that won't start: batteries, starter motors and alternators",
      "Fuel pumps on cars that lose power or stall",
      "Drive belt squeals and charging faults",
      "Overdue services on second cars",
      "Exhaust and O2 sensor faults found during a scan"
    ],
    footer: "If the check engine light is flashing, slow down and stop soon. A flashing light usually means a misfire that can damage the catalytic converter."
  },

  services: {
    heading: "Mobile Mechanic Services in Deer Park",
    intro: "Done at your Deer Park home or workplace:",
    items: [
      "Diagnostics and warning light scans",
      "General car service and logbook service",
      "Alternator, starter motor and fuel pump replacement",
      "O2 sensor, exhaust and catalytic converter repairs",
      "Battery testing and replacement",
      "Brake pads, rotors and calipers"
    ],
    footer: "Every repair is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas Around Deer Park We Cover",
    intro: "From Deer Park, we also cover:",
    areas: ["Caroline Springs", "Ravenhall", "Cairnlea", "Burnside", "Derrimut", "Truganina", "Sunshine West", "Hillside"],
    footer: "Deer Park is a planned trip from our Wyndham Vale base, so booking a day ahead gets you the best times."
  },

  internalLinks: [
    { label: "Alternator replacement", href: "/services/alternator-replacement-melbourne", type: "service" },
    { label: "O2 sensor replacement", href: "/services/o2-sensor-replacement-melbourne", type: "service" },
    { label: "Fuel pump replacement when the car loses power", href: "/services/fuel-pump-replacement-melbourne", type: "service" },
    { label: "Mobile mechanic for Williams Landing, Altona and Deer Park", href: "/blogs/mobile-mechanic-williams-landing-altona-deer-park", type: "blog" },
    { label: "Caroline Springs mobile mechanic", href: "/locations/caroline-springs", type: "location" }
  ],

  externalLinks: [
    { label: "ACCC: consumer rights for new and second-hand cars", href: "https://www.accc.gov.au/consumers/specific-products-and-activities/new-and-second-hand-cars" }
  ],

  faq: [
    {
      question: "Can you do a car diagnostic in Deer Park?",
      answer: "Yes. We scan the car, read live data and test the suspect parts at your home or workplace. Diagnostic time is quoted when you book, and repairs are quoted before we start."
    },
    {
      question: "My check engine light is on but the car drives fine. Is it urgent?",
      answer: "A steady light is usually not an emergency, but it should be checked soon. A flashing light is more serious: slow down, stop when it's safe and call us."
    },
    {
      question: "Do you work on BMWs and other European cars?",
      answer: "We service and do common repairs on most makes, including European cars. Some faults need dealer-only software. We'll tell you honestly if yours is one of those."
    },
    {
      question: "How much does a starter motor replacement cost in Deer Park?",
      answer: "From $299, depending on the car and the part. We test the starter first to make sure it's really the problem."
    },
    {
      question: "How soon can you come to Deer Park?",
      answer: "Deer Park is a planned trip from Wyndham Vale. Book a day ahead for the best choice of times. For urgent jobs, call and we'll give you an honest arrival time."
    },
    {
      question: "Can you service my car at work in Deer Park?",
      answer: "Yes, if your employer or the car park owner is happy with it and there's a safe, level spot."
    },
    {
      question: "My car stalls at the lights. What could it be?",
      answer: "Common causes include a dirty throttle body, a vacuum leak, an idle control fault or a weak fuel pump. We diagnose it before replacing anything."
    },
    {
      question: "Do you replace fuel pumps in Deer Park?",
      answer: "Yes. Fuel pump replacement starts from $149 and takes about 90 minutes. We test fuel pressure first to confirm the pump is at fault."
    },
    {
      question: "Is a diagnostic scan the same as a repair?",
      answer: "No. The scan tells us where to look. We then test parts to find the real cause, and quote the repair separately."
    }
  ],

  cta: {
    heading: "Book a Deer Park Car Mechanic",
    description: "Find the real fault before you pay for parts. Call 0406 396 397 or book online.",
    buttonText: "Book Diagnostics",
    phone: "0406 396 397"
  }
},




{
  slug: "manor-lakes",
  value: "MANOR_LAKES",
  name: "Manor Lakes",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Manor Lakes | Family Car Servicing",
    metaDescription:
      "Mobile mechanic in Manor Lakes, minutes from our base. Car service from $149, batteries from $110, pre-purchase checks from $199. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Manor Lakes for Busy Families",
    description:
      "Manor Lakes is next door to our Wyndham Vale base, so it's one of the quickest places for us to reach. Mechanic Near You services family cars, replaces batteries and inspects second-hand cars in Manor Lakes driveways, 7 days a week from 7am to 9pm. Car services start from $149, new batteries from $110 and pre-purchase inspections from $199, and the price is confirmed before any work starts."
  },

  introduction: [
    "Manor Lakes became its own suburb in 2016, and it's still growing. The 2021 Census counted 12,675 residents, mostly young families, and the area runs from Ballan Road in the north to Greens Road in the south. Between Manor Lakes P-12 College, Manor Lakes Central and the nearby Wyndham Vale Station, cars here do a lot of short, busy trips.",
    "Short trips are hard on batteries and easy on reminders, which is why our most common Manor Lakes jobs are flat batteries and services that have quietly slipped past due."
  ],

  breakdownGuide: {
    heading: "School-Run Car Checklist for Manor Lakes Families",
    intro: "Short trips to school, sport and the shops wear a car in particular ways. Here's what to keep an eye on:",
    items: [
      { symptom: "Car slow to start, especially after the weekend", likelyCause: "Battery never fully recharges on short trips", action: "Battery test; replace from $110 if it's failing" },
      { symptom: "Service sticker overdue by date, but low kilometres", likelyCause: "Oil ages even when the car isn't driven far", action: "Book a service; time matters as well as kilometres" },
      { symptom: "Squeal or grind when braking at the school gate", likelyCause: "Worn pads or rotors from stop-start driving", action: "Measure and replace only what's worn; rotors from $149" },
      { symptom: "Air-con smells musty", likelyCause: "Dirty cabin filter", action: "Replace the cabin filter from $30, a 15-minute job" },
      { symptom: "Child seat anchor or seatbelt feels loose", likelyCause: "Fitting issue", action: "Check the car's manual and have a qualified child-restraint fitter check it" }
    ],
    footer: "A five-minute battery test at each service is the easiest way to avoid a flat battery on a school morning."
  },

  pricingTable: {
    heading: "Manor Lakes Car Service Prices",
    intro: "Our starting prices for the jobs Manor Lakes families book most. Your exact price is confirmed before we start.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Pre-purchase car inspection", priceFrom: "$199", usualTime: "About 2 hours" },
      { service: "Cabin and air filter replacement", priceFrom: "$30", usualTime: "About 15 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" }
    ],
    footer: "Manor Lakes is next to our base, so there's never an extra travel charge."
  },

  whyChooseWorkshop: {
    heading: "Buying a Second Car in Manor Lakes? Get It Checked First",
    paragraphs: [
      "Many growing families in Manor Lakes buy a second car privately, and \"pre-purchase car inspection Manor Lakes\" is one of the searches that brings people here. A used car can look and drive fine on a short test drive and still hide expensive problems.",
      "We inspect the car at the seller's address, wherever it is in our area. We check the engine, cooling system, brakes, suspension and steering, look for leaks and accident repairs, scan for stored fault codes, and road test it. You get a written report before you hand over any money. It starts from $199 and takes about two hours.",
      "Do a PPSR search too. It costs a couple of dollars and tells you whether there's money owing on the car or it's recorded as stolen or written off. Our inspection covers the mechanical side; the PPSR search covers the paperwork.",
      "If we find problems, you can use the report to negotiate, or walk away before it costs you."
    ]
  },

  logbookService: {
    heading: "Logbook Service for Newer Family Cars in Manor Lakes",
    paragraphs: [
      "Lots of Manor Lakes families drive cars that are still under warranty. A mobile logbook service keeps that warranty, as long as it follows the manufacturer's schedule with suitable parts and fluids.",
      "We do it in your driveway in about two hours, from $179, and stamp the logbook. The kids' car seats can stay in."
    ],
    includes: [
      "Every item in your logbook for that interval",
      "Oil and filter to the manufacturer's grade",
      "Brakes, tyres, steering and suspension checked",
      "Battery test and fluid top-ups",
      "Logbook stamped and a written report"
    ]
  },

  bookingSteps: {
    heading: "Fitting a Service Around a Family Week",
    intro: "Here's how most Manor Lakes families book us:",
    steps: [
      { title: "Pick a quiet window", description: "School hours, a weekend morning or an evening. We work 7am to 9pm." },
      { title: "Leave the car in the driveway", description: "You don't need to be there if the keys are arranged." },
      { title: "We text when it's done", description: "With what we did and anything to plan for." },
      { title: "The car's ready for pick-up time", description: "No lifts, no waiting rooms." }
    ],
    comparison: "We're next door in Wyndham Vale, so small follow-up jobs are easy to fit in."
  },

  commonProblems: {
    heading: "Common Jobs in Manor Lakes",
    intro: "These come up week after week in Manor Lakes:",
    items: [
      "Flat batteries on cars that only do school and shopping runs",
      "Services that slipped past due on the family car",
      "Brake pad and rotor wear from stop-start driving",
      "Pre-purchase inspections on second cars",
      "Tyre punctures from screws on streets where homes are still being built",
      "Warning lights that need a scan"
    ],
    footer: "Because we're next door, small jobs like a battery test or a quick check are easy to fit in."
  },

  services: {
    heading: "Mobile Mechanic Services in Manor Lakes",
    intro: "Done in your Manor Lakes driveway:",
    items: [
      "General car service and logbook service",
      "Battery testing and replacement",
      "Pre-purchase car inspections",
      "Brake pads, rotors and calipers",
      "Tyre puncture repairs",
      "Cabin filters, wipers and globes"
    ],
    footer: "All prices are confirmed before work begins."
  },

  nearbyAreas: {
    heading: "Next to Manor Lakes",
    intro: "Manor Lakes is surrounded by suburbs we visit every day:",
    areas: ["Wyndham Vale", "Quandong", "Mambourin", "Werribee", "Eynesbury", "Tarneit"],
    footer: "Live in a brand-new street in Manor Lakes? Send us the address and we'll confirm it."
  },

  internalLinks: [
    { label: "Pre-purchase car inspection before you buy", href: "/services/pre-purchase-car-inspection-melbourne", type: "service" },
    { label: "Car battery replacement in your driveway", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Cabin and air filter replacement", href: "/services/air-cabin-filter-replacement-melbourne", type: "service" },
    { label: "Car service in Manor Lakes: what to expect", href: "/blogs/car-service-manor-lakes", type: "blog" },
    { label: "Wyndham Vale mobile mechanic", href: "/locations/wyndham-vale", type: "location" }
  ],

  externalLinks: [
    { label: "PPSR car check (Australian Government)", href: "https://www.ppsr.gov.au/carcheck" }
  ],

  faq: [
    {
      question: "Is there a mobile mechanic near me in Manor Lakes?",
      answer: "Yes. We're based in Wyndham Vale, right next to Manor Lakes, so it's one of our shortest trips. We work 7 days a week, from 7am to 9pm."
    },
    {
      question: "How much is a car service in Manor Lakes?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the price for your car before we start."
    },
    {
      question: "Can you replace my battery before school drop-off?",
      answer: "We start at 7am. If you call early, a battery test and replacement takes about 30 minutes, and a new battery starts from $110."
    },
    {
      question: "Do you do pre-purchase inspections in Manor Lakes?",
      answer: "Yes. From $199, done at the seller's address in about two hours, with a written report. Do a PPSR search as well to check for money owing."
    },
    {
      question: "Can you come back for small jobs like a globe or a wiper?",
      answer: "Yes. Globes start from $20 and wiper blades from $35. They're quick to add to a service, or we can drop in since we're nearby."
    },
    {
      question: "Do you work on people movers and SUVs?",
      answer: "Yes. We service family SUVs, people movers and utes as well as smaller cars."
    },
    {
      question: "Can you come on a weekend?",
      answer: "Yes. We work 7 days a week, from 7am to 9pm."
    },
    {
      question: "Can you check a car I'm about to buy in Manor Lakes?",
      answer: "Yes. A pre-purchase inspection starts from $199, done at the seller's address, with a written report."
    },
    {
      question: "Do you repair tyre punctures?",
      answer: "Yes. Puncture repairs start from $50 if the damage is in the tread area. Sidewall damage means the tyre needs replacing at a tyre shop."
    }
  ],

  cta: {
    heading: "Book Your Manor Lakes Mechanic",
    description: "We're next door. Call 0406 396 397 or book online, and we'll be in your driveway at a time that suits the family.",
    buttonText: "Book Now",
    phone: "0406 396 397"
  }
},




{
  slug: "altona-north",
  value: "ALTONA_NORTH",
  name: "Altona North",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mechanic Altona North | Cars, Utes and Vans at Work",
    metaDescription:
      "Mobile mechanic in Altona North for cars, utes and vans, at home or in the industrial precinct. Service from $149. Call 0406 396 397."
  },

  hero: {
    title: "Mechanic in Altona North for Work Cars, Utes and Vans",
    description:
      "Altona North is half homes, half industry. Mechanic Near You services and repairs cars, utes and vans at homes and workplaces across Altona North, including the industrial precinct west of Kororoit Creek. Services start from $149 and logbook services from $179. You get the price first, and we work 7 days a week from 7am to 9pm so your vehicle isn't off the road during working hours."
  },

  introduction: [
    "Altona North sits about 10 km south-west of the city, with the West Gate Freeway along its northern edge and Kororoit Creek running through it. It had 12,962 residents at the 2021 Census, and the whole western part of the suburb is an industrial precinct of warehouses, logistics and manufacturing.",
    "That mix shapes our work here: family cars in the residential streets near Altona Gate Shopping Centre, and work utes and vans in the business car parks. One thing to be clear about up front: we don't service trucks or heavy vehicles."
  ],

  breakdownGuide: {
    heading: "Warning Signs on Work Utes and Vans",
    intro: "Vehicles that carry tools, stock or a trailer every day wear differently from family cars. Here's what to watch for:",
    items: [
      { symptom: "Brakes feel weaker when the vehicle is loaded", likelyCause: "Worn pads or rotors, or old brake fluid", action: "Inspect and measure; rotors from $149, calipers from $269" },
      { symptom: "Battery flat after the weekend", likelyCause: "Fridges, lights or chargers draining it", action: "Battery and drain test; replace from $110 if it's failing" },
      { symptom: "Engine down on power, dusty air filter", likelyCause: "Clogged air filter from site dust", action: "Replace the filter from $30 at every service" },
      { symptom: "Service sticker long overdue", likelyCause: "Vehicle can't be spared from the job", action: "Book an on-site service at work or early morning" },
      { symptom: "Vehicle sits lower at the back than before", likelyCause: "Tired springs from regular heavy loads", action: "We inspect and tell you; spring replacement usually needs a workshop" }
    ],
    footer: "A van that's off the road costs you work. A planned service in your car park costs far less than a breakdown on the West Gate."
  },

  pricingTable: {
    heading: "Altona North Service and Repair Prices",
    intro: "Our starting prices for cars, utes and vans. Your exact price is confirmed before we start.",
    items: [
      { service: "General service (car, ute or van)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Brake caliper replacement", priceFrom: "$269", usualTime: "About 2 hours" },
      { service: "Battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Transmission service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Air filter replacement", priceFrom: "$30", usualTime: "About 15 minutes" }
    ],
    footer: "Several vehicles at one workplace? Ask when you book and we'll schedule them together."
  },

  bookingSteps: {
    heading: "Servicing Vehicles at Your Altona North Workplace",
    intro: "Here's how an on-site service at a business works:",
    steps: [
      { title: "Check the site", description: "Confirm with site management that we can work in the car park, and tell us about any site induction or PPE rules." },
      { title: "Send us the vehicles", description: "Make, model, kilometres and any problems. If you have more than one, we'll plan the order." },
      { title: "We work while you work", description: "Vehicles are serviced in the car park during the day, or early before the shift starts." },
      { title: "Get a report per vehicle", description: "What we did, what's coming up and anything that needs attention." }
    ],
    comparison: "We service cars, utes and vans. Trucks, buses and heavy vehicles need a heavy-vehicle mechanic."
  },

  whyChooseWorkshop: {
    heading: "Why Altona North Businesses and Residents Use a Mobile Mechanic",
    paragraphs: [
      "For a business, the cost of servicing is mostly the downtime. Driving a van to a workshop, waiting and driving back can wipe out half a day's work. With a mobile service, it stays on site.",
      "For residents, it's simple convenience. The car is serviced in your driveway while you're at home or at work.",
      "Either way, you get the price before we start and a plain-English explanation of what we found.",
      "For a small business, keeping service records in order also helps when you sell or trade in a vehicle. Every visit comes with a written report."
    ]
  },

  logbookService: {
    heading: "Logbook Servicing for Business Vehicles Under Warranty",
    paragraphs: [
      "Newer utes and vans used for work are often still under the manufacturer's warranty. You can keep that warranty with a mobile logbook service at your workplace, as long as it follows the manufacturer's schedule with suitable parts and fluids.",
      "We follow the schedule, stamp the logbook and give you a written record for each vehicle, which also helps with your business records."
    ],
    includes: [
      "Every item listed for the service interval",
      "Oil and filters in the specified grade",
      "Brakes checked for load wear",
      "Battery and charging test",
      "Logbook stamped, with a report per vehicle"
    ]
  },

  commonProblems: {
    heading: "What We Fix Most in Altona North",
    intro: "Our most common Altona North jobs:",
    items: [
      "Overdue services on work utes and vans",
      "Brakes worn by heavy loads",
      "Batteries drained by work accessories",
      "Dust-clogged air and cabin filters",
      "Services and repairs on family cars",
      "Warning lights and diagnostic scans"
    ],
    footer: "Search \"truck mechanic Altona North\" and you'll find this page, but heavy vehicles aren't something we work on. For cars, utes and vans, we can help."
  },

  services: {
    heading: "Mobile Mechanic Services in Altona North",
    intro: "Done at your home or workplace:",
    items: [
      "General and logbook servicing for cars, utes and vans",
      "Brake pads, rotors and calipers",
      "Battery testing and replacement",
      "Transmission services",
      "Air and cabin filters",
      "Diagnostics and warning light scans"
    ],
    footer: "All work is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas Near Altona North",
    intro: "We also cover:",
    areas: ["Altona", "Brooklyn", "Laverton North", "Newport", "Williamstown North", "Spotswood", "Sunshine West"],
    footer: "Altona North is a planned trip from Wyndham Vale, so book a day ahead where you can."
  },

  internalLinks: [
    { label: "Brake caliper replacement", href: "/services/brake-caliper-replacement-melbourne", type: "service" },
    { label: "Transmission service", href: "/services/transmission-service-melbourne", type: "service" },
    { label: "Logbook servicing for work vehicles", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Fleet and tradie van servicing on site", href: "/blogs/fleet-tradie-van-servicing-onsite", type: "blog" },
    { label: "Altona mobile mechanic", href: "/locations/altona", type: "location" }
  ],

  externalLinks: [
    { label: "Consumer Affairs Victoria: car services and repairs", href: "https://www.consumer.vic.gov.au/consumers-and-businesses/cars/maintenance-and-repairs/services-and-repairs" }
  ],

  faq: [
    {
      question: "Do you service work utes and vans in Altona North?",
      answer: "Yes. We service and repair cars, utes and vans at workplaces across Altona North, including the industrial precinct. Several vehicles can be done in one visit."
    },
    {
      question: "Do you work on trucks?",
      answer: "No. We don't service trucks, buses or heavy vehicles. For those, you need a heavy-vehicle mechanic."
    },
    {
      question: "How much is a service in Altona North?",
      answer: "A general service starts from $149 and a logbook service from $179. Prices for utes and vans depend on the vehicle, and we confirm them before we start."
    },
    {
      question: "Can you service vehicles before the shift starts?",
      answer: "We start at 7am, and with the keys arranged we can work while the vehicle is parked. Talk to us about your site's hours when you book."
    },
    {
      question: "My battery keeps going flat. Is it my fridge?",
      answer: "Possibly. Fridges, inverters and lights can drain a battery overnight. We test the battery and measure the drain to find the cause before replacing anything."
    },
    {
      question: "Can you service several vans in one day?",
      answer: "Often, yes. Tell us how many and what they need, and we'll plan the visit so the vehicles are back in use quickly."
    },
    {
      question: "Do you service family cars in Altona North too?",
      answer: "Yes. We service and repair cars at homes in Altona North's residential streets as well."
    },
    {
      question: "Can you service my car at Altona Gate while I shop?",
      answer: "Shopping centre car parks are often unsuitable for full services, but batteries and quick jobs may be possible with centre management's OK. A driveway or workplace is usually better."
    },
    {
      question: "Do you do transmission services?",
      answer: "Yes. A transmission service starts from $149 and takes about an hour on most cars."
    }
  ],

  cta: {
    heading: "Book an Altona North Mechanic",
    description: "Keep the vehicle working and the service on site. Call 0406 396 397 or book online.",
    buttonText: "Book a Service",
    phone: "0406 396 397"
  }
},




{
  slug: "little-river",
  value: "LITTLE_RIVER",
  name: "Little River",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Little River | Farm and Acreage Visits",
    metaDescription:
      "Mobile mechanic for Little River homes, farms and acreage. Car service from $149, batteries and punctures fixed where the car is. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic for Little River Homes, Farms and Acreage",
    description:
      "Little River is a small township surrounded by paddocks and the You Yangs, and the nearest workshop is a drive away in Werribee, Lara or Geelong. Mechanic Near You brings servicing and repairs to Little River homes and rural properties. Car services start from $149, batteries from $110 and puncture repairs from $50. The price is confirmed before we start, and we work 7 days a week."
  },

  introduction: [
    "Little River had 1,353 residents at the 2021 Census. It grew up around its railway station on the Geelong line, and the Princes Freeway now runs past, taking through traffic away from the township. Around it are farms, lifestyle blocks and long gravel driveways.",
    "Out here, a car that won't start or needs a service means a long round trip, or a tow. We come to you instead, whether the car is in the township or at the end of a farm track."
  ],

  bookingSteps: {
    heading: "How a Rural Property Visit Works",
    intro: "Rural jobs need a little more planning. Here's how we make them easy:",
    steps: [
      { title: "Tell us where the car is", description: "Your address, plus anything we should know: a long driveway, a locked gate, dogs, or a car parked in a paddock." },
      { title: "We confirm parts and price", description: "Because we can't pop back to a parts shop easily, we order everything before we leave." },
      { title: "We need a safe, firm spot", description: "Level ground near the car is ideal. A shed or carport is perfect in bad weather." },
      { title: "Done in one visit", description: "Most servicing, battery and brake jobs are finished in a single trip." }
    ],
    comparison: "Farm machinery, tractors and trucks aren't something we work on. For cars, utes and 4WDs, we can help."
  },

  pricingTable: {
    heading: "Little River Service and Repair Prices",
    intro: "Our starting prices for the jobs Little River residents book most. Your exact price is confirmed before work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "About 30 minutes" },
      { service: "Air filter replacement", priceFrom: "$30", usualTime: "About 15 minutes" },
      { service: "Starter motor replacement", priceFrom: "$299", usualTime: "About 2 hours" }
    ],
    footer: "No separate travel fee is added for Little River. The quoted price includes coming to you."
  },

  breakdownGuide: {
    heading: "Gravel Roads, Long Driveways and Cars That Sit",
    intro: "Rural driving and cars left parked for long periods cause a predictable set of problems. Here's what they usually mean:",
    items: [
      { symptom: "Engine sluggish, fuel use up", likelyCause: "Air filter packed with dust", action: "Replace the air filter at each service, from $30" },
      { symptom: "Slow leak in a tyre", likelyCause: "Puncture from a stone, nail or fencing wire", action: "Repair on site from $50 if it's in the tread area" },
      { symptom: "Second car or ute won't start after weeks parked", likelyCause: "Battery drained while sitting", action: "Jump start from $70, then test whether it holds charge" },
      { symptom: "Brakes squeal after dusty roads", likelyCause: "Grit in the brakes or worn pads", action: "Clean and measure; replace only what's worn" },
      { symptom: "Rattles and clunks from underneath", likelyCause: "Loose heat shield or worn suspension parts", action: "Inspect and tell you what's worn" }
    ],
    footer: "If a second car or ute sits for long periods, a battery maintainer, or starting it once a week, saves a lot of flat-battery call-outs."
  },

  whyChooseWorkshop: {
    heading: "Why Little River Residents Use a Mobile Mechanic",
    paragraphs: [
      "It saves the trip. A service in town means a drive in, a wait or a lift, and a drive back. We come to the car, and you stay on the property.",
      "It avoids a tow. Many \"car won't start\" problems on rural properties are batteries, starter motors or fuel issues we can fix on the spot.",
      "We're honest about distance. Little River is a planned trip from our Wyndham Vale base, so we book jobs ahead. If roadside assistance can reach you sooner in an emergency, we'll tell you.",
      "It's also safer. A car that has been sitting in a paddock with a flat battery is much easier to fix where it is than to tow along a gravel track."
    ]
  },

  logbookService: {
    heading: "Servicing Utes and 4WDs on Rural Properties",
    paragraphs: [
      "Utes and 4WDs on rural properties work harder than city cars: dust, gravel, towing and short runs around the property. They need servicing on time, by date or kilometres, whichever comes first.",
      "If the vehicle is under warranty, we follow the logbook and stamp it. A logbook service starts from $179 and a general service from $149."
    ],
    includes: [
      "Oil and filters, including a dust-check of the air filter",
      "Brakes, tyres and steering inspected",
      "Battery and charging test",
      "Cooling system and belts checked",
      "Logbook stamped where applicable"
    ]
  },

  commonProblems: {
    heading: "Common Car Jobs in Little River",
    intro: "Our most common Little River jobs:",
    items: [
      "Services and logbook services on cars and utes",
      "Flat batteries on vehicles that sit between uses",
      "Tyre punctures from rural roads",
      "Dust-clogged air filters",
      "Starter motors and alternators",
      "Brake pads and rotors"
    ],
    footer: "Breaking down on the Princes Freeway near Little River? Get safe first, then call your roadside assistance provider or us."
  },

  services: {
    heading: "Mobile Mechanic Services in Little River",
    intro: "Done at your Little River home or property:",
    items: [
      "General and logbook servicing for cars, utes and 4WDs",
      "Battery testing, replacement and jump starts",
      "Tyre puncture repairs",
      "Starter motor and alternator replacement",
      "Brake pads, rotors and calipers",
      "Air and cabin filters"
    ],
    footer: "All prices are confirmed upfront."
  },

  nearbyAreas: {
    heading: "Areas Near Little River",
    intro: "Around Little River, we also cover:",
    areas: ["Lara", "Werribee", "Wyndham Vale", "Point Wilson", "Avalon", "Werribee South"],
    footer: "Further into the country? Call and we'll tell you honestly whether we can come."
  },

  internalLinks: [
    { label: "Tyre puncture repair on site", href: "/services/tyre-puncture-repair-melbourne", type: "service" },
    { label: "Jump start for cars that have been sitting", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Starter motor replacement", href: "/services/starter-motor-replacement-melbourne", type: "service" },
    { label: "Flat battery: jump start or replace?", href: "/blogs/flat-battery-jump-start-or-replace", type: "blog" },
    { label: "Lara mobile mechanic", href: "/locations/lara", type: "location" }
  ],

  externalLinks: [
    { label: "City of Greater Geelong: about Little River", href: "https://www.geelongcity.vic.gov.au/whats-happening/places-geelong/little-river" }
  ],

  faq: [
    {
      question: "Do you come out to Little River?",
      answer: "Yes. We service and repair cars at homes and rural properties in and around Little River. It's a planned trip, so book a day or two ahead where you can."
    },
    {
      question: "How much is a car service in Little River?",
      answer: "A general service starts from $149 and a logbook service from $179, with no separate travel fee. We confirm your price before we start."
    },
    {
      question: "Can you work on my car at the end of a gravel driveway?",
      answer: "Usually, yes. We just need a reasonably firm, level spot near the car. Tell us about gates, dogs or access when you book."
    },
    {
      question: "Do you work on farm machinery or trucks?",
      answer: "No. We work on cars, utes, vans and 4WDs, not tractors, farm machinery or heavy vehicles."
    },
    {
      question: "My ute won't start after sitting for weeks. What should I do?",
      answer: "It's usually the battery. A jump start starts from $70, and we'll test whether the battery can still hold charge or needs replacing."
    },
    {
      question: "Do you service diesel utes?",
      answer: "Yes. We service petrol and diesel cars, utes and 4WDs. Heavy vehicles and farm machinery aren't something we work on."
    },
    {
      question: "How far ahead should I book?",
      answer: "A day or two ahead is best for Little River. For a car that won't start, call and we'll tell you honestly how soon we can get there."
    },
    {
      question: "Do you replace starter motors on site?",
      answer: "Yes. Starter motor replacement starts from $299 and takes about two hours. We test the starter first to make sure it's the problem."
    },
    {
      question: "Can you check my car before a long drive to the city?",
      answer: "Yes. A pre-trip check covers the battery, tyres, lights, fluids and brakes. Book it a few days ahead so there's time to fix anything."
    }
  ],

  cta: {
    heading: "Book a Mobile Mechanic in Little River",
    description: "Skip the trip into town. Call 0406 396 397 or book online, and we'll come to your property.",
    buttonText: "Book a Visit",
    phone: "0406 396 397"
  }
},



{
  slug: "point-wilson",
  value: "POINT_WILSON",
  name: "Point Wilson",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Near Point Wilson | Princes Fwy Corridor",
    metaDescription:
      "Mobile mechanic for people working and travelling near Point Wilson, met at an accessible spot in Lara, Little River or Avalon. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic for the Point Wilson Area: Where We Can Meet You",
    description:
      "Point Wilson is a restricted area on the northern shore of Corio Bay, so we're upfront about this: we don't go inside restricted Defence land. What we do is help the people who work in and travel through the area, by meeting you at an accessible location nearby, such as your home in Lara or Little River, a public car park, or a workplace outside the restricted zone. Car services start from $149 and batteries from $110."
  },

  introduction: [
    "Point Wilson is about 60 km by road from Melbourne and 25 km from Geelong. Public access is restricted because of the Commonwealth explosives facility there, and nearby land includes Melbourne Water's Western Treatment Plant and the Murtcaim Wildlife Area. Very few people live there, but plenty of people drive to work in the surrounding area every day.",
    "If you're one of them, the car does a lot of freeway and rural kilometres. This page explains how we can keep it running without you losing a day of work."
  ],

  bookingSteps: {
    heading: "How We Work With Restricted Access",
    intro: "Because we can't enter restricted sites, here's how a booking works:",
    steps: [
      { title: "Choose an accessible location", description: "Your home in Lara, Little River, Werribee or nearby, or a workplace or public car park outside any restricted area." },
      { title: "Book a time that suits your shift", description: "We work 7am to 9pm, 7 days, so before or after work is usually possible." },
      { title: "Tell us about the vehicle", description: "Car, ute or van, kilometres and any problems, so we bring the right parts." },
      { title: "We service it there", description: "Most servicing, battery and brake jobs are done in one visit." }
    ],
    comparison: "If your vehicle belongs to an organisation operating on site, check with them first. Many have their own maintenance arrangements."
  },

  pricingTable: {
    heading: "Service and Repair Prices Near Point Wilson",
    intro: "Our starting prices for the jobs we're booked for most by people working in this area. Your exact price is confirmed before we start.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" }
    ],
    footer: "The quoted price includes coming to the agreed location."
  },

  breakdownGuide: {
    heading: "Before You Drive Point Wilson Road Every Day",
    intro: "Long, quiet roads with few services nearby are the worst place to break down. These checks prevent the most common problems:",
    items: [
      { symptom: "Slow start in the morning", likelyCause: "Battery losing capacity", action: "Battery test; replace from $110 before it strands you" },
      { symptom: "Tyre losing pressure", likelyCause: "Slow puncture", action: "Repair from $50; check the spare is inflated too" },
      { symptom: "Temperature gauge creeping up on hot days", likelyCause: "Low coolant or a leak", action: "Check the coolant and pressure-test the system" },
      { symptom: "Service overdue on high kilometres", likelyCause: "Oil and filters past their limit", action: "Book a service; freeway kilometres add up fast" },
      { symptom: "Warning light on the dash", likelyCause: "Fault stored by the car's computer", action: "Scan before the next long drive" }
    ],
    footer: "If you break down on the Princes Freeway and the car is blocking traffic, call the state's incident response number, 13 11 70, and stay behind the barrier."
  },

  whyChooseWorkshop: {
    heading: "Why People Working Near Point Wilson Use a Mobile Mechanic",
    paragraphs: [
      "Distance. The nearest workshops are in Lara, Werribee or Geelong. If the car is needed for work, taking it in means losing a day.",
      "Shift hours. Many people working in the area start early or finish late. We work around those hours at your home.",
      "Honesty. We won't pretend to offer services inside restricted areas. We'll find a practical meeting point and get the job done there.",
      "It also saves leave. Instead of taking a day off to get the car to a workshop, the service happens at home outside your working hours."
    ]
  },

  logbookService: {
    heading: "Keeping a Commuter Car Reliable on Rural Kilometres",
    paragraphs: [
      "Driving to work around Point Wilson means long distances, rural roads and few services nearby. That makes regular servicing more important, not less.",
      "A general service from $149 covers oil, filters and safety checks. If the car is under warranty, a logbook service from $179 follows your manufacturer's schedule and keeps the warranty."
    ],
    includes: [
      "Oil and filter changed",
      "Tyres, including the spare, checked",
      "Battery and charging test",
      "Coolant and hoses checked",
      "Brakes inspected"
    ]
  },

  commonProblems: {
    heading: "Common Jobs for Point Wilson Commuters",
    intro: "Our most common jobs for people who work around here:",
    items: [
      "Services and logbook services on high-kilometre commuter cars",
      "Batteries and cars that won't start in the morning",
      "Tyre punctures from rural roads",
      "Brake pads and rotors",
      "Cooling system checks before summer",
      "Warning light scans"
    ],
    footer: "For a car that does long rural kilometres, a battery test and a cooling check at every service are worth it."
  },

  services: {
    heading: "Mobile Mechanic Services for the Point Wilson Area",
    intro: "Done at an accessible location near you:",
    items: [
      "General and logbook servicing",
      "Battery testing, replacement and jump starts",
      "Tyre puncture repairs",
      "Brake pads, rotors and calipers",
      "Cooling system repairs",
      "Diagnostics and warning light scans"
    ],
    footer: "All work is quoted before we start."
  },

  nearbyAreas: {
    heading: "Where We Can Meet You",
    intro: "Accessible areas near Point Wilson that we cover:",
    areas: ["Lara", "Little River", "Avalon", "Corio", "Werribee", "Werribee South"],
    footer: "Not sure whether a spot is accessible? Ask us when you book, and check your site's rules."
  },

  internalLinks: [
    { label: "Jump start for a car that won't start", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Tyre puncture repair", href: "/services/tyre-puncture-repair-melbourne", type: "service" },
    { label: "General car service", href: "/services/general-service-melbourne", type: "service" },
    { label: "Broken down on a Melbourne freeway: what to do", href: "/blogs/broken-down-freeway-melbourne", type: "blog" },
    { label: "Little River mobile mechanic", href: "/locations/little-river", type: "location" }
  ],

  externalLinks: [
    { label: "Department of Transport and Planning: incident response service", href: "https://transport.vic.gov.au/road-and-active-transport/business/road-and-traffic-management/traffic-incident-management/incident-response-service" }
  ],

  faq: [
    {
      question: "Can a mobile mechanic come to Point Wilson?",
      answer: "Not into the restricted area. We meet you at an accessible location nearby, such as your home, a public car park or a workplace outside the restricted zone."
    },
    {
      question: "I work near Point Wilson. Can you service my car at home?",
      answer: "Yes. If you live in Lara, Little River, Werribee or nearby, we'll service the car at home before or after your shift."
    },
    {
      question: "What should I do if I break down on the Princes Freeway nearby?",
      answer: "Get to safety. If the car is blocking traffic, call 13 11 70 and wait behind the barrier. For a car that's off the road safely, call your roadside assistance provider or us."
    },
    {
      question: "How much is a service?",
      answer: "A general service starts from $149 and a logbook service from $179. We confirm the price before we start."
    },
    {
      question: "Do you service work vehicles?",
      answer: "We service cars, utes and vans. If the vehicle belongs to an organisation operating on site, check their maintenance rules first."
    },
    {
      question: "Can you meet me in Lara after work?",
      answer: "Yes. Lara is in our regular area. We can service the car at your home there, or at another accessible spot."
    },
    {
      question: "Do you come out on weekends?",
      answer: "Yes. We work 7 days a week, 7am to 9pm."
    },
    {
      question: "Do you repair punctures on site?",
      answer: "Yes. Puncture repairs start from $50 if the damage is in the tread area. We'll also check your spare."
    },
    {
      question: "Can you do a service early in the morning?",
      answer: "We start at 7am. If the car is at home and the keys are arranged, we can service it while you're at work."
    }
  ],

  cta: {
    heading: "Book a Mechanic Near Point Wilson",
    description: "Tell us where we can meet you and we'll get the car sorted. Call 0406 396 397 or book online.",
    buttonText: "Book Mobile Mechanic",
    phone: "0406 396 397"
  }
},




{
  slug: "williamstown",
  value: "WILLIAMSTOWN",
  name: "Williamstown",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Williamstown | Low-Kilometre Car Care",
    metaDescription:
      "Mobile mechanic in Williamstown. Servicing and batteries for cars that sit between trips, done at your home. Service from $149. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Williamstown for Cars That Sit Between Trips",
    description:
      "In Williamstown, plenty of cars spend most of the week parked. People walk to Nelson Place and Ferguson Street and take the train to the city. Cars that sit have their own problems, from flat batteries to services that are overdue by date but not kilometres. Mechanic Near You comes to Williamstown homes to sort them out, 7 days a week. Car services start from $149 and batteries from $110."
  },

  introduction: [
    "Williamstown is one of Melbourne's oldest bayside suburbs, with 14,407 residents at the 2021 Census. Its heritage streets around Nelson Place, Ferguson Street and Douglas Parade make it a great place to walk, and the Williamstown line runs into the city. Many households drive far less than people in the outer suburbs.",
    "Low kilometres sound easy on a car, but cars that sit for days at a time have their own problems. Here's what to watch for, and how we can help without you having to find a workshop."
  ],

  breakdownGuide: {
    heading: "Problems With Cars That Don't Get Driven Much",
    intro: "If your car mostly sits in the street or the garage, these are the issues we see most:",
    items: [
      { symptom: "Battery flat after a week or two parked", likelyCause: "Normal drain plus short trips that never recharge it", action: "Jump start from $70, test the battery, replace from $110 if it's weak" },
      { symptom: "Brakes grind on the first drive after rain", likelyCause: "Surface rust on the rotors", action: "Usually clears with gentle braking; we check if it doesn't" },
      { symptom: "Service due by date, but only 3,000 km driven", likelyCause: "Oil and brake fluid age with time, not just distance", action: "Service by date; a general service starts from $149" },
      { symptom: "Tyres low on pressure", likelyCause: "Slow natural air loss while parked", action: "Check monthly; we check and adjust at every service" },
      { symptom: "Wipers smear and squeak", likelyCause: "Rubber perished by sun and salt air", action: "Replace from $35" }
    ],
    footer: "Coastal air near the foreshore can also speed up corrosion on battery terminals. We clean and check them at every service."
  },

  pricingTable: {
    heading: "Williamstown Car Service Prices",
    intro: "Our starting prices for the jobs Williamstown residents book most. Your exact price is confirmed before work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Wiper blade replacement", priceFrom: "$35", usualTime: "About 15 minutes" },
      { service: "Headlight restoration", priceFrom: "$199", usualTime: "About 2 hours" }
    ],
    footer: "Prices include coming to your Williamstown address."
  },

  whyChooseWorkshop: {
    heading: "Can a Mechanic Work in a Williamstown Street?",
    paragraphs: [
      "Williamstown's heritage streets are narrow, and many homes have no driveway. We can still help in most cases, but it depends on the job and the spot.",
      "On the street outside your home, we can usually do quick, clean jobs safely: jump starts, battery replacements, wipers and globes, as long as we're not in a clearway or a no-standing zone.",
      "For a full service, we need a safe spot with room to work: a driveway, a garage, a rear lane or a quiet off-street space. If you don't have one, tell us when you book and we'll work out the best option together.",
      "We'll never work in a spot that's unsafe for us, for you or for passing traffic."
    ]
  },

  logbookService: {
    heading: "Logbook Servicing for Low-Kilometre Cars",
    paragraphs: [
      "A car that does few kilometres still has a logbook schedule, and most manufacturers set a time limit as well as a distance. Missing the time limit can matter for your warranty.",
      "We follow the schedule for your car, stamp the logbook and note anything that's ageing even though the kilometres are low. A logbook service starts from $179."
    ],
    includes: [
      "Every item listed for the service interval",
      "Oil and filter, by date as well as kilometres",
      "Brake fluid condition checked",
      "Battery test and terminal clean",
      "Logbook stamped"
    ]
  },

  bookingSteps: {
    heading: "How to Book in Williamstown",
    intro: "A few details help us plan around Williamstown's streets:",
    steps: [
      { title: "Tell us where the car is parked", description: "Driveway, garage, rear lane or street. If it's on the street, let us know the parking rules." },
      { title: "Book a day ahead", description: "Williamstown is a planned trip from Wyndham Vale." },
      { title: "Leave the keys arranged", description: "You don't need to be home if the car is accessible." },
      { title: "Get a report", description: "We explain what we did and anything that's ageing." }
    ],
    comparison: "If your spot isn't safe for the job, we'll suggest another option rather than take risks."
  },

  commonProblems: {
    heading: "What We Fix Most in Williamstown",
    intro: "Our most common Williamstown jobs:",
    items: [
      "Flat batteries on cars that sit for days at a time",
      "Services that are due by date on low-kilometre cars",
      "Brake checks on cars that grind after sitting",
      "Wipers, globes and cloudy headlights on older cars",
      "Battery terminal corrosion near the bay",
      "Pre-purchase inspections"
    ],
    footer: "If the car is only used on weekends, start it and drive it for at least 20 minutes once a week to keep the battery healthy."
  },

  services: {
    heading: "Mobile Mechanic Services in Williamstown",
    intro: "Done at your Williamstown home:",
    items: [
      "General car service and logbook service",
      "Jump starts and battery replacement",
      "Brake inspections, pads and rotors",
      "Headlight restoration",
      "Wipers, globes and filters",
      "Pre-purchase inspections"
    ],
    footer: "All prices are confirmed before we start."
  },

  nearbyAreas: {
    heading: "Suburbs Near Williamstown",
    intro: "Around Williamstown, we also cover:",
    areas: ["Williamstown North", "Newport", "Spotswood", "Altona North", "Altona", "Seaholme"],
    footer: "Williamstown is a planned trip from our Wyndham Vale base. Book a day ahead for the best choice of times."
  },

  internalLinks: [
    { label: "Jump start for a car that's been sitting", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Car battery replacement at home", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Headlight restoration", href: "/services/headlight-restoration-melbourne", type: "service" },
    { label: "Why your car battery keeps going flat overnight", href: "/blogs/car-battery-keeps-going-flat-overnight", type: "blog" },
    { label: "Altona North mobile mechanic", href: "/locations/altona-north", type: "location" }
  ],

  externalLinks: [
    { label: "RACV car battery guide", href: "https://www.racv.com.au/royalauto/transport/cars/car-battery-guide-how-to-know-if-it-needs-replacing.html" }
  ],

  faq: [
    {
      question: "Is there a mobile mechanic in Williamstown?",
      answer: "Yes. We come to homes across Williamstown 7 days a week, from 7am to 9pm. Booking a day ahead gets you the best choice of times."
    },
    {
      question: "Can you service my car on the street?",
      answer: "Quick jobs like batteries and wipers, usually yes, if it's safe and legal to stop there. A full service needs a driveway, garage, lane or another safe off-street spot."
    },
    {
      question: "My car only does 3,000 km a year. Does it still need a service?",
      answer: "Yes. Oil and brake fluid age with time, so most manufacturers set a time limit as well as a kilometre limit. Service it by date."
    },
    {
      question: "Why does my battery keep going flat?",
      answer: "Usually because the car sits for days and only does short trips, so the battery never fully recharges. Sometimes there's an electrical drain. We test both."
    },
    {
      question: "How much is a car service in Williamstown?",
      answer: "A general service starts from $149 and a logbook service from $179. We confirm the price before we start."
    },
    {
      question: "Can you restore cloudy headlights?",
      answer: "Yes. Headlight restoration starts from $199 and can make a big difference to night driving and appearance."
    },
    {
      question: "Do you cover Newport and Spotswood?",
      answer: "Yes. Both are close to Williamstown and in our regular area."
    },
    {
      question: "Can you replace wiper blades and globes?",
      answer: "Yes. Wiper blades start from $35 and globes from $20. They're quick to add to any visit."
    },
    {
      question: "Do you service older and classic cars?",
      answer: "We service most everyday cars, including older ones. For specialist classic or vintage cars, we'll tell you honestly if a specialist would suit it better."
    }
  ],

  cta: {
    heading: "Book a Williamstown Mobile Mechanic",
    description: "Keep a low-kilometre car healthy without the workshop trip. Call 0406 396 397 or book online.",
    buttonText: "Book Now",
    phone: "0406 396 397"
  }
},





{
  slug: "caroline-springs",
  value: "CAROLINE_SPRINGS",
  name: "Caroline Springs",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Car Mechanic Caroline Springs | Mobile, 7 Days",
    metaDescription:
      "Car mechanic in Caroline Springs who comes to you. Car service from $149, noises diagnosed, minor bumper repairs from $149. Call 0406 396 397."
  },

  hero: {
    title: "Car Mechanic in Caroline Springs: We Track Down the Noise",
    description:
      "A new clunk, whine or squeal is often the first sign something is wearing out. Mechanic Near You is a mobile car mechanic that comes to homes and workplaces in Caroline Springs to find where the noise is coming from and fix it on site where possible. Car services start from $149, and we work 7 days a week from 7am to 9pm with the price confirmed before we start."
  },

  introduction: [
    "Caroline Springs was built from 1999 as a master-planned suburb, and it had 20,365 residents at the 2021 Census. It's designed around one main road, Caroline Springs Boulevard, which feeds into the Deer Park Bypass and the Western Highway. Most households commute by car, with CS Square and Lake Caroline at the centre of local life.",
    "Many of the cars here are now ten or more years old, the age when suspension, belts and bearings start making themselves heard. Here's how to read the noises, and what we can do about them in your driveway."
  ],

  breakdownGuide: {
    heading: "That Noise From Your Car: What It Usually Is",
    intro: "Describe the noise when you book and we'll come prepared. Here's what the common ones usually point to:",
    items: [
      { symptom: "Squeal when you first start the car", likelyCause: "Worn or loose drive belt", action: "Replace the belt from $79, usually 30 minutes" },
      { symptom: "Clicking when turning at low speed", likelyCause: "Worn CV joint in the driveshaft", action: "Inspect the boots and joints; we quote or refer if it needs a hoist" },
      { symptom: "Clunk over speed humps", likelyCause: "Worn sway bar links, bushes or a loose part", action: "Inspect suspension; replace bolt-on parts where possible" },
      { symptom: "Hum or drone that rises with speed", likelyCause: "Wheel bearing or uneven tyre wear", action: "Road test and check bearings and tyres" },
      { symptom: "Grinding when braking", likelyCause: "Pads worn to metal", action: "Stop driving if you can; replace pads and rotors (from $149)" }
    ],
    footer: "Any new noise from the brakes or steering deserves a check before your next long drive."
  },

  pricingTable: {
    heading: "Caroline Springs Car Service and Repair Prices",
    intro: "Our starting prices for common Caroline Springs jobs. Your exact price is confirmed before work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Drive belt replacement", priceFrom: "$79", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Minor bumper repair", priceFrom: "$149", usualTime: "About 2 hours" },
      { service: "Mirror replacement", priceFrom: "$149", usualTime: "About 1 hour" }
    ],
    footer: "Crash repairs and panel beating are a job for a smash repairer. We handle minor bumper damage, mirrors and trim."
  },

  whyChooseWorkshop: {
    heading: "Accident Damage, Bumpers and Mirrors: What We Can Do",
    paragraphs: [
      "Some Caroline Springs searches are for \"accident repairs\". To be clear: if your car has been in a crash with structural damage, an insurer-approved smash repairer is the right place.",
      "For smaller damage, we can help at home. A scraped or loose bumper, a broken mirror after a tight car park at CS Square, or trim that has come away can often be repaired or replaced on site. Bumper repairs start from $149, mirrors from $149 and body trim from $179.",
      "If the damage is more than cosmetic, such as a bent wheel, a leaking radiator or headlights out, we'll check whether the car is safe to drive and tell you what needs to happen next.",
      "Small damage is worth fixing early too. A loose bumper can catch the wind and tear free at freeway speed."
    ]
  },

  logbookService: {
    heading: "Logbook Service in Caroline Springs",
    paragraphs: [
      "Newer cars in Caroline Springs can be logbook serviced at home without affecting the warranty, as long as the service follows the manufacturer's schedule with suitable parts and fluids.",
      "We follow your car's schedule, stamp the logbook and give you a written report. A logbook service starts from $179 and takes about two hours."
    ],
    includes: [
      "Every item listed for your service interval",
      "Oil and filter to the manufacturer's grade",
      "Suspension and steering checked for wear",
      "Battery test and fluid top-ups",
      "Logbook stamped"
    ]
  },

  bookingSteps: {
    heading: "Booking a Noise Check in Caroline Springs",
    intro: "To help us find a noise quickly:",
    steps: [
      { title: "Note when you hear it", description: "Starting, turning, braking, over bumps or at a certain speed." },
      { title: "Record it if you can", description: "A short phone video with sound is surprisingly helpful." },
      { title: "Book a time", description: "Caroline Springs is a planned trip from Wyndham Vale, so a day ahead is best." },
      { title: "We find it, then quote it", description: "You get the price for the fix before we do it." }
    ],
    comparison: "If the fix needs a hoist, we'll tell you and explain what to ask the workshop for."
  },

  commonProblems: {
    heading: "Common Car Problems in Caroline Springs",
    intro: "These are the jobs we're called for most:",
    items: [
      "Squeals and clunks on cars more than ten years old",
      "Services and logbook services on commuter cars",
      "Batteries and cars that won't start",
      "Brake pads and rotors",
      "Minor bumper scrapes and broken mirrors",
      "Warning lights that need a scan"
    ],
    footer: "Caroline Springs is a planned trip from our Wyndham Vale base. Book a day ahead for the best choice of times."
  },

  services: {
    heading: "Mobile Mechanic Services in Caroline Springs",
    intro: "Done at your home or workplace:",
    items: [
      "General car service and logbook service",
      "Noise and suspension inspections",
      "Drive belts, brakes and batteries",
      "Minor bumper repair, mirrors and body trim",
      "Alternators and starter motors",
      "Diagnostics and warning light scans"
    ],
    footer: "All prices are confirmed before we start."
  },

  nearbyAreas: {
    heading: "Suburbs Near Caroline Springs",
    intro: "Around Caroline Springs, we also cover:",
    areas: ["Deer Park", "Ravenhall", "Burnside", "Burnside Heights", "Taylors Hill", "Rockbank", "Fraser Rise", "Aintree", "Hillside"],
    footer: "Call to check if you're further out."
  },

  internalLinks: [
    { label: "Drive belt replacement for a squealing belt", href: "/services/drive-belt-replacement-melbourne", type: "service" },
    { label: "Minor bumper repair at home", href: "/services/bumper-repair-melbourne", type: "service" },
    { label: "Mirror replacement", href: "/services/mirror-replacement-melbourne", type: "service" },
    { label: "Squealing noise when starting the car: causes", href: "/blogs/squealing-noise-when-starting-car", type: "blog" },
    { label: "Deer Park mobile mechanic", href: "/locations/deer-park", type: "location" }
  ],

  externalLinks: [
    { label: "RACV: what to do if your car breaks down", href: "https://www.racv.com.au/royalauto/transport/cars/car-breakdown-guide.html" }
  ],

  faq: [
    {
      question: "Is there a car mechanic in Caroline Springs who comes to me?",
      answer: "Yes. We come to homes and workplaces in Caroline Springs 7 days a week, from 7am to 9pm."
    },
    {
      question: "How much is a car service in Caroline Springs?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the price for your car before we start."
    },
    {
      question: "Do you do accident repairs?",
      answer: "Not structural crash repairs; those need a smash repairer. We do minor bumper repairs, mirrors and trim from $149, and we can check whether the car is safe to drive."
    },
    {
      question: "My car squeals when I start it. What is it?",
      answer: "Usually a worn or loose drive belt. It's a quick fix, from $79, and worth doing before the belt snaps and stops the alternator or water pump."
    },
    {
      question: "Can you fix suspension noises at home?",
      answer: "We can inspect suspension and replace many bolt-on parts on site. Bigger suspension jobs need a hoist, and we'll tell you if yours does."
    },
    {
      question: "Do you come to Taylors Hill and Burnside?",
      answer: "Yes. Both are close to Caroline Springs and in our area. Book a day ahead for the best choice of times."
    },
    {
      question: "Can you service my car at work?",
      answer: "Yes, if your employer or the car park owner is happy with it and there's a safe, level spot."
    },
    {
      question: "Do you replace mirrors on site?",
      answer: "Yes. Mirror replacement starts from $149 and takes about an hour, depending on the car and whether the mirror has electric or heated functions."
    },
    {
      question: "What's the difference between a noise and a fault?",
      answer: "Not every noise is serious. We'll tell you whether it's a safety issue, something to plan for, or normal for the car."
    }
  ],

  cta: {
    heading: "Book a Caroline Springs Mechanic",
    description: "Tell us about the noise and we'll come prepared. Call 0406 396 397 or book online.",
    buttonText: "Book Mobile Mechanic",
    phone: "0406 396 397"
  }
},




{
  slug: "williams-landing",
  value: "WILLIAMS_LANDING",
  name: "Williams Landing",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Williams Landing | Service While You Work",
    metaDescription:
      "Mobile mechanic in Williams Landing. Car service from $149 while you're on the train, at home, in a townhouse garage or at work. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Williams Landing: Serviced While You Commute",
    description:
      "Williams Landing was built around its train station, and plenty of locals leave the car at home all day. That's the perfect time for a service. Mechanic Near You is a mobile mechanic that services and repairs cars in Williams Landing driveways, townhouse garages and workplace car parks, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179 and batteries from $110."
  },

  introduction: [
    "Williams Landing station opened on Palmers Road in April 2013, and the shopping centre followed in December 2014. Since then the suburb has filled with townhouses and family homes, reaching 9,448 residents at the 2021 Census. With the Princes Freeway right there and Point Cook across Palmers Road, it's a commuter suburb in the truest sense.",
    "That means two things for car care. The car is often parked all day, which suits a mobile service. And parking is tighter than in older suburbs, so it helps to know where we can and can't work."
  ],

  breakdownGuide: {
    heading: "Can We Work Where Your Car Is Parked?",
    intro: "Townhouses, shared driveways and apartment car parks are common in Williams Landing. Here's a quick guide to where a mobile mechanic can work:",
    items: [
      { symptom: "Your own driveway or garage", likelyCause: "Ideal: flat, safe and private", action: "We can do almost any mobile job here" },
      { symptom: "Townhouse garage with a narrow lane", likelyCause: "Usually fine for servicing and batteries", action: "Tell us the layout when you book; we may need the car out on the driveway" },
      { symptom: "Apartment basement car park", likelyCause: "Depends on building rules", action: "Check with your owners corporation first; batteries and small jobs are usually OK" },
      { symptom: "Street parking outside your home", likelyCause: "Fine for short, clean jobs", action: "Batteries, globes and jump starts; not a full service beside traffic" },
      { symptom: "Workplace car park", likelyCause: "Fine with your employer's OK", action: "Most servicing and repairs while you're at work" }
    ],
    footer: "Not sure about your spot? Send a photo when you book and we'll tell you."
  },

  pricingTable: {
    heading: "Williams Landing Car Service Prices",
    intro: "Our starting prices for the jobs we're booked for most in Williams Landing. Your exact price is confirmed before any work starts.",
    items: [
      { service: "General car service", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake rotor replacement", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Wiper blade replacement", priceFrom: "$35", usualTime: "About 15 minutes" }
    ],
    footer: "Prices include coming to you. Extra work is always quoted before we do it."
  },

  whyChooseWorkshop: {
    heading: "Service Your Car While You're on the Train",
    paragraphs: [
      "Here's how most of our Williams Landing services work. You leave for the station in the morning, we arrive and service the car in your driveway or garage, and you get a text with what we did. The car's ready when you get home.",
      "You don't need a lift to a workshop, a day off or a second car. You also don't need to be home, as long as the car is accessible and the keys are arranged safely.",
      "For cars still under warranty, we follow your logbook and stamp it. For older cars, we focus on what actually needs doing and tell you what can wait.",
      "It also suits the area's townhouses. Our van needs less space than you'd think, and we'll tell you up front if a spot won't work."
    ]
  },

  logbookService: {
    heading: "Logbook Service in Williams Landing",
    paragraphs: [
      "Many Williams Landing cars are only a few years old and still under warranty. A mobile logbook service keeps that warranty, as long as it follows the manufacturer's schedule with suitable parts and fluids.",
      "We do it in your driveway or garage while you're at work, stamp the logbook and text you a summary. It starts from $179 and takes about two hours."
    ],
    includes: [
      "Every item in your logbook for that interval",
      "Oil and filter to the manufacturer's grade",
      "Brakes, tyres and steering checked",
      "Battery test and fluid top-ups",
      "Logbook stamped and a written report"
    ]
  },

  bookingSteps: {
    heading: "Booking a Service While You Commute",
    intro: "Here's the simplest way to do it:",
    steps: [
      { title: "Book the day before", description: "Pick a weekday when the car will be at home." },
      { title: "Arrange the keys", description: "Lockbox, a neighbour or a safe drop spot, whatever suits you." },
      { title: "Head to the station", description: "We arrive, service the car and lock it up." },
      { title: "Read the text on the way home", description: "What we did, what it cost and anything to plan for." }
    ],
    comparison: "If your car is in a shared garage, check the building rules first."
  },

  commonProblems: {
    heading: "What We Fix Most in Williams Landing",
    intro: "These are the jobs that come up most:",
    items: [
      "Logbook services on newer cars",
      "Flat batteries on cars that sit while the owner takes the train",
      "Brake pads and rotors worn by stop-start freeway traffic",
      "Car repairs after a warning light comes on during the commute",
      "Wipers and globes before winter",
      "Pre-purchase inspections"
    ],
    footer: "A car that sits all week and only does weekend trips still needs servicing by date, even with low kilometres."
  },

  services: {
    heading: "Mobile Mechanic Services in Williams Landing",
    intro: "Done at your home or workplace:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake pads, rotors and calipers",
      "Diagnostics and warning light scans",
      "Wipers, globes and filters",
      "Pre-purchase car inspections"
    ],
    footer: "All prices are confirmed before work begins."
  },

  nearbyAreas: {
    heading: "Suburbs Around Williams Landing",
    intro: "We also cover the suburbs on both sides of the freeway:",
    areas: ["Point Cook", "Truganina", "Laverton", "Laverton North", "Hoppers Crossing", "Altona Meadows"],
    footer: "Working in the Laverton North industrial area? We can often service the car at work."
  },

  internalLinks: [
    { label: "General car service while you're at work", href: "/services/general-service-melbourne", type: "service" },
    { label: "Logbook servicing that keeps your warranty", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Wiper blade replacement", href: "/services/wiper-blade-replacement-melbourne", type: "service" },
    { label: "Mobile mechanics in apartment car parks: the rules", href: "/blogs/mobile-mechanic-apartment-car-park-driveway-rules", type: "blog" },
    { label: "Hoppers Crossing mobile mechanic", href: "/locations/hoppers-crossing", type: "location" }
  ],

  externalLinks: [
    { label: "Consumer Affairs Victoria: car services and repairs", href: "https://www.consumer.vic.gov.au/consumers-and-businesses/cars/maintenance-and-repairs/services-and-repairs" }
  ],

  faq: [
    {
      question: "Is there a mobile mechanic in Williams Landing?",
      answer: "Yes. We come to homes, townhouses and workplaces across Williams Landing, 7 days a week from 7am to 9pm."
    },
    {
      question: "How much is a car service in Williams Landing?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the price for your car before we start."
    },
    {
      question: "Can you service my car in an apartment car park?",
      answer: "Often, but check your building's rules first. Battery replacements and small jobs are usually fine. A full service needs a level spot with room to work safely."
    },
    {
      question: "Do I need to be home?",
      answer: "No, as long as the car is accessible and the keys are arranged. We'll message you when it's finished."
    },
    {
      question: "Can you repair my car near Williams Landing station?",
      answer: "For jump starts and batteries, often yes, if the car is parked safely. For bigger jobs, it's usually easier at home or at work."
    },
    {
      question: "Can you come to Wyndham Waters?",
      answer: "Yes. All of Williams Landing, including the Wyndham Waters estate along Sayers Road, is in our area."
    },
    {
      question: "Do you work weekends?",
      answer: "Yes. We work 7 days a week, from 7am to 9pm."
    },
    {
      question: "Can you jump start my car at home?",
      answer: "Yes. A jump start starts from $70. We then test whether the battery holds charge or needs replacing."
    },
    {
      question: "Do you service cars in Laverton North workplaces?",
      answer: "Yes, if your employer is happy with it and there's a safe, level spot in the car park."
    }
  ],

  cta: {
    heading: "Book a Williams Landing Mobile Mechanic",
    description: "Catch the train; we'll handle the car. Call 0406 396 397 or book online.",
    buttonText: "Book My Service",
    phone: "0406 396 397"
  }
},
{
  slug: "truganina",
  value: "TRUGANINA",

  name: "Truganina",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Truganina | Car Service at Home 7 Days",
    metaDescription:
      "Mobile mechanic in Truganina who comes to your home or work. Car service from $149, logbook from $179, batteries from $110. 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Truganina Who Comes to You",
    description:
      "Need a mechanic in Truganina but can't lose a day without the car? We come to you. Mechanic Near You is a mobile mechanic from nearby Wyndham Vale. We do car services, logbook services, batteries, brakes and warning light checks in your driveway or work car park, 7 days a week from 7am to 9pm. Car services start from $149 and logbook services from $179, and you get the price before we start."
  },

  introduction: [
    "Truganina is full of young families and busy workers. Lots of homes are new, lots of people work long shifts in the big warehouses around Dohertys Road and Boundary Road, and nearly everyone needs the car every single day.",
    "So when the car needs a service, or won't start on a cold morning, it can feel like your whole week falls apart. That's why we bring the workshop to your street instead. You keep your day. We fix the car."
  ],

  whyChooseWorkshop: {
    heading: "Why Truganina Drivers Choose a Mechanic Who Comes to Them",
    paragraphs: [
      "There is no train station in Truganina, so most families can't just drop the car off and catch a train to work. A mobile mechanic saves you that trip.",
      "Shift workers can book us for early mornings, evenings or weekends. We work 7 days, from 7am to 9pm.",
      "You talk to the mechanic who does the job. We tell you what's wrong in plain words, show you worn parts, and give you the price before we start.",
      "We're honest about what we can't do. Wheel alignments, tyre fitting and clutches need a workshop, and we'll tell you straight away if your car needs one."
    ]
  },

  pricingTable: {
    heading: "Car Service Truganina: Our Starting Prices",
    intro: "These are the jobs Truganina drivers book most. The final price depends on your car and parts, and we always confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes" }
    ],
    footer: "Not sure what your car needs? Tell us what you hear, see or smell, and we'll point you to the right job."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Truganina",
    intro: "New estates, long shifts and lots of stop-start driving give us a familiar list:",
    items: [
      "Flat batteries after night shifts, when the car sat in the cold all day or night",
      "Tyre punctures from screws and building rubbish on new estate roads",
      "Brake wear from stop-start trips on Leakes Road, Dohertys Road and Boundary Road",
      "First logbook services on cars bought new, where owners think they must go back to the dealer (you don't)",
      "Warning lights that need a proper scan instead of a guess",
      "Utes and vans used for work that are overdue for a service"
    ],
    footer: "A small fix now is always cheaper than a tow truck later."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Truganina",
    intro: "Our van carries scan tools and common parts, so most jobs are done in one visit:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, brake pads, rotors and calipers",
      "Tyre puncture repair",
      "Diagnostic scans for warning lights",
      "Spark plug and ignition coil replacement",
      "Pre-purchase inspections"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Truganina",
    intro: "We work across all of Truganina, from the newer estates near Leakes Road to the streets near Williams Landing. We also cover:",
    areas: ["Tarneit", "Williams Landing", "Laverton", "Hoppers Crossing", "Deer Park", "Point Cook", "Derrimut"],
    footer: "If your estate is brand new and your street isn't on the map yet, send us the address and we'll confirm it."
  },

  internalLinks: [
    { label: "General car service at your home", href: "/services/general-service-melbourne", type: "service" },
    { label: "Logbook service that keeps your warranty", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Car battery replacement", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Mobile mechanic in Tarneit", href: "/locations/tarneit", type: "location" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Is there a mobile mechanic near me in Truganina?",
      answer: "Yes. We're based in nearby Wyndham Vale and work at homes and workplaces across Truganina, 7 days a week from 7am to 9pm."
    },
    {
      question: "How much does a car service cost in Truganina?",
      answer: "A general car service starts from $149 and a logbook service from $179. The final price depends on your car, and we confirm it before we start."
    },
    {
      question: "Can you service my car at work in Truganina?",
      answer: "Yes, if your workplace is happy for us to use the car park and there's a flat, safe spot. Many shift workers book us while they're on the job."
    },
    {
      question: "My car won't start. Can you come today?",
      answer: "Often, yes. Call us and tell us what happens when you turn the key. A jump start starts from $70, and we test the battery so you know if it needs replacing."
    }
  ],

  cta: {
    heading: "Book a Truganina Mechanic Who Comes to You",
    description: "Tell us your car, your street and what's going on. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},

{
  slug: "laverton",
  value: "LAVERTON",

  name: "Laverton",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Laverton | Car Service at Your Door",
    metaDescription:
      "Mobile mechanic in Laverton who comes to your home or work. Car service from $149, logbook from $179, brakes and batteries. 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Laverton, at Your Home or Work",
    description:
      "Car playing up in Laverton? You don't need to find a workshop and wait around. Mechanic Near You comes to your home, your work or the station car park. We do car services, logbook services, batteries, brakes and warning light checks 7 days a week, from 7am to 9pm. Car services start from $149, logbook services from $179, and you always get the price first."
  },

  introduction: [
    "Laverton has a bit of everything: older family homes, new units, busy workplaces in Laverton North and the RAAF Williams base, and quick access to the Princes Freeway and the Western Ring Road.",
    "Many cars here are a few years old and work hard every day. When something goes wrong, you just want someone honest to look at it, tell you what it really needs, and fix it without a fuss. That's what we do, right where your car is parked."
  ],

  whyChooseWorkshop: {
    heading: "Why Laverton Drivers Book a Mobile Mechanic",
    paragraphs: [
      "You don't lose half a day. We come to you, so you can keep working, look after the kids, or catch the train from Laverton Station.",
      "You see what we see. We show you worn parts and explain them in plain words.",
      "No surprise bill. We give you the price before we start, and we ask before doing anything extra.",
      "We're honest about limits. Wheel alignments, tyre fitting and clutches need a workshop, and we'll tell you if that's what your car needs."
    ]
  },

  pricingTable: {
    heading: "Car Service Laverton: Our Starting Prices",
    intro: "These are some of our most common jobs in Laverton. We confirm the final price for your car before we start.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Oil change", priceFrom: "$119", usualTime: "About 1 hour" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Pre-purchase car inspection", priceFrom: "$199", usualTime: "About 2 hours" }
    ],
    footer: "Older car? A general service and brake check once a year keeps small problems small."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Laverton",
    intro: "Freeway driving, work vans and cars with plenty of kilometres give us jobs like these:",
    items: [
      "Squealing or grinding brakes on cars that do lots of freeway and stop-start driving",
      "Batteries that die after sitting in the station car park all day in winter",
      "Oil leaks and burning oil smells on older engines",
      "Misfires and rough idle from worn spark plugs or ignition coils",
      "Work utes and vans from Laverton North that are overdue for a service",
      "Used cars that need a check before you buy"
    ],
    footer: "If a warning light comes on, book a scan early. It's usually a cheaper fix the sooner it's found."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Laverton",
    intro: "Most jobs are finished in one visit, in your driveway or car park:",
    items: [
      "General car service and logbook service",
      "Oil change",
      "Brake inspection, pads, rotors and calipers",
      "Battery testing, replacement and jump starts",
      "Spark plug and ignition coil replacement",
      "Rocker cover gasket replacement for oil leaks",
      "Pre-purchase inspections"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Laverton",
    intro: "We work across Laverton and the streets around Laverton Station. We also cover:",
    areas: ["Williams Landing", "Point Cook", "Altona", "Altona North", "Truganina", "Hoppers Crossing", "Derrimut"],
    footer: "Not sure if we cover your street? Call us and ask."
  },

  internalLinks: [
    { label: "General car service at your home", href: "/services/general-service-melbourne", type: "service" },
    { label: "Brake inspection", href: "/services/brake-inspection-melbourne", type: "service" },
    { label: "Spark plug replacement", href: "/services/spark-plug-replacement-melbourne", type: "service" },
    { label: "Mobile mechanic in Point Cook", href: "/locations/point-cook", type: "location" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Is there a mobile mechanic in Laverton?",
      answer: "Yes. We come to homes and workplaces across Laverton, 7 days a week from 7am to 9pm."
    },
    {
      question: "How much is a car service in Laverton?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price for your car before we start."
    },
    {
      question: "Can you fix my car in the Laverton Station car park?",
      answer: "For quick jobs like a jump start, battery or puncture repair, usually yes, if there's a safe spot to work. For a full service, home or work is better."
    },
    {
      question: "Do you service work utes and vans in Laverton North?",
      answer: "Yes. We service utes and vans at workplaces, as long as your employer is happy and there's a flat, safe spot."
    }
  ],

  cta: {
    heading: "Book a Laverton Mobile Mechanic",
    description: "Tell us about your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},

{
  slug: "rockbank",
  value: "ROCKBANK",

  name: "Rockbank",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Rockbank | Aintree & Fraser Rise",
    metaDescription:
      "Mobile mechanic for Rockbank, Aintree, Fraser Rise and Bonnie Brook. Car service from $149, logbook from $179, batteries from $110. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Rockbank, Aintree and Fraser Rise",
    description:
      "Living in one of Rockbank's new estates and still looking for a mechanic? We come to you. Mechanic Near You services and repairs cars in your driveway across Rockbank, Aintree, Fraser Rise, Bonnie Brook and Thornhill Park, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and you always know the price before we start."
  },

  introduction: [
    "Rockbank and the new suburbs around it have grown very fast. New streets, new houses, new families, and often no local mechanic close by yet.",
    "When your car needs a service, the last thing you want is a long drive to a workshop and a long wait. So we bring the mechanic to your front door. You stay home with the family, and your car gets looked after properly."
  ],

  whyChooseWorkshop: {
    heading: "Why Families in Rockbank Use a Mobile Mechanic",
    paragraphs: [
      "There aren't many workshops close by yet, so a mobile mechanic saves you the drive.",
      "We do the job in your driveway while you get on with your day.",
      "You get the price first, and we ask before doing anything extra.",
      "If your car needs something we can't do on site, like a wheel alignment or a clutch, we'll tell you honestly."
    ]
  },

  pricingTable: {
    heading: "Car Service Rockbank: Our Starting Prices",
    intro: "These are the jobs families in Rockbank and nearby estates book most. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes" },
      { service: "Pre-purchase car inspection", priceFrom: "$199", usualTime: "About 2 hours" }
    ],
    footer: "Bought your car new? You can keep your warranty with a logbook service at home. You don't have to go back to the dealer."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Rockbank",
    intro: "New estates and long drives on the Western Freeway mean we often see:",
    items: [
      "Tyre punctures from nails and screws on roads near building sites",
      "First logbook services on cars bought new",
      "Flat batteries on second cars that only do short trips",
      "Brake wear and noise from freeway and stop-start driving",
      "Diesel utes that are hard to start on cold mornings",
      "Warning lights that need a proper scan"
    ],
    footer: "A quick check today can stop a breakdown on the freeway tomorrow."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Rockbank",
    intro: "Our van carries the tools and common parts, so most jobs are finished in one visit:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Tyre puncture repair",
      "Brake inspection, pads and rotors",
      "Glow plug replacement for diesel utes",
      "Diagnostic scans for warning lights",
      "Pre-purchase inspections"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Rockbank",
    intro: "We cover Rockbank and the new suburbs around it, including Aintree, Fraser Rise, Bonnie Brook, Thornhill Park and Deanside. We also cover:",
    areas: ["Melton", "Thornhill Park", "Cobblebank", "Caroline Springs", "Deer Park", "Truganina", "Aintree", "Fraser Rise"],
    footer: "If your street is so new it isn't on the map yet, send us the address and we'll confirm it."
  },

  internalLinks: [
    { label: "Logbook service at home", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Tyre puncture repair", href: "/services/tyre-puncture-repair-melbourne", type: "service" },
    { label: "Glow plug replacement for diesels", href: "/services/glow-plug-replacement-melbourne", type: "service" },
    { label: "Mobile mechanic in Melton", href: "/locations/melton", type: "location" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you cover Aintree, Fraser Rise and Bonnie Brook?",
      answer: "Yes. We cover Rockbank and the new suburbs around it, including Aintree, Fraser Rise, Bonnie Brook, Thornhill Park and Deanside."
    },
    {
      question: "How much does a car service cost in Rockbank?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price for your car before we start."
    },
    {
      question: "Can I keep my new-car warranty with a mobile mechanic?",
      answer: "Yes. As long as the service follows your car maker's schedule with the right parts and oil, your warranty stays safe. We follow the schedule and stamp your logbook."
    },
    {
      question: "Do you work on weekends?",
      answer: "Yes. We work 7 days a week, from 7am to 9pm, including public holidays."
    }
  ],

  cta: {
    heading: "Book a Rockbank Mechanic Who Comes to You",
    description: "Tell us your car and your street. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},

{
  slug: "mambourin",
  value: "MAMBOURIN",

  name: "Mambourin",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Mambourin | Next Door in Wyndham Vale",
    metaDescription:
      "Mobile mechanic for Mambourin, based right next door in Wyndham Vale. Car service from $149, logbook from $179, batteries from $110. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Mambourin, Just Around the Corner",
    description:
      "We're based in Wyndham Vale, right next to Mambourin, so we're often only minutes away. Mechanic Near You does car services, logbook services, batteries, brakes and warning light checks in your driveway, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and you get the price before we start."
  },

  introduction: [
    "Mambourin is one of the newest suburbs in Wyndham. New streets, new homes, and lots of young families who are still finding their local tradies, doctor and mechanic.",
    "Good news: your mechanic can live just down the road. Because our base is next door, we can often come the same day, fix the car while you're home, and be gone before the school pick-up."
  ],

  whyChooseWorkshop: {
    heading: "Why Mambourin Families Book a Mechanic Who Comes to Them",
    paragraphs: [
      "No drive to a workshop and no waiting room. We fix the car in your driveway.",
      "We're close by, so same-day visits are often possible.",
      "You get the price before we start, and we ask before doing anything extra.",
      "We tell you straight if a job needs a workshop, like a wheel alignment or a clutch."
    ]
  },

  pricingTable: {
    heading: "Car Service Mambourin: Our Starting Prices",
    intro: "These are the jobs families in Mambourin book most. The final price depends on your car, and we always confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" }
    ],
    footer: "Bought your car new? A logbook service at home keeps your warranty safe. You don't have to go back to the dealer."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Mambourin",
    intro: "New estates and busy family life mean we often see:",
    items: [
      "Tyre punctures from nails and screws near building sites",
      "First logbook services on cars bought new",
      "Flat batteries on second cars that sit for days",
      "Warning lights on newer cars that need a proper scan",
      "Brake noise from stop-start school and shopping trips"
    ],
    footer: "Small problems are cheaper to fix early, so call us when something feels or sounds different."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Mambourin",
    intro: "Most jobs are done in one visit, in your driveway:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Tyre puncture repair",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Pre-purchase inspections"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Mambourin",
    intro: "We cover every street in Mambourin, including the newest ones. We also cover:",
    areas: ["Wyndham Vale", "Manor Lakes", "Werribee", "Tarneit", "Eynesbury", "Melton"],
    footer: "If your street is too new for the map, send us the address and we'll find you."
  },

  internalLinks: [
    { label: "Mobile mechanic in Wyndham Vale", href: "/locations/wyndham-vale", type: "location" },
    { label: "Logbook service at home", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Tyre puncture repair", href: "/services/tyre-puncture-repair-melbourne", type: "service" },
    { label: "Car battery replacement", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Is there a mobile mechanic near me in Mambourin?",
      answer: "Yes. We're based in Wyndham Vale, right next to Mambourin, and work 7 days a week from 7am to 9pm."
    },
    {
      question: "Can you come the same day?",
      answer: "Often, yes, because we're so close. Call us in the morning and we'll tell you the earliest time we can get to you."
    },
    {
      question: "How much does a car service cost in Mambourin?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    }
  ],

  cta: {
    heading: "Book a Mambourin Mechanic Who Lives Nearby",
    description: "Tell us your car and what's going on. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},

{
  slug: "werribee-south",
  value: "WERRIBEE SOUTH",

  name: "Werribee South",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Werribee South | We Come to You",
    metaDescription:
      "Mobile mechanic in Werribee South for homes, farms and the foreshore. Car service from $149, logbook from $179, batteries from $110. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Werribee South",
    description:
      "In Werribee South, the nearest workshop can feel a long way off. We come to you instead, at home, on the farm or near the foreshore. Mechanic Near You does car services, logbook services, batteries, brakes and breakdown help 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and you get the price first."
  },

  introduction: [
    "Werribee South is a quiet, open part of Wyndham, with market gardens, the beach and boat ramp, and the Werribee Park area. Lots of people here rely on a car or ute every day, and some rely on a few.",
    "When one breaks down, you don't want to tow it into town and wait. We bring the tools to you and fix it where it's parked."
  ],

  whyChooseWorkshop: {
    heading: "Why Werribee South Drivers Use a Mobile Mechanic",
    paragraphs: [
      "No tow into town for small jobs. We fix it where it sits.",
      "Farm utes and work cars can be serviced on site, so you lose less time.",
      "You get the price before we start, and we ask before doing anything extra.",
      "If the car needs a workshop, we'll tell you honestly."
    ]
  },

  pricingTable: {
    heading: "Car Service Werribee South: Our Starting Prices",
    intro: "Common jobs in Werribee South. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Oil change", priceFrom: "$119", usualTime: "About 1 hour" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" }
    ],
    footer: "Got a few vehicles? We can service more than one in the same visit."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Werribee South",
    intro: "Salty air, dusty roads and hard-working utes mean we often see:",
    items: [
      "Corroded battery terminals and flat batteries",
      "Utes and work cars overdue for a service",
      "Brake wear and noise on vehicles that carry loads",
      "Dirty air filters from dusty farm roads",
      "Cars that won't start after sitting for a while"
    ],
    footer: "Living near the water? A quick battery and terminal check once a year can save a no-start morning."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Werribee South",
    intro: "Most jobs are done in one visit, wherever the car is parked:",
    items: [
      "General car service and logbook service",
      "Oil change",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Air and cabin filter replacement",
      "Glow plug replacement for diesel utes"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Werribee South",
    intro: "We cover all of Werribee South, from the farms to the foreshore. We also cover:",
    areas: ["Werribee", "Point Cook", "Hoppers Crossing", "Wyndham Vale", "Little River", "Manor Lakes"],
    footer: "Out on a farm road? Send us a pin or directions and we'll find you."
  },

  internalLinks: [
    { label: "Mobile mechanic in Werribee", href: "/locations/werribee", type: "location" },
    { label: "Car battery replacement", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Oil change at home", href: "/services/oil-change-service-melbourne", type: "service" },
    { label: "Glow plug replacement for diesels", href: "/services/glow-plug-replacement-melbourne", type: "service" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you come out to farms in Werribee South?",
      answer: "Yes. We service and repair cars, utes and vans at homes and farms across Werribee South, as long as there's a safe, level spot to work."
    },
    {
      question: "How much does a car service cost in Werribee South?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "My car won't start at the beach car park. Can you help?",
      answer: "Yes. A jump start starts from $70, and we test the battery so you know if it needs replacing. Call 0406 396 397 and tell us where you are."
    }
  ],

  cta: {
    heading: "Book a Werribee South Mechanic Who Comes to You",
    description: "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},

{
  slug: "altona-meadows",
  value: "ALTONA MEADOWS",

  name: "Altona Meadows",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Altona Meadows | Car Service at Home",
    metaDescription:
      "Mobile mechanic in Altona Meadows who comes to your home or work. Car service from $149, logbook from $179, brakes and batteries. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Altona Meadows",
    description:
      "Need your car fixed in Altona Meadows without losing your day? We come to you. Mechanic Near You does car services, logbook services, batteries, brakes and warning light checks at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and you get the price before we start."
  },

  introduction: [
    "Altona Meadows is a settled, family suburb between Point Cook and Laverton. Many cars here have done plenty of kilometres on the freeway and the school run.",
    "Older cars need a bit more care, and that's fine. We tell you what really needs doing now, what can wait, and what doesn't need doing at all, so you can plan your money."
  ],

  whyChooseWorkshop: {
    heading: "Why Altona Meadows Drivers Book a Mobile Mechanic",
    paragraphs: [
      "No drop-off and pick-up. We fix the car where it's parked.",
      "Honest advice on older cars, in plain words.",
      "The price comes first, and we ask before doing anything extra.",
      "If a job needs a workshop, we'll say so."
    ]
  },

  pricingTable: {
    heading: "Car Service Altona Meadows: Our Starting Prices",
    intro: "Common jobs in Altona Meadows. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Oil change", priceFrom: "$119", usualTime: "About 1 hour" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Spark plug replacement", priceFrom: "$189", usualTime: "About 1 hour" }
    ],
    footer: "Older car running rough? Worn spark plugs are a common and cheap fix."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Altona Meadows",
    intro: "Older cars and lots of freeway driving mean we often see:",
    items: [
      "Squealing or grinding brakes",
      "Rough idle and misfires from worn spark plugs or coils",
      "Oil leaks and burning oil smells",
      "Flat batteries in winter",
      "Clunks over bumps from worn suspension parts"
    ],
    footer: "Hear a new noise? It's usually cheaper to check it early."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Altona Meadows",
    intro: "Most jobs are done in one visit, at your home or work:",
    items: [
      "General car service and logbook service",
      "Brake inspection, pads, rotors and calipers",
      "Spark plug and ignition coil replacement",
      "Rocker cover gasket replacement for oil leaks",
      "Shock absorber and control arm replacement",
      "Battery testing, replacement and jump starts"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Altona Meadows",
    intro: "We cover all of Altona Meadows. We also cover:",
    areas: ["Point Cook", "Laverton", "Altona", "Williams Landing", "Altona North", "Truganina", "Seabrook", "Sanctuary Lakes"],
    footer: "Not sure if we reach your street? Call us and ask."
  },

  internalLinks: [
    { label: "Brake inspection", href: "/services/brake-inspection-melbourne", type: "service" },
    { label: "Spark plug replacement", href: "/services/spark-plug-replacement-melbourne", type: "service" },
    { label: "Shock absorber replacement", href: "/services/shock-absorber-replacement-melbourne", type: "service" },
    { label: "Mobile mechanic in Point Cook", href: "/locations/point-cook", type: "location" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Is there a mobile mechanic in Altona Meadows?",
      answer: "Yes. We come to homes and workplaces across Altona Meadows, 7 days a week from 7am to 9pm."
    },
    {
      question: "How much is a car service in Altona Meadows?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "Is my older car worth fixing?",
      answer: "Often, yes. We'll tell you honestly what it needs and roughly what it will cost, so you can decide if it's worth it."
    }
  ],

  cta: {
    heading: "Book an Altona Meadows Mobile Mechanic",
    description: "Tell us your car and what's going on. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},

{
  slug: "norlane",
  value: "NORLANE",

  name: "Norlane",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Norlane | Car Service at Your Home",
    metaDescription:
      "Mobile mechanic in Norlane and North Geelong areas. Car service from $149, logbook from $179, batteries from $110, at your home or work. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Norlane, at Your Home or Work",
    description:
      "Car trouble in Norlane? We bring the mechanic to you. Mechanic Near You services and repairs cars at homes and workplaces across Norlane and Geelong's northern suburbs, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and you get the price before we start."
  },

  introduction: [
    "Norlane sits in Geelong's north, close to Corio, the freeway and lots of local workplaces. Plenty of people here need their car every single day to get to work.",
    "When the car stops, the money stops too. That's why we try to fix it fast, at a fair price, right where it's parked."
  ],

  whyChooseWorkshop: {
    heading: "Why Norlane Drivers Book a Mobile Mechanic",
    paragraphs: [
      "No need to find a lift to a workshop. We come to your home or work.",
      "Fair, upfront prices. You know the cost before we start.",
      "We tell you what's urgent and what can wait, so you can plan your money.",
      "If the car needs a workshop, we'll say so straight away."
    ]
  },

  pricingTable: {
    heading: "Car Service Norlane: Our Starting Prices",
    intro: "Common jobs in Norlane. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes" }
    ],
    footer: "For Geelong suburbs, call first so we can confirm a time that suits you."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Norlane",
    intro: "Daily work trips and older cars mean we often see:",
    items: [
      "Cars that won't start on cold mornings",
      "Squealing or grinding brakes",
      "Overdue services and old engine oil",
      "Warning lights that need a proper scan",
      "Overheating from coolant leaks or a stuck thermostat"
    ],
    footer: "Engine running hot? Stop driving and call us, because overheating can cause expensive damage."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Norlane",
    intro: "Most jobs are done in one visit, at your home or work:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Thermostat and cooling system repairs",
      "Diagnostic scans for warning lights",
      "Tyre puncture repair"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Norlane",
    intro: "We cover all of Norlane. We also cover:",
    areas: ["Corio", "Geelong", "Lara", "Little River"],
    footer: "Not sure if we reach your street? Call us and ask."
  },

  internalLinks: [
    { label: "Mobile mechanic in Geelong", href: "/locations/geelong", type: "location" },
    { label: "Mobile mechanic in Corio", href: "/locations/corio", type: "location" },
    { label: "Thermostat replacement", href: "/services/thermostat-replacement-melbourne", type: "service" },
    { label: "Jump start and battery help", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you come to Norlane?",
      answer: "Yes. We service and repair cars at homes and workplaces in Norlane, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      question: "How much does a car service cost in Norlane?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "Can you fix my car at work?",
      answer: "Yes, if your workplace is happy for us to use the car park and there's a flat, safe spot."
    }
  ],

  cta: {
    heading: "Book a Norlane Mobile Mechanic",
    description: "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},

{
  slug: "sanctuary-lakes",
  value: "SANCTUARY_LAKES",

  name: "Sanctuary Lakes",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Sanctuary Lakes | Car Service at Home",
    metaDescription:
      "Mobile mechanic in Sanctuary Lakes. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Sanctuary Lakes, at Your Driveway",
    description:
      "Mechanic Near You services and repairs cars in Sanctuary Lakes, right where they're parked. We come to your home or work 7 days a week, 7am to 9pm. Car services start from $149, logbook services from $179, and you get the price before we start."
  },

  introduction: [
    "Sanctuary Lakes is a quiet lakeside part of Point Cook, but getting to a workshop still means traffic, drop-offs and waiting around.",
    "We skip all that. Our mobile mechanic comes to your driveway, does the job, explains what we found and stamps your logbook."
  ],

  whyChooseWorkshop: {
    heading: "Why Sanctuary Lakes Drivers Book a Mobile Mechanic",
    paragraphs: [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },

  pricingTable: {
    heading: "Car Service Sanctuary Lakes: Our Starting Prices",
    intro: "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour", href: "/services/general-service-melbourne" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours", href: "/services/mobile-logbook-service-melbourne" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes", href: "/services/tyre-puncture-repair-melbourne" }
    ],
    footer: "Parts are quoted before we start. Nothing extra is done without your OK."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Sanctuary Lakes",
    intro: "Around Sanctuary Lakes (Point Cook area), we often see:",
    items: ["Batteries going flat after the car sits for a few days", "Brake squeal from short local trips", "Logbook services due on newer cars and SUVs", "Warning lights that need a scan", "Tyre punctures and slow leaks"],
    footer: "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Sanctuary Lakes",
    intro: "Most jobs are done in one visit, at your home or work:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Sanctuary Lakes",
    intro: "We cover all of Sanctuary Lakes. We also cover:",
    areas: ["Point Cook", "Seabrook", "Altona Meadows", "Laverton", "Williams Landing", "Werribee"],
    footer: "Not sure if we reach your street? Call us and ask."
  },

  internalLinks: [
    { label: "Mobile mechanic in Point Cook", href: "/locations/point-cook", type: "location" },
    { label: "Mobile mechanic in Altona Meadows", href: "/locations/altona-meadows", type: "location" },
    { label: "Mobile logbook service", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Brake inspection", href: "/services/brake-inspection-melbourne", type: "service" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you come to Sanctuary Lakes?",
      answer: "Yes. We service and repair cars at homes and workplaces in Sanctuary Lakes, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      question: "How much does a car service cost in Sanctuary Lakes?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "Can you service my car without me being home?",
      answer: "Yes, in many cases. If the car is parked somewhere safe and you can leave the keys, we can do the service and send you an update when it's done."
    }
  ],

  cta: {
    heading: "Book a Sanctuary Lakes Mobile Mechanic",
    description: "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},
{
  slug: "seabrook",
  value: "SEABROOK",

  name: "Seabrook",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Seabrook | Car Service & Repairs at Home",
    metaDescription:
      "Mobile mechanic in Seabrook. Car service from $149, logbook from $179, jump starts from $70, at your home or work 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Seabrook Who Comes to You",
    description:
      "Car trouble in Seabrook? Mechanic Near You brings the mechanic to your home or workplace, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted before we start."
  },

  introduction: [
    "Seabrook sits between Point Cook, Altona Meadows and Laverton. Lots of locals commute every day, so a car off the road is a real headache.",
    "We service and fix cars at your place, so you don't lose half a day sitting in a workshop waiting room."
  ],

  whyChooseWorkshop: {
    heading: "Why Seabrook Drivers Book a Mobile Mechanic",
    paragraphs: [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },

  pricingTable: {
    heading: "Car Service Seabrook: Our Starting Prices",
    intro: "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour", href: "/services/general-service-melbourne" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours", href: "/services/mobile-logbook-service-melbourne" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes", href: "/services/tyre-puncture-repair-melbourne" }
    ],
    footer: "Parts are quoted before we start. Nothing extra is done without your OK."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Seabrook",
    intro: "Around Seabrook (Point Cook and Altona Meadows area), we often see:",
    items: ["Cars that won't start in the morning", "Overdue services and old engine oil", "Brake pads worn from stop-start commuting", "Dashboard warning lights", "Aircon not cold enough in summer"],
    footer: "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Seabrook",
    intro: "Most jobs are done in one visit, at your home or work:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Seabrook",
    intro: "We cover all of Seabrook. We also cover:",
    areas: ["Point Cook", "Altona Meadows", "Laverton", "Sanctuary Lakes", "Williams Landing", "Altona"],
    footer: "Not sure if we reach your street? Call us and ask."
  },

  internalLinks: [
    { label: "Mobile mechanic in Point Cook", href: "/locations/point-cook", type: "location" },
    { label: "Mobile mechanic in Laverton", href: "/locations/laverton", type: "location" },
    { label: "Jump start and battery help", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "General car service", href: "/services/general-service-melbourne", type: "service" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you come to Seabrook?",
      answer: "Yes. We service and repair cars at homes and workplaces in Seabrook, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      question: "How much does a car service cost in Seabrook?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "Do you charge extra to come to Seabrook?",
      answer: "Seabrook is inside our normal area. We tell you the full price on the phone before we come, so there are no surprises."
    }
  ],

  cta: {
    heading: "Book a Seabrook Mobile Mechanic",
    description: "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},
{
  slug: "derrimut",
  value: "DERRIMUT",

  name: "Derrimut",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Derrimut | Car & Ute Service at Home or Work",
    metaDescription:
      "Mobile mechanic in Derrimut for homes and workplaces. Car service from $149, logbook from $179, utes and vans too, 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Derrimut, at Home or at Work",
    description:
      "Mechanic Near You services cars, utes and vans across Derrimut, at your home or in the work car park. We work 7 days, 7am to 9pm. Car services start from $149, logbook services from $179, and we confirm the price before we start."
  },

  introduction: [
    "Derrimut is a mix of homes and busy workplaces. Many people here drive for work, and some drive utes and vans that need to stay on the road.",
    "We can service your car while you're at work, so you don't need to take a day off or find a lift."
  ],

  whyChooseWorkshop: {
    heading: "Why Derrimut Drivers Book a Mobile Mechanic",
    paragraphs: [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },

  pricingTable: {
    heading: "Car Service Derrimut: Our Starting Prices",
    intro: "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour", href: "/services/general-service-melbourne" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours", href: "/services/mobile-logbook-service-melbourne" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes", href: "/services/tyre-puncture-repair-melbourne" }
    ],
    footer: "Parts are quoted before we start. Nothing extra is done without your OK."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Derrimut",
    intro: "Around Derrimut (Brimbank, near Deer Park and Truganina), we often see:",
    items: ["Utes and vans overdue for a service", "Brakes worn from heavy loads", "Batteries dying on cold mornings", "Warning lights on diesels", "Coolant leaks and overheating"],
    footer: "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Derrimut",
    intro: "Most jobs are done in one visit, at your home or work:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Derrimut",
    intro: "We cover all of Derrimut. We also cover:",
    areas: ["Deer Park", "Truganina", "Caroline Springs", "Ravenhall", "Laverton", "Tarneit", "Sunshine West"],
    footer: "Not sure if we reach your street? Call us and ask."
  },

  internalLinks: [
    { label: "Mobile mechanic in Deer Park", href: "/locations/deer-park", type: "location" },
    { label: "Mobile mechanic in Truganina", href: "/locations/truganina", type: "location" },
    { label: "General car service", href: "/services/general-service-melbourne", type: "service" },
    { label: "Fleet and tradie servicing", href: "/blogs/fleet-servicing-tradies-small-businesses-melbourne-west", type: "blog" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you come to Derrimut?",
      answer: "Yes. We service and repair cars at homes and workplaces in Derrimut, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      question: "How much does a car service cost in Derrimut?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "Can you service work utes and vans?",
      answer: "Yes. We service utes and vans at your workplace or depot, as long as there's a safe, flat spot to work."
    }
  ],

  cta: {
    heading: "Book a Derrimut Mobile Mechanic",
    description: "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},
{
  slug: "melton-south",
  value: "MELTON_SOUTH",

  name: "Melton South",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Melton South | Car Service at Your Home",
    metaDescription:
      "Mobile mechanic in Melton South. Car service from $149, logbook from $179, batteries from $110, at your home 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Melton South, at Your Home",
    description:
      "Mechanic Near You services and repairs cars at homes across Melton South, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and you get the price before we start."
  },

  introduction: [
    "Melton South is growing fast, with lots of new homes and families. Getting to a workshop and back can take a big chunk of your day.",
    "We bring the workshop to you. Most services and common repairs are done in your driveway in one visit."
  ],

  whyChooseWorkshop: {
    heading: "Why Melton South Drivers Book a Mobile Mechanic",
    paragraphs: [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },

  pricingTable: {
    heading: "Car Service Melton South: Our Starting Prices",
    intro: "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour", href: "/services/general-service-melbourne" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours", href: "/services/mobile-logbook-service-melbourne" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes", href: "/services/tyre-puncture-repair-melbourne" }
    ],
    footer: "Parts are quoted before we start. Nothing extra is done without your OK."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Melton South",
    intro: "Around Melton South (south of Melton), we often see:",
    items: ["First logbook services on new cars", "Batteries failing in hot summers", "Brake noise and worn pads", "Warning lights that need a scan", "Punctures from new-estate building sites"],
    footer: "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Melton South",
    intro: "Most jobs are done in one visit, at your home or work:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Melton South",
    intro: "We cover all of Melton South. We also cover:",
    areas: ["Melton", "Strathtulloh", "Weir Views", "Cobblebank", "Eynesbury", "Rockbank", "Exford", "Kurunjang"],
    footer: "Not sure if we reach your street? Call us and ask."
  },

  internalLinks: [
    { label: "Mobile mechanic in Melton", href: "/locations/melton", type: "location" },
    { label: "Mobile mechanic in Eynesbury", href: "/locations/eynesbury", type: "location" },
    { label: "Mobile logbook service", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Tyre puncture repair", href: "/services/tyre-puncture-repair-melbourne", type: "service" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you come to Melton South?",
      answer: "Yes. We service and repair cars at homes and workplaces in Melton South, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      question: "How much does a car service cost in Melton South?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "Will a mobile logbook service keep my new car warranty?",
      answer: "Generally yes, as long as the service follows your logbook and uses parts that meet the specs. We stamp your logbook and give you an invoice."
    }
  ],

  cta: {
    heading: "Book a Melton South Mobile Mechanic",
    description: "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},
{
  slug: "aintree",
  value: "AINTREE",

  name: "Aintree",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Aintree | Car Service & Repairs at Home",
    metaDescription:
      "Mobile mechanic in Aintree. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Aintree Who Comes to You",
    description:
      "Car trouble in Aintree? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },

  introduction: [
    "Aintree is one of the newer estates in Melbourne's west. Plenty of families here have two cars and not much spare time.",
    "We come to your driveway, so you don't have to juggle lifts, drop-offs and pick-ups."
  ],

  whyChooseWorkshop: {
    heading: "Why Aintree Drivers Book a Mobile Mechanic",
    paragraphs: [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },

  pricingTable: {
    heading: "Car Service Aintree: Our Starting Prices",
    intro: "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour", href: "/services/general-service-melbourne" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours", href: "/services/mobile-logbook-service-melbourne" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes", href: "/services/tyre-puncture-repair-melbourne" }
    ],
    footer: "Parts are quoted before we start. Nothing extra is done without your OK."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Aintree",
    intro: "Around Aintree (Melbourne's west, near Rockbank and Caroline Springs), we often see:",
    items: ["First and second logbook services", "Flat batteries", "Brake squeal and worn pads", "Tyre punctures", "Warning lights"],
    footer: "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Aintree",
    intro: "Most jobs are done in one visit, at your home or work:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Aintree",
    intro: "We cover all of Aintree. We also cover:",
    areas: ["Rockbank", "Thornhill Park", "Caroline Springs", "Deer Park", "Melton", "Truganina", "Derrimut", "Kurunjang"],
    footer: "Not sure if we reach your street? Call us and ask."
  },

  internalLinks: [
    { label: "Mobile mechanic in Rockbank", href: "/locations/rockbank", type: "location" },
    { label: "Mobile mechanic in Caroline Springs", href: "/locations/caroline-springs", type: "location" },
    { label: "Mobile logbook service", href: "/services/mobile-logbook-service-melbourne", type: "service" },
    { label: "Engine battery replacement", href: "/services/engine-battery-replacement-melbourne", type: "service" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you come to Aintree?",
      answer: "Yes. We service and repair cars at homes and workplaces in Aintree, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      question: "How much does a car service cost in Aintree?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "How fast can you get to Aintree?",
      answer: "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],

  cta: {
    heading: "Book an Aintree Mobile Mechanic",
    description: "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},
{
  slug: "fraser-rise",
  value: "FRASER_RISE",

  name: "Fraser Rise",
  state: "Victoria",
  country: "Australia",

  seo: {
    metaTitle: "Mobile Mechanic Fraser Rise | Car Service at Your Home",
    metaDescription:
      "Mobile mechanic in Fraser Rise. Car service from $149, logbook from $179, jump starts from $70, at your home or work 7 days. Call 0406 396 397."
  },

  hero: {
    title: "Mobile Mechanic in Fraser Rise, at Your Driveway",
    description:
      "Mechanic Near You services and repairs cars in Fraser Rise at your home or workplace, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and you get the price before we start."
  },

  introduction: [
    "Fraser Rise is a newer area with lots of young families and long commutes. When the car needs a service, finding time is the hard part.",
    "We make it easy. Book a time, and we service the car in your driveway while you get on with your day."
  ],

  whyChooseWorkshop: {
    heading: "Why Fraser Rise Drivers Book a Mobile Mechanic",
    paragraphs: [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },

  pricingTable: {
    heading: "Car Service Fraser Rise: Our Starting Prices",
    intro: "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    items: [
      { service: "Car service (general)", priceFrom: "$149", usualTime: "About 1 hour", href: "/services/general-service-melbourne" },
      { service: "Logbook service", priceFrom: "$179", usualTime: "About 2 hours", href: "/services/mobile-logbook-service-melbourne" },
      { service: "Car battery replacement", priceFrom: "$110", usualTime: "About 30 minutes" },
      { service: "Jump start", priceFrom: "$70", usualTime: "About 30 minutes" },
      { service: "Brake inspection", priceFrom: "$69", usualTime: "30 to 45 minutes", href: "/services/brake-inspection-melbourne" },
      { service: "Tyre puncture repair", priceFrom: "$50", usualTime: "30 to 60 minutes", href: "/services/tyre-puncture-repair-melbourne" }
    ],
    footer: "Parts are quoted before we start. Nothing extra is done without your OK."
  },

  commonProblems: {
    heading: "Common Car Problems We See in Fraser Rise",
    intro: "Around Fraser Rise (Melbourne's north-west, near Plumpton and Taylors Hill), we often see:",
    items: ["Logbook services on newer cars", "Cars that won't start", "Brake noise", "Warning lights", "Aircon not cooling properly"],
    footer: "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },

  services: {
    heading: "Mobile Car Service and Repairs Across Fraser Rise",
    intro: "Most jobs are done in one visit, at your home or work:",
    items: [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    footer: "Every job is quoted before we start."
  },

  nearbyAreas: {
    heading: "Areas We Cover Around Fraser Rise",
    intro: "We cover all of Fraser Rise. We also cover:",
    areas: ["Caroline Springs", "Rockbank", "Deer Park", "Melton", "Aintree", "Truganina", "Taylors Hill"],
    footer: "Not sure if we reach your street? Call us and ask."
  },

  internalLinks: [
    { label: "Mobile mechanic in Caroline Springs", href: "/locations/caroline-springs", type: "location" },
    { label: "Mobile mechanic in Rockbank", href: "/locations/rockbank", type: "location" },
    { label: "General car service", href: "/services/general-service-melbourne", type: "service" },
    { label: "Jump start and battery help", href: "/services/jump-start-car-battery-service-melbourne", type: "service" },
    { label: "Book a mechanic online", href: "/book-service", type: "booking" }
  ],

  faq: [
    {
      question: "Do you come to Fraser Rise?",
      answer: "Yes. We service and repair cars at homes and workplaces in Fraser Rise, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      question: "How much does a car service cost in Fraser Rise?",
      answer: "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      question: "Do you cover Fraser Rise on weekends?",
      answer: "Yes. We work 7 days a week, 7am to 9pm, including weekends. Call first so we can lock in a time."
    }
  ],

  cta: {
    heading: "Book a Fraser Rise Mobile Mechanic",
    description: "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    buttonText: "Book My Mechanic",
    phone: "0406 396 397"
  }
},
{
  "slug": "taylors-hill",
  "value": "TAYLORS_HILL",
  "name": "Taylors Hill",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Taylors Hill | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Taylors Hill. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Taylors Hill Who Comes to You",
    "description": "Car trouble in Taylors Hill? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Taylors Hill is a busy family suburb, and most households run two cars. Fitting in a workshop drop-off between school runs and work is hard.",
    "We come to your driveway in Taylors Hill, service or fix the car, and you never have to leave home."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Taylors Hill Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Taylors Hill: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Taylors Hill",
    "intro": "Around Taylors Hill (Melbourne's north-west, between Caroline Springs and Hillside), we often see:",
    "items": [
      "Logbook services on family SUVs",
      "Flat batteries after short trips",
      "Brake pads and rotors",
      "Warning lights",
      "Tyre punctures"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Taylors Hill",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Taylors Hill",
    "intro": "We cover all of Taylors Hill. We also cover:",
    "areas": [
      "Caroline Springs",
      "Hillside",
      "Fraser Rise",
      "Deer Park",
      "Rockbank",
      "Melton"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Caroline Springs",
      "href": "/locations/caroline-springs",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Hillside",
      "href": "/locations/hillside",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Taylors Hill?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Taylors Hill, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Taylors Hill?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Taylors Hill?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Taylors Hill Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "hillside",
  "value": "HILLSIDE",
  "name": "Hillside",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Hillside | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Hillside. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Hillside Who Comes to You",
    "description": "Car trouble in Hillside? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Hillside drivers often commute long distances on the Western Freeway and Western Ring Road, so brakes, tyres and services come around quickly.",
    "We save you the trip. Book a time and we service the car at your home or work in Hillside."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Hillside Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Hillside: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Hillside",
    "intro": "Around Hillside (Melbourne's north-west, near Taylors Hill and Caroline Springs), we often see:",
    "items": [
      "Overdue services on commuter cars",
      "Worn brakes",
      "Batteries that won't hold charge",
      "Check engine lights",
      "Suspension clunks"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Hillside",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Hillside",
    "intro": "We cover all of Hillside. We also cover:",
    "areas": [
      "Taylors Hill",
      "Caroline Springs",
      "Fraser Rise",
      "Deer Park",
      "Derrimut",
      "Rockbank"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Taylors Hill",
      "href": "/locations/taylors-hill",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Deer Park",
      "href": "/locations/deer-park",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Hillside?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Hillside, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Hillside?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Hillside?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Hillside Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "kurunjang",
  "value": "KURUNJANG",
  "name": "Kurunjang",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Kurunjang | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Kurunjang. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Kurunjang Who Comes to You",
    "description": "Car trouble in Kurunjang? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Kurunjang sits on the north side of Melton, and the nearest workshops can mean a drive into town and a long wait.",
    "We come to you in Kurunjang, so your car gets serviced in the driveway while you get on with your day."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Kurunjang Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Kurunjang: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Kurunjang",
    "intro": "Around Kurunjang (the northern side of Melton), we often see:",
    "items": [
      "Car services and logbook services",
      "Flat batteries in hot weather",
      "Brake squeal",
      "Aircon not cooling",
      "Cars that won't start"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Kurunjang",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Kurunjang",
    "intro": "We cover all of Kurunjang. We also cover:",
    "areas": [
      "Melton",
      "Melton South",
      "Aintree",
      "Rockbank",
      "Caroline Springs",
      "Eynesbury"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Melton",
      "href": "/locations/melton",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Melton South",
      "href": "/locations/melton-south",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Kurunjang?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Kurunjang, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Kurunjang?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Kurunjang?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Kurunjang Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "sunshine-west",
  "value": "SUNSHINE_WEST",
  "name": "Sunshine West",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Sunshine West | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Sunshine West. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Sunshine West Who Comes to You",
    "description": "Car trouble in Sunshine West? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Sunshine West has plenty of tradies, workers and families who rely on their car every day. Losing it to a workshop for a day costs money.",
    "We service and repair cars at your home or work in Sunshine West, including on work sites and in car parks."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Sunshine West Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Sunshine West: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Sunshine West",
    "intro": "Around Sunshine West (Melbourne's west, near Derrimut, Deer Park and Altona North), we often see:",
    "items": [
      "Utes and work vans due for a service",
      "Brake pads and rotors",
      "Batteries and starters",
      "Warning lights and diagnostics",
      "Tyre punctures"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Sunshine West",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Sunshine West",
    "intro": "We cover all of Sunshine West. We also cover:",
    "areas": [
      "Derrimut",
      "Deer Park",
      "Altona North",
      "Laverton",
      "Truganina",
      "Altona"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Derrimut",
      "href": "/locations/derrimut",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Altona North",
      "href": "/locations/altona-north",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Sunshine West?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Sunshine West, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Sunshine West?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Sunshine West?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Sunshine West Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "cobblebank",
  "value": "COBBLEBANK",
  "name": "Cobblebank",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Cobblebank | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Cobblebank. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Cobblebank Who Comes to You",
    "description": "Car trouble in Cobblebank? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Cobblebank is one of the fastest-growing parts of the Melton corridor, with new estates around Cobblebank station and a lot of young families running two cars.",
    "Instead of losing a morning at a workshop, book a time and we service or fix the car in your Cobblebank driveway."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Cobblebank Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Cobblebank: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Cobblebank",
    "intro": "Around Cobblebank (east of Melton, near Cobblebank station), we often see:",
    "items": [
      "Logbook services on new cars still under warranty",
      "Flat batteries on cars that sit while one partner commutes by train",
      "Brake pads and rotors",
      "Warning lights",
      "Tyre punctures from estate building sites"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Cobblebank",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Cobblebank",
    "intro": "We cover all of Cobblebank. We also cover:",
    "areas": [
      "Melton",
      "Melton South",
      "Strathtulloh",
      "Kurunjang",
      "Rockbank",
      "Harkness"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Melton",
      "href": "/locations/melton",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Melton South",
      "href": "/locations/melton-south",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Cobblebank?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Cobblebank, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Cobblebank?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Cobblebank?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Cobblebank Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "strathtulloh",
  "value": "STRATHTULLOH",
  "name": "Strathtulloh",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Strathtulloh | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Strathtulloh. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Strathtulloh Who Comes to You",
    "description": "Car trouble in Strathtulloh? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Strathtulloh, home to the Atherstone estate, is full of new homes and newer cars, many still on their first logbook services.",
    "We come to your home in Strathtulloh and do the service to the logbook, so your new-car warranty stays intact."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Strathtulloh Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Strathtulloh: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Strathtulloh",
    "intro": "Around Strathtulloh (south-east of Melton, near Melton South), we often see:",
    "items": [
      "Logbook services on near-new cars",
      "Nails and screws in tyres from building sites",
      "Flat batteries",
      "Brake wear",
      "Dashboard warning lights"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Strathtulloh",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Strathtulloh",
    "intro": "We cover all of Strathtulloh. We also cover:",
    "areas": [
      "Melton South",
      "Cobblebank",
      "Weir Views",
      "Melton",
      "Rockbank",
      "Eynesbury"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Melton",
      "href": "/locations/melton",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Melton South",
      "href": "/locations/melton-south",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Strathtulloh?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Strathtulloh, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Strathtulloh?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Strathtulloh?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Strathtulloh Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "weir-views",
  "value": "WEIR_VIEWS",
  "name": "Weir Views",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Weir Views | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Weir Views. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Weir Views Who Comes to You",
    "description": "Car trouble in Weir Views? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Weir Views sits south of Melton near the Melton Reservoir. Many residents commute to Wyndham or the city, so their cars clock up kilometres quickly.",
    "We save you the trip to a workshop. We service and repair your car at home in Weir Views, 7 days a week."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Weir Views Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Weir Views: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Weir Views",
    "intro": "Around Weir Views (south of Melton, near the Melton Reservoir), we often see:",
    "items": [
      "Overdue services on commuter cars",
      "Worn brake pads",
      "Batteries that won't hold charge",
      "Check engine lights",
      "Tyre punctures"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Weir Views",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Weir Views",
    "intro": "We cover all of Weir Views. We also cover:",
    "areas": [
      "Melton South",
      "Strathtulloh",
      "Eynesbury",
      "Exford",
      "Melton",
      "Brookfield"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Melton",
      "href": "/locations/melton",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Melton South",
      "href": "/locations/melton-south",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Weir Views?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Weir Views, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Weir Views?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Weir Views?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Weir Views Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "thornhill-park",
  "value": "THORNHILL_PARK",
  "name": "Thornhill Park",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Thornhill Park | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Thornhill Park. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Thornhill Park Who Comes to You",
    "description": "Car trouble in Thornhill Park? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Thornhill Park is a new estate suburb near Rockbank, between Melton and Caroline Springs. Workshops are a drive away, and a car that won't start can't get there anyway.",
    "We come to you in Thornhill Park with the tools and common parts, and fix most problems on the spot."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Thornhill Park Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Thornhill Park: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Thornhill Park",
    "intro": "Around Thornhill Park (near Rockbank, between Melton and Caroline Springs), we often see:",
    "items": [
      "Cars that won't start",
      "Logbook services on newer cars",
      "Brake pads and rotors",
      "Warning lights",
      "Tyre punctures from new-estate roads"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Thornhill Park",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Thornhill Park",
    "intro": "We cover all of Thornhill Park. We also cover:",
    "areas": [
      "Rockbank",
      "Aintree",
      "Fraser Rise",
      "Cobblebank",
      "Caroline Springs",
      "Melton"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Melton",
      "href": "/locations/melton",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Melton South",
      "href": "/locations/melton-south",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Thornhill Park?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Thornhill Park, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Thornhill Park?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Thornhill Park?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Thornhill Park Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "brookfield",
  "value": "BROOKFIELD",
  "name": "Brookfield",
  "state": "Victoria",
  "country": "Australia",
  "seo": {
    "metaTitle": "Mobile Mechanic Brookfield | Car Service & Repairs at Home",
    "metaDescription": "Mobile mechanic in Brookfield. Car service from $149, logbook from $179, batteries and brakes at your home or work, 7 days. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Brookfield Who Comes to You",
    "description": "Car trouble in Brookfield? Mechanic Near You services and repairs cars at your home or work, 7 days a week from 7am to 9pm. Car services start from $149, logbook services from $179, and every job is quoted first."
  },
  "introduction": [
    "Brookfield is an established Melton suburb with a mix of older family cars and work utes, so we see everything from routine services to worn suspension and starter motors.",
    "We service and repair your car at home in Brookfield and give you an honest view on whether a bigger repair is worth it."
  ],
  "whyChooseWorkshop": {
    "heading": "Why Brookfield Drivers Book a Mobile Mechanic",
    "paragraphs": [
      "No drop-off and no waiting room. We come to your home or work.",
      "Upfront prices. You know the cost before we start.",
      "We explain what's urgent and what can wait, in plain English.",
      "If a job needs a workshop hoist, we tell you straight away."
    ]
  },
  "pricingTable": {
    "heading": "Car Service Brookfield: Our Starting Prices",
    "intro": "Common jobs we do at your place. The final price depends on your car, and we confirm it first.",
    "items": [
      {
        "service": "Car service (general)",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "30 to 45 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "Parts are quoted before we start. Nothing extra is done without your OK."
  },
  "commonProblems": {
    "heading": "Common Car Problems We See in Brookfield",
    "intro": "Around Brookfield (west of Melton town centre), we often see:",
    "items": [
      "Services on older, higher-km cars",
      "Worn brakes and suspension",
      "Starter motor and alternator faults",
      "Batteries",
      "Check engine lights"
    ],
    "footer": "Engine running hot or a red warning light? Pull over safely and call us before driving further."
  },
  "services": {
    "heading": "Mobile Car Service and Repairs Across Brookfield",
    "intro": "Most jobs are done in one visit, at your home or work:",
    "items": [
      "General car service and logbook service",
      "Battery testing, replacement and jump starts",
      "Brake inspection, pads and rotors",
      "Diagnostic scans for warning lights",
      "Starter motor and alternator replacement",
      "Tyre puncture repair"
    ],
    "footer": "Every job is quoted before we start."
  },
  "nearbyAreas": {
    "heading": "Areas We Cover Around Brookfield",
    "intro": "We cover all of Brookfield. We also cover:",
    "areas": [
      "Melton",
      "Melton West",
      "Kurunjang",
      "Harkness",
      "Weir Views",
      "Melton South"
    ],
    "footer": "Not sure if we reach your street? Call us and ask."
  },
  "internalLinks": [
    {
      "label": "Mobile mechanic in Melton",
      "href": "/locations/melton",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Melton South",
      "href": "/locations/melton-south",
      "type": "location"
    },
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Engine battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Book a mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Brookfield?",
      "answer": "Yes. We service and repair cars at homes and workplaces in Brookfield, 7 days a week from 7am to 9pm. Call first so we can confirm a time."
    },
    {
      "question": "How much does a car service cost in Brookfield?",
      "answer": "A general car service starts from $149 and a logbook service from $179. We confirm the final price before we start."
    },
    {
      "question": "How fast can you get to Brookfield?",
      "answer": "It depends on the day's bookings. Call us and we'll give you the earliest time we can come."
    }
  ],
  "cta": {
    "heading": "Book a Brookfield Mobile Mechanic",
    "description": "Tell us your car and where it's parked. You'll get a price on the phone and a mechanic at your door. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "harkness",
  "value": "HARKNESS",
  "name": "Harkness",
  "state": "Victoria",
  "country": "Australia",
  "title": "Mobile Mechanic Harkness | Car Servicing at Home",
  "description": "Driveway car servicing, brake checks and battery assistance in Harkness, VIC 3337, booked around family and work commitments.",
  "seo": {
    "metaTitle": "Mobile Mechanic Harkness | Car Service & Repairs",
    "metaDescription": "Mobile mechanic in Harkness VIC 3337. Car servicing from $149, logbook service from $179, brakes and batteries at home or work. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Harkness — We Come to Your Driveway",
    "description": "Need a car service in Harkness, VIC 3337, without taking time out of your day to visit a workshop? Mechanic Near You brings routine servicing, brake checks, battery replacements and suitable repairs to your home or workplace. Book seven days a week, from 7am to 9pm, with pricing confirmed before we start."
  },
  "introduction": [
    "From school and work trips into Melton to weekend activities around Arnolds Creek Recreation Reserve on Claret Ash Boulevard, a reliable car matters to Harkness households. When your car is due for a service, arranging a lift to and from a workshop can be more inconvenient than the service itself.",
    "Our mobile mechanic travels to Harkness from our Wyndham Vale base. Tell us the make, model, year and kilometres, together with any noises or warning lights. We can plan the visit around a suitable driveway or agreed workplace parking spot, and explain if the job needs workshop equipment instead."
  ],
  "whyChooseWorkshop": {
    "heading": "Car servicing that fits life in Harkness",
    "paragraphs": [
      "Keep your day moving. Arrange a service at home while you take care of other commitments, rather than organising two trips into town.",
      "Know what you are paying for. We explain the requested work, vehicle-specific parts and any applicable travel charges before you agree.",
      "Make repairs in the right order. If inspection reveals several issues, we explain which items need urgent attention and which can be planned for a later booking."
    ]
  },
  "pricingTable": {
    "heading": "Mobile mechanic prices in Harkness",
    "intro": "Starting prices for common maintenance and repairs. All prices are in Australian dollars.",
    "items": [
      {
        "service": "General car service",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes",
        "href": "/services/engine-battery-replacement-melbourne"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "About 30 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Brake pads and rotors",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/brake-rotor-replacement-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      }
    ],
    "footer": "The final quote depends on the vehicle, parts required and access. Brake pads and rotors may require additional parts; confirm the total and any travel fee when you book.",
    "fullPriceListHref": "/services"
  },
  "commonProblems": {
    "heading": "When should you book a mechanic in Harkness?",
    "intro": "A service is worth arranging before a minor issue interrupts the household's routine. Look out for:",
    "items": [
      "A dashboard service reminder or overdue scheduled maintenance",
      "Slow cranking or a battery that struggles after the car has been parked",
      "Squealing brakes, vibration or unusual noises when braking",
      "An oil leak or fluid patch on your driveway",
      "A tyre losing pressure or an unexplained warning light"
    ],
    "footer": "If braking is impaired, the engine overheats or a red warning light appears, stop in a safe place and seek assistance rather than continuing to drive."
  },
  "services": {
    "heading": "Car servicing and repairs at your Harkness address",
    "intro": "Choose the work your vehicle needs; our team confirms suitability before the visit.",
    "items": [
      "Routine maintenance and engine oil and filter servicing",
      "Manufacturer-scheduled logbook servicing",
      "Battery testing, replacement and jump starts",
      "Brake inspections, pads and rotor replacement",
      "Warning-light diagnosis and suitable mechanical repairs",
      "Tyre puncture assessment and repair where appropriate"
    ],
    "footer": "If parts or access make an on-site repair unsuitable, we will discuss the next step rather than attempting it in an unsafe location."
  },
  "logbookService": {
    "heading": "Keep your logbook service up to date",
    "paragraphs": [
      "A newer vehicle may need servicing on a time or kilometre interval even when it has not travelled far. Share the service history and the next scheduled interval when you book so we can establish what the manufacturer calls for.",
      "We discuss the required maintenance before work begins. Keep the invoice and service record for future servicing or resale."
    ],
    "includes": [
      "Maintenance matched to the manufacturer's service schedule",
      "Specified oil, filters and checks as required by your vehicle",
      "A clear explanation of any additional work identified"
    ]
  },
  "nearbyAreas": {
    "heading": "Other mobile mechanic service areas near Harkness",
    "intro": "If the vehicle is parked outside Harkness, we also take bookings in the surrounding Melton area:",
    "areas": [
      "Kurunjang",
      "Melton",
      "Brookfield",
      "Melton South",
      "Cobblebank"
    ],
    "footer": "Use the suburb where the vehicle is actually parked when booking; we will confirm availability for that address."
  },
  "internalLinks": [
    {
      "label": "General car service",
      "href": "/services/general-service-melbourne",
      "type": "service"
    },
    {
      "label": "Scheduled logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Car battery replacement and testing",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Brake inspections",
      "href": "/services/brake-inspection-melbourne",
      "type": "service"
    },
    {
      "label": "Mobile mechanic in Kurunjang",
      "href": "/locations/kurunjang",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Melton",
      "href": "/locations/melton",
      "type": "location"
    },
    {
      "label": "Book a mobile mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Can you service my car at home in Harkness?",
      "answer": "Yes. We travel to Harkness VIC 3337 and can work on a vehicle parked in an accessible, safe area at your home or workplace. Call to discuss the address and the job."
    },
    {
      "question": "How much is a car service in Harkness?",
      "answer": "General car servicing starts from $149 and logbook servicing from $179. The final quote depends on your car's service requirements, parts and any applicable travel charges."
    },
    {
      "question": "Can I book a weekend service?",
      "answer": "We operate seven days a week from 7am to 9pm. Contact us for an available weekend appointment."
    },
    {
      "question": "Can you fix a car that will not start at my house?",
      "answer": "We offer battery testing and replacement, jump starts and suitable starter or charging-system repairs. We first assess the symptoms to identify the right work."
    },
    {
      "question": "Do I need to supply oil or parts?",
      "answer": "Tell us your vehicle details in advance so we can discuss the appropriate parts and fluids for the service and include them in the quote."
    }
  ],
  "cta": {
    "heading": "Book a mobile mechanic in Harkness",
    "description": "Share your vehicle details and Harkness address. We will confirm the work, price and available visit time. Call 0406 396 397 or make a booking online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "burnside",
  "value": "BURNSIDE",
  "name": "Burnside",
  "state": "Victoria",
  "country": "Australia",
  "title": "Mobile Mechanic Burnside | Car Service at Home or Work",
  "description": "Convenient on-site servicing, pre-purchase inspections, batteries and brake repairs in Burnside, VIC 3023.",
  "seo": {
    "metaTitle": "Mobile Mechanic Burnside VIC | Car Service & Repairs",
    "metaDescription": "Book a mobile mechanic in Burnside VIC 3023. Car service from $149, brakes, batteries and logbook servicing at home or work. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Burnside — Car Care Where You Park",
    "description": "Mechanic Near You provides mobile car servicing and repairs in Burnside, VIC 3023. Whether your vehicle is parked at home, at work or needs help getting started, we can arrange an on-site visit where the work is safe and suitable. General servicing starts from $149; call to confirm a time and quote."
  },
  "introduction": [
    "A busy day in Burnside might include drop-offs, a trip past the Burnside Children's and Community Centre on Lexington Drive, shopping or commuting towards the city. Leaving a car at a workshop can mean rearranging all of those plans for a routine service.",
    "Instead, arrange a visit at the address where your vehicle is parked. We cater for routine maintenance as well as specific faults; the best starting point is to explain what has changed in the way the car drives, starts or stops, and when its last service was completed."
  ],
  "whyChooseWorkshop": {
    "heading": "Why book an on-site mechanic in Burnside?",
    "paragraphs": [
      "Stay close to your car. You can arrange maintenance at home or, with permission, in a suitable workplace parking area.",
      "Discuss the work directly. Know which service is recommended and what the quote includes before giving approval.",
      "Buying another car? A pre-purchase inspection can help identify visible condition issues before you commit to a used vehicle, subject to access and the seller's permission."
    ]
  },
  "pricingTable": {
    "heading": "Burnside car service and inspection prices",
    "intro": "Use these published starting prices to plan your booking; a vehicle-specific quote is confirmed first.",
    "items": [
      {
        "service": "General car service",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes",
        "href": "/services/engine-battery-replacement-melbourne"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "About 30 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Oil change",
        "priceFrom": "$119",
        "usualTime": "About 1 hour",
        "href": "/services/oil-change-service-melbourne"
      },
      {
        "service": "Pre-purchase inspection",
        "priceFrom": "$199",
        "usualTime": "Confirm when booking",
        "href": "/services/pre-purchase-car-inspection-melbourne"
      }
    ],
    "footer": "Inspection, servicing and parts requirements vary by vehicle. Ask about the scope, parts and any travel charges when requesting your quote.",
    "fullPriceListHref": "/services"
  },
  "commonProblems": {
    "heading": "Car trouble that is worth checking early",
    "intro": "Short trips, irregular use and day-to-day driving can make it easy to overlook changes in your car. Book an assessment for:",
    "items": [
      "Hard starting or an unreliable battery after parking",
      "An overdue oil change or service indicator",
      "A steering vibration, brake noise or uneven braking feel",
      "Unexpected fluid loss or unusual engine noises",
      "A check-engine light that needs investigation"
    ],
    "footer": "If you notice a serious warning or the car is unsafe to drive, park safely and arrange assistance."
  },
  "services": {
    "heading": "Mobile car services available in Burnside",
    "intro": "Start with maintenance or tell us the exact symptom so we can prepare for the visit.",
    "items": [
      "General car servicing and oil changes",
      "Logbook servicing matched to the vehicle's schedule",
      "Battery testing, replacement and jump starts",
      "Brake inspections and suitable brake repairs",
      "Diagnostic checks for warning lights and starting issues",
      "Pre-purchase inspections of used cars"
    ],
    "footer": "Some jobs require a workshop or specialist equipment. We will advise when mobile servicing is not appropriate."
  },
  "bookingSteps": {
    "heading": "How to arrange a mechanic at your Burnside address",
    "intro": "A few details beforehand make it easier to quote and prepare the right equipment.",
    "steps": [
      {
        "title": "Tell us about the vehicle",
        "description": "Send the make, model, year and kilometres, plus its service history or the issue you have noticed."
      },
      {
        "title": "Confirm the parking location",
        "description": "Provide your Burnside address and whether the vehicle is at home, work or a seller's premises."
      },
      {
        "title": "Agree on the visit",
        "description": "Confirm the estimated work, price and available appointment time before the mechanic comes out."
      }
    ],
    "comparison": "Our mobile option is designed for suitable on-site work. Larger repairs that need fixed workshop equipment should be arranged at a workshop instead."
  },
  "nearbyAreas": {
    "heading": "Areas we service around Burnside",
    "intro": "Mechanic Near You also covers nearby western suburbs, including:",
    "areas": [
      "Burnside Heights",
      "Caroline Springs",
      "Deer Park",
      "Ravenhall",
      "Derrimut"
    ],
    "footer": "If you live in Burnside Heights but work in Burnside, book using the actual vehicle location."
  },
  "internalLinks": [
    {
      "label": "General car service",
      "href": "/services/general-service-melbourne",
      "type": "service"
    },
    {
      "label": "Mobile pre-purchase car inspection",
      "href": "/services/pre-purchase-car-inspection-melbourne",
      "type": "service"
    },
    {
      "label": "Engine oil change service",
      "href": "/services/oil-change-service-melbourne",
      "type": "service"
    },
    {
      "label": "Battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Mobile mechanic in Burnside Heights",
      "href": "/locations/burnside-heights",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Deer Park",
      "href": "/locations/deer-park",
      "type": "location"
    },
    {
      "label": "Book a mobile mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you cover Burnside VIC 3023?",
      "answer": "Yes. We arrange mobile mechanic visits in Burnside and other nearby suburbs. We confirm the address, safe access and availability before a booking."
    },
    {
      "question": "Can I book car servicing without leaving home?",
      "answer": "Yes, if the vehicle is accessible and there is enough safe, level space to work. Let us know if you have a narrow driveway or shared parking."
    },
    {
      "question": "Do you inspect cars before purchase in Burnside?",
      "answer": "Yes. Pre-purchase inspections start from $199. Get the seller's permission and confirm the vehicle address, availability and inspection scope when booking."
    },
    {
      "question": "Is a general service the same as a logbook service?",
      "answer": "A general service covers routine maintenance; a logbook service follows the manufacturer's scheduled service requirements for your vehicle. Tell us the vehicle details and service interval so we can quote the appropriate option."
    },
    {
      "question": "Can I get a mechanic today?",
      "answer": "Same-day visits depend on existing bookings, parts and travel time. Call 0406 396 397 to check the earliest available appointment."
    }
  ],
  "cta": {
    "heading": "Arrange your Burnside car service",
    "description": "No unnecessary workshop trip for suitable mobile work. Tell us where the vehicle is parked and what it needs. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "burnside-heights",
  "value": "BURNSIDE_HEIGHTS",
  "name": "Burnside Heights",
  "state": "Victoria",
  "country": "Australia",
  "title": "Mobile Mechanic Burnside Heights | Car Servicing",
  "description": "Book scheduled maintenance, logbook servicing, brake checks or battery assistance at your home in Burnside Heights, VIC 3023.",
  "seo": {
    "metaTitle": "Mobile Mechanic Burnside Heights | Car Service & Repairs",
    "metaDescription": "Mobile mechanic in Burnside Heights VIC 3023. Logbook servicing, general car service from $149, brakes and battery help. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic Burnside Heights — Servicing Around Your Schedule",
    "description": "Keep your car maintained without planning your entire day around a workshop visit. Mechanic Near You brings scheduled servicing, battery assistance and suitable mechanical repairs to homes and workplaces in Burnside Heights, VIC 3023. We operate 7am to 9pm, seven days a week."
  },
  "introduction": [
    "Between commuting, school schedules and sport around Burnside Heights Recreation Reserve on Freelands Drive, it can be difficult to find a convenient time for car maintenance. A service reminder is easy to put off when the car is needed nearly every day.",
    "Our mobile service is an option for residents who have a safe place to park the vehicle during a booking. We bring the equipment for the agreed work, explain the service requirements and let you know if a fault needs further investigation or a repair at a workshop."
  ],
  "whyChooseWorkshop": {
    "heading": "Why choose mobile servicing for your family car?",
    "paragraphs": [
      "Plan around the manufacturer's service interval instead of waiting for a convenient day to leave the car at a workshop.",
      "Choose a time when the car is already parked at home or at an approved workplace location, subject to available appointments.",
      "Get clear advice if one vehicle has multiple maintenance needs. Discuss the required work and the price of any additional repairs before deciding."
    ]
  },
  "pricingTable": {
    "heading": "Car service and logbook prices in Burnside Heights",
    "intro": "These are starting prices for common jobs, including maintenance on everyday passenger cars.",
    "items": [
      {
        "service": "General car service",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Oil change",
        "priceFrom": "$119",
        "usualTime": "About 1 hour",
        "href": "/services/oil-change-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes",
        "href": "/services/engine-battery-replacement-melbourne"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "About 30 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Brake pads and rotors",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/brake-rotor-replacement-melbourne"
      }
    ],
    "footer": "Your make, model, scheduled service interval and parts affect the final quote. Confirm any applicable travel charges before your appointment.",
    "fullPriceListHref": "/services"
  },
  "commonProblems": {
    "heading": "Common reasons to arrange a car check",
    "intro": "If the car is used frequently for shorter local trips or commuting, pay attention to changes such as:",
    "items": [
      "A service reminder, even if the vehicle has travelled few kilometres",
      "A battery that is slow to turn the engine over",
      "Unusual squeaks, grinding or vibration during braking",
      "A dashboard warning light or rough running",
      "Leaking fluids, or a new noise from the wheels or suspension"
    ],
    "footer": "Do not ignore a serious warning light or impaired brakes. Stop safely and call for assistance before driving further."
  },
  "services": {
    "heading": "Mobile car maintenance across Burnside Heights",
    "intro": "We discuss the vehicle's service history and symptoms to select the right work.",
    "items": [
      "General scheduled car servicing and oil changes",
      "Logbook servicing and maintenance checks",
      "Battery testing, new battery installation and jump starts",
      "Brake inspection and replacement of suitable components",
      "Warning-light diagnosis and suitable engine-related repairs",
      "Tyre puncture repairs where the tyre condition permits"
    ],
    "footer": "We confirm which jobs can be completed on-site based on your vehicle, available space and equipment requirements."
  },
  "logbookService": {
    "heading": "Logbook servicing in Burnside Heights",
    "paragraphs": [
      "The next scheduled service may depend on elapsed months as well as the odometer. Let us know your last service date and kilometres, and provide your servicing booklet or maintenance details if available.",
      "A scheduled logbook visit is different from simply replacing the oil. We identify the relevant maintenance items, discuss the quotation and record the work performed."
    ],
    "includes": [
      "Review of the maintenance interval and vehicle details",
      "Appropriate oil, filters and checks for the scheduled service",
      "Advice on items found during the visit and service documentation"
    ]
  },
  "nearbyAreas": {
    "heading": "Mobile service in Burnside Heights and nearby suburbs",
    "intro": "We can also arrange visits in the surrounding area if your car is parked away from home:",
    "areas": [
      "Burnside",
      "Taylors Hill",
      "Caroline Springs",
      "Hillside",
      "Deer Park"
    ],
    "footer": "Provide the street address when booking so we can distinguish Burnside Heights from neighbouring Burnside."
  },
  "internalLinks": [
    {
      "label": "Mobile logbook service",
      "href": "/services/mobile-logbook-service-melbourne",
      "type": "service"
    },
    {
      "label": "Oil change service",
      "href": "/services/oil-change-service-melbourne",
      "type": "service"
    },
    {
      "label": "Brake pads and rotor replacement",
      "href": "/services/brake-rotor-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "General servicing",
      "href": "/services/general-service-melbourne",
      "type": "service"
    },
    {
      "label": "Mobile mechanic in Burnside",
      "href": "/locations/burnside",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Taylors Hill",
      "href": "/locations/taylors-hill",
      "type": "location"
    },
    {
      "label": "Book a mobile mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Can you do a logbook service at my Burnside Heights home?",
      "answer": "Yes, when the scheduled maintenance can be completed safely on-site. Share the vehicle and its service interval before booking so we can confirm the scope."
    },
    {
      "question": "What is the starting price for mobile servicing?",
      "answer": "General car servicing starts from $149 and logbook servicing from $179. We confirm the quote based on the car, required parts and any applicable travel fee."
    },
    {
      "question": "Can I have both a service and a brake inspection in one visit?",
      "answer": "Let us know you require both when booking. We can plan a combined visit where suitable and confirm what is included and what will cost extra."
    },
    {
      "question": "Do I need to stay with the car during the entire service?",
      "answer": "Arrange access to the keys and agree how we can contact you to approve any additional work. Discuss access arrangements before the appointment."
    },
    {
      "question": "Do you also cover Burnside?",
      "answer": "Yes. Burnside and Burnside Heights are separate suburbs within our service area; select the correct suburb when requesting a booking."
    }
  ],
  "cta": {
    "heading": "Book your Burnside Heights mechanic",
    "description": "Give us the vehicle details, service due date or symptoms, and a suitable parking address. Call 0406 396 397 or book online to arrange your visit.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "ravenhall",
  "value": "RAVENHALL",
  "name": "Ravenhall",
  "state": "Victoria",
  "country": "Australia",
  "title": "Mobile Mechanic Ravenhall | Workplace Car & Van Servicing",
  "description": "Mobile servicing and repairs for passenger cars and suitable light commercial vehicles at approved Ravenhall workplaces.",
  "seo": {
    "metaTitle": "Mobile Mechanic Ravenhall | Car & Van Servicing",
    "metaDescription": "Mobile mechanic in Ravenhall VIC 3023. Workplace car and light van servicing, battery help and brakes. General service from $149. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Ravenhall — Car Service at Your Workplace",
    "description": "Don't lose extra time taking a vehicle away from your work site for routine maintenance. Mechanic Near You travels to Ravenhall, VIC 3023, for mobile servicing, battery assistance and suitable repairs on passenger cars and light commercial vehicles. Call to discuss your vehicle, site access and an available time."
  },
  "introduction": [
    "Ravenhall's employment and industrial areas around Robinsons Road mean many people spend their working day away from home, with cars, utes and vans parked at business premises. A no-start problem at the end of a shift or an overdue service on a work vehicle can disrupt the next day's plans.",
    "A mobile appointment can help when there is an approved, safe place to work on the vehicle. Contact us before booking if you have site induction requirements, restricted access, multiple vehicles or a particular deadline. We can confirm the scope of the job and availability; specialist and heavy-vehicle jobs may need a different service provider."
  ],
  "whyChooseWorkshop": {
    "heading": "A practical option for Ravenhall businesses and drivers",
    "paragraphs": [
      "Arrange maintenance where the vehicle is already parked, provided your employer or site manager has authorised the work and safe access.",
      "Plan ahead for frequently used cars and suitable light vans. Send the details of each vehicle to confirm parts, time and pricing.",
      "For an unexpected starting problem, tell us whether the engine cranks, whether warning lights are visible and whether the vehicle is parked safely. That helps us prepare for the visit."
    ]
  },
  "pricingTable": {
    "heading": "Ravenhall mobile mechanic starting prices",
    "intro": "Passenger car pricing for typical jobs; commercial vehicle requirements may differ and should be quoted separately.",
    "items": [
      {
        "service": "General car service",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes",
        "href": "/services/engine-battery-replacement-melbourne"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes",
        "href": "/services/jump-start-car-battery-service-melbourne"
      },
      {
        "service": "Starter motor replacement",
        "priceFrom": "$299",
        "usualTime": "About 2 hours",
        "href": "/services/starter-motor-replacement-melbourne"
      },
      {
        "service": "Alternator replacement",
        "priceFrom": "$299",
        "usualTime": "About 2 hours",
        "href": "/services/alternator-replacement-melbourne"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "About 30 minutes",
        "href": "/services/brake-inspection-melbourne"
      }
    ],
    "footer": "Confirm the final vehicle-specific price, including required parts and any travel charges. Times are indicative and depend on access and the diagnosis.",
    "fullPriceListHref": "/services"
  },
  "commonProblems": {
    "heading": "Car and light van issues during the working day",
    "intro": "If the vehicle is parked at a Ravenhall workplace or business premises, call us about:",
    "items": [
      "A flat battery or a vehicle that will not start after a shift",
      "A battery warning light or repeated starting problems",
      "Maintenance due by time or kilometres on a regularly used vehicle",
      "Noisy brakes or an unusual vibration when stopping",
      "A tyre losing pressure or an engine warning light"
    ],
    "footer": "If the vehicle is in an active loading area or an unsafe traffic location, arrange a safe location and contact suitable assistance. We cannot work in unsafe conditions."
  },
  "services": {
    "heading": "Mobile servicing and repairs in Ravenhall",
    "intro": "Our on-site services suit many passenger cars and selected light commercial vehicles.",
    "items": [
      "General and scheduled logbook servicing",
      "Battery testing, replacement and jump starts",
      "Charging-system and starter motor assessment and suitable repairs",
      "Brake inspections and suitable brake maintenance",
      "Oil changes and routine maintenance checks",
      "Tyre puncture assessment and warning-light diagnosis"
    ],
    "footer": "We do not assume every work vehicle or job can be serviced on-site. Tell us the model, vehicle type and access conditions when arranging your appointment."
  },
  "bookingSteps": {
    "heading": "Booking a mobile mechanic at a Ravenhall workplace",
    "intro": "Confirm access beforehand to make the most of your appointment.",
    "steps": [
      {
        "title": "Share vehicle and job details",
        "description": "Provide the make, model, year, kilometres, fault symptoms and whether it is a passenger car, ute or light van."
      },
      {
        "title": "Arrange a safe work area",
        "description": "Get site permission and identify an accessible, level parking area away from moving vehicles, loading operations and restricted zones."
      },
      {
        "title": "Confirm the quote and timing",
        "description": "Discuss the requested work, any site entry requirements and availability. If several vehicles need attention, provide their details so we can assess scheduling."
      }
    ],
    "comparison": "Mobile servicing can reduce transport arrangements for suitable jobs. Repairs requiring heavy lifting equipment or specialised facilities are better handled in a workshop."
  },
  "nearbyAreas": {
    "heading": "Nearby service locations around Ravenhall",
    "intro": "Our mobile coverage also includes suburbs around the employment area:",
    "areas": [
      "Deer Park",
      "Burnside",
      "Caroline Springs",
      "Derrimut",
      "Rockbank"
    ],
    "footer": "Tell us the actual parking location, site entrance and contact details when booking."
  },
  "internalLinks": [
    {
      "label": "General mobile car service",
      "href": "/services/general-service-melbourne",
      "type": "service"
    },
    {
      "label": "Battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Jump start assistance",
      "href": "/services/jump-start-car-battery-service-melbourne",
      "type": "service"
    },
    {
      "label": "Alternator replacement",
      "href": "/services/alternator-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Starter motor replacement",
      "href": "/services/starter-motor-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Mobile mechanic in Derrimut",
      "href": "/locations/derrimut",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Deer Park",
      "href": "/locations/deer-park",
      "type": "location"
    },
    {
      "label": "Book a mobile mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Can you service cars at a Ravenhall business premises?",
      "answer": "Yes, if the site permits vehicle servicing and the mechanic has a safe, suitable work area. We confirm access and the requested job before attending."
    },
    {
      "question": "Do you service utes and light commercial vans?",
      "answer": "We can assess suitable utes and light vans. Contact us with the vehicle make, model, year and required work to confirm suitability and pricing. Heavy vehicles and specialist repairs may need a workshop."
    },
    {
      "question": "Can I book several work vehicles for servicing?",
      "answer": "Send the details and maintenance needs of each vehicle. We can discuss availability and separate quotes before agreeing on a schedule."
    },
    {
      "question": "Can you assist with a flat battery at the end of a shift?",
      "answer": "Yes, where it is safe to access the vehicle. Jump starts start from $70 and battery replacement from $110. Confirm the earliest available visit and exact price by phone."
    },
    {
      "question": "What hours do you operate in Ravenhall?",
      "answer": "Our mobile service operates 7am to 9pm, seven days a week. Appointment availability depends on the day's bookings and the work required."
    }
  ],
  "cta": {
    "heading": "Book a Ravenhall mobile mechanic",
    "description": "Tell us about your car or light van, its symptoms and the workplace parking arrangements. Call 0406 396 397 or book your service online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
},
{
  "slug": "plumpton",
  "value": "PLUMPTON",
  "name": "Plumpton",
  "state": "Victoria",
  "country": "Australia",
  "title": "Mobile Mechanic Plumpton VIC | On-site Car Care",
  "description": "Car servicing, battery assistance and brake or tyre checks at suitable homes and workplaces in Plumpton, VIC 3335.",
  "seo": {
    "metaTitle": "Mobile Mechanic Plumpton VIC | Car Service & Repairs",
    "metaDescription": "Mobile mechanic in Plumpton VIC 3335. General car service from $149, logbook servicing, batteries, brakes and puncture repair. Call 0406 396 397."
  },
  "hero": {
    "title": "Mobile Mechanic in Plumpton, VIC — Car Care at Your Address",
    "description": "Living or working in Plumpton, VIC 3335? Mechanic Near You comes to you for routine servicing, starting problems and suitable repairs. Arrange a visit at your home or workplace rather than travelling to a workshop for work that can be completed safely on-site. Book seven days a week."
  },
  "introduction": [
    "Plumpton is part of Melbourne's developing north-west, near the Melton Highway and the surrounding growth areas. Residents travelling for work, shopping and everyday errands may rely heavily on their vehicles, particularly as they settle into a new address.",
    "Our mobile mechanic travels to Plumpton from Wyndham Vale. If you have recently moved, send the complete address and any useful access instructions when booking. An established, safe and level parking space helps us confirm whether the requested work is suitable for a mobile visit."
  ],
  "whyChooseWorkshop": {
    "heading": "Why mobile car care makes sense in Plumpton",
    "paragraphs": [
      "Arrange routine maintenance at the place where your car is already parked, without coordinating a workshop drop-off and collection.",
      "Check tyres and brakes before they interrupt your regular trips. A puncture repair is only an option when the location and condition of the damage allow it.",
      "Get a clear quote based on the vehicle rather than a suburb-wide promise. Tell us if the vehicle has special access restrictions or requires particular parts."
    ]
  },
  "pricingTable": {
    "heading": "Mobile car service prices in Plumpton VIC",
    "intro": "These are published starting prices for common maintenance and repair work.",
    "items": [
      {
        "service": "General car service",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/general-service-melbourne"
      },
      {
        "service": "Logbook service",
        "priceFrom": "$179",
        "usualTime": "About 2 hours",
        "href": "/services/mobile-logbook-service-melbourne"
      },
      {
        "service": "Car battery replacement",
        "priceFrom": "$110",
        "usualTime": "About 30 minutes",
        "href": "/services/engine-battery-replacement-melbourne"
      },
      {
        "service": "Tyre puncture repair",
        "priceFrom": "$50",
        "usualTime": "30 to 60 minutes",
        "href": "/services/tyre-puncture-repair-melbourne"
      },
      {
        "service": "Brake inspection",
        "priceFrom": "$69",
        "usualTime": "About 30 minutes",
        "href": "/services/brake-inspection-melbourne"
      },
      {
        "service": "Brake pads and rotors",
        "priceFrom": "$149",
        "usualTime": "About 1 hour",
        "href": "/services/brake-rotor-replacement-melbourne"
      },
      {
        "service": "Jump start",
        "priceFrom": "$70",
        "usualTime": "About 30 minutes",
        "href": "/services/jump-start-car-battery-service-melbourne"
      }
    ],
    "footer": "We confirm the vehicle's needs, parts, final pricing and any applicable travel fees before work starts. Tyre repairs are subject to inspection.",
    "fullPriceListHref": "/services"
  },
  "commonProblems": {
    "heading": "Vehicle issues to watch for around Plumpton",
    "intro": "Drivers using the car for everyday trips or leaving a second vehicle parked for longer periods may need help with:",
    "items": [
      "A tyre gradually losing pressure or a suspected puncture",
      "A flat battery when the vehicle has been standing",
      "A service due by time or kilometres",
      "Unusual brake noise or a change in braking feel",
      "Unexpected warning lights or fluid leaks"
    ],
    "footer": "Do not drive a car with a dangerous tyre, serious warning light or impaired brakes. Stop safely and arrange appropriate assistance."
  },
  "services": {
    "heading": "What our mobile mechanic can do in Plumpton",
    "intro": "Request the service you need or describe the problem so we can assess the right appointment.",
    "items": [
      "General car servicing and oil and filter changes",
      "Scheduled logbook maintenance",
      "Battery testing, replacement and jump starts",
      "Brake inspections, pads and rotor replacement",
      "Suitable puncture repairs after tyre assessment",
      "Diagnostic checks and suitable mechanical repairs"
    ],
    "footer": "Wheel alignment, tyre fitting and other jobs requiring specialist equipment may need a workshop. We will explain the options if mobile work is not suitable."
  },
  "bookingSteps": {
    "heading": "Book a mobile mechanic at your Plumpton address",
    "intro": "Help us prepare for your visit by confirming the details of the location and vehicle.",
    "steps": [
      {
        "title": "Give us the exact address",
        "description": "Select Plumpton VIC 3335 and include the street and any access instructions, especially if the address is new."
      },
      {
        "title": "Describe your car",
        "description": "Include its make, model, year, kilometres and maintenance needs or fault symptoms."
      },
      {
        "title": "Confirm the visit",
        "description": "Agree on pricing and a suitable time. Make sure the vehicle is accessible in a safe, level area, with any necessary property permission."
      }
    ],
    "comparison": "For an on-site appointment the vehicle stays where it is parked. If the site is unsuitable or the work requires a workshop, we will recommend arranging the appropriate alternative."
  },
  "nearbyAreas": {
    "heading": "Mobile mechanic service areas around Plumpton",
    "intro": "If you are travelling between suburbs or have a vehicle at another address, we also cover:",
    "areas": [
      "Fraser Rise",
      "Hillside",
      "Taylors Hill",
      "Aintree",
      "Rockbank"
    ],
    "footer": "Use the actual suburb and postcode for the vehicle's location when booking."
  },
  "internalLinks": [
    {
      "label": "Mobile general car servicing",
      "href": "/services/general-service-melbourne",
      "type": "service"
    },
    {
      "label": "Tyre puncture repair",
      "href": "/services/tyre-puncture-repair-melbourne",
      "type": "service"
    },
    {
      "label": "Brake inspection",
      "href": "/services/brake-inspection-melbourne",
      "type": "service"
    },
    {
      "label": "Car battery replacement",
      "href": "/services/engine-battery-replacement-melbourne",
      "type": "service"
    },
    {
      "label": "Mobile mechanic in Fraser Rise",
      "href": "/locations/fraser-rise",
      "type": "location"
    },
    {
      "label": "Mobile mechanic in Hillside",
      "href": "/locations/hillside",
      "type": "location"
    },
    {
      "label": "Book a mobile mechanic online",
      "href": "/book-service",
      "type": "booking"
    }
  ],
  "faq": [
    {
      "question": "Do you come to Plumpton in Victoria?",
      "answer": "Yes. We cover Plumpton VIC 3335 in Melbourne's north-west. Share the exact address and parking conditions so we can confirm the appointment."
    },
    {
      "question": "How much does a car service cost in Plumpton?",
      "answer": "General car servicing starts from $149 and logbook servicing from $179. The exact quote depends on the vehicle, scheduled work, parts and any applicable travel charge."
    },
    {
      "question": "Can you repair a punctured tyre at my property?",
      "answer": "Suitable tyre puncture repairs start from $50. We assess the tyre's condition and location of damage first; not all punctures can be safely repaired."
    },
    {
      "question": "Can you attend a new residential address?",
      "answer": "Yes, subject to availability and safe access. Provide the full address and clear arrival instructions when booking. We need a suitable level parking area to work."
    },
    {
      "question": "Is same-day assistance available in Plumpton?",
      "answer": "Same-day visits may be possible depending on the day's schedule, travel time and required parts. Contact us for the earliest available appointment."
    }
  ],
  "cta": {
    "heading": "Book your Plumpton mobile mechanic",
    "description": "Tell us what your car needs and where it is parked in Plumpton. We will confirm suitable work, pricing and a time. Call 0406 396 397 or book online.",
    "buttonText": "Book My Mechanic",
    "phone": "0406 396 397"
  }
}

];

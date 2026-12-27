// Car brand hub pages: /cars/[slug]
// Each entry has its own intro, model list, brand-specific notes and links to
// our existing model guides, so the pages are useful and not copies of each other.

export interface CarMake {
  slug: string;
  name: string;
  intro: string;
  models: string[];
  notes: { title: string; text: string }[];
  guides: { title: string; slug: string }[];
  faqs: { question: string; answer: string }[];
}

export const carMakes: CarMake[] = [
  {
    slug: "toyota",
    name: "Toyota",
    intro:
      "Toyota is the most common brand we see in Wyndham Vale, Tarneit and Werribee driveways, from work HiLux utes to family RAV4 and Corolla hybrids. We service and repair Toyotas at your home or work, to the logbook, with quality parts and the right oil grade.",
    models: ["HiLux", "Corolla", "RAV4", "Camry", "LandCruiser 300", "Prado", "Kluger", "Corolla Cross", "Yaris", "HiAce"],
    notes: [
      {
        title: "Hybrid servicing",
        text: "Toyota hybrids still need oil, filters, brake fluid and coolant on schedule. We also check the hybrid battery cooling fan intake, which can clog with dust and pet hair and make the battery run hot.",
      },
      {
        title: "HiLux and Prado 2.8 diesel",
        text: "The 2.8 turbo diesel works hard in tradie and towing use. We see DPF warning lights, injector issues and overdue oil changes. Short trips around town make DPF problems worse, so we check how the car is driven before replacing parts.",
      },
      {
        title: "Brakes on heavy SUVs",
        text: "LandCruiser, Prado and Kluger are heavy, so pads and rotors wear faster than on a Corolla. We measure rotor thickness and only replace what actually needs it.",
      },
    ],
    guides: [
      { title: "Toyota HiLux service cost & schedule", slug: "toyota-hilux-service-cost-schedule-common-problems" },
      { title: "Toyota HiLux common problems: DPF & injectors", slug: "toyota-hilux-common-problems-dpf-injectors-australia" },
      { title: "Toyota RAV4 service cost (new-gen hybrid)", slug: "toyota-rav4-service-cost-2027-new-gen-hybrid-schedule-prices-and-warranty" },
      { title: "Toyota RAV4 common problems: used buying guide", slug: "toyota-rav4-common-problems-used-buying-guide" },
      { title: "Toyota Camry service cost & common problems", slug: "toyota-camry-service-cost-2027-capped-price-hybrid-battery-warranty-and-common-problems" },
      { title: "Toyota Prado service cost & common problems", slug: "toyota-prado-service-cost-2027-390-capped-price-6-month-intervals-and-common-problems" },
      { title: "Toyota LandCruiser 300 service cost", slug: "toyota-landcruiser-300-service-cost-common-problems" },
      { title: "Toyota Kluger service cost", slug: "toyota-kluger-service-cost-2027-hybrid-intervals-capped-prices-and-warranty" },
      { title: "Toyota Corolla Cross service cost", slug: "toyota-corolla-cross-service-cost-2027-275-capped-price-intervals-and-hybrid-care" },
      { title: "Toyota Corolla service cost & schedule", slug: "toyota-corolla-service-cost-schedule-in-australia-2026" },
      { title: "Toyota dashboard warning lights explained", slug: "toyota-dashboard-warning-lights-explained" },
    ],
    faqs: [
      {
        question: "Will a mobile logbook service void my Toyota warranty?",
        answer: "No. Under Australian Consumer Law you can have a new car serviced by any qualified mechanic. Your warranty stays valid as long as the service follows the logbook and uses parts and oil that meet Toyota's specifications. We stamp your logbook and give you an itemised invoice.",
      },
      {
        question: "Can you service a Toyota hybrid at home?",
        answer: "Yes. Routine hybrid servicing (oil, filters, fluids, brakes and the hybrid battery cooling check) is done in your driveway. High-voltage battery replacement is a bigger job and we will tell you honestly if it needs a workshop.",
      },
      {
        question: "How much is a Toyota service with Mechanic Near You?",
        answer: "A general service starts from $149 and a logbook service from $179 plus parts. We confirm the full price for your model before we start.",
      },
    ],
  },
  {
    slug: "ford",
    name: "Ford",
    intro:
      "From next-gen Rangers and Everests on new estates in Tarneit and Truganina to older Falcons, Territorys and Focus hatches, we look after Fords across Melbourne's west at your home or work.",
    models: ["Ranger", "Everest", "Focus", "Fiesta", "Territory", "Falcon", "Escape", "Mustang", "Transit"],
    notes: [
      {
        title: "Ranger and Everest diesels",
        text: "The 2.0 bi-turbo and 3.0 V6 diesels need the correct low-ash oil to protect the DPF. We use oil that meets Ford's specification and check for coolant and oil leaks while we're under the bonnet.",
      },
      {
        title: "Focus and Fiesta automatics",
        text: "Many 2011 to 2016 Focus and Fiesta automatics use the PowerShift dual-clutch gearbox, known for shuddering and slipping. We can diagnose it on site and tell you whether it's a clutch, seal or control module issue before you spend money.",
      },
      {
        title: "Older Falcon and Territory",
        text: "These are still common in the west. We do servicing, brakes, suspension parts, starter motors and alternators, and give you an honest view on whether a big repair is worth it on an older car.",
      },
    ],
    guides: [
      { title: "Ford Ranger common problems & service costs", slug: "ford-ranger-common-problems-next-gen-service-costs-australia" },
      { title: "Ford Everest service cost & towing care", slug: "ford-everest-service-cost-2027-intervals-2026-engine-change-and-towing-care" },
    ],
    faqs: [
      {
        question: "Can you service a Ford Ranger under warranty?",
        answer: "Yes. We follow Ford's logbook, use oil and parts that meet the specification, stamp your logbook and give you an itemised invoice, which keeps your new-car warranty intact.",
      },
      {
        question: "My Focus shudders when taking off. Can you check it at home?",
        answer: "Yes. We road test it, scan the transmission control module and check for software and clutch faults, then explain the options and costs before any work.",
      },
      {
        question: "How much is a Ford service?",
        answer: "A general service starts from $149 and a logbook service from $179 plus parts. Diesel utes may need more oil, which we include in the quote before starting.",
      },
    ],
  },
  {
    slug: "mazda",
    name: "Mazda",
    intro:
      "Mazda CX-5, CX-3, CX-30 and Mazda3 are some of the most popular cars in Wyndham and Melton. We service and repair Mazdas at your door, to the logbook, 7 days a week.",
    models: ["CX-5", "CX-3", "CX-30", "Mazda3", "Mazda2", "CX-9", "CX-60", "BT-50", "Mazda6"],
    notes: [
      {
        title: "SkyActiv petrol engines",
        text: "Mazda's petrol engines run well on time-based servicing. We use the oil grade listed for your engine and check for the oil consumption and carbon build-up issues some higher-km cars develop.",
      },
      {
        title: "BT-50 (2020 onwards)",
        text: "The new BT-50 shares its 3.0 diesel with the Isuzu D-Max. It needs low-ash oil for the DPF and regular fuel filter changes, especially if you tow.",
      },
      {
        title: "Brakes and batteries",
        text: "Cars with i-stop (auto stop-start) need the correct EFB or AGM battery. Fitting a cheap standard battery causes warning lights and short battery life, so we fit the right type.",
      },
    ],
    guides: [
      { title: "Mazda CX-5 maintenance cost & common problems", slug: "mazda-cx5-common-problems-maintenance-costs-kilometres" },
      { title: "Mazda CX-30 service cost & common problems", slug: "mazda-cx-30-service-cost-2027-intervals-prices-and-common-problems" },
      { title: "Mazda BT-50 service cost & common problems", slug: "mazda-bt-50-service-cost-common-problems" },
    ],
    faqs: [
      {
        question: "Does an independent service affect my Mazda warranty?",
        answer: "No. As long as the service follows the Mazda logbook and uses parts and oil that meet the specification, your warranty stays valid. We stamp the logbook.",
      },
      {
        question: "Can you replace a Mazda i-stop battery at home?",
        answer: "Yes. We bring the correct battery type for i-stop and fit it on the spot. Battery fitting starts from $110 plus the battery.",
      },
      {
        question: "How much is a Mazda service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service, confirmed before we start.",
      },
    ],
  },
  {
    slug: "hyundai",
    name: "Hyundai",
    intro:
      "Hyundai i30, Tucson, Kona and Santa Fe are everyday cars across Hoppers Crossing, Point Cook and Werribee. We service and repair them at your home or work and keep your logbook up to date.",
    models: ["i30", "Tucson", "Kona", "Santa Fe", "Venue", "Accent", "iLoad", "Palisade"],
    notes: [
      {
        title: "Logbook and warranty",
        text: "Hyundai's long warranty only needs servicing to the logbook with parts that meet the specification, not dealer servicing. We stamp your logbook and give an itemised invoice.",
      },
      {
        title: "GDi petrol engines",
        text: "Direct-injection petrol engines can build up carbon and use some oil at higher kilometres. Regular oil changes with the right grade are the best protection, and we check the oil level at every visit.",
      },
      {
        title: "Dual-clutch automatics",
        text: "Some i30, Kona and Tucson models use a dual-clutch gearbox. We can check for juddering or hesitation on site and advise before costly repairs.",
      },
    ],
    guides: [
      { title: "Hyundai i30 service cost & common problems", slug: "hyundai-i30-service-cost-2027-genuine-service-plan-prices-intervals-and-common-problems" },
      { title: "Hyundai Tucson service cost: petrol vs hybrid", slug: "hyundai-tucson-service-cost-2027-petrol-vs-hybrid-intervals-and-prices" },
      { title: "Hyundai Kona service cost & hybrid care", slug: "hyundai-kona-service-cost-2027-intervals-hybrid-care-and-the-7-year-warranty" },
      { title: "Hyundai i30 & Kia Cerato common problems", slug: "hyundai-i30-kia-cerato-common-problems-australia" },
    ],
    faqs: [
      {
        question: "Can I keep my Hyundai warranty with a mobile mechanic?",
        answer: "Yes. Servicing to the logbook with parts and oil that meet Hyundai's specification keeps the warranty valid under Australian Consumer Law.",
      },
      {
        question: "Do you service Hyundai hybrids?",
        answer: "Yes. Routine hybrid servicing is done at your location. We tell you upfront if any job needs a workshop.",
      },
      {
        question: "How much is a Hyundai service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "kia",
    name: "Kia",
    intro:
      "Kia Cerato, Sportage, Seltos and Carnival are big sellers with families in Melbourne's west. We look after Kias at your door, including logbook services that keep the 7-year warranty intact.",
    models: ["Cerato", "Sportage", "Seltos", "Carnival", "Sorento", "Picanto", "Stonic", "K4"],
    notes: [
      {
        title: "7-year warranty",
        text: "Kia's warranty needs servicing to the logbook with the right parts and oil, not dealer servicing. We stamp the logbook and give you an itemised invoice.",
      },
      {
        title: "Carnival and Sorento",
        text: "These are heavy people movers, so brakes, tyres and suspension wear faster. We check pads, rotors and suspension bushes at every service.",
      },
      {
        title: "GDi and turbo engines",
        text: "Regular oil changes with the specified grade matter on direct-injection and turbo engines. We check oil level and condition at every visit.",
      },
    ],
    guides: [
      { title: "Kia service cost: Sportage, K4 & Cerato", slug: "kia-service-cost-2027-sportage-k4-and-cerato-prices-and-schedule" },
      { title: "Kia Seltos service cost & common problems", slug: "kia-seltos-service-cost-common-problems" },
      { title: "Hyundai i30 & Kia Cerato common problems", slug: "hyundai-i30-kia-cerato-common-problems-australia" },
    ],
    faqs: [
      {
        question: "Will a mobile service void my Kia 7-year warranty?",
        answer: "No. Servicing to the Kia logbook with parts and oil that meet the specification keeps the warranty valid.",
      },
      {
        question: "Can you do Carnival brakes at home?",
        answer: "Yes. Brake pads and rotors start from $149 per axle plus parts, done in your driveway.",
      },
      {
        question: "How much is a Kia service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "mitsubishi",
    name: "Mitsubishi",
    intro:
      "Triton utes, Outlanders and ASX hatches are everywhere in Melbourne's west. We service and repair Mitsubishis at your home or job site, 7 days a week.",
    models: ["Triton", "Outlander", "ASX", "Pajero Sport", "Pajero", "Eclipse Cross", "Lancer"],
    notes: [
      {
        title: "Triton and Pajero Sport diesel",
        text: "Work utes do a lot of short trips and towing. We change oil and fuel filters on time, check the DPF and look for injector and turbo issues.",
      },
      {
        title: "Outlander PHEV",
        text: "Plug-in hybrids still need regular servicing of the petrol engine, brakes and fluids. We do routine PHEV servicing at your location.",
      },
      {
        title: "CVT automatics",
        text: "Outlander, ASX and Eclipse Cross use CVT gearboxes. Fluid condition matters, and we check it at service time.",
      },
    ],
    guides: [
      { title: "Mitsubishi Triton service cost, warranty & problems", slug: "triton-service-cost-2027-mitsubishi-triton-prices-warranty-and-problems" },
      { title: "Mitsubishi Outlander service cost & 10-year warranty", slug: "mitsubishi-outlander-service-cost-2027-capped-prices-and-the-10-year-warranty-decision" },
    ],
    faqs: [
      {
        question: "Does Mitsubishi's 10-year warranty need dealer servicing?",
        answer: "Mitsubishi's extended warranty condition is tied to servicing at their dealer network. Read our Outlander guide for the trade-off between dealer servicing and a cheaper independent service.",
      },
      {
        question: "Can you service my Triton on a job site?",
        answer: "Yes. We come to your home, workplace or job site and do the service there.",
      },
      {
        question: "How much is a Mitsubishi service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "nissan",
    name: "Nissan",
    intro:
      "We service and repair Navara, X-Trail, Patrol and Qashqai at your home or work across Wyndham, Melton and Geelong.",
    models: ["Navara", "X-Trail", "Patrol", "Qashqai", "Pathfinder", "Juke", "Pulsar"],
    notes: [
      {
        title: "X-Trail and Qashqai CVT",
        text: "Nissan's CVT gearboxes are sensitive to fluid condition. Whining, juddering or a slipping feel should be checked early. We diagnose on site before you spend on a new gearbox.",
      },
      {
        title: "Navara diesel",
        text: "We change oil and fuel filters on schedule and check the DPF, turbo and timing chain noise on higher-km Navaras.",
      },
      {
        title: "Patrol",
        text: "Big V8 and diesel Patrols need more oil and heavier-duty brake parts. We quote the exact price before starting.",
      },
    ],
    guides: [
      { title: "Nissan Navara service cost & 10-year warranty", slug: "nissan-navara-service-cost-2027-499-flat-price-and-the-10-year-warranty" },
      { title: "Nissan X-Trail service cost & CVT problems", slug: "nissan-x-trail-service-cost-2027-cvt-problems-intervals-and-prices" },
    ],
    faqs: [
      {
        question: "My X-Trail CVT is whining. Can you check it at home?",
        answer: "Yes. We road test, scan for transmission codes and check the fluid, then explain the options.",
      },
      {
        question: "Do you service Navaras under warranty?",
        answer: "Yes, to the logbook with parts and oil that meet Nissan's specification. Some Nissan extended warranty offers require dealer servicing, so check your terms.",
      },
      {
        question: "How much is a Nissan service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "isuzu",
    name: "Isuzu",
    intro:
      "Isuzu D-Max and MU-X are favourites with tradies and towing families in Tarneit, Truganina and Melton. We service them at your home or job site.",
    models: ["D-Max", "MU-X"],
    notes: [
      {
        title: "3.0 turbo diesel",
        text: "The 3.0 diesel is tough but needs low-ash oil for the DPF and on-time fuel filter changes. Water in fuel and DPF warnings are common calls.",
      },
      {
        title: "Towing and heavy use",
        text: "If you tow a van or boat, the 'severe' service schedule applies. We'll tell you which schedule fits how you use the car.",
      },
    ],
    guides: [
      { title: "Isuzu D-Max service cost & intervals", slug: "isuzu-d-max-service-cost-2027-flat-price-servicing-intervals-and-warranty" },
      { title: "Isuzu MU-X service cost & warranty", slug: "isuzu-mu-x-service-cost-2027-449-flat-price-free-servicing-offers-and-warranty" },
    ],
    faqs: [
      {
        question: "Can you service my D-Max at a job site?",
        answer: "Yes. We come to your site and do the service there so the ute is back at work the same day.",
      },
      {
        question: "Will an independent service affect my Isuzu warranty?",
        answer: "Not if it follows the logbook with parts and oil that meet the specification. We stamp the logbook.",
      },
      {
        question: "How much is an Isuzu service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service. Diesel oil capacity is included in the quote.",
      },
    ],
  },
  {
    slug: "subaru",
    name: "Subaru",
    intro:
      "We service Subaru Forester, Outback, XV and Crosstrek at your door, with the correct oil for boxer engines and checks that matter for all-wheel drive.",
    models: ["Forester", "Outback", "XV", "Crosstrek", "Impreza", "WRX", "Liberty"],
    notes: [
      {
        title: "Boxer engines",
        text: "Subaru's flat engines can use a little oil between services. We check oil level and look for leaks at every visit.",
      },
      {
        title: "All-wheel drive and tyres",
        text: "AWD cars need tyres of matching size and similar wear. Mismatched tyres can strain the drivetrain, so we check tyre wear at service time.",
      },
    ],
    guides: [
      { title: "Subaru Outback service cost & common problems", slug: "subaru-outback-service-cost-2027-capped-prices-intervals-and-common-problems" },
      { title: "Subaru Forester service cost & AWD tyre rule", slug: "subaru-forester-service-cost-2027-capped-prices-new-hybrid-and-the-awd-tyre-rule" },
    ],
    faqs: [
      {
        question: "Can you service a Subaru Forester at home?",
        answer: "Yes. Logbook and general servicing are done in your driveway.",
      },
      {
        question: "Why does my Subaru use oil?",
        answer: "Some boxer engines use a little oil normally. A sudden increase can mean a leak or wear, which we can check.",
      },
      {
        question: "How much is a Subaru service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "honda",
    name: "Honda",
    intro:
      "Honda CR-V, Civic, HR-V and Jazz owners across Melbourne's west use us for servicing and repairs at home or work.",
    models: ["CR-V", "Civic", "HR-V", "Jazz", "Accord", "Odyssey", "City"],
    notes: [
      {
        title: "Maintenance Minder",
        text: "Many Hondas show service codes (A, B and numbers) instead of a fixed schedule. We read the code and do what it calls for.",
      },
      {
        title: "CVT and hybrid models",
        text: "Newer CR-V, HR-V and Jazz use CVT gearboxes and some are hybrids. We check fluid condition and do routine hybrid servicing on site.",
      },
    ],
    guides: [
      { title: "Honda CR-V service cost & hybrid care", slug: "honda-cr-v-service-cost-2027-new-279-price-intervals-and-hybrid-care" },
    ],
    faqs: [
      {
        question: "What does a Honda 'B1' service code mean?",
        answer: "The letter is the main service (A is oil change, B is oil, filter and inspections) and the number adds an item, such as 1 for tyre rotation. We do exactly what the code asks for.",
      },
      {
        question: "Do you service Honda hybrids?",
        answer: "Yes, routine hybrid servicing is done at your location.",
      },
      {
        question: "How much is a Honda service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "volkswagen",
    name: "Volkswagen",
    intro:
      "We service and repair VW Golf, Polo, Tiguan, T-Roc and Amarok at your home or work across Melbourne's west, using oil with the correct VW approval and a quote before any work starts. Water pump leaks, DSG faults and misfires are fixed in your driveway.",
    models: ["Golf", "Polo", "Tiguan", "Amarok", "Passat", "T-Roc", "Transporter"],
    notes: [
      {
        title: "VW oil approvals",
        text: "VW engines need oil with the right VW approval code (for example 504/507 on many long-life engines). The wrong oil can harm the engine and the DPF, so we match it to your car.",
      },
      {
        title: "DSG gearboxes",
        text: "DSG automatics need fluid changes on schedule. Jerky take-off or clunks between gears should be checked early.",
      },
      {
        title: "Water pump and thermostat housing leaks",
        text: "Many VW TSI engines use a plastic water pump and thermostat housing that can crack and leak with age. Look for a low coolant warning, a sweet smell or pink crust near the pump. We replace it at your place and bleed the system properly.",
      },
      {
        title: "Ignition coils and misfires",
        text: "A shaking engine with a flashing check engine light is often a failed coil or spark plug. We scan, find the cylinder and fix it on the spot.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Can you do a VW logbook service at home?",
        answer: "Yes, with oil that has the correct VW approval and parts that meet the specification.",
      },
      {
        question: "My DSG jerks when pulling away. Can you check it?",
        answer: "Yes. We scan for faults and road test it, then explain the options before any work.",
      },
      {
        question: "How much is a VW water pump replacement in Melbourne?",
        answer: "Our labour starts from $149 plus parts. The pump and housing price depends on your engine, so we confirm the full cost for your Golf, Tiguan, Polo or Amarok before we start.",
      },
      {
        question: "How much is a VW service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service. VW-approved oil is included in the quote.",
      },
    ],
  },
  {
    slug: "holden",
    name: "Holden",
    intro:
      "Holden stopped selling new cars in 2021, but thousands of Commodores, Cruzes, Colorados and Captivas are still on the road in Melbourne's west. We keep them running at your home or work.",
    models: ["Commodore", "Cruze", "Colorado", "Captiva", "Barina", "Trax", "Astra"],
    notes: [
      {
        title: "Parts are still available",
        text: "Most service and repair parts for Holdens are still easy to get. We source quality parts and tell you upfront if anything is hard to find.",
      },
      {
        title: "Older, higher-km cars",
        text: "Many Holdens now have high kilometres. We focus on safety items (brakes, steering and suspension) and give an honest opinion on whether a big repair is worth it.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Can I still get my Holden serviced?",
        answer: "Yes. We service and repair all common Holden models at your location.",
      },
      {
        question: "Is it worth fixing an old Commodore?",
        answer: "It depends on the repair and the car's condition. We'll give you the price and an honest opinion before you decide.",
      },
      {
        question: "How much is a Holden service?",
        answer: "From $149 for a general service.",
      },
    ],
  },
  {
    slug: "mg",
    name: "MG",
    intro:
      "MG ZS, MG3 and HS are fast-growing in new estates like Tarneit, Truganina and Manor Lakes. We service them at your door and explain what the warranty conditions mean for you.",
    models: ["ZS", "MG3", "HS", "ZS EV", "MG4"],
    notes: [
      {
        title: "Warranty conditions",
        text: "MG's long warranty has servicing conditions. Read our MG ZS guide before choosing between dealer and independent servicing.",
      },
    ],
    guides: [
      { title: "MG ZS service cost & 10-year warranty catch", slug: "mg-zs-service-cost-2027-precise-price-servicing-intervals-and-the-10-year-warranty-catch" },
    ],
    faqs: [
      {
        question: "Can you service an MG ZS at home?",
        answer: "Yes, petrol MG ZS and MG3 servicing is done in your driveway.",
      },
      {
        question: "Do you service MG electric cars?",
        answer: "We can do EV checks such as brakes, tyres, cabin filter and 12-volt battery. High-voltage work goes to a specialist.",
      },
      {
        question: "How much is an MG service?",
        answer: "From $149 for a general service.",
      },
    ],
  },
  {
    slug: "gwm-haval",
    name: "GWM & Haval",
    intro:
      "Haval Jolion, H6 and the GWM Cannon ute are now common in Melbourne's west. We service them at your home or work.",
    models: ["Haval Jolion", "Haval H6", "GWM Cannon", "Tank 300"],
    notes: [
      {
        title: "Newer brand, same basics",
        text: "These cars need the same core servicing as any modern car: the correct oil, filters, brake fluid and checks. We follow the GWM schedule for your model.",
      },
    ],
    guides: [
      { title: "GWM Haval service cost: Jolion, H6 & Cannon", slug: "gwm-haval-service-cost-jolion-h6-cannon-melbourne" },
    ],
    faqs: [
      {
        question: "Can you service a Haval Jolion at home?",
        answer: "Yes, general and logbook servicing is done at your location.",
      },
      {
        question: "Will it affect my GWM warranty?",
        answer: "Servicing to the logbook with parts and oil that meet the specification keeps the statutory warranty. Check any extra warranty terms that ask for dealer servicing.",
      },
      {
        question: "How much is a GWM or Haval service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "audi",
    name: "Audi",
    intro:
      "We service and repair Audi A3, A4, Q3, Q5 and Q7 at your home or work across Melbourne's west, with oil that carries the correct VW Group approval and a quote before any work starts. No dealer waiting room and no courtesy-car hassle.",
    models: ["A3", "A4", "A1", "Q2", "Q3", "Q5", "Q7", "A5"],
    notes: [
      {
        title: "Water pump and thermostat housing leaks",
        text: "Many TFSI petrol engines use a plastic water pump and thermostat housing that can crack and leak coolant with age. A sweet smell, a pink crust near the pump or a low coolant warning are the usual signs. We replace the pump at your place and bleed the cooling system properly.",
      },
      {
        title: "Correct oil approval",
        text: "Audi engines need oil with the right VW approval (such as 504/507 on long-life engines or 508/509 on some newer ones). We match the oil to your engine code so the engine and DPF stay protected.",
      },
      {
        title: "S tronic gearbox servicing",
        text: "Dual-clutch S tronic gearboxes need fluid changes on schedule. Jerky take-off or a clunk between gears should be checked early, before it becomes a big repair.",
      },
      {
        title: "Ignition coils",
        text: "A misfire with a flashing check engine light on an Audi is often a failed ignition coil or spark plug. We scan the car, find the cylinder and replace the faulty part on the spot.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Do you service Audis, or only Japanese cars?",
        answer: "We service and repair Audis too. We use oil with the correct VW Group approval and parts that meet Audi's specification, and we tell you upfront if a job needs dealer-only software.",
      },
      {
        question: "How much is an Audi water pump replacement in Melbourne?",
        answer: "Our labour for water pump replacement starts from $149 plus parts. Audi pump and housing parts vary by engine, so we confirm the full price for your model before we start.",
      },
      {
        question: "Will an independent service void my Audi warranty?",
        answer: "No. Under Australian Consumer Law a qualified independent mechanic can service your car as long as the logbook is followed and the parts and oil meet the specification.",
      },
    ],
  },
  {
    slug: "bmw",
    name: "BMW",
    intro:
      "We service and repair BMW 1 Series, 3 Series, X1, X3 and X5 at your home or work in Melbourne's west. You get BMW-approved oil, quality parts and an itemised quote before any work starts.",
    models: ["3 Series", "1 Series", "X1", "X3", "X5", "5 Series", "2 Series", "X2"],
    notes: [
      {
        title: "Oil leaks",
        text: "Rocker cover gaskets and oil filter housing gaskets are common BMW leak points. Left alone, oil can drip onto hot exhaust parts or soak belts. We find the leak and quote the fix.",
      },
      {
        title: "Cooling system",
        text: "Many BMWs use an electric water pump and a map-controlled thermostat. Overheating warnings or the fan running hard after switch-off are signs to check. We diagnose before replacing parts.",
      },
      {
        title: "BMW Longlife oil",
        text: "BMW engines need oil with the right Longlife approval (such as LL-01 or LL-04 for diesels with a DPF). We use oil that matches your engine.",
      },
      {
        title: "Batteries",
        text: "Most BMWs use an AGM battery, and many need the new battery registered to the car so it charges correctly. We tell you upfront whether yours does before fitting.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Can a mobile mechanic service a BMW?",
        answer: "Yes. Routine servicing, brakes, batteries, cooling system and many common repairs are done at your location. If a job needs dealer software or a hoist, we tell you honestly.",
      },
      {
        question: "Why is my BMW check engine light on but it drives fine?",
        answer: "It can be anything from a loose fuel cap to a sensor or early misfire. A diagnostic scan reads the stored fault code so you know what it is and how urgent it is.",
      },
      {
        question: "How much is a BMW service?",
        answer: "A general service starts from $149 and a logbook service from $179 plus parts. BMW oil capacity and approved oil are included in the quote before we start.",
      },
    ],
  },
  {
    slug: "mercedes-benz",
    name: "Mercedes-Benz",
    intro:
      "We service and repair Mercedes-Benz C-Class, A-Class, GLC and Vito and Sprinter vans at your home, work or business yard across Melbourne's west, including Altona, Laverton and Truganina.",
    models: ["C-Class", "A-Class", "GLC", "E-Class", "GLA", "CLA", "Vito", "Sprinter"],
    notes: [
      {
        title: "Service A and Service B",
        text: "Mercedes uses alternating Service A (smaller) and Service B (larger) intervals, shown on the dash. We read the service indicator and do exactly what it calls for, then reset it.",
      },
      {
        title: "Correct oil specification",
        text: "Mercedes engines need oil meeting MB approvals such as 229.5 or 229.51/229.52 on diesels with a DPF. Using the wrong oil can damage the DPF and engine.",
      },
      {
        title: "Vans for business",
        text: "Vito and Sprinter vans earn money every day they're on the road. We service them at your depot or job site so the van is back at work the same day.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Are there Mercedes mechanics near Altona?",
        answer: "Yes. We are a mobile mechanic covering Altona, Altona North, Laverton and the rest of Melbourne's west. We come to you, so you don't need to find a Mercedes workshop nearby.",
      },
      {
        question: "What is a Mercedes Service A?",
        answer: "Service A is the smaller service with oil, filter and safety checks. Service B adds cabin filter, brake fluid and more inspections. The dash tells you which one is due.",
      },
      {
        question: "How much is a Mercedes service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service, with MB-approved oil quoted before we start.",
      },
    ],
  },
  {
    slug: "skoda",
    name: "Skoda",
    intro:
      "Skoda Octavia, Kodiaq and Karoq owners in Melbourne's west use us for logbook servicing and repairs at home or work, with oil that carries the correct VW Group approval.",
    models: ["Octavia", "Kodiaq", "Karoq", "Fabia", "Superb", "Kamiq", "Scala"],
    notes: [
      {
        title: "VW Group engines",
        text: "Skodas share engines and gearboxes with VW and Audi, so the same care applies: the right oil approval, on-time DSG fluid changes and checks for water pump and thermostat housing leaks.",
      },
      {
        title: "DSG gearboxes",
        text: "Jerky take-off, hesitation or a clunk between gears should be checked early. We scan and road test it before recommending anything.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Can you do a Skoda logbook service at home?",
        answer: "Yes, to the Skoda logbook with oil that carries the correct VW approval, and we stamp your logbook.",
      },
      {
        question: "Do you fix Skoda water pump leaks?",
        answer: "Yes. Water pump replacement starts from $149 plus parts, done at your location.",
      },
      {
        question: "How much is a Skoda service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "suzuki",
    name: "Suzuki",
    intro:
      "Suzuki Swift, Vitara and Jimny are cheap to run, and we keep them that way. We service and repair Suzukis at your home or work across Melbourne's west and Geelong.",
    models: ["Swift", "Vitara", "Jimny", "S-Cross", "Baleno", "Ignis"],
    notes: [
      {
        title: "Small engines, simple servicing",
        text: "Most Suzukis are simple and affordable to service. We stick to the logbook and don't sell you work the car doesn't need.",
      },
      {
        title: "Jimny off-road checks",
        text: "If your Jimny goes off-road, we check suspension, steering joints, diff oil and underbody damage as part of the service.",
      },
      {
        title: "Swift Sport and turbo models",
        text: "Turbo petrol engines need the right oil grade and regular changes. We check oil level and condition at every visit.",
      },
    ],
    guides: [
      { title: "Suzuki Swift service cost & common problems", slug: "suzuki-swift-service-cost-2027-capped-prices-intervals-and-common-problems" },
    ],
    faqs: [
      {
        question: "Can you service a Suzuki Swift at home?",
        answer: "Yes. General and logbook servicing is done in your driveway.",
      },
      {
        question: "Is a Suzuki expensive to service?",
        answer: "No. Suzukis are among the cheaper cars to service. A general service starts from $149.",
      },
      {
        question: "How much is a Suzuki logbook service?",
        answer: "From $179 plus parts, confirmed before we start.",
      },
    ],
  },
  {
    slug: "byd",
    name: "BYD",
    intro:
      "BYD Atto 3, Seal, Dolphin, Sealion and the Shark 6 PHEV ute are now common in Melbourne's new estates. We do the routine checks and servicing these cars need at your home, and we're upfront about what needs a high-voltage specialist.",
    models: ["Atto 3", "Seal", "Dolphin", "Sealion 6", "Sealion 7", "Shark 6"],
    notes: [
      {
        title: "Electric models (Atto 3, Seal, Dolphin)",
        text: "EVs have no oil to change, but they still need brake fluid, coolant checks, cabin filters, tyre rotation and brake inspections. Brakes can seize from light use because regenerative braking does most of the work.",
      },
      {
        title: "Plug-in hybrids (Sealion 6, Shark 6)",
        text: "PHEVs have a petrol engine that needs oil, filters and spark plugs on schedule, even if you mostly drive on electric power.",
      },
      {
        title: "12-volt battery",
        text: "A flat 12-volt battery can stop an EV from starting just like a petrol car. We test and replace it on the spot.",
      },
    ],
    guides: [
      { title: "BYD Shark 6 service cost & warranty", slug: "byd-shark-6-service-cost-2027-intervals-prices-and-warranty-for-the-phev-ute" },
      { title: "BYD servicing & warranty with an independent mechanic", slug: "byd-service-warranty-independent-mechanic-australia" },
      { title: "Do electric cars need servicing?", slug: "do-electric-cars-need-servicing-byd-tesla-maintenance-costs-australia" },
    ],
    faqs: [
      {
        question: "Can an independent mechanic service a BYD?",
        answer: "Yes, routine servicing to the BYD schedule with parts that meet the specification keeps your statutory warranty. Read our BYD warranty guide for the details.",
      },
      {
        question: "Do you repair BYD high-voltage batteries?",
        answer: "No. High-voltage battery and drive-unit work goes to a qualified EV specialist. We handle brakes, tyres, filters, fluids, 12-volt battery and PHEV engine servicing.",
      },
      {
        question: "How much is a BYD service?",
        answer: "EV checks and PHEV servicing start from $149. We confirm the price for your model before we start.",
      },
    ],
  },
  {
    slug: "ldv",
    name: "LDV",
    intro:
      "LDV T60 utes, D90 SUVs and Deliver 9 vans work hard for tradies and businesses in Melbourne's west. We service and repair them at your home, depot or job site.",
    models: ["T60", "T60 Max", "D90", "Deliver 9", "G10", "Terron 9"],
    notes: [
      {
        title: "Diesel care",
        text: "LDV diesels need low-ash oil for the DPF and regular fuel filter changes. Water in fuel and DPF warnings are common calls, especially on work vehicles doing short trips.",
      },
      {
        title: "Glow plugs and starting",
        text: "Hard starting on cold mornings often points to glow plugs or a weak battery. We test both before replacing anything.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Can you service my LDV T60 at a job site?",
        answer: "Yes. We come to your site and service the ute there so it's back at work the same day.",
      },
      {
        question: "Do you replace LDV glow plugs?",
        answer: "Yes. Glow plug replacement starts from $259 plus parts.",
      },
      {
        question: "How much is an LDV service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "lexus",
    name: "Lexus",
    intro:
      "We service Lexus RX, NX, UX and IS at your home or work, with the same care a Lexus owner expects: the correct oil, quality parts and a clear quote before we start.",
    models: ["RX", "NX", "UX", "IS", "ES", "LX"],
    notes: [
      {
        title: "Lexus hybrids",
        text: "Most Lexus models are hybrids. They still need oil, filters, brake fluid and coolant on schedule, plus a check of the hybrid battery cooling intake.",
      },
      {
        title: "Brakes on heavier SUVs",
        text: "RX and LX are heavy, so pads and rotors wear faster. We measure and only replace what needs it.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Can you service a Lexus hybrid at home?",
        answer: "Yes. Routine hybrid servicing is done in your driveway.",
      },
      {
        question: "Will it affect my Lexus warranty?",
        answer: "Not if the service follows the logbook with parts and oil that meet the specification. We stamp your logbook.",
      },
      {
        question: "How much is a Lexus service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "jeep",
    name: "Jeep",
    intro:
      "We service and repair Jeep Grand Cherokee, Wrangler, Compass and Cherokee at your home or work in Melbourne's west, with an honest view on what's worth fixing.",
    models: ["Grand Cherokee", "Wrangler", "Compass", "Cherokee", "Gladiator"],
    notes: [
      {
        title: "Cooling system leaks",
        text: "Coolant leaks from thermostat housings and water pumps are common on several Jeep engines. A low coolant warning or sweet smell should be checked before the engine overheats.",
      },
      {
        title: "Off-road use",
        text: "For Wranglers and Gladiators that go off-road, we check steering joints, suspension, diff oils and underbody damage at service time.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Can you fix a Jeep coolant leak at home?",
        answer: "Yes. Thermostat replacement starts from $299 and water pump replacement from $149 plus parts.",
      },
      {
        question: "Do you service Jeep Wranglers?",
        answer: "Yes, general and logbook servicing plus common repairs at your location.",
      },
      {
        question: "How much is a Jeep service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
  {
    slug: "chery",
    name: "Chery",
    intro:
      "Chery Omoda 5 and Tiggo SUVs are some of the newest cars on Melbourne's west estates. We service them at your door and explain what the warranty conditions mean for you.",
    models: ["Omoda 5", "Omoda E5", "Tiggo 4 Pro", "Tiggo 7 Pro", "Tiggo 8 Pro"],
    notes: [
      {
        title: "Warranty conditions",
        text: "Chery's long warranty has servicing conditions. Statutory warranty stays valid with logbook servicing by a qualified mechanic, but check any extended warranty terms before choosing.",
      },
      {
        title: "Turbo petrol engines",
        text: "Most Tiggo and Omoda models use small turbo engines. The right oil grade and on-time changes matter, and we check oil level at every visit.",
      },
    ],
    guides: [],
    faqs: [
      {
        question: "Can you service a Chery Omoda at home?",
        answer: "Yes, petrol Omoda and Tiggo servicing is done at your location.",
      },
      {
        question: "Do you service the electric Omoda E5?",
        answer: "We do EV checks such as brakes, tyres, cabin filter and 12-volt battery. High-voltage work goes to a specialist.",
      },
      {
        question: "How much is a Chery service?",
        answer: "From $149 for a general service and $179 plus parts for a logbook service.",
      },
    ],
  },
];

// Popular repairs per brand (service slug from the price list)
export const servicePrices: Record<string, { label: string; price: string }> = {
  "water-pump-replacement-melbourne": { label: "Water pump replacement", price: "From $149 + parts" },
  "thermostat-replacement-melbourne": { label: "Thermostat replacement", price: "From $299" },
  "ignition-coil-replacement-melbourne": { label: "Ignition coil replacement", price: "From $99" },
  "spark-plug-replacement-melbourne": { label: "Spark plug replacement", price: "From $189" },
  "glow-plug-replacement-melbourne": { label: "Glow plug replacement", price: "From $259" },
  "transmission-service-melbourne": { label: "Transmission service", price: "From $149" },
  "brake-rotor-replacement-melbourne": { label: "Brake pads & rotors", price: "From $149 per axle" },
  "engine-battery-replacement-melbourne": { label: "Battery replacement", price: "From $110 + battery" },
  "starter-motor-replacement-melbourne": { label: "Starter motor replacement", price: "From $299" },
  "alternator-replacement-melbourne": { label: "Alternator replacement", price: "From $299" },
  "engine-mount-replacement-melbourne": { label: "Engine mount replacement", price: "From $249" },
  "control-arm-replacement-melbourne": { label: "Control arm replacement", price: "From $349 per arm" },
  "rocker-cover-gasket-replacement-melbourne": { label: "Rocker cover gasket", price: "From $199" },
  "shock-absorber-replacement-melbourne": { label: "Shock absorbers", price: "From $399 per pair" },
  "fuel-pump-replacement-melbourne": { label: "Fuel pump replacement", price: "From $149" },
  "air-cabin-filter-replacement-melbourne": { label: "Cabin & air filters", price: "From $30" },
};

const R = (...slugs: string[]) => slugs.map((s) => `${s}-melbourne`);
const JAP_PETROL = R("spark-plug-replacement", "ignition-coil-replacement", "brake-rotor-replacement", "engine-battery-replacement", "engine-mount-replacement", "starter-motor-replacement");
const DIESEL_UTE = R("glow-plug-replacement", "brake-rotor-replacement", "engine-battery-replacement", "starter-motor-replacement", "alternator-replacement", "transmission-service");
const EURO = R("water-pump-replacement", "ignition-coil-replacement", "transmission-service", "thermostat-replacement", "brake-rotor-replacement", "engine-battery-replacement");

export const brandRepairs: Record<string, string[]> = {
  toyota: R("brake-rotor-replacement", "engine-battery-replacement", "glow-plug-replacement", "water-pump-replacement", "starter-motor-replacement", "alternator-replacement"),
  ford: R("brake-rotor-replacement", "water-pump-replacement", "transmission-service", "glow-plug-replacement", "alternator-replacement", "control-arm-replacement"),
  mazda: R("spark-plug-replacement", "engine-battery-replacement", "brake-rotor-replacement", "ignition-coil-replacement", "engine-mount-replacement", "water-pump-replacement"),
  hyundai: JAP_PETROL,
  kia: JAP_PETROL,
  mitsubishi: DIESEL_UTE,
  nissan: DIESEL_UTE,
  isuzu: DIESEL_UTE,
  ldv: DIESEL_UTE,
  subaru: R("rocker-cover-gasket-replacement", "spark-plug-replacement", "brake-rotor-replacement", "water-pump-replacement", "engine-mount-replacement", "engine-battery-replacement"),
  honda: JAP_PETROL,
  volkswagen: EURO,
  audi: EURO,
  skoda: EURO,
  bmw: R("water-pump-replacement", "thermostat-replacement", "rocker-cover-gasket-replacement", "ignition-coil-replacement", "brake-rotor-replacement", "control-arm-replacement"),
  "mercedes-benz": R("brake-rotor-replacement", "engine-battery-replacement", "water-pump-replacement", "thermostat-replacement", "engine-mount-replacement", "control-arm-replacement"),
  holden: R("water-pump-replacement", "ignition-coil-replacement", "starter-motor-replacement", "brake-rotor-replacement", "control-arm-replacement", "engine-battery-replacement"),
  mg: R("engine-battery-replacement", "brake-rotor-replacement", "spark-plug-replacement", "ignition-coil-replacement", "air-cabin-filter-replacement"),
  "gwm-haval": R("engine-battery-replacement", "brake-rotor-replacement", "spark-plug-replacement", "glow-plug-replacement", "air-cabin-filter-replacement"),
  chery: R("engine-battery-replacement", "brake-rotor-replacement", "spark-plug-replacement", "ignition-coil-replacement", "air-cabin-filter-replacement"),
  suzuki: R("engine-battery-replacement", "brake-rotor-replacement", "spark-plug-replacement", "ignition-coil-replacement", "engine-mount-replacement"),
  lexus: R("brake-rotor-replacement", "engine-battery-replacement", "water-pump-replacement", "spark-plug-replacement", "control-arm-replacement"),
  jeep: R("thermostat-replacement", "water-pump-replacement", "brake-rotor-replacement", "control-arm-replacement", "engine-battery-replacement", "shock-absorber-replacement"),
  byd: R("engine-battery-replacement", "brake-rotor-replacement", "air-cabin-filter-replacement"),
};

export const carMakeBySlug = (slug: string) =>
  carMakes.find((m) => m.slug === slug);

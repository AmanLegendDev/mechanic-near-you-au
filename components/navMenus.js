// Dropdown menu data for the header. Kept small and static so the header
// stays light (no big data files in the client bundle).

export const serviceMenu = [
  { label: "General car service", price: "$149", href: "/services/general-service-melbourne" },
  { label: "Logbook service", price: "$179", href: "/services/mobile-logbook-service-melbourne" },
  { label: "Battery replacement", price: "$110", href: "/services/engine-battery-replacement-melbourne" },
  { label: "Brake pads & rotors", price: "$149", href: "/services/brake-rotor-replacement-melbourne" },
  { label: "Pre-purchase inspection", price: "$199", href: "/services/pre-purchase-car-inspection-melbourne" },
  { label: "Jump start", price: "$70", href: "/services/jump-start-car-battery-service-melbourne" },
  { label: "Oil change", price: "$119", href: "/services/oil-change-service-melbourne" },
  { label: "Starter motor", price: "$299", href: "/services/starter-motor-replacement-melbourne" },
  { label: "Alternator", price: "$299", href: "/services/alternator-replacement-melbourne" },
  { label: "Water pump", price: "$149", href: "/services/water-pump-replacement-melbourne" },
  { label: "Tyre puncture repair", price: "$50", href: "/services/tyre-puncture-repair-melbourne" },
  { label: "Brake inspection", price: "$69", href: "/services/brake-inspection-melbourne" },
];

export const areaMenu = [
  {
    group: "Wyndham",
    areas: [
      ["Wyndham Vale", "wyndham-vale"],
      ["Werribee", "werribee"],
      ["Hoppers Crossing", "hoppers-crossing"],
      ["Tarneit", "tarneit"],
      ["Truganina", "truganina"],
      ["Point Cook", "point-cook"],
      ["Manor Lakes", "manor-lakes"],
      ["Williams Landing", "williams-landing"],
    ],
  },
  {
    group: "Melton & north-west",
    areas: [
      ["Melton", "melton"],
      ["Melton South", "melton-south"],
      ["Harkness", "harkness"],
      ["Caroline Springs", "caroline-springs"],
      ["Burnside", "burnside"],
      ["Burnside Heights", "burnside-heights"],
      ["Taylors Hill", "taylors-hill"],
      ["Plumpton", "plumpton"],
      ["Deer Park", "deer-park"],
      ["Ravenhall", "ravenhall"],
      ["Derrimut", "derrimut"],
      ["Rockbank", "rockbank"],
      ["Cobblebank", "cobblebank"],
    ],
  },
  {
    group: "Hobsons Bay",
    areas: [
      ["Altona", "altona"],
      ["Altona North", "altona-north"],
      ["Altona Meadows", "altona-meadows"],
      ["Laverton", "laverton"],
      ["Williamstown", "williamstown"],
      ["Sunshine West", "sunshine-west"],
    ],
  },
  {
    group: "Geelong",
    areas: [
      ["Geelong", "geelong"],
      ["Lara", "lara"],
      ["Corio", "corio"],
      ["Norlane", "norlane"],
      ["Little River", "little-river"],
    ],
  },
];

export const brandMenu = [
  ["Toyota", "toyota"],
  ["Ford", "ford"],
  ["Mazda", "mazda"],
  ["Hyundai", "hyundai"],
  ["Kia", "kia"],
  ["Mitsubishi", "mitsubishi"],
  ["Nissan", "nissan"],
  ["Isuzu", "isuzu"],
  ["Subaru", "subaru"],
  ["Honda", "honda"],
  ["Suzuki", "suzuki"],
  ["Lexus", "lexus"],
  ["Volkswagen", "volkswagen"],
  ["Audi", "audi"],
  ["BMW", "bmw"],
  ["Mercedes-Benz", "mercedes-benz"],
  ["Skoda", "skoda"],
  ["Holden", "holden"],
  ["Jeep", "jeep"],
  ["MG", "mg"],
  ["GWM & Haval", "gwm-haval"],
  ["BYD", "byd"],
  ["LDV", "ldv"],
  ["Chery", "chery"],
];

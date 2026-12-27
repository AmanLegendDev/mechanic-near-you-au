import { connectDB } from "@/app/lib/db";
import Blog from "@/models/Blog";
import Service from "@/models/Service";

// Words that say nothing about the topic.
const STOP = new Set([
  "melbourne", "australia", "australian", "victoria", "vic", "the", "and", "for", "you", "your",
  "how", "what", "why", "when", "with", "can", "does", "is", "are", "vs", "car", "cars", "cost",
  "costs", "price", "prices", "guide", "2026", "2027", "service", "servicing", "repair", "repairs",
  "replacement", "replace", "mobile", "mechanic", "common", "problems", "signs", "causes", "fix",
  "near", "best", "new", "old", "do", "to", "in", "of", "on", "or", "a", "it", "my",
]);

// Related words, so "battery" also matches "jump-start", etc.
const SYNONYMS = {
  battery: ["jump", "start", "starter", "alternator", "flat"],
  jump: ["battery"],
  brake: ["brakes", "rotor", "rotors", "pads", "caliper"],
  brakes: ["brake"],
  rotor: ["brake"],
  caliper: ["brake"],
  coolant: ["overheating", "radiator", "water", "pump", "thermostat"],
  overheating: ["coolant", "thermostat", "water"],
  thermostat: ["coolant", "overheating"],
  tyre: ["tyres", "puncture", "nail", "flat"],
  puncture: ["tyre", "nail"],
  oil: ["leak", "change", "logbook"],
  logbook: ["warranty", "schedule", "interval"],
  warranty: ["logbook"],
  diesel: ["dpf", "glow", "injector", "injectors"],
  glow: ["diesel", "plug", "plugs"],
  spark: ["plug", "plugs", "ignition", "coil", "misfire"],
  coil: ["ignition", "misfire", "spark"],
  misfire: ["coil", "spark", "ignition"],
  gasket: ["leak", "rocker", "oil"],
  rocker: ["gasket", "oil", "leak"],
  inspection: ["pre", "purchase", "used", "roadworthy"],
  used: ["inspection", "buying", "purchase"],
  suspension: ["shock", "shocks", "control", "arm", "mount"],
  shock: ["suspension"],
  mount: ["engine", "vibration"],
  exhaust: ["catalytic", "converter", "muffler"],
  catalytic: ["exhaust", "converter"],
  headlight: ["globe", "bulb", "lights"],
  globe: ["headlight", "bulb"],
};

const tokens = (slug) => {
  const base = String(slug || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
  return new Set(base);
};

const expand = (set) => {
  const out = new Set(set);
  for (const w of set) for (const s of SYNONYMS[w] || []) out.add(s);
  return out;
};

const score = (aExpanded, bTokens) => {
  let n = 0;
  for (const w of bTokens) if (aExpanded.has(w)) n++;
  return n;
};

async function load() {
  await connectDB();
  const [blogs, services] = await Promise.all([
    Blog.find({ status: "published" }).select("slug title createdAt").sort({ createdAt: -1 }).lean(),
    Service.find({ status: "active" }).select("slug title startingPrice").lean(),
  ]);
  return { blogs, services };
}

const plain = (doc) => ({ slug: doc.slug, title: doc.title, ...(doc.startingPrice ? { startingPrice: doc.startingPrice } : {}) });

// Up to `limit` blogs related to a blog, plus the closest matching service.
export async function relatedForBlog(slug, limit = 4) {
  try {
    const { blogs, services } = await load();
    const mine = expand(tokens(slug));
    const ranked = blogs
      .filter((b) => b.slug !== slug)
      .map((b, i) => ({ b, s: score(mine, tokens(b.slug)), i }))
      .sort((x, y) => y.s - x.s || x.i - y.i);
    const picked = ranked.filter((r) => r.s > 0).slice(0, limit).map((r) => plain(r.b));
    // Top up with recent posts so every page always links somewhere useful.
    for (const r of ranked) {
      if (picked.length >= limit) break;
      if (!picked.some((p) => p.slug === r.b.slug)) picked.push(plain(r.b));
    }
    const svc = services
      .map((s) => ({ s, n: score(mine, tokens(s.slug)) }))
      .filter((x) => x.n > 0)
      .sort((a, b) => b.n - a.n)[0];
    return { blogs: picked, service: svc ? plain(svc.s) : null };
  } catch (error) {
    console.error("relatedForBlog error:", error);
    return { blogs: [], service: null };
  }
}

// Blogs that cover a service's topic.
export async function blogsForService(serviceSlug, limit = 4) {
  try {
    const { blogs } = await load();
    const mine = expand(tokens(serviceSlug));
    return blogs
      .map((b, i) => ({ b, s: score(mine, tokens(b.slug)), i }))
      .filter((r) => r.s > 0)
      .sort((x, y) => y.s - x.s || x.i - y.i)
      .slice(0, limit)
      .map((r) => plain(r.b));
  } catch (error) {
    console.error("blogsForService error:", error);
    return [];
  }
}

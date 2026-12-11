// What the whole site knows about itself. The AI writes the literals below
// from the brand notes (positioning.md for the lines, the logo from
// brand/logo/; BRAND.md); the fonts come from design/system.yaml through
// src/fonts.ts. The name, contact details,
// hours, and social links come from the `business` note in public/ when it
// has them (FACTS.md), so the footer never carries a second copy of a fact.
// Edge-safe: no filesystem, no Node built-ins.
import { content } from "./content";

export interface Page {
  /** The route, starting with "/". Pre-rendered to dist/<path>.html at build. */
  path: string;
  /** The <title> and the nav label. */
  title: string;
  /** The meta description. Keep it a real sentence about this page. */
  description: string;
  /** The picture a link to this page shows when shared: a path under static/, 1200x630. */
  image?: string;
  /** JSON-LD objects for this page, from src/content.ts builders. */
  jsonLd?: object[];
  /** false: no canonical link (a page at one visitor's address, like a booking's manage link). */
  canonical?: boolean;
  /** false: no menu links in the header (a landing page, which has one action). */
  menu?: boolean;
}

const business = content.facts.business ?? {};
// Hours stay in schema.org form in the note ("Mo-Fr 08:00-17:00"); the
// footer and contact section show them through formatHours().
const hours = Array.isArray(business.opening_hours) ? business.opening_hours.join("; ") : "";
const addr = business.address && typeof business.address === "object" ? business.address : {};
const addressLine = [addr.street, addr.locality, addr.region, addr.postal_code].filter(Boolean).join(", ");

export const site = {
  /** The business name as it should appear: header, <title>, footer. */
  name: business.name || "Your business",
  tagline: "",
  description: "This site is being set up. Chat with AI to get it running.",
  locale: "en",
  /** The canonical origin (https://example.com) once the site has one; the
   *  canonical tag points here so the platform's address never competes with it. */
  url: "",
  /** A closure or announcement across the top of every page, until its last day. */
  notice: { text: typeof business.notice === "string" ? business.notice : "", until: typeof business.notice_until === "string" ? business.notice_until : "" },
  contact: {
    phone: business.telephone || "",
    email: business.email || "",
    address: addressLine,
    hours,
  },
  social: (Array.isArray(business.same_as) ? Object.fromEntries(business.same_as.map((u: string) => [hostLabel(u), u])) : {}) as Record<string, string>,
  /** A file under brand/logo/, served at /brand/logo/<file>; empty sets the name as text. */
  logo: { file: "harlow-bakery-logo-11aa22bb.png", alt: "Harlow Bakery" },
  /** Analytics and verification IDs carried over from the old site (the
   *  inventory's `tracking`), rendered by the layout. Empty = nothing rendered. */
  tracking: { ga4: "", metaPixel: "", searchConsole: "" },
  /** The business's IANA zone (public/business.md `time_zone`): a team page shows it until the reader's own zone is known. */
  timeZone: typeof business.time_zone === "string" && business.time_zone ? business.time_zone : "UTC",
  /** true once a form sells things: every page loads /cart.js (the forms skill's cart: Add to order buttons, the count, the order form filled from it). */
  cart: false,
  /** Header links, in order (at most four; more belong in a menu). */
  nav: [] as { label: string; href: string }[],
};

/** "https://www.instagram.com/acme" -> "Instagram". */
function hostLabel(u: string) {
  try {
    const name = new URL(u).hostname.replace(/^www\./, "").split(".")[0];
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    return u;
  }
}

/** The URL of the logo file, or null when the name is set as text. */
export function logoUrl(): string | null {
  const file = site.logo.file;
  return file ? `/brand/logo/${file.replace(/^\/?(brand\/)?(logo\/)?/, "")}` : null;
}

/** A page's <title>. */
export function pageTitle(page: Page) {
  // the starter's placeholder "Home" says nothing; the business's homepage title leads with what it does
  return !page.title || page.title === "Home" || page.title === site.name ? site.name : `${page.title} · ${site.name}`;
}

/** The canonical URL of a path: the real domain when set, else none. */
export function canonicalUrl(path: string): string | null {
  return site.url ? site.url.replace(/\/$/, "") + (path === "/" ? "/" : path) : null;
}

const DAYS: Record<string, string> = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" };

/** "17:00" -> "5pm", "07:30" -> "7:30am": how a visitor reads a time. */
const clock = (h: string, min: string) => `${Number(h) % 12 || 12}${min === "00" ? "" : `:${min}`}${Number(h) % 24 >= 12 ? "pm" : "am"}`;

/** "Mo-Fr 08:00-17:00; Sa 09:00-12:30" -> "Monday to Friday 8am to 5pm, Saturday 9am to 12:30pm". */
export function formatHours(spec: string): string {
  return spec
    .split(/;\s*/)
    .filter(Boolean)
    .map((part) => {
      const m = part.trim().match(/^([A-Za-z]{2})(?:-([A-Za-z]{2}))?\s+(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/);
      if (!m) return part.trim();
      const days = m[2] ? `${DAYS[m[1]] ?? m[1]} to ${DAYS[m[2]] ?? m[2]}` : DAYS[m[1]] ?? m[1];
      return `${days} ${clock(m[3], m[4])} to ${clock(m[5], m[6])}`;
    })
    .join(", ");
}

/**
 * Single source of truth for site identity.
 *
 * Site name, URL, contact details, social handles and integration ids all live
 * here rather than inline in BaseLayout, Head, Footer, jsonld.ts, the contact
 * pages or the llms endpoints. When re-skinning this project
 * for a new site, edit THIS file first.
 *
 * The site URL lives in `site.shared.mjs` (a dependency-free leaf module) so
 * the config-load contexts that can't import this file — `astro.config.mjs`
 * and the `scripts/*.mjs` — can import the SAME value. One definition, no
 * hand-synced copies.
 */

import { SITE_URL as SHARED_SITE_URL } from "./site.shared.mjs";
import type { SiteLook } from "./looks";
import type { LeadQuestion } from "@/lib/lead-questions";
import type { OpeningHours } from "@/lib/hours";

/**
 * schema.org LocalBusiness types this starter's sites use. Pick the most
 * specific; add another real schema.org type here when a client needs it.
 */
type BusinessType =
  | "ProfessionalService"
  | "HomeAndConstructionBusiness"
  | "GeneralContractor"
  | "Plumber"
  | "Electrician"
  | "HVACBusiness"
  | "RoofingContractor"
  | "HousePainter"
  | "Locksmith"
  | "MovingCompany"
  | "AutoRepair"
  | "MedicalBusiness"
  | "MedicalClinic"
  | "Chiropractor"
  | "Dentist"
  | "Physician"
  | "Optician"
  | "HealthAndBeautyBusiness"
  | "DaySpa"
  | "LegalService"
  | "AccountingService"
  | "RealEstateAgent";

export interface SocialLink {
  /** Accessible label / platform name. */
  label: string;
  /** Profile URL. Use "#" for a placeholder that should be hidden. */
  href: string;
  /** SVG viewBox for the inline icon. */
  viewBox: string;
  /** Raw inner SVG markup (paths), rendered via `set:html`. */
  paths: string;
}

export interface AreaServed {
  type: "City" | "AdministrativeArea";
  name: string;
}

/**
 * The business's public star rating, shown as the stars line. Not in the
 * structured data: a rating a business shows on its own site is not eligible.
 */
export interface SiteRating {
  /** Average stars, 1 to 5. */
  value: number;
  /** How many reviews the average is over. */
  count: number;
  source: "google" | "facebook" | "yelp";
}

/**
 * A prospect demo describes itself with this. `null` on every real site.
 * `npm run demo` writes it (a `demo/<slug>` branch of the private demos
 * repo); promoting a demo to a real site is setting it back to `null`.
 */
export interface DemoConfig {
  /** kebab-case id; matches the `demo/<slug>` branch. */
  slug: string;
  /** The business the demo is built for. */
  prospect: string;
  /** The preset it was generated from. */
  preset: string;
  /** Nav/footer links to drop, e.g. "/blog". */
  hiddenPaths: string[];
  /** The banner shown on every page. */
  bannerText: string;
  /** Where the demo banner links. */
  bannerHref: string;
}

export const SITE = {
  /** Brand / organization name. */
  name: "Your Company",

  /**
   * Registered legal name — used where the exact entity matters, like the
   * SMS consent wording (src/config/sms-consent.ts).
   */
  legalName: "Your Company, LLC",

  /** Absolute origin, no trailing slash. Canonical value: site.shared.mjs. */
  url: SHARED_SITE_URL,

  /** Primary contact email. */
  email: "you@example.com",

  /** Tagline appended to the default page <title> and the OG image alt text. */
  tagline: "Your Tagline",

  /**
   * BCP 47 locale tag. Used by `<FormattedDate>` for month names and date
   * ordering. Keep it in step with the `lang` attribute in BaseLayout.
   */
  locale: "en-US",

  /** Fallback meta description for pages that don't pass their own. */
  defaultDescription: "A short description of your business.",

  /** Social handle (@-form) for the Twitter/X card meta tags. */
  xHandle: "@yourhandle",

  /** One-line description used by JSON-LD and the llms.txt index. */
  summary: "A one-line summary of your business for search engines and LLMs.",

  /** Longer LocalBusiness description (sitewide JSON-LD node). */
  localBusinessDescription:
    "A longer description of your business and the areas you serve.",

  /** Phone in the three formats the markup needs. */
  phone: {
    /** Human-readable, e.g. for visible text. */
    display: "(555) 555-5555",
    /** E.164 for schema.org `telephone`. */
    e164: "+1-555-555-5555",
    /** Digits only, for `tel:` hrefs. */
    tel: "5555555555",
    /**
     * The number takes text messages: the nav label reads "Call or text".
     * Set false when the business doesn't say it does ("Call us").
     */
    texts: true,
  },

  /** Visible business hours, one line (footer, contact cards). */
  hours: "M–F, 9 AM–5 PM",

  /**
   * Opening hours day by day, for a business people visit (an office, a
   * clinic, a showroom): the hours table on OfficeCard and the
   * `openingHoursSpecification` in the JSON-LD. Days not listed are closed;
   * times are 24-hour. Empty = no table and no hours in the schema (most
   * home-service businesses: `hours` is enough).
   * @example [{ days: ["Mo", "Tu", "Th"], opens: "09:00", closes: "18:00" }, { days: ["Fr"], opens: "08:00", closes: "13:00" }]
   */
  openingHours: [] as OpeningHours[],

  /**
   * The schema.org type of the business node — the most specific one that
   * fits helps search and AI assistants place it: "Plumber", "Electrician",
   * "HVACBusiness", "RoofingContractor", "Chiropractor", "Dentist", …
   * @default "ProfessionalService"
   */
  businessType: "ProfessionalService" as BusinessType,

  /** Founder / person name (schema.org `founder`, `author` fallback). */
  founder: "Your Name",

  /** Year the business started — the Hero badge ("Since …"). `null` = no badge. */
  founded: null as number | null,

  /**
   * Places the business serves — the ServiceArea chips. When the section
   * shows a map, each map region's `data-area` must equal one of these
   * strings exactly. Placeholders: replace per client.
   */
  serviceAreas: ["Your City", "Neighboring City", "North County"],

  /**
   * "Within N miles of <town>": the circle the street map draws. `center` is
   * a town (looked up like the ones above); `null` = no circle. After
   * changing it or `serviceAreas`, run `npm run map` to rebuild the map
   * files in src/data/.
   */
  serviceRadius: null as { center: string; miles: number } | null,

  /** The public star rating, when there is one. `null` = no rating shown. */
  rating: null as SiteRating | null,

  /** Public reviews page (e.g. the Google Business Profile). Blank = no "Read all reviews" link. */
  reviewsUrl: "",

  /**
   * Google's "write a review" link (Business Profile → Ask for reviews →
   * copy the link, e.g. https://g.page/r/…/review). /leave-a-review sends
   * happy customers here. Blank = falls back to `reviewsUrl`.
   */
  googleReviewUrl: "",

  /**
   * SMS lead capture. Leave `false` until the client's A2P 10DLC texting
   * registration is approved: while false, public forms render no Phone
   * field and no SMS consent checkbox (left out of the HTML, not hidden),
   * Email becomes required, no consent is ever recorded, and any phrases in
   * `SMS_OFF_COPY_SWAPS` (src/config/sms-consent.ts) are swapped site-wide.
   * Carriers review the site during A2P — a phone field before approval
   * undercuts it. Flip to `true` once approved. See docs/ghl-forms.md.
   */
  smsOptIn: false,

  /**
   * The thin bar above the nav (UtilityBar). `null` = off. `text` is the
   * message ("24/7 emergency service"); `areaLabel` sits on the right on
   * desktop ("Serving Your City and nearby"); `link` puts a link there
   * instead, with the phone beside it ("General contractors: send a bid
   * invitation").
   */
  utilityBar: null as {
    text: string;
    areaLabel?: string;
    link?: { label: string; href: string };
  } | null,

  /**
   * A second nav button beside the estimate button, for a second kind of
   * buyer ("For Contractors" → the audience page). `null` = none.
   */
  navSecondaryCta: null as { label: string; href: string } | null,

  /**
   * The site's visual look (src/config/looks.ts): "studio" (the starter's
   * own), or a home-service look — "fresh", "warm", "rugged", "natural", "trusted", "estate", "forge".
   */
  look: "studio" as SiteLook,

  /**
   * Local-service mode: the site-wide estimate CTA. When set, every page
   * gets the estimate form as a modal (BaseLayout), the navbar shows the
   * phone and a button that opens the form, phones get a sticky call /
   * estimate bar, and the footer lists the service areas. `label` is the
   * button text everywhere, `heading`/`text` head the form, `question` is
   * the form's first step over the service tiles (default "What do you
   * need help with?"); `questions` replaces that step with several
   * (who's asking, project, size, timing, budget). `null` = the agency
   * chrome (a "Contact" link).
   */
  quote: null as {
    label: string;
    heading: string;
    text?: string;
    question?: string;
    /** A qualifying form: several one-tap questions before the contact fields (LeadForm `questions`). */
    questions?: LeadQuestion[];
  } | null,

  /** Contractor license, shown in the footer's bottom line (e.g. "TECL #25414"). Blank = none. */
  license: "",

  /**
   * `street` and `postalCode` are optional: fill them only when the business
   * publishes a street address (a shop or office). Blank = home-based, and no
   * street line shows anywhere (footer, contact page, JSON-LD).
   */
  address: {
    street: "",
    postalCode: "",
    locality: "Your City",
    region: "Your State",
    country: "US",
  },

  /** schema.org `priceRange`. */
  priceRange: "$$$",

  /** Site-relative paths for Open Graph image + logo (files live in public/images/). */
  ogImagePath: "/images/og-image.png",
  logoPath: "/images/favicon.png",
  appleTouchIconPath: "/images/webclip.png",

  /**
   * Third-party integration account ids — referenced by Head.astro (and the GTM
   * <noscript> in BaseLayout.astro). These are plain account identifiers, not
   * secrets. To remove a technology, delete its field here and its use in those
   * files; to swap accounts when forking, change the id here only.
   */
  integrations: {
    /** Google Tag Manager container id (e.g. "GTM-XXXXXXX"). Empty = GTM off. */
    gtmId: "",
    /** MailerLite Universal account id. Empty = MailerLite off. */
    mailerLiteAccount: "",
    /** Usercentrics CMP settings id. Empty = the cookie banner is off. */
    usercentricsId: "",
    /** Usercentrics custom-translations CDN base URL (optional). */
    usercentricsTranslationsUrl: "",
    /** GoHighLevel (LeadConnector) chat widget id. Empty = chat widget off. */
    ghlChatWidgetId: "",
    /**
     * GoHighLevel External Tracking (Settings → External Tracking): page
     * views + form fills. `ghlTrackingId` is the `data-tracking-id`
     * ("tk_…"); empty = off. The script URL is the agency's white-label
     * links domain. Never loaded on /tools or /preview.
     */
    ghlTrackingId: "",
    ghlTrackingScript: "https://links.clcreative.co/js/external-tracking.js",
  },

  /**
   * Brand color as a literal hex — ONLY for render contexts that cannot read
   * CSS custom properties: HTML email (clients strip <style>/vars) and
   * <meta name="theme-color"> (takes a literal string). This is a MIRROR, not
   * the source of truth: the canonical value is `--color-brand-500` in
   * src/styles/variables/colors.css — keep the two in sync when re-skinning.
   * Anything rendered through CSS (incl. GSAP via getComputedStyle) reads the
   * CSS variable directly and must NOT use this.
   */
  brand: {
    color: "#f35423",
  },

  /**
   * Social profiles rendered in the footer. Items with `href: "#"` are
   * placeholders and filtered out at render time.
   */
  social: [
    {
      label: "Facebook",
      href: "https://www.example.com",
      viewBox: "0 0 64 64",
      paths: `<path fill="currentColor" d="M24.92437,62V36H16V24h8.92437v-8.38004C24.92437,6.49153,30.70333,2,38.84651,2 c3.90067,0,7.25309,0.29041,8.23008,0.42022v9.53975l-5.64773,0.00257C37.00014,11.96253,36,14.06699,36,17.15515V24h12l-4,12h-8v26 H24.92437z" />`,
    },
    {
      label: "Instagram",
      href: "#",
      viewBox: "0 0 56 56",
      paths: `<path d="M55.84,16.46c-.05-2.33-.49-4.63-1.3-6.8-1.46-3.76-4.43-6.74-8.2-8.19-2.17-.81-4.47-1.25-6.8-1.3-2.98-.14-3.94-.17-11.54-.17s-8.55.03-11.54.17c-2.32.04-4.62.48-6.8,1.3C5.9,2.92,2.93,5.9,1.47,9.66.66,11.84.22,14.14.17,16.46c-.13,2.98-.17,3.94-.17,11.54s.04,8.56.17,11.54c.05,2.33.49,4.63,1.3,6.8,1.46,3.76,4.43,6.74,8.19,8.19,2.18.82,4.48,1.26,6.8,1.3,2.99.14,3.94.17,11.54.17s8.56-.03,11.55-.17c2.32-.04,4.62-.48,6.8-1.3,3.76-1.45,6.73-4.43,8.19-8.19.81-2.17,1.25-4.47,1.3-6.8.13-2.98.16-3.94.16-11.54s-.03-8.56-.16-11.54ZM28,42.38c-7.94,0-14.37-6.44-14.37-14.38s6.43-14.38,14.37-14.38c3.97,0,7.56,1.61,10.17,4.21,2.6,2.61,4.21,6.2,4.21,10.17,0,7.94-6.44,14.38-14.38,14.38ZM42.95,16.41c-1.86,0-3.36-1.5-3.36-3.36s1.5-3.36,3.36-3.36,3.36,1.51,3.36,3.36-1.5,3.36-3.36,3.36Z" fill="currentColor" /><path d="M37.34,28c0,5.15-4.18,9.33-9.33,9.33h-.01c-5.15,0-9.33-4.18-9.33-9.33s4.18-9.33,9.33-9.33,9.34,4.18,9.34,9.33Z" fill="currentColor" />`,
    },
    {
      label: "LinkedIn",
      href: "https://www.example.com",
      viewBox: "0 0 46 46",
      paths: `<path d="M11 5.5C11 8.6 8.6 11 5.5 11C2.4 11 0 8.5 0 5.5C0 2.5 2.5 0 5.5 0C8.5 0 11 2.5 11 5.5Z" fill="currentColor" /><path d="M10.2998 15.1992H0.799805V45.6992H10.2998V15.1992Z" fill="currentColor" /><path d="M45.8002 29V45.7H36.3002V30.9C36.3002 27.4 36.2002 22.8 31.4002 22.8C26.6002 22.8 25.7002 26.7 25.7002 30.6V45.7H16.2002V15.2H25.3002V19.4H25.4002C26.7002 17 29.8002 14.5 34.4002 14.5C44.0002 14.5 45.8002 20.8 45.8002 29Z" fill="currentColor" />`,
    },
    {
      label: "YouTube",
      href: "https://www.example.com",
      viewBox: "0 0 48 48",
      paths: `<path fill="currentColor" d="M47.5,14.4c0,0-0.5-3.3-1.9-4.8c-1.8-1.9-3.9-1.9-4.8-2C34.1,7.1,24,7.1,24,7.1h0c0,0-10.1,0-16.8,0.5 c-0.9,0.1-3,0.1-4.8,2c-1.4,1.5-1.9,4.8-1.9,4.8S0,18.3,0,22.2v3.6c0,3.9,0.5,7.8,0.5,7.8s0.5,3.3,1.9,4.8c1.8,1.9,4.2,1.9,5.3,2.1 c3.8,0.4,16.3,0.5,16.3,0.5s10.1,0,16.8-0.5c0.9-0.1,3-0.1,4.8-2c1.4-1.5,1.9-4.8,1.9-4.8s0.5-3.9,0.5-7.8v-3.6 C48,18.3,47.5,14.4,47.5,14.4z M19,30.2l0-13.5l13,6.8L19,30.2z" />`,
    },
    {
      label: "X",
      href: "https://www.example.com",
      viewBox: "0 0 300 301",
      paths: `<path d="M178.57 127.15L290.27 0H263.81L166.78 110.38L89.34 0H0L117.13 166.93L0 300.25H26.46L128.86 183.66L210.66 300.25H300M36.01 19.54H76.66L263.79 281.67H223.13" fill="currentColor" />`,
    },
  ] satisfies SocialLink[],

  /**
   * Absolute profile URLs for schema.org `sameAs`. Kept explicit (rather than
   * derived from `social`) because the LocalBusiness node also lists the
   * company LinkedIn, which isn't in the footer set.
   */
  sameAs: ["https://www.example.com"],

  /**
   * Sitewide service area (mirrors the Google Business Profile city list).
   * Per-page Service schemas keep their own tighter `areaServed`.
   */
  areaServed: [
    { type: "City", name: "Your City" },
    { type: "AdministrativeArea", name: "Your County" },
  ] satisfies AreaServed[],

  /**
   * Demo mode — `null` on every real site. A prospect demo sets this to
   * describe itself, and that one committed value switches on everything a
   * demo needs, wherever it is read:
   *
   *   - the whole site is noindex (src/config/seo.shared.mjs)
   *   - its banner ("Built for <prospect> by …") on every page
   *     (src/data/site-structure.ts → resolveBanner)
   *   - nav and footer links in `hiddenPaths` are dropped (same file)
   *   - lead forms always answer success, and tag the lead source with the
   *     prospect's name (src/lib/leads.ts)
   *
   * A committed value, not an env var: `process.env` inside the Worker is
   * read at REQUEST time, where Cloudflare build variables do not exist, so
   * an env flag would disagree between the prerendered pages and the SSR
   * routes. A branch that carries its own `demo` is always a demo, whatever
   * the dashboard says. `npm run demo` rewrites this block.
   */
  demo: null as DemoConfig | null,
} as const;

/**
 * Convenience named exports — the canonical home for these values lives here.
 * Consumed by the llms endpoints (and the Sanity add-on's portable-text.ts).
 */
export const SITE_URL = SITE.url;
export const SITE_NAME = SITE.name;
export const SITE_SUMMARY = SITE.summary;

import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import ICONS from "./data/service-icons.json";
import {
  BLOG_CATEGORIES,
  BLOG_CTA_ASPECT_RATIOS,
  BLOG_SECTION_CATEGORIES,
} from "./config/blog";
import {
  CASE_STUDY_ASPECT_RATIOS,
  CASE_STUDY_CATEGORIES,
  CASE_STUDY_INDUSTRIES,
  CASE_STUDY_MAX_WIDTHS,
  SECTION_SPACINGS,
} from "./config/case-studies";
import {
  PROJECT_CATEGORY_VALUES,
  PROJECT_PHOTO_LABELS,
} from "./config/projects";
import { SITE } from "./config/site";
import { checked, type RefTarget } from "./lib/content/checks";
import { renderRichText } from "./lib/content/markdown";

/**
 * Content collections — build-time, local files, read through @/lib/content
 * (the Files backend, src/lib/content/files/). How to add and edit entries:
 * .claude/skills/content-files/SKILL.md (services:
 * .claude/skills/component-api/references/service-pages.md).
 *
 * - One file per entry. Its filename is its id and URL slug, in
 *   lowercase-kebab-case (enforced below). `gallery` and `settings` are
 *   single files (`file()` loader).
 * - Photos sit in an `images/` folder beside the entries, referenced by
 *   relative path ("./images/kitchen-hero.webp"); `image()` imports them.
 *   Every image carries non-empty alt text.
 * - Rich text inside JSON is a Markdown string, rendered here once, at
 *   content sync (`richText`): entries carry `{ markdown, html, text }`.
 * - `checked()` (src/lib/content/checks.ts) fails the sync when an image
 *   file, a referenced entry or an MDX body's inline `<BlogCta id>` target
 *   is missing, a body image has no alt text, a body `<VideoEmbed url>` is
 *   not YouTube or Vimeo, or settings.json lacks its "site" key — naming
 *   the file and the field (Astro itself only logs a dangling reference).
 *   In `npm run dev` it re-runs after every save and logs instead. It
 *   also drops entries whose file was deleted, so an emptied folder
 *   builds empty (Astro's glob loader alone would keep them).
 * - Enums come from src/config/, which the Sanity add-on's schema reads too.
 */

/** Where each folder-based collection lives (repo-relative). */
const DIR = {
  services: "src/content/services",
  serviceAreas: "src/content/service-areas",
  blog: "src/content/blog",
  authors: "src/content/authors",
  blogCtas: "src/content/ctas/blog",
  ctaSections: "src/content/ctas/section",
  caseStudies: "src/content/case-studies",
  projects: "src/content/projects",
  testimonials: "src/content/testimonials",
  reviews: "src/content/reviews",
  faqs: "src/content/faqs",
} as const;

/** Where a review can have been left (the schema's `platform`). */
const REVIEW_PLATFORMS = [
  "google",
  "facebook",
  "yelp",
  "angi",
  "nextdoor",
  "thumbtack",
  "bbb",
  /* Left on the business's own website (a testimonials form). */
  "website",
] as const;

/** A reference target: entries are `<dir>/<id>.json` (or `.mdx`). */
const json = (dir: string): RefTarget => ({ dir, ext: "json" });
const mdx = (dir: string): RefTarget => ({ dir, ext: "mdx" });

/**
 * A glob loader whose entry ids are the filenames, rejected unless they are
 * lowercase-kebab-case. Astro's default would slugify them — so
 * "Deck Building.json" would build /services/deck-building while links
 * built from the filename pointed at "/services/Deck Building" (a 404). A
 * "slug" key inside a file is ignored for the same reason. `example`
 * finishes the error message.
 */
function filesIn(dir: string, ext: "json" | "mdx", example: string) {
  return glob({
    pattern: `*.${ext}`,
    base: `./${dir}`,
    generateId: ({ entry }) => {
      const id = entry.slice(0, -(ext.length + 1));
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
        throw new Error(
          `"${entry}" in ${dir}/ must be named in lowercase-kebab-case, e.g. ${example}.`,
        );
      }
      return id;
    },
  });
}

/* ── Shared field rules ────────────────────────────────────────────────── */

const iconNames = Object.keys(ICONS) as [
  keyof typeof ICONS,
  ...(keyof typeof ICONS)[],
];

/** Alt text is required and never empty (CLAUDE.md: no alt=""). */
const alt = z.string().min(1, "Alt text can't be empty");

/** A calendar date. In MDX frontmatter it must be quoted (YAML would
    otherwise read it as a Date). A well-formed but impossible date
    ("2026-02-30") fails too; Astro prefixes each message with the field. */
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const isoDate = z
  .string({ error: 'Write the date as quoted text, e.g. "2026-03-01"' })
  .regex(ISO_DATE, 'Use the format "YYYY-MM-DD", e.g. "2026-03-01"')
  .refine(
    (d) => {
      if (!ISO_DATE.test(d)) return true; // the format rule reports it
      const time = Date.parse(`${d}T00:00:00Z`);
      return (
        !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === d
      );
    },
    {
      error: (issue) =>
        `"${String(issue.input)}" is not a real date — check the month and day`,
    },
  );

/** A site path ("/contact") or a full URL. */
const href = z
  .string()
  .regex(
    /^(\/|https?:\/\/|mailto:|tel:)/,
    'Use a site path like "/contact" or a full URL like "https://example.com"',
  );

/** A full web address. */
const webUrl = z.url({
  protocol: /^https?$/,
  error: 'Use a full URL starting with "https://"',
});

/** Markdown, rendered at content sync to { markdown, html, text }. */
const richText = z.string().min(1).transform(renderRichText);

/** Per-page SEO overrides; every field optional. */
const seo = <I extends z.ZodType>(ogImage: I) =>
  z
    .object({
      metaTitle: z.string().min(1).optional(),
      metaDescription: z.string().min(1).optional(),
      ogTitle: z.string().min(1).optional(),
      ogDescription: z.string().min(1).optional(),
      ogImage: ogImage.optional(),
    })
    .optional();

/* ── Collections ───────────────────────────────────────────────────────── */

/* `services`: one JSON file per service page; the filename is the URL slug
   (/services/<filename>), used as-is by both the page route and the nav
   (src/lib/service-nav.ts). Field guide and copy rules:
   .claude/skills/component-api/references/service-pages.md. */
const services = defineCollection({
  loader: checked(
    filesIn(
      DIR.services,
      "json",
      '"deck-building.json" — the filename becomes the URL /services/<name>',
    ),
  ),
  schema: ({ image }) =>
    z.object({
      /** Service name — page title base, breadcrumb, card title. */
      title: z.string().min(1),
      /** Shorter label for the nav dropdown and footer (defaults to title). */
      navLabel: z.string().optional(),
      /**
       * Which menu the service sits in — "Residential", "Commercial". With
       * any service grouped, the nav and footer show one dropdown/column per
       * group (in order of first appearance) instead of one "Services".
       */
      group: z.string().min(1).optional(),
      /** Sort order in the nav, footer and related cards (lower first). */
      order: z.number().default(100),
      seoTitle: z.string().min(1),
      seoDescription: z.string().min(1).max(160),
      /** Text on this service's card in "related services". */
      cardText: z.string().min(1),
      cardImage: image(),
      cardImageAlt: alt,
      icon: z.enum(iconNames).optional(),
      hero: z.object({
        eyebrow: z.string().optional(),
        /** HTML allowed; wrap accent words in <strong>. */
        heading: z.string().min(1),
        text: z.string().min(1),
        image: image(),
        imageAlt: alt,
        /** Estate page: the main button, instead of the estimate pop-up. */
        primaryCta: z
          .object({ label: z.string().min(1), href: z.string().min(1) })
          .optional(),
        /** Estate page: a second, outline button (`icon: "download"` for a PDF). */
        secondaryCta: z
          .object({
            label: z.string().min(1),
            href: z.string().min(1),
            icon: z.enum(["download"]).optional(),
          })
          .optional(),
      }),
      /**
       * Who the page sells to (estate page). `contractor`: a photo hero, a
       * spec bar, benefits, equipment, projects and upkeep, no reviews or
       * FAQ on the page (the design for a commercial service).
       */
      buyer: z.enum(["homeowner", "contractor"]).optional(),
      /** Contractor page: label over value ("Spec section" / "03 35 00"). */
      specs: z
        .array(z.object({ label: z.string().min(1), value: z.string().min(1) }))
        .optional(),
      /** Contractor page: why owners pick it, ruled two or three across. */
      benefits: z
        .object({
          eyebrow: z.string().optional(),
          heading: z.string().min(1),
          items: z
            .array(
              z.object({ title: z.string().min(1), text: z.string().min(1) }),
            )
            .min(2),
        })
        .optional(),
      /** Contractor page: the machines and crew, beside a photo, on dark. */
      equipment: z
        .object({
          eyebrow: z.string().optional(),
          heading: z.string().min(1),
          paragraphs: z.array(z.string().min(1)).min(1),
          image: image(),
          imageAlt: alt,
          cta: z
            .object({ label: z.string().min(1), href: z.string().min(1) })
            .optional(),
        })
        .optional(),
      /** Contractor page: finished floors as photo cards, a link beside the heading. */
      work: z
        .object({
          heading: z.string().min(1),
          link: z
            .object({ label: z.string().min(1), href: z.string().min(1) })
            .optional(),
          items: z
            .array(
              z.object({
                title: z.string().min(1),
                caption: z.string().optional(),
                image: image(),
                imageAlt: alt,
                href: z.string().optional(),
              }),
            )
            .min(2)
            .max(4),
        })
        .optional(),
      /** Contractor page: the upkeep routine, numbered, beside an intro. */
      maintenance: z
        .object({
          eyebrow: z.string().optional(),
          heading: z.string().min(1),
          text: z.string().optional(),
          steps: z.array(z.string().min(1)).min(2),
        })
        .optional(),
      /**
       * Three or four proof points for the StatsStrip — only real proof
       * (years, the rating, hours they really keep); never a filler fourth.
       */
      highlights: z
        .array(z.object({ value: z.string().min(1), label: z.string().min(1) }))
        .min(3)
        .max(4),
      scope: z.object({
        /** Small label over the heading (the estate page: "What it is"). */
        eyebrow: z.string().optional(),
        heading: z.string().min(1),
        intro: z.string().optional(),
        /** 1-3 paragraphs about this kind of work, beside the photo. */
        paragraphs: z.array(z.string().min(1)).optional(),
        /** The photo beside them; falls back to cardImage. Needs imageAlt. */
        image: image().optional(),
        imageAlt: alt.optional(),
        items: z
          .array(
            z.object({
              title: z.string().min(1),
              text: z.string().min(1),
              icon: z.enum(iconNames).optional(),
            }),
          )
          .optional(),
      }),
      included: z.object({
        heading: z.string().min(1),
        text: z.string().optional(),
        items: z.array(z.string().min(1)).min(1),
        images: z.array(z.object({ src: image(), alt })).length(2),
      }),
      /** Optional: falls back to the site-wide steps in settings.json (`process`). */
      process: z
        .object({
          eyebrow: z.string().optional(),
          heading: z.string().min(1),
          steps: z
            .array(
              z.object({ title: z.string().min(1), text: z.string().min(1) }),
            )
            .min(1),
        })
        .optional(),
      /** The rating summary over the reviews ("5 out of 5 · Based on 14 reviews"). */
      reviewSummary: z
        .object({
          rating: z.number().min(1).max(5),
          count: z.number().int().positive().optional(),
          /** The star line's words ("78 five-star reviews on Google"; estate page). */
          text: z.string().min(1).optional(),
        })
        .optional(),
      faqs: z
        .array(
          z.object({ question: z.string().min(1), answer: z.string().min(1) }),
        )
        .min(2),
      cta: z.object({
        heading: z.string().min(1),
        text: z.string().optional(),
        /** What happens after they reach out, one line a step (estate page). */
        steps: z.array(z.string().min(1)).optional(),
        /** Estate page: the button, instead of the estimate pop-up. */
        button: z
          .object({ label: z.string().min(1), href: z.string().min(1) })
          .optional(),
      }),
      /* The estate service page's extra sections (the look's
         pages: "estate"); each drops out when absent. */
      /** Before-and-after pairs, picked with chips. */
      beforeAfter: z
        .object({
          eyebrow: z.string().optional(),
          heading: z.string().min(1),
          text: z.string().optional(),
          items: z
            .array(
              z.object({
                title: z.string().min(1),
                before: image(),
                beforeAlt: alt,
                after: image(),
                afterAlt: alt,
              }),
            )
            .min(1)
            .max(4),
        })
        .optional(),
      /** The choices a customer makes (sheen, color, pattern): photo cards. */
      options: z
        .object({
          eyebrow: z.string().optional(),
          heading: z.string().min(1),
          items: z
            .array(
              z.object({
                title: z.string().min(1),
                text: z.string().min(1),
                image: image(),
                imageAlt: alt,
              }),
            )
            .min(2)
            .max(4),
        })
        .optional(),
      /** Where it works: a heading, a line (HTML links allowed) and square photos. */
      gallery: z
        .object({
          heading: z.string().min(1),
          text: z.string().optional(),
          images: z
            .array(z.object({ src: image(), alt }))
            .min(2)
            .max(4),
        })
        .optional(),
      /** Town links under the FAQ. `link`: each town's page, `{town}` = its kebab-case name. */
      cities: z
        .object({
          heading: z.string().min(1),
          towns: z.array(z.string().min(1)).min(1),
          link: z.string().optional(),
        })
        .optional(),
    }),
});

/* `serviceAreas`: one JSON file per REGION the business serves
   (/service-areas/<filename>), grouping its towns. Never a page per town or
   per service × town: near-identical pages are doorway pages to Google.
   A region page needs its own local writing (2+ paragraphs); real local
   proof (a review or job from one of its towns, or a local fact from the
   business) is what makes it rank — add it as it comes in, never filler. Field guide:
   .claude/skills/component-api/references/local-service.md. */
const serviceAreas = defineCollection({
  loader: checked(
    filesIn(
      DIR.serviceAreas,
      "json",
      '"ellis-county.json" — the filename becomes the URL /service-areas/<name>',
    ),
  ),
  schema: ({ image }) =>
    z
      .object({
        /** Region name: page title base, breadcrumb, card title. */
        title: z.string().min(1),
        /** Sort order on the hub and in the footer (lower first). */
        order: z.number().default(100),
        seoTitle: z.string().min(1),
        seoDescription: z.string().min(1).max(160),
        /** The towns in this region (each one of SITE.serviceAreas, checked below). */
        towns: z.array(z.string().min(1)).min(1),
        /** One line on the hub's region card. */
        cardText: z.string().min(1),
        hero: z.object({
          eyebrow: z.string().optional(),
          /** HTML allowed; wrap accent words in <strong>. */
          heading: z.string().min(1),
          text: z.string().min(1),
          image: image(),
          imageAlt: alt,
        }),
        /** Written for THIS region: its pests, homes, seasons. */
        local: z.object({
          heading: z.string().min(1),
          paragraphs: z.array(z.string().min(1)).min(2),
        }),
        /** Local facts from the business (a neighbourhood, a landmark job). */
        facts: z.array(z.string().min(1)).optional(),
        /** Real, attributed reviews from customers in this region's towns. */
        reviews: z
          .array(
            z.object({
              text: z.string().min(1),
              name: z.string().min(1),
              town: z.string().min(1),
            }),
          )
          .optional(),
        /** Real jobs in this region: a photo and a line each. */
        jobs: z
          .array(
            z.object({
              image: image(),
              imageAlt: alt,
              town: z.string().min(1),
              caption: z.string().min(1),
            }),
          )
          .optional(),
        faqs: z
          .array(
            z.object({
              question: z.string().min(1),
              answer: z.string().min(1),
            }),
          )
          .min(2),
        cta: z.object({
          heading: z.string().min(1),
          text: z.string().optional(),
        }),
      })
      .superRefine((area, ctx) => {
        area.towns.forEach((town, i) => {
          if (!(SITE.serviceAreas as readonly string[]).includes(town))
            ctx.addIssue({
              code: "custom",
              path: ["towns", i],
              message: `"${town}" isn't in SITE.serviceAreas (src/config/site.ts). Add it there, run npm run map, or fix the spelling.`,
            });
        });
        for (const [key, list] of [
          ["reviews", area.reviews ?? []],
          ["jobs", area.jobs ?? []],
        ] as const)
          list.forEach((item, i) => {
            if (!area.towns.includes(item.town))
              ctx.addIssue({
                code: "custom",
                path: [key, i, "town"],
                message: `"${item.town}" isn't one of this region's towns (${area.towns.join(", ")}).`,
              });
          });
      }),
});

/** Blog posts: MDX — frontmatter here, the body is the post. */
const blog = defineCollection({
  loader: checked(
    filesIn(
      DIR.blog,
      "mdx",
      '"spring-checklist.mdx" — the filename becomes the URL /blog/<name>',
    ),
    {
      refs: {
        author: json(DIR.authors),
        relatedPosts: mdx(DIR.blog),
        cta: json(DIR.blogCtas),
        ctaSection: json(DIR.ctaSections),
      },
      bodyCtas: json(DIR.blogCtas),
    },
  ),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        /** Card excerpt and meta description. */
        description: z.string().min(1).max(300),
        date: isoDate,
        /** Last meaningful edit (JSON-LD dateModified); defaults to `date`. */
        updated: isoDate.optional(),
        categories: z.array(z.enum(BLOG_CATEGORIES)).min(1),
        /** The /blog section this post appears under (else its first category). */
        primaryCategory: z.enum(BLOG_SECTION_CATEGORIES).optional(),
        image: image(),
        imageAlt: alt,
        author: reference("authors"),
        featured: z.boolean().default(false),
        /** A YouTube watch or youtu.be URL shown instead of the hero image
          (Shorts and Vimeo links do not embed here; use <VideoEmbed> in
          the body). */
        video: webUrl.optional(),
        /** Up to three hand-picked related posts. */
        relatedPosts: z.array(reference("blog")).max(3).default([]),
        faqs: z
          .array(z.object({ question: z.string().min(1), answer: richText }))
          .default([]),
        /** Overrides the site default end-of-post CTA (settings.json). */
        cta: reference("blogCtas").optional(),
        /** Overrides the site default CTA section (settings.json). */
        ctaSection: reference("ctaSections").optional(),
        seo: seo(image()),
      })
      .superRefine((post, ctx) => {
        if (
          post.primaryCategory &&
          !(post.categories as readonly string[]).includes(post.primaryCategory)
        )
          ctx.addIssue({
            code: "custom",
            path: ["primaryCategory"],
            message: `Also list "${post.primaryCategory}" in categories — the category archive pages are built from categories.`,
          });
      }),
});

const authors = defineCollection({
  loader: checked(
    filesIn(
      DIR.authors,
      "json",
      '"jane-doe.json" — posts name it as author: "jane-doe"',
    ),
  ),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      avatar: image().optional(),
      /** Defaults to the author's name. */
      avatarAlt: alt.optional(),
    }),
});

const blogCtas = defineCollection({
  loader: checked(
    filesIn(
      DIR.blogCtas,
      "json",
      '"free-estimate.json" — posts name it as cta: "free-estimate"',
    ),
  ),
  schema: ({ image }) =>
    z.object({
      heading: z.string().min(1),
      body: z.string().min(1).max(280),
      image: image(),
      imageAlt: alt,
      aspectRatio: z.enum(BLOG_CTA_ASPECT_RATIOS).default("portrait"),
      linkUrl: href,
      linkLabel: z.string().min(1),
    }),
});

const ctaSections = defineCollection({
  loader: checked(
    filesIn(
      DIR.ctaSections,
      "json",
      '"book-a-call.json" — pages name it as ctaSection: "book-a-call"',
    ),
  ),
  schema: ({ image }) =>
    z
      .object({
        heading: z.string().min(1),
        text: z.string().min(1).max(280),
        primaryButtonLabel: z.string().min(1),
        primaryButtonHref: href,
        secondaryButtonLabel: z.string().min(1).optional(),
        secondaryButtonHref: href.optional(),
        backgroundImage: image(),
        imageAlt: alt,
        /** Darkness of the overlay on the photo, 0–100 (default 80). */
        overlayStrength: z.number().int().min(0).max(100).optional(),
      })
      .superRefine((cta, ctx) => {
        if (
          Boolean(cta.secondaryButtonLabel) !== Boolean(cta.secondaryButtonHref)
        )
          ctx.addIssue({
            code: "custom",
            path: [
              cta.secondaryButtonLabel
                ? "secondaryButtonHref"
                : "secondaryButtonLabel",
            ],
            message:
              "Set both secondaryButtonLabel and secondaryButtonHref, or neither.",
          });
      }),
});

/** Site-wide defaults: one object keyed "site" (checked() requires it). */
const SETTINGS_FILE = "src/content/settings.json";
const settings = defineCollection({
  loader: checked(file(SETTINGS_FILE), {
    refs: {
      defaultBlogCta: json(DIR.blogCtas),
      defaultCtaSection: json(DIR.ctaSections),
    },
    required: { file: SETTINGS_FILE, ids: ["site"] },
  }),
  schema: z.object({
    defaultBlogCta: reference("blogCtas").optional(),
    defaultCtaSection: reference("ctaSections").optional(),
    /** The "how it works" steps every service page shows without its own. */
    process: z
      .object({
        heading: z.string().min(1),
        text: z.string().min(1).optional(),
        steps: z
          .array(
            z.object({ title: z.string().min(1), text: z.string().min(1) }),
          )
          .min(2),
      })
      .optional(),
  }),
});

const caseStudies = defineCollection({
  loader: checked(
    filesIn(
      DIR.caseStudies,
      "json",
      '"smith-kitchen.json" — the filename becomes the URL /case-studies/<name>',
    ),
    { refs: { ctaSection: json(DIR.ctaSections) } },
  ),
  schema: ({ image }) => {
    const spacing = {
      sectionSpacing: z.enum(SECTION_SPACINGS).optional(),
      sectionSpacingTop: z.enum(SECTION_SPACINGS).optional(),
      sectionSpacingBottom: z.enum(SECTION_SPACINGS).optional(),
    };
    const ratio = {
      aspectRatio: z.enum(CASE_STUDY_ASPECT_RATIOS).optional(),
      customAspectRatio: z
        .string()
        .regex(
          /^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/,
          'Write a ratio as "width / height", e.g. "4 / 3"',
        )
        .optional(),
    };
    /* The flexible body: one block per layout, the same fields as the
       Sanity add-on's blocks (its src/sanity/schemaTypes/caseStudy.ts). */
    const block = z.discriminatedUnion("type", [
      z.object({
        type: z.literal("richText"),
        body: richText,
        maxWidth: z.enum(CASE_STUDY_MAX_WIDTHS).optional(),
        ...spacing,
      }),
      z.object({
        type: z.literal("richTextLeft"),
        body: richText,
        maxWidth: z.enum(CASE_STUDY_MAX_WIDTHS).optional(),
        ...spacing,
      }),
      z.object({
        type: z.literal("richTextColumns"),
        body: richText,
        ...spacing,
      }),
      z.object({
        type: z.literal("richTextWithImage"),
        body: richText,
        image: image(),
        imageAlt: alt,
        transparent: z.boolean().optional(),
        objectFit: z.enum(["cover", "contain"]).optional(),
        ...ratio,
        ...spacing,
      }),
      z.object({
        type: z.literal("fullWidthImage"),
        image: image(),
        imageAlt: alt,
        transparent: z.boolean().optional(),
        ...ratio,
        ...spacing,
      }),
      z.object({
        type: z.literal("imageGrid"),
        images: z
          .array(
            z.object({
              image: image(),
              alt,
              transparent: z.boolean().optional(),
            }),
          )
          .min(2),
        ...ratio,
        ...spacing,
      }),
      z.object({
        type: z.literal("stats"),
        items: z
          .array(
            z.object({ value: z.string().min(1), label: z.string().min(1) }),
          )
          .min(1),
        ...spacing,
      }),
    ]);
    return z
      .object({
        title: z.string().min(1),
        description: z.string().min(1).max(300),
        client: z.string().min(1),
        image: image(),
        imageAlt: alt,
        date: isoDate,
        updated: isoDate.optional(),
        featured: z.boolean().default(false),
        /** Not published yet: the card links to liveUrl, no page is built. */
        comingSoon: z.boolean().default(false),
        categories: z.array(z.enum(CASE_STUDY_CATEGORIES)).min(1),
        industries: z.array(z.enum(CASE_STUDY_INDUSTRIES)).min(1),
        timeline: z.string().min(1).optional(),
        liveUrl: webUrl.optional(),
        /** The hero slider. */
        galleryImages: z.array(z.object({ src: image(), alt })).default([]),
        content: z.array(block).default([]),
        ctaSection: reference("ctaSections").optional(),
        seo: seo(image()),
      })
      .superRefine((study, ctx) => {
        if (study.comingSoon && !study.liveUrl)
          ctx.addIssue({
            code: "custom",
            path: ["liveUrl"],
            message:
              "Add liveUrl — a coming-soon case study links to the live site instead of a page.",
          });
      });
  },
});

const projects = defineCollection({
  loader: checked(
    filesIn(
      DIR.projects,
      "json",
      '"smith-kitchen.json" — the filename becomes the URL /projects/<name>',
    ),
  ),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      category: z.enum(PROJECT_CATEGORY_VALUES),
      /** As it should read, e.g. "Springfield, IL". */
      location: z.string().min(1).optional(),
      /** The service the job used, e.g. "Kitchen remodeling". */
      service: z.string().min(1).optional(),
      /** The write-up (Markdown). */
      description: richText.optional(),
      /** One line for its card ("Carpet glue removed, then acid stained."); else the write-up. */
      summary: z.string().min(1).optional(),
      /** Label over value facts on its page ("Scope", "Size", "Completed"). */
      specs: z
        .array(z.object({ label: z.string().min(1), value: z.string().min(1) }))
        .optional(),
      /** The job in steps, numbered on its page ("What we did" / "…"). */
      story: z
        .array(z.object({ title: z.string().min(1), text: z.string().min(1) }))
        .optional(),
      quote: z
        .object({
          text: z.string().min(1),
          name: z.string().min(1).optional(),
        })
        .optional(),
      heroImage: image(),
      imageAlt: alt,
      photos: z
        .array(
          z.object({
            src: image(),
            alt,
            label: z.enum(PROJECT_PHOTO_LABELS).optional(),
          }),
        )
        .default([]),
      completed: isoDate.optional(),
      featured: z.boolean().default(false),
      /** Meta description; else the start of the write-up. */
      seoDescription: z.string().min(1).optional(),
    }),
});

/** Gallery: one array in src/content/gallery.json; each item needs an id. */
const gallery = defineCollection({
  loader: checked(file("src/content/gallery.json"), {
    refs: { project: json(DIR.projects) },
  }),
  schema: ({ image }) =>
    z.object({
      image: image(),
      alt,
      caption: z.string().min(1).max(60),
      category: z.enum(PROJECT_CATEGORY_VALUES),
      location: z.string().min(1).optional(),
      /** The project the photo belongs to (adds its title to the caption). */
      project: reference("projects").optional(),
      added: isoDate,
    }),
});

const testimonials = defineCollection({
  loader: checked(
    filesIn(
      DIR.testimonials,
      "json",
      '"jane-doe.json" — <SingleTestimonial name> looks testimonials up by name',
    ),
  ),
  schema: ({ image }) =>
    z
      .object({
        name: z.string().min(1),
        role: z.string().min(1).optional(),
        company: z.string().min(1).optional(),
        quote: z.string().min(1),
        avatar: image().optional(),
        /** Required with an avatar — usually the person's name. */
        avatarAlt: alt.optional(),
        website: webUrl.optional(),
        stars: z.number().int().min(1).max(5).optional(),
        featured: z.boolean().default(false),
        /** Sort order, lowest first. */
        order: z.number().int().min(0).default(100),
      })
      .superRefine((t, ctx) => {
        if (t.avatar && !t.avatarAlt)
          ctx.addIssue({
            code: "custom",
            path: ["avatarAlt"],
            message:
              'Add avatarAlt (usually the person\'s name) — "avatar" is set, and every image needs alt text.',
          });
      }),
});

/* `reviews`: one JSON file per review, kept for the whole site. A review
   shows on the service pages it is tagged with (`services`), then fills
   the rest in `featured` / `order` order (src/lib/reviews.ts). Only real,
   attributed 4 and 5 star reviews belong here — the schema can't prove a
   review is real; the demo skill says how they are sourced. */
const reviews = defineCollection({
  loader: checked(
    filesIn(
      DIR.reviews,
      "json",
      '"jane-d.json" — the filename is only an id; name the reviewer inside',
    ),
    { refs: { services: json(DIR.services) } },
  ),
  schema: ({ image }) =>
    z
      .object({
        /** The reviewer's name as the platform shows it ("Jane D."). */
        name: z.string().min(1),
        /** Stars. The site never shows a review below 4. */
        rating: z.union([z.literal(4), z.literal(5)]),
        /** The line the cards show (an excerpt is fine). */
        text: z.string().min(1),
        /** The whole review, word for word (the /reviews page). Defaults to text. */
        full: z.string().min(1).optional(),
        /** As the platform words it ("a year ago") or a date. */
        date: z.string().min(1).optional(),
        /** Where the review was left. */
        platform: z.enum(REVIEW_PLATFORMS),
        /** The service pages it belongs to (filenames in src/content/services). */
        services: z.array(reference("services")).optional(),
        featured: z.boolean().default(false),
        /** Sort order, lowest first. */
        order: z.number().int().min(0).default(100),
        /** The line under the name ("Panel upgrade · Round Rock"). Defaults to "<Platform> review". */
        meta: z.string().min(1).optional(),
        /** Who they are, when it matters ("General contractor"). */
        role: z.string().min(1).optional(),
        /** Reviewer photo. Needs avatarAlt. */
        avatar: image().optional(),
        /** Required with an avatar: usually the reviewer's name. */
        avatarAlt: alt.optional(),
      })
      .superRefine((review, ctx) => {
        if (review.avatar && !review.avatarAlt)
          ctx.addIssue({
            code: "custom",
            path: ["avatarAlt"],
            message:
              'Add avatarAlt (usually the reviewer\'s name) — "avatar" is set, and every image needs alt text.',
          });
      }),
});

/* `faqs`: the site-wide questions, one JSON file per FAQ. The FAQ section
   shows them by `order` (src/lib/faqs.ts). Answers take inline HTML. */
const faqs = defineCollection({
  loader: checked(
    filesIn(
      DIR.faqs,
      "json",
      '"do-you-offer-free-estimates.json" — the filename is only an id; the question goes inside',
    ),
  ),
  schema: z.object({
    question: z.string().min(1),
    /** Inline HTML allowed (`<br><br>`, `<strong>`, `<a href>`). */
    answer: z.string().min(1),
    /** Sort order, lowest first. */
    order: z.number().int().min(0).default(100),
  }),
});

export const collections = {
  services,
  serviceAreas,
  blog,
  authors,
  blogCtas,
  ctaSections,
  settings,
  caseStudies,
  projects,
  gallery,
  testimonials,
  reviews,
  faqs,
};

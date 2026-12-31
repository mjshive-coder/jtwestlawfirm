# Content guide

This site uses Astro content collections. New Markdown from other writers should follow this guide.

## Folders and URLs

| Collection | Folder                   | URL                                                                              |
| ---------- | ------------------------ | -------------------------------------------------------------------------------- |
| Guides     | `src/content/guides/`    | `/probate/`, `/probate/<slug>/`, `/estate-planning/`, `/estate-planning/<slug>/` |
| Locations  | `src/content/locations/` | `/locations/<slug>/`                                                             |
| Articles   | `src/content/articles/`  | `/resources/<slug>/`                                                             |
| Downloads  | `src/content/downloads/` | `/resources/<slug>/`                                                             |

Hub files are `src/content/guides/probate.md` and `src/content/guides/estate-planning.md`. Child guides live in the matching subfolder. The filename, without `.md`, becomes the slug.

Examples:

- `src/content/guides/probate/small-estate-affidavit.md` → `/probate/small-estate-affidavit/`
- `src/content/locations/coeur-dalene.md` → `/locations/coeur-dalene/`
- `src/content/articles/2026-12-31-what-to-gather-after-a-death.md` → `/resources/what-to-gather-after-a-death/`

Use trailing slashes. Do not create a Markdown file whose slug collides with a dedicated page such as `/resources/first-steps-after-a-loss-idaho/`.

## Required and optional frontmatter

All collections require `title` and `description`.

Optional on every collection:

- `answer`: answer-first paragraph shown under the title
- `faq`: list of `{ q, a }` items. If present, the page emits FAQPage JSON-LD from that list
- `draft`: if true, the page is not built
- `updated`: date
- `attorneyReview`: set true for newly drafted legal content until an attorney reviews it

Guides also require `hub`: `probate` or `estate-planning`. `order` is optional.

Locations also require `region` and `priority` (lower number appears first). `courthouse` is optional and must be a verified public fact.

Articles also require `publishDate`, `category`, and `excerpt`. `image` and `imageAlt` are optional. A future `publishDate` or `draft: true` keeps the article off the site until a later build.

Downloads also require `file`, a path under `public/`, such as `/downloads/first-steps-after-a-loss-idaho.pdf`. `ctaLabel` is optional.

### Example guide

```md
---
title: Idaho small estate affidavit
description: General information about Idaho's small estate affidavit.
answer: A successor may be able to collect certain personal property by affidavit if the statutory requirements are met.
hub: probate
attorneyReview: true
faq:
  - q: Does the affidavit transfer a house?
    a: The affidavit statute is written for personal property. Real estate often needs another procedure.
---

Body text in Markdown.
```

## FAQs

Put page-specific FAQs in frontmatter. The page template renders them and generates FAQPage schema. The sitewide FAQ remains at `/faq/`.

## Images

Store content images in `src/assets/images/` and reference them from pages with `astro:assets` when the page is an Astro file. For Markdown, use a path the build can resolve, and always provide meaningful alt text in `imageAlt` when an image is informative.

The firm logo is `src/assets/images/logo-letterhead.png`. Do not replace it with the reverse logo on a dark background unless the header itself is dark.

## Review and disclaimer requirements

- Do not invent credentials, results, testimonials, reviews, awards, bar numbers, fees, or a street address.
- Legal pages must stay general, avoid guarantees, and note when rules vary by state.
- Idaho-specific statements must match current Idaho law. The small-estate page uses Idaho Code section 15-3-1201: a $100,000 probate-estate limit and a 30-day waiting period, stated as general information.
- Newly drafted legal content is listed below for attorney review. Do not put visible "TODO" placeholders on the public pages.
- Forms must say that submitting the form does not create an attorney-client relationship and that visitors should not send confidential information until engagement.
- The footer carries the attorney-advertising disclaimer.

## Office address

`src/data/site.ts` has empty `office` fields. The footer and contact page hide the office block while those fields are empty.

TODO(client): add the real office street address and hours from the client before publishing a local address. Ethics rules may require a bona fide office address. Do not invent one.

## Pages waiting for attorney review

- `/probate/` and its child guides
- `/estate-planning/` and its child guides
- `/locations/` pages
- `/resources/` articles
- `/resources/first-steps-after-a-loss-idaho/` and the unpublished checklist outline
- `/faq/`
- `/privacy/`
- `/disclaimer/`

## Weekly article workflow

The firm publishes about one article a week. Do not add a large batch of thin topics at once. Hold unused topics for the pipeline.

Adding a post is one step: drop a Markdown file into `src/content/articles/`. No page file is required. The listing, category page, latest-articles blocks, sitemap, and RSS feed pick it up on the next build.

### File naming

Use `YYYY-MM-DD-slug.md`. The date prefix is for the writers. It is stripped from the URL.

Example: `src/content/articles/2027-01-07-idaho-creditor-claims.md` → `/resources/idaho-creditor-claims/`

`slug.md` still works, but new weekly posts should use the dated filename.

Do not use these slugs: `category`, `first-steps-after-a-loss-idaho`.

### Frontmatter template

```md
---
title: Short article title
description: One-sentence meta description.
excerpt: One or two sentences for the articles listing and latest-articles cards.
answer: Answer-first paragraph shown under the title.
publishDate: 2027-01-07
category: probate
draft: false
attorneyReview: true
faq:
  - q: A question a reader would ask
    a: A short general answer. This list generates FAQPage schema.
---

Body in Markdown. Link to the relevant hub, guide, or location page.
```

### Allowed categories

- `probate`
- `estate-planning`
- `after-a-loss`

`/resources/` is the canonical articles section. `/blog/` redirects there. Category pages are `/resources/category/<category>/`.

### Scheduling

An article is published only when `draft` is not true and `publishDate` is not in the future at build time. The comparison uses the build clock.

Cloudflare rebuilds when `main` is pushed. A future-dated post goes live on the first build after its date. Pushing the file early does not publish it. If no build runs after the date, the post stays hidden until the next build.

### Internal linking

Each article should link to at least one relevant hub, guide, or location page, such as `/probate/`, `/estate-planning/wills/`, or `/locations/coeur-dalene/`.

### Images

Images are optional. If used, set `image` and `imageAlt`. Store files in `src/assets/images/`. Do not use decorative images that imply a result, a client, or a credential the firm has not confirmed.

### Topic backlog

The Idaho Probate Content Bot will supply a content calendar. Do not invent a full topic list in the repository. Launch articles are only the modest migrated set.

## Held-back location pages

`/locations/coeur-dalene/` is the launch location page. Draft files remain for North Idaho, Boise, Idaho Falls, and Texas so they can be published later with fuller local content. Do not publish thin doorway pages.

## PDF

`public/downloads/first-steps-after-a-loss-idaho.pdf` is intentionally absent. Until that file exists, the download CTA says to request the checklist.

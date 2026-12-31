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
- `attorneyReview`: set `true` or `pending` for newly drafted legal content until an attorney reviews it. Scheduled articles use `pending`.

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

`src/data/site.ts` has empty `office` fields, including optional `latitude` and `longitude`. The footer, contact page, and Organization schema read those fields. While the street address is empty, the office block and schema address stay hidden. The footer still shows the responsible-attorney line: James West, J. West Law Firm, PLLC.

TODO(client): confirm the real office street address, hours, and map coordinates before filling them in. A content draft listed 2874 Red Cedar Ct, Coeur d'Alene, ID 83815 and 208-446-2058. Those values were not published because the firm has not confirmed them. The public phone remains 888-413-2595. Do not invent an address.

## Pages waiting for attorney review

- `/probate/` and its child guides, including `/probate/does-a-will-avoid-probate/`
- `/estate-planning/` and its child guides
- `/locations/coeur-dalene/`
- Held-back `/locations/boise/` draft
- `/resources/` articles, including the 2027-01-04 and 2027-01-11 posts marked `attorneyReview: pending`
- `/resources/first-steps-after-a-loss-idaho/` and the checklist PDF
- `/faq/`
- `/privacy/`
- `/disclaimer/`

### Removed or softened before publication

- Filing-fee amounts and e-filing claims were not published. Pages say fees can change and should be confirmed with the clerk.
- Newspaper publication-cost ranges were not published.
- Small-estate notarization was not stated as required or not required. The page says to sign the affidavit as required.
- Local clerk processing-time ranges were not published.
- Transfer-on-death deed bill status was softened. The page says not to assume a TOD deed is available in Idaho.
- The 2027 federal estate-tax exclusion dollar amount was removed.
- The unconfirmed office address and 208-446-2058 phone were not published on site pages.
- A claim that the firm serves specific additional North Idaho counties was not expanded beyond the existing North Idaho description.
- Boise courthouse details remain only in the unpublished draft and should be rechecked before that page goes live.

## PDF

The checklist PDF is stored, but the public call to action stays in request mode while `checklistApproved` is false.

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
attorneyReview: pending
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

Weeks 1 and 2 are in the articles collection with future publish dates. The attorney must review them before those dates. Weeks 3–12 are titles and dates only:

| Date       | Title                                                                             |
| ---------- | --------------------------------------------------------------------------------- |
| 2027-01-18 | How Much Does Probate Cost in Idaho? What Drives the Cost                         |
| 2027-01-25 | Filing Taxes After a Death in Idaho: The Final Return and Estate Income Tax       |
| 2027-02-01 | Does Idaho Have an Estate Tax or Inheritance Tax?                                 |
| 2027-02-08 | Personal Representative Duties in Idaho: A Checklist (Including Out-of-State PRs) |
| 2027-02-15 | Why Idaho's Small Estate Affidavit Can't Transfer a House                         |
| 2027-02-22 | Surviving Spouse Options in Idaho: Community Property and Summary Administration  |
| 2027-03-01 | Spring Cleaning for Your Paperwork: Building an Estate Document Folder            |
| 2027-03-08 | Died Owning North Idaho Property but Lived Elsewhere? Ancillary Probate in Idaho  |
| 2027-03-15 | Lake and Cabin Property in North Idaho: How Vacation Homes Pass to Heirs          |
| 2027-03-22 | Starting the Estate Conversation With Family Before Easter                        |

## For content contributors

The content writer's files use a different collection and root-level URLs. Map them into this site as follows. Do not publish their `/<slug>/` paths.

| Their field                          | Our field                                                                                               |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `title`                              | `title`                                                                                                 |
| `metaDescription`                    | `description`                                                                                           |
| `metaTitle`                          | Use as the page title only if it fits our title style                                                   |
| `slug`                               | Filename slug. Guides live under `/probate/` or `/estate-planning/`. Articles live under `/resources/`. |
| `faqs[].question` / `faqs[].answer`  | `faq[].q` / `faq[].a`                                                                                   |
| `pubDate`                            | `publishDate`                                                                                           |
| `draft`                              | `draft`                                                                                                 |
| `reviewedBy`                         | `attorneyReview: pending` until review                                                                  |
| `county`, `city`, `judicialDistrict` | Location frontmatter `region`, plus body text                                                           |
| `sources`                            | Keep for editorial reference. Not required on the page.                                                 |
| `responsibleAttorney`                | Do not paste into the body. The footer line comes from `src/data/site.ts`.                              |

Their internal links such as `/idaho-small-estate-affidavit/` must be rewritten to our URLs. `public/_redirects` also maps those old slugs.

## Checklist flag

`public/downloads/first-steps-after-a-loss-idaho.pdf` is in the repository. `checklistApproved` in `src/data/site.ts` is `false`, so the site still says to request the checklist. Set the flag to `true` only after attorney approval. The stored PDF still contains the unconfirmed street address and local phone from the content draft, so review the file before opening the download.

## Held-back location pages

`/locations/coeur-dalene/` is the launch location page. Draft files remain for North Idaho, Boise, Idaho Falls, and Texas so they can be published later with fuller local content. Do not publish thin doorway pages.

---
name: headless-step-content-model
description: "Step 4 (content model) of the Hostinger Headless flow. Prepare phase: turns brief.md into a content helper (content-model.md) — fixed Title/Description plus a tailored generation prompt per section (Navigation, Pages, Articles) — and generates the drafts/images, no live backend needed. Push phase: routes to the backend subfolder to create it the backend's way once provision is ready."
---

# headless-step-content-model

Two phases around the **instance barrier** (see the top-level `SKILL.md`):

- **Prepare — no instance.** Build the content helper from `brief.md` and generate the content it
  calls for. Runs *during* the provision wait; needs only the brief.
- **Push — needs the instance.** Create that content in the backend. Gated on
  `provision.status == "completed"`; routes to `wordpress/`, `ecommerce/` or `pocketbase/`.

**In:** `brief.md`. **Out:** `content-model.md` (+ any generated media under
`~/.hostinger/<domain>/media/`).

> Don't wait for provisioning — the helper comes from the brief alone.

---

## Prepare in a subagent

**Content subagent: skip this section and start at *Prepare phase*.** Main agent with a subagent
tool: don't do the prepare phase yourself (*Content and design at the same time* in the top-level
`SKILL.md`). Take the image source from `brief.md` → *Images* (asking it only when the brief has no
such section, and checking the connector has the image tool, both as *Images* below says), then launch one background subagent with the prompt below and go on to design. One subagent keeps the whole site in one voice and leaves
no files to merge.

Send the prompt as it is, filling only the `<…>` slots. Add nothing to it: word counts, item counts,
extra photos or extra sections make the subagent slower, and the push waits for it.

```text
You are the content subagent of a Hostinger headless build for <domain>. Do content prepare
yourself, start to finish, and skip the section "Prepare in a subagent".

Workspace: ~/.hostinger/<domain>/ (brief.md is there). Skill folder: <skill folder>.
Backend: <backend from brief.md>. Image source: <brief.md → Images>.

Follow <skill folder>/steps/04-content-model/SKILL.md → "Prepare phase". For the file format: on
wordpress, with or without WooCommerce, also <skill folder>/steps/04-content-model/wordpress/SKILL.md
→ "Step 1 — Write content.json" (the catalog goes under "store"); on pocketbase, also
<skill folder>/steps/04-content-model/pocketbase/SKILL.md → "Prepare phase"; on ecommerce,
content-model.md holds the products.
Take sizes and counts from brief.md and those files only.

Write only content-model.md, content.json or pocketbase/schema.json, and media/. Leave state.json,
the run log, design.md and brand/ alone, and call neither the Hostinger connector nor the live site.
You can't ask the user anything: the image question is already answered above, and wherever a file
says to offer or ask the user, or brief.md is silent, pick what fits the site and list it as a gap.
For Hostinger AI images, write their briefs only; the main agent generates them later.

Report back: the files you wrote, the page, article and product counts, and any gaps.
```

---

## Prepare phase — write the content helper (no instance)

`content-model.md` is a lightweight helper, not a schema. Fill the **fixed values** from the brief and
write a **generation prompt** for each section — tailored to *this* site, not generic. Then run those
prompts to produce the drafts (and images), so the push phase is just upload.

Write `content-model.md` from this template, adapting every prompt to the brief's purpose, audience
and tone:

```markdown
# Content — <domain>

> Content helper prepared from brief.md on <today>. Fixed values are set; each prompt is run
> during the provision wait to generate the content and media. Push to the backend happens later.

## Title
<site name, from the brief>

## Description
<one–two line site description / default meta, from the brief>

## Navigation
> Generate the primary menu from the site's pages in reading order (<list the brief's pages>).
> Short labels; note which items are static pages vs. listing pages. Add a footer menu if the
> brief implies one (socials, contact).

## Pages
> Generate each page the brief lists. For every page: title, slug, a short section outline, the
> copy for static pages (e.g. About, Contact), and SEO title + description.
> <bullet the brief's pages with their one-line purpose>

## Articles (optional)
> Generate <N> articles across the brief's categories (<list them>). For each: title, slug,
> body in the brief's tone, category, any relationship (e.g. destination), published date, SEO,
> and a featured image (see *Images* below — Hostinger AI generation or Unsplash stock) with
> alt text. Omit if the brief has no article-like content.

## Products (optional — required for a commerce brief)
> Skip for a non-commerce brief. For a commerce brief, generate the catalog content here (prepare
> work, no instance): for each product — name, slug, SKU, short + long description in the brief's
> tone, price, the collection it belongs to, variants if any, and a product image (see *Images* —
> Hostinger AI generation or Unsplash stock) with alt text. Group products into the collections
> the brief implies, and generate any **coupons** the brief calls for (code, type, amount). The
> `ecommerce` push phase creates these on the store's sales channel; a **WordPress + WooCommerce** brief
> seeds them into WooCommerce instead (see `wordpress/SKILL.md` + `wordpress/woocommerce.md`) — there
> the **SKU is the idempotency key** and coupons + product categories are part of the catalog.
```

Guidance:

- **Fixed vs. prompt.** Title and Description are concrete values. Navigation, Pages and Articles are
  prompts because their volume/wording is generated — keep them as prompts so the push phase (or a
  rerun) can regenerate consistently.
- **Run the prompts now.** Generate the actual page copy and article drafts during the wait — this is
  the slowest work and the whole reason it runs in parallel. Images depend on the chosen source (see
  *Images* below): Unsplash photos and your own generated files can be produced now; Hostinger AI
  images need the website to exist and their URLs expire, so write their brief now and generate at
  the barrier.
  Put any generated/own media in `~/.hostinger/<domain>/media/` and reference it by filename. Record
  alt text for every image.
- **WordPress: drafts go straight into `content.json`.** On a WordPress backend, write the generated
  copy, terms, menu and image details into `~/.hostinger/<domain>/content.json` (format: `wordpress/SKILL.md`
  Step 1), not into `content-model.md`, so nothing is written twice. `content-model.md` keeps the fixed
  values, the prompts and the image briefs.
- **PocketBase: the fixed copy still comes from here.** Title, Description, Navigation and Pages are
  built into the frontend as on any backend; drop Articles and Products unless the brief has them. What
  visitors create (accounts, bookings, comments, votes, order requests) is designed in
  `pocketbase/schema.json` by `pocketbase/SKILL.md`'s prepare phase, run alongside this one.
- **Optional sections.** Drop **Articles** if the brief has no article-like content. Drop **Products**
  for a non-commerce brief; for a commerce brief, generate the product catalog here (names, prices,
  descriptions, collections, images) — that's prepare work, and the `ecommerce` push phase then creates
  it on the store.
- **Don't block on design.** The design step (5) owns the look, and it runs in parallel during the
  provision wait, so never wait for it here. If `design.md` already exists when you source images,
  follow its **Imagery** section; otherwise generate neutral, on-topic imagery from the brief.

### Images — generate with Hostinger AI, or source stock from Unsplash

Every article (and every product) needs an image. There are two sources, and **the user chooses —
never pick silently.** Refine offers the choice in its plan confirm, with the default named, and
records it in `brief.md` → **Images**: use that. Only a brief without an Images section
(written before refine asked it) leaves the question to you: state the default in
one line, name the other option, and proceed on their answer ("you decide" = use the default; a
skipped tool result is not an answer, see *When you ask the user* in the top-level `SKILL.md`):

| Option | Tool | Backends | Needs the website? |
|---|---|---|---|
| **A — Hostinger AI image generation** *(the default on every backend)* | `hosting_websites_generate-images` | any | **yes** — runs at the instance barrier (Option A says exactly when) |
| **B — Unsplash stock photos** *(the user's other choice, and the fallback)* | Unsplash API, or web fetch of Unsplash search pages | any | no — pure prepare work |

> **Do not silently fall back to stock.** The default on every backend (WordPress, WooCommerce,
> Ecommerce, PocketBase) is **Hostinger AI (Option A)**: on-brand, generated from `design.md`. Unsplash
> is correct only when **the user chose it**, when **the connector has no image tool for this backend**, or when **AI
> generation failed twice**, and in the last two cases you say so. The async start → poll → use-before-expiry
> flow (Option A below) is the expected work: taking stock because it is faster or synchronous ships a
> site the user didn't ask for. If you are tempted to skip it "for speed", ask the user instead.

**Check the tool exists before content prepare starts.** The skill and the Hostinger connector are
installed separately, so an older connector may lack the tool. When the brief says Hostinger AI,
search the Hostinger connector for `hosting_websites_generate-images` by name before you start
prepare or launch the content subagent. It is a `hosting_*` operation, so search the connector that
finds `hosting_websites_list`. Search returns near matches, so the tool is there only when a result
has exactly that name. If it isn't there:

- **WordPress or WordPress + WooCommerce:** search for `wordpress_ai-content_generate-images` too, on the
  connector that finds `wordpress_installations_list`. If it is there, the brief stays on Hostinger AI and *WordPress on a connector without the website
  tool* below says how to generate. If it is missing as well, do as the next bullet says.
- **Ecommerce or PocketBase:** use Option B for this run: rewrite `brief.md` → *Images* to
  `**Unsplash** — the Hostinger connector has no AI image tool for this backend.` so the content subagent and a
  resumed run read the same source, tell the user in one line ("Your Hostinger connector doesn't
  offer AI images for this kind of site yet, so I'm using stock photos from Unsplash"), and list it as a gap in the final
  report.

Checking this early matters because Unsplash sourcing is prepare work: found at the barrier, it
would delay the push.

If you can generate images yourself (some agents can), that's a third option, which refine offers;
only if the user picks it (**Generated by the agent** in the brief), put the files in `media/` (no tool needed) and record `Image file:` and `Image alt:` under each item. **Record alt text for every image whichever source
you use.**

**During the prepare wait, write an image brief for each image** into `content-model.md` no matter the
option (subject, `image_type`, aspect, and the alt text you expect). Option B can also *fetch* the
photo now (see Option B); Option A generates at the barrier, so its briefs wait until then.

#### Option A — Hostinger AI image generation (any backend)

`hosting_websites_generate-images` generates on-brand images for any website of the hosting account.
It needs only the website to exist: no WordPress install, store or PocketBase backend. Run it **at
the instance barrier** (after `provision.status == "completed"`), because `username` comes from
`site.json`, which provision writes there, and as late as possible, because the image URLs are
temporary: right before the push, or inside the ecommerce push for product images on the Ecommerce backend. Pass
`username` from `site.json` and the build's domain. Follow `design.md`'s **Imagery** section for look and palette.
It is **asynchronous**. Nothing in the workspace records which tool the connector has, so a session
that hasn't run the tool check above runs it before step 1; on a WordPress backend whose connector
has no such tool, read *WordPress on a connector without the website tool* below first:

1. **Start** one generation per image:

   ```json
   { "operation": "hosting_websites_generate-images",
     "params": {
       "username": "<site.json username>",
       "domain": "<domain>",
       "prompt": "<what the image shows; for a logo, the wordmark + mark to render>",
       "image_type": "hero|background|inline|gallery|product|logo",
       "num_of_images": 1,
       "style": "<photographic style tokens from design.md; ignored for logo>",
       "color_guidance": "<logo only — colour direction, not rendered as text>" } }
   ```

   `prompt` (3–2500 chars) and `image_type` are required. `width`/`height` (128–2048) default per
   type; pass the ones the brief's aspect needs, since the image comes back at exactly that size. A
   logo ignores them: it is a transparent image cropped to its mark. Returns `202` with a `generation_id` and `status: in-progress`.
   **Only one generation runs per website at a time**, so start the next image only after the
   previous one is `completed` or `failed`. A `409` means one is still running, and it carries no
   id: keep polling the `generation_id` you hold, or without one wait a minute or two and start again
   rather than retrying at once. The endpoint allows 10 starts per minute (`429` above that).

2. **Poll** `hosting_websites_image-generation-result` with `{ username, domain, generation_id }`
   every few seconds until `status` is `completed` (or `failed`). A completed result carries
   `result.images[]` — each with a **temporary** `url`, plus `width`, `height`, `content_type` — and
   `result.expires_at`. A result is kept for about 10 minutes after it finishes, then answers `404`,
   so read each one as soon as it completes.

3. **Use the images before they expire.** Never persist the temporary URL as the live image. Where
   each one goes depends on what serves it:

   | The image is served by | Do this with its `url` |
   |---|---|
   | WordPress (pages, posts, WooCommerce products) | Put it in the item's `image` in `content.json` (with `alt` and `filename`); the push uploads WordPress's own copy (see the wordpress push `SKILL.md`). Run the push before the earliest `expires_at` |
   | The Ecommerce store (product images) | Attach it in the ecommerce push, which generates each product's image once the product exists (`ecommerce/SKILL.md` Step 2) |
   | The frontend itself (every image on PocketBase; page and article images on Ecommerce) | Download it to `~/.hostinger/<domain>/media/<filename>`, with the extension of its `content_type`, and record `Image file:`, `Image alt:` and its real `width`×`height` under its item in `content-model.md`; the frontend serves it from its own static assets |

   There is no photographer to credit: leave `caption` empty or a short on-brand one.

   On `failed`, retry once with a tightened prompt; if it fails again, fall back to Option B ([`images-unsplash.md`](images-unsplash.md))
   for that image, tell the user and note the gap. A start rejected with anything other than `409`
   or `429` counts as a failure too, with two exceptions: a `422` names a parameter of yours to fix
   before starting again, and an unknown operation means the tool check above hasn't been run. When two images in a row end in Option B, use Option B for the
   rest and say so once. Never block the whole push on a single image.

**WordPress on a connector without the website tool.** Follow the three steps above with these
differences only: start with `wordpress_ai-content_generate-images` and poll with
`wordpress_ai-content_generation-result`; both take `software` (`site.json` →
`wordpress.install_id`) in place of `domain`; and one generation runs per WordPress install at a
time. Use these tools only when the website tool is missing, and poll a generation with the result tool
of the pair that started it: its `generation_id` answers `404` on the other.

#### Option B — stock photos from Unsplash (any backend, no instance)

Follow [`images-unsplash.md`](images-unsplash.md). It is prepare work and needs no live backend.

Then update `state.json`: set `stage` to the next prepare stage still to do, fresh `updated_at`. Do
**not** advance past the barrier here. A content subagent skips this: the main agent owns
`state.json`.

---

## Push phase — create it the backend's way (needs the instance)

Only once `provision.status == "completed"` (see *State and artifacts* in the top-level `SKILL.md`),
route on the brief's **Suggested backend** and follow that subfolder, which maps the helper onto the
live backend — for WordPress, through the per-site WP MCP's ability tools (the installation JWT
authenticates that MCP session; `wp/v2` REST is the public read surface, not a write path for the
token) to create the menu, pages, posts, categories and media.

**Hostinger AI images first.** When `brief.md` → *Images* is Hostinger AI, generate every image
brief in `content-model.md` now, as *Images* → Option A says, before the backend's push. Product
images on the Ecommerce backend are the exception: the ecommerce push generates them. On a re-run, skip only an image
that is already durable: its file is in `media/`, or the backend holds its own copy. A temporary
`url` in `content.json` that the push never uploaded expires, so generate that image again.

| Suggested backend | Follow |
|---|---|
| WordPress | `wordpress/SKILL.md` |
| WordPress + WooCommerce | `wordpress/SKILL.md` — pushes WP content **and** seeds the WooCommerce catalog (its WooCommerce section + `wordpress/woocommerce.md`) |
| Ecommerce | `ecommerce/SKILL.md` |
| PocketBase | `pocketbase/SKILL.md` — applies `pocketbase/schema.json` (collections, access rules, seed records) to the backend and verifies it |

> **Supported backends: `wordpress` (optionally with a WooCommerce store), `ecommerce` and `pocketbase`.**
> A **WordPress + WooCommerce** brief routes to `wordpress/SKILL.md`, which pushes the WP content
> **and** seeds the WooCommerce catalog in the same push. A **PocketBase** brief pushes its collections,
> rules and seed records through `pocketbase/SKILL.md`; its fixed copy stays in `content-model.md` and
> is built into the frontend, since PocketBase holds what visitors create, not the site's pages.
> Push to whichever single backend provision set up (see the provision router) — don't try to push to two
> backends here.

After the push completes, update `state.json` and continue to the frontend **data** phase.

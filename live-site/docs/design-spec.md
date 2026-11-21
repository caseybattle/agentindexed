# AgentIndexed design spec (Nov 2026)

Source: live site read on 2026-11-21 (`/`, `/agents/`, `/pricing/`, `/submit/`, `/about/`, `/agents/claude-code/`, `/terms/`, `/privacy/`, `/refunds/`, `/directory-resources/directory-style.css`).

How to use: paste one batch at a time into the ChatGPT Sites builder, in order. Each batch starts with the same guard line. After each batch, run the acceptance checks listed at the end of that batch before pasting the next one. Section 0 (tokens) is part of Batch 1 and is referenced by name in later batches.

Guard line for every batch (paste first):

> Apply only the changes below. Keep the dark green look, the Space Grotesk + Inter fonts, all URLs, all Stripe checkout links, analytics and the existing listing data. Do not add prices, plans, statistics or claims that are not written here. Copy in quotes is final: use it word for word.

---

## Open questions for the owner (do not block the build; defaults are in the spec)

1. "Editorial pick" badge: the spec keeps it and defines it as "chosen by our editors, cannot be bought". If those ~20 entries are really the free co-founder listings rather than editor choices, rename the badge to "Founding listing" everywhere instead.
2. "Last verified: Nov 2026" is specified as a per-listing date field. Batch 2 includes the link-and-description check that makes the date true. Do not print the date on a listing that failed the check.
3. Not covered because the answer is unknown: what happens when a Featured listing's 12 months end, and whether a rejected submission is refunded outside the 7-day guarantee. Add FAQ entries once decided.
4. The mailbox hello@agentindexed.com must exist and receive mail before Batch 3 ships.

---

# BATCH 1: Foundations (tokens, type, spacing, header, footer, favicon, meta)

## 0. Tokens

Replace the `:root` block in `directory-style.css` with this. Then delete every hard-coded `font-size`, text `color`, section `padding` and `gap` in the stylesheet and use these variables. The current file has 43 distinct font sizes (6px to 82px) and about 60 one-off greens; after this batch it has 7 sizes and the colours below.

```css
:root{
  /* surfaces (unchanged palette) */
  --bg:#070b0a; --surface:#0d1411; --card:#16231a; --card-2:#0e1711;
  --raised:#182f21; --highlight:#21442c;
  /* text: every pair below is >= 4.5:1 on every surface above */
  --ink:#f0f5f0;      /* headings, body. 17.9:1 on --bg, 9.9:1 on --highlight */
  --text-2:#c6d5ca;   /* secondary body, card descriptions. 13.0:1 / 7.1:1 */
  --muted:#9caea3;    /* captions, domains, meta. 8.5:1 on --bg, 7.0:1 on --card, 4.7:1 on --highlight */
  --green:#83efae;    /* links, accents, primary button fill. 14.1:1 on --bg */
  --green-hover:#b7ffcf;
  --on-green:#092013; /* text on green buttons. 12.2:1 */
  --icon:#8fb39c;     /* ALL decorative arrows/icons. 8.6:1 on --bg, 7.1:1 on --card, 4.7:1 on --highlight */
  /* lines */
  --rule:#26372d;         /* decorative dividers and card borders */
  --rule-strong:#5d7f69;  /* input and control borders, >= 3:1 on --bg, --surface, --card */
  /* fonts */
  --display:'Space Grotesk',Arial,sans-serif;
  --body:'Inter',Arial,sans-serif;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace; /* Consolas alone falls back badly on phones and Macs */
  /* type scale: desktop */
  --fs-display:64px; --fs-h1:44px; --fs-h2:32px; --fs-h3:20px;
  --fs-body:16px; --fs-small:14px; --fs-label:12px;
  /* spacing scale: the only allowed values for margin, padding, gap */
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:24px; --s-6:32px; --s-7:48px; --s-8:64px; --s-9:80px;
  --section-y:var(--s-9);   /* vertical padding of every page section */
  --gutter:var(--s-7);      /* left/right page padding */
  --card-pad:var(--s-5);
  --grid-gap:var(--s-4);
  --radius-card:12px; --radius-control:8px; --radius-chip:6px;
  --tap:44px;
}
@media(max-width:1000px){:root{--section-y:var(--s-8);--gutter:var(--s-6)}}
@media(max-width:620px){:root{
  --fs-display:40px; --fs-h1:32px; --fs-h2:26px; --fs-h3:18px; /* body 16, small 14, label 12 stay */
  --section-y:var(--s-7); --gutter:var(--s-4); --card-pad:var(--s-4);
}}
```

Breakpoints: use only `1000px` and `620px`. Fold the existing `820px`, `900px`, `1100px` and `1500px` queries into those two.

### 0.1 Type roles (the complete list; nothing else may set a font size)

| Role | Class / element | Font | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|---|
| Display | homepage `h1` only | Space Grotesk | `--fs-display` 64 / 40 mobile | 600 | 1.05 | -0.03em |
| H1 | every other page `h1`, price amount | Space Grotesk | `--fs-h1` 44 / 32 | 600 | 1.1 | -0.025em |
| H2 | section headings | Space Grotesk | `--fs-h2` 32 / 26 | 500 | 1.2 | -0.02em |
| H3 | card titles, step titles, plan names, wordmark, lead paragraphs (weight 400, Inter, line height 1.5) | Space Grotesk | `--fs-h3` 20 / 18 | 500 | 1.3 | -0.01em |
| Body | paragraphs, FAQ answers, inputs | Inter | `--fs-body` 16 / 16 | 400 | 1.6 | 0 |
| Small | card descriptions, domains, nav, buttons (600), footer links, breadcrumbs, filter rows, list items in price cards | Inter | `--fs-small` 14 / 14 | 400 | 1.5 | 0 |
| Label | eyebrows, badges, tags, counts, "Last verified" line | mono | `--fs-label` 12 / 12 | 500 | 1.4 | +0.08em, uppercase for eyebrows only |

Rules:
- `body{font:400 var(--fs-body)/1.6 var(--body)}` (currently 15px).
- No text anywhere below 12px. No body or description text below 14px. This removes the 6px to 11px rules (badges 8px, tags 7px, top bar 9 to 10px, nav 12px, card descriptions 10px, related descriptions 10px, pick footers 8px, footer 9 to 11px, price lists 10px, price buttons 9px, search input 12px, hero kicker 6.5px on mobile).
- Remove all `font-size:...!important` and all `clamp()` font sizes.
- Every `h3` on the site renders at `--fs-h3`. Today h3 renders at 7 sizes (`.pick h3` 24/22, `.agent h3` 18/17, `.sidebar-builder b` 20, `.aside-title`, how-grid, stage cards).
- One `h1` per page. Heading levels never skip.
- Load only the weights used: `Space+Grotesk:wght@500;600` and `Inter:wght@400;500;600`.

### 0.2 Spacing rules

- Every top-level `<section>` inside `<main>`: `padding-top:var(--section-y);padding-bottom:var(--section-y)`. This replaces `.picks` 60px, `.directory` 64px, `.how` 54/64px, `.related` 0/64px, `.pricing-intro` 54/48px, `.reading` 48/80px, `.hero` 68/58px and the wrapper around `.builder-callout` (0px today). Two same-background sections in a row: the second one drops its top padding to 0 so the gap is never doubled.
- `.wrap{max-width:1320px;padding-inline:var(--gutter)}`.
- `.section-heading{margin-bottom:var(--s-6)}`; eyebrow to heading gap `--s-3`.
- All cards (`.agent`, `.pick`, `.stage-card`, `.price`, `.sponsor-slot`, `.detail-aside`, FAQ items, contact card): `padding:var(--card-pad);border:1px solid var(--rule);border-radius:var(--radius-card);background:linear-gradient(150deg,var(--card),var(--card-2))`.
- All grids: `gap:var(--grid-gap)`.
- Buttons: `min-height:48px;padding:0 var(--s-5);gap:var(--s-2);border-radius:var(--radius-control);font:600 var(--fs-small)/1 var(--body)`. `.button.small` is `min-height:44px;padding:0 var(--s-4)`. The current 24px gap between label and arrow becomes 8px.

### 0.3 Tap targets (all viewports)

Every `<a>`, `<button>`, `<summary>` and form control is at least 44px tall and 44px wide (text links inside a paragraph are exempt). Apply:

```css
header nav a,footer nav a,.crumbs a,.filter,.pagination a,.quick-tasks a,.brand-rail a,.text-link,.agent-meta a,.row-arrow
{display:inline-flex;align-items:center;min-height:var(--tap)}
header nav a{padding-inline:var(--s-3)}
.pagination a{min-width:var(--tap);justify-content:center}
.search-submit{width:48px;height:48px}
```

### 0.4 Icons and arrows

- Every decorative arrow or icon (`.row-arrow`, `.stage-arrow`, `.pick-arrow`, arrows inside chips, footers and step numbers, search glyph, icon fallback) uses `color:var(--icon)` at full opacity. No `opacity` and no alpha colours on icons. Hover colour `--green`.
- Use `→` for links that stay on the site. Use `↗` only for links that leave the site and open a new tab. Today `↗` is on almost every link.
- Arrows inside links are wrapped in `<span aria-hidden="true">`.

## 1. Header and top bar

1. Delete the `.preview` bar ("AgentIndexed listings / Use the listing dashboard... / Review before paid placement / Listing dashboard") from the HTML served to signed-out visitors on every page. It must not be in the markup at all, not merely hidden.
2. Signed-in listing owners only: render one slim bar above the header, `background:var(--surface)`, bottom border `--rule`, height 44px, Small type: left text "Signed in", right link "Manage your listings →" to `/dashboard/`.
3. Public header, one row, height 72px desktop, border-bottom `--rule`:
   - Left: brand mark + wordmark "AgentIndexed" (H3 size, weight 600).
   - Centre nav (Small, colour `--text-2`, hover `--green`, current page `--ink` with `aria-current="page"`): "Browse agents" → `/agents/`, "Pricing" → `/pricing/`, "About" → `/about/`.
   - Right: text link "Sign in" → `/dashboard/` (Small, 44px tall), then button `.button.small` "List your agent" → `/submit/` (no arrow).
4. At 620px and below: row 1 is brand (left) and the "List your agent" button (right), 64px tall. Row 2 is the three nav links plus "Sign in", evenly spaced, each 44px tall, Small type, top border `--rule`. No hamburger, no JavaScript.

## 2. Footer (all pages)

Three link columns plus brand block; on mobile the columns stack and every link is 44px tall. Small type, colour `--text-2`; column titles are Label type, colour `--muted`.

- Brand block: wordmark, then "An independent directory of AI agents and tools." then "© 2026 AgentIndexed".
- Column "Directory": "Browse agents" `/agents/`, "Sitemap" `/sitemap/`.
- Column "For builders": "Pricing" `/pricing/`, "List your agent" `/submit/`, "FAQ" `/pricing/#faq`, "Manage a listing" `/dashboard/`.
- Column "Company": "About" `/about/`, "Contact" `/contact/`, "Terms" `/terms/`, "Privacy" `/privacy/`, "Refunds" `/refunds/`.
- Footnote (Small, `--muted`): "Editorial picks are chosen by our editors and can't be bought. Paid placements are always labeled."

## 3. Favicon

The current `/favicon.svg` is the builder's default blue squares and no page links to it; `/favicon.ico` returns 404. Replace `/favicon.svg` with the brand mark:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#070b0a"/><path d="M6 24.5 16 7l10 17.5H6Z" fill="none" stroke="#83efae" stroke-width="2.5" stroke-linejoin="round"/><path d="m12 21 4-7 4 7h-8Z" fill="#83efae"/></svg>
```

Also export it as `/favicon.ico` (32x32) and `/apple-touch-icon.png` (180x180). Add to the `<head>` of every page:

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#070b0a">
```

## 4. Meta, Open Graph, Twitter (every page)

Keep the existing `og:title`, `og:description`, `og:type`, `og:url`, canonical. Add to every page, including listing, category, legal, contact and 404:

```html
<meta property="og:site_name" content="AgentIndexed">
<meta property="og:image" content="https://agentindexed.com/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AgentIndexed: find your next AI agent">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{same as og:title}">
<meta name="twitter:description" content="{same as og:description}">
<meta name="twitter:image" content="https://agentindexed.com/og-image.png">
```

### 4.1 OG image: `/og-image.png`, 1200 x 630, PNG, under 300 KB

- Background `#070b0a`. Faint grid: 1px lines `#26372d` every 60px, fading out toward the bottom right. A soft radial glow of `#83efae` at 8% opacity, 500px radius, centred at x=1000, y=120.
- Safe margin 80px on all sides.
- Top left (x=80, y=80): brand triangle mark 48px in `#83efae`, then wordmark "AgentIndexed" in Space Grotesk 600, 36px, `#f0f5f0`, 16px to the right of the mark.
- Headline, left aligned at x=80, baseline block starting y=250: line 1 "Find your next" in `#f0f5f0`, line 2 "AI agent." in `#83efae`. Space Grotesk 600, 96px, line height 1.05, tracking -0.03em.
- Sub line at y=500: "The independent directory of AI agents, frameworks and tools" in Inter 400, 30px, `#c6d5ca`.
- Bottom right (right edge x=1120, y=550): "agentindexed.com" in mono 22px, `#9caea3`.
- No counts on the image (they go stale). No screenshots, no stock art.

### 4.2 Titles and descriptions (final text)

| Page | `<title>` | meta description |
|---|---|---|
| `/` | Find AI agents for the work you do \| AgentIndexed | Browse 121 AI agents, frameworks and tools across 13 categories. Search by task, compare options and go straight to the official site. |
| `/agents/` | Browse AI agents \| AgentIndexed | Search and filter every AI agent, framework and tool in the AgentIndexed directory. |
| `/agents/?page=N` (N>=2) | Browse AI agents – Page N \| AgentIndexed | Page N of the AgentIndexed directory of AI agents, frameworks and tools. |
| `/agents/?q=term` | "term" – AI agent search \| AgentIndexed | (same as `/agents/`; add `<meta name="robots" content="noindex,follow">`) |
| `/agents/?category=slug` | {Category} – AI agents \| AgentIndexed | Browse {count} {Category} listed on AgentIndexed. |
| `/pricing/` | Pricing \| AgentIndexed | List your AI agent on AgentIndexed. Featured: $49 one-time for 12 months. Pro: $19 per month. Every listing is reviewed before it goes live. |
| `/submit/` | List your agent \| AgentIndexed | Get your AI agent listed on AgentIndexed. Choose Featured ($49 one-time) or Pro ($19/month), pay with Stripe and go live after review. |
| `/about/` | About \| AgentIndexed | How AgentIndexed lists and checks AI agents, and how editorial picks stay separate from paid placement. |
| `/contact/` | Contact \| AgentIndexed | Contact AgentIndexed about a listing, a correction, billing or sponsorship. |
| `/terms/` | Terms of service \| AgentIndexed | The terms that apply when you use AgentIndexed or buy a listing. |
| `/privacy/` | Privacy policy \| AgentIndexed | What data AgentIndexed collects, why, and how to contact us about it. |
| `/refunds/` | Refund policy \| AgentIndexed | Refund terms for Featured, Pro and Sponsor placements on AgentIndexed. |
| 404 | Page not found \| AgentIndexed | (none; `noindex`) |

The current `/terms/`, `/privacy/` and `/refunds/` descriptions say "shown for migration review" and "preserved in this nonpayment preview". Those strings must be gone.

### Batch 1 acceptance checks

- `curl -s https://agentindexed.com/ | grep -c 'class="preview"'` prints 0. Same for "Listing dashboard" and "Review before paid placement".
- Console snippet A (end of this document) on `/` at 1440px and 390px: font-size set is a subset of {12,14,16,20,32,44,64} desktop and {12,14,16,18,26,32,40} mobile; zero text nodes under 12px; zero tap targets under 44px.
- `/favicon.svg`, `/favicon.ico`, `/apple-touch-icon.png`, `/og-image.png` all return 200. Every page has `og:image`, `twitter:card` and `rel="icon"`.
- No `↗` on any internal link.

---

# BATCH 2: Directory, cards, homepage, listing pages, pagination

## 5. Agent card (one component used on `/`, `/agents/`, category pages, related sections)

Structure, top to bottom, inside `.agent` (flex column, `height:100%`):

1. Head row: logo tile 40x40 (radius 8, `--surface` background, 1px `--rule`), then title block, then a decorative `→` in `--icon`.
   - Title: `h3`, H3 role, one line, `white-space:nowrap;overflow:hidden;text-overflow:ellipsis`.
   - Under it the product domain (Small, `--muted`, one line, ellipsis).
2. Description: Small, `--text-2`, `display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-height:63px` (3 lines at 14px/1.5). `margin-top:var(--s-4)`.
3. Tags: Label role chips, single row, `height:28px;overflow:hidden;flex-wrap:wrap`, `margin-top:var(--s-4)`.
4. Footer row, `margin-top:auto;padding-top:var(--s-4);border-top:1px solid var(--rule)`: category name as plain text (Small, `--muted`, not a link) on the left, badge on the right if any.

Behaviour:
- The whole card is one link: the `h3 a` gets `::after{content:"";position:absolute;inset:0}` and `.agent{position:relative}`. Remove the separate `.row-arrow` link and the category link inside cards (this alone removes most of the 59 undersized mobile links).
- Grids: `.agent-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--grid-gap);align-items:stretch}`; 1 column at 620px and below. Because of the fixed line counts every card on a page has the same height. Today `/agents/` cards are 229px and 248px.
- Badges: Label role, `padding:4px 8px`, radius `--radius-chip`. Text is exactly one of "Editorial pick", "Featured" or "Sponsored".
- Hover: border `--rule-strong`, `translateY(-2px)`. Focus: existing 3px green outline.

Descriptions (data cleanup): one sentence, 160 characters maximum, no unsourced statistics. Remove claims such as "Resolves 60% of customer support tickets", "8-12x efficiency gains", "growing 40% MoM", "Automates 30% of enterprise support tickets". Describe what the product does.

## 6. Product domain and logo (data fix, all 121 listings)

Today 55 listings show "github.com" as their domain and GitHub's logo as their logo. Rules:

- Each listing has `website_url` (the product's official homepage) and optional `repo_url`.
- Displayed domain = hostname of `website_url` with a leading `www.` removed.
- Logo = `https://www.google.com/s2/favicons?domain={displayed domain}&sz=128` (allowed by the CSP `img-src`; github.com images are blocked), or a local file under `/assets/` when one exists (Claude Code already has one).
- "Visit" button, JSON-LD `url` and the "Official website" line all use `website_url`. If `repo_url` exists, show a second text link "Source on GitHub ↗".
- If a product has no homepage other than its repository: show "Open-source project" where the domain goes, the button reads "View on GitHub ↗", and the logo is a monogram tile (first letter of the name, Space Grotesk 600, `--green` on `--raised`). Never show GitHub's logo as a product logo.
- The homepage and the list must agree: LangGraph currently shows langchain.com on the homepage hero and github.com in the list.

Suggested homepages for the 55 affected slugs. Open each URL, confirm it loads and is the official site, then save. If it fails, use the repository's own "homepage" field; if there is none, use the open-source rule above.

| Slug | Domain | Slug | Domain |
|---|---|---|---|
| acontext | acontext.io | langgraph | langchain.com |
| activepieces | activepieces.com | livekit-agents | livekit.io |
| agency-swarm | agency-swarm.ai | notte | notte.cc |
| agent-s2 | simular.ai | openai-agents-sdk | openai.com |
| agentdock | agentdock.ai | pipecat | pipecat.ai |
| agentgpt | reworkd.ai | pr-agent | qodo.ai |
| agentql | agentql.com | praisonai | praison.ai |
| agentscope | agentscope.io | rasa | rasa.com |
| agentset | agentset.ai | semantic-kernel | microsoft.com |
| aider | aider.chat | skyvern | skyvern.com |
| aionui | aionui.com | swe-agent | swe-agent.com |
| anthropic-sdk | anthropic.com | swe-bench | swebench.com |
| autogen | microsoft.com | taskweaver | microsoft.com |
| aws-bedrock-agentcore | aws.amazon.com | temporal | temporal.io |
| aws-lambda | aws.amazon.com | chroma | trychroma.com |
| browser-use | browser-use.com | claude-code | claude.com |
| codex-cli | openai.com | cognee | cognee.ai |
| crawl4ai | crawl4ai.com | crewai | crewai.com |
| deerflow | deerflow.tech | dify | dify.ai |
| fastagency | fastagency.ai | firecracker | firecracker-microvm.github.io |
| flowise | flowiseai.com | gvisor | gvisor.dev |
| haystack | haystack.deepset.ai | swarm | (repository only) |

Look up from the repository: agent-os, agent-starter, agentdog, agentguard, agenttrace, aport-agent-guardrails, cajal, codex-profiles, cortex-memory, hivemoot, openhuman.

Verification pass (sets the "Last verified" date): for each of the 121 listings confirm that `website_url` returns 200, that it is the official site, and that the one-sentence description matches it. Set `last_verified` to the month the check passed (rendered "Nov 2026"). A listing that fails is fixed or unpublished; it never shows a date it did not earn.

## 7. Homepage `/`

Section order and final copy. Remove everything not listed (in particular the hero line "For builders: Featured placement · $49 for 12 months", the "[ Different tools. New possibilities. ]" block and the "3 / 121" counter).

1. Hero (left column)
   - Eyebrow: "THE AI AGENT DIRECTORY"
   - H1 (Display): "Find your next" / "AI agent." (second line in `--green`)
   - Lead (H3 size, weight 400, `--text-2`): "121 AI agents, frameworks and tools, organized by the work you need done."
   - Search: visible label "Search the directory" (Small), placeholder "Search by name or task, e.g. code review". Input text is Body size. Submit button 48x48 with a search glyph, `aria-label="Search"`.
   - Quick chips row: "Popular:" then "Coding", "Research", "Voice" (no arrows, 44px tall).
   - Facts row (Small, `--muted`): "121 agents" · "13 categories" · "Paid placements always labeled".
2. Hero (right column): heading label "EDITOR'S PICKS", then exactly three cards (editorial picks 1 to 3). On mobile this column sits under the search and shows the same three cards as a single column.
3. Category rail: label "BROWSE BY TASK", links "Code and build", "Research", "Create", "Automate and connect" (same targets as today).
4. Featured (paid): eyebrow "FEATURED", H2 "Featured agents", side note "Paid placement, always labeled." Then the Featured cards (currently Sim). Badge text "Featured". Button "View Sim →".
5. More picks: eyebrow "EDITORIAL PICKS", H2 "More picks from our editors", side note "Chosen by our editors. Can't be bought." Show up to six editorial picks that are NOT in the hero (picks 4 to 9), in a 3-column grid (1 column on mobile). If fewer than three such picks exist, omit this section. Rule: no listing appears twice above the "All agents" section. Today the hero and "Worth a closer look" show the same three cards (Claude Code, Cursor, LangGraph).
6. All agents: eyebrow "THE FULL INDEX", H2 "All 121 agents", side note "Sorted A to Z. Filter by category." Sidebar + first 10 cards + button "Browse all 121 agents →".
7. How it works: eyebrow "HOW IT WORKS", H2 "From question to shortlist in minutes."
   - "01" H3 "Start with the task." Body: "Pick a category or search for the job you need done, from coding to customer support."
   - "02" H3 "Compare the options." Body: "Each listing gives you a plain summary, its category and tags, and a direct link to the official site."
   - "03" H3 "Go to the source." Body: "Visit the product, check current pricing and decide. Search results are never influenced by payment."
8. Builder callout: eyebrow "FOR BUILDERS", H2 "Built an agent? Get it in front of people choosing one.", Body "Featured listing: $49 one-time for 12 months. Pro: $19 per month. Reviewed and live within 24 hours of sending your details.", button "See pricing →" to `/pricing/`, text link "List your agent →" to `/submit/`.

Sidebar (homepage, `/agents/`, category pages):
- Title "Categories" is an `h2` styled as Label. Filter rows are Small type, 44px tall; counts are Label type in `--muted`.
- At 620px and below the filters become one horizontally scrolling row of chips (`overflow-x:auto;flex-wrap:nowrap`), each 44px tall, Small type.
- Exactly one promo box per page. If a sponsor is booked, show the sponsor (label "SPONSORED"). If not, show one box: label "SPONSOR SLOT OPEN", H3 "Your product here.", Small "Reach people who are choosing an agent.", link "See pricing →". Never two boxes. Today `/agents/` renders two identical "Your product here" slots and the homepage renders a sponsor placeholder plus a second "Building an agent?" box. Delete `.sidebar-builder`. On mobile the box appears once, inline after the sixth card, and the sidebar copy is not rendered.

## 8. `/agents/` (browse, search, filter)

- The page heading is an `h1` (H1 role), not an `h2`. Text by state:
  - Default: "Browse all 121 agents"
  - Category filter: "{Category}" with a Label-style count next to it, e.g. "Coding Agents" "14"
  - Search with results: `16 agents matching "coding"` (singular: `1 agent matching "…"`)
  - Search + category: `4 agents matching "voice" in Customer Support & CRM`
  - No results: `No agents match "…"` then Body "Try a shorter word, a task such as "coding" or "research", or browse a category." and button "Clear search" to `/agents/`.
- Remove the side note "121 agents. Explore by what you need to do." and the line "Alphabetical · independent search". Result line (Small, `--muted`): "Showing 1–24 of 121 · A to Z".
- Search box sits directly under the `h1`, full width of the results column, same component as the homepage.

### Pagination rules

Page size stays 24 (121 listings = 6 pages).

| Request | Response |
|---|---|
| `/agents/` | 200, page 1 |
| `/agents/?page=1` | 301 to `/agents/` (keep other query parameters) |
| `/agents/?page=N`, 2 <= N <= last | 200. Title "Browse AI agents – Page N \| AgentIndexed". Canonical is the page's own URL. |
| `page` greater than last page (for example 7 or 99), 0, negative, or not an integer | 404 status with the designed 404 page. Never render the last page with a 200. |
| Search or category with fewer pages | same rules, last page computed from the filtered count |

Control: `<nav class="pagination" aria-label="Pages">` with "← Prev", page numbers, "Next →". Each item 44x44 minimum, Small type, radius `--radius-control`, border `--rule`. Current page: `aria-current="page"`, `--raised` background, `--green` text. On page 1 "Prev" is rendered as a disabled `<span aria-disabled="true">` in `--muted`; same for "Next" on the last page. Add `<link rel="prev">` and `<link rel="next">` in the head where they apply.

## 9. Listing page `/agents/{slug}/`

Main column, in order:
1. Breadcrumb (Small, links 44px tall).
2. Logo tile 64x64 + `h1` product name (H1 role). Category as an eyebrow link above. Badge (if any) beside the name.
3. Lead: the one-sentence description (H3 size, weight 400, `--text-2`). Show it once. Today the same sentence appears twice (lead and "Product overview"); render the "Overview" section only when a longer, different text exists.
4. Tags (Label chips).
5. Verification line (Label role, `--muted`): "Last verified: Nov 2026" (from `last_verified`).
6. Note box (replaces both the "Description checked against official product information… This is a source review, not a hands-on product test." line and the "Check the current product details. This historical listing is a starting point, not a product certification…" box). Final copy:
   - Title (Small, weight 600, `--ink`): "Verified against the official site"
   - Body (Small, `--text-2`): "We check this listing's link and description against {domain}. Pricing and features change, so see the official site for current details."

Aside card:
- Visually hidden `<h2>` "Product details". The domain is NOT a heading: today "github.com" is an `<h2>`.
- Label "OFFICIAL WEBSITE", then the domain as `<p>` (H3 size, `--ink`, `overflow-wrap:anywhere`).
- Button "Visit {Name} ↗" to `website_url`, `target="_blank" rel="noopener noreferrer"` (add `sponsored` for paid listings). Optional text link "Source on GitHub ↗".
- Definition list (Small): "Category" / {Category}; "Listing type" / "Editorial pick", "Featured" or "Standard"; "Last verified" / "Nov 2026".
- Owner block (Small): "Is this your product?" then link "Update or upgrade this listing →" to `/submit/`. Replaces "Listing and ownership information ↗".

Related section: eyebrow "KEEP EXPLORING", H2 "More in {Category}", link "View all {Category} →". Three cards in a 3-column grid (`repeat(3,minmax(0,1fr))`, 1 column on mobile) using the Section 5 card, so descriptions are 14px (they are 10px today) and heights match. Remove the `max-width:750px` stacked layout.

### Batch 2 acceptance checks

- `/agents/?page=7` and `/agents/?page=99` return HTTP 404; `/agents/?page=1` returns 301; `/agents/?page=2` title contains "Page 2".
- `/agents/?q=coding` shows an `h1` starting with the result count and has `noindex,follow`.
- On `/agents/` every `.agent` card has the same `offsetHeight` (snippet B prints one value).
- On `/`, the set of listing links above `#directory` contains no duplicates (snippet C prints 0).
- On every page at most one element matching `.sponsor-slot` is visible.
- Listing pages: zero `h2` elements whose text is a domain; "historical" appears nowhere; each shows "Last verified:".
- Across all pages zero `<img>` with `domain=github.com`; zero cards whose domain text is "github.com".

---

# BATCH 3: Pricing, submit, about, FAQ, legal copy

Business rule: every new listing is paid. There is no free tier and no "basic listing". Prices do not change: Featured $49 one-time for 12 months, Pro $19 per month, Homepage Sponsor $99 per month. Remove the words "free", "basic", "legacy", "historical", "existing", "remains", "migration" and "preview" from all public copy unless they appear in the text below.

Replace `mailto:[old personal address]` and the visible address with `hello@agentindexed.com` on `/pricing/`, `/terms/`, `/privacy/`, `/refunds/` and anywhere else it occurs.

## 10. `/pricing/`

Layout: intro, three plan cards in a 3-column grid (`.price-grid` is `repeat(4,1fr)` today and leaves an empty fourth column; make it `repeat(3,minmax(0,1fr))`, 1 column at 1000px and below), "How it works" row, guarantee block, FAQ. Plan name is the `h2` (H3 role). The price is a `<p class="price-amount">` in H1 role, not a heading. List items are Small type; buttons are standard buttons (their text is 9px today).

Intro:
- Eyebrow: "PRICING"
- H1: "Get your agent in front of people choosing one."
- Lead: "Every listing on AgentIndexed is paid and reviewed before it goes live. Pick a plan, pay securely with Stripe, and your listing is live within 24 hours of sending us your details."

Card 1 (highlighted, tag "One payment"):
- Name: "Featured"
- Amount: "$49"   Term: "one-time · 12 months"
- Line: "A reviewed listing with top placement for a full year."
- Bullets: "Listing in the directory" / "Top of your category for 12 months" / "Shown in the homepage Featured section" / "Featured badge" / "Priority review within 24 hours"
- Button: "Get Featured – $49" → `/checkout/featured/`
- Under button (Small, `--muted`): "7-day money-back guarantee"

Card 2:
- Name: "Pro"
- Amount: "$19"   Term: "per month · cancel anytime"
- Line: "Everything in Featured, for as long as you subscribe."
- Bullets: "All Featured benefits" / "Top placement while your subscription is active" / "Update your listing whenever your product changes" / "Re-promotion when you launch or ship an update"
- Button (secondary): "Get Pro – $19/month" → `/checkout/pro/`
- Under button: "Cancel anytime"

Card 3:
- Name: "Homepage Sponsor"
- Amount: "$99"   Term: "per month · one slot"
- Line: "The single sponsor banner across the site."
- Bullets: "Banner on every page" / "Your logo, tagline and link" / "Only one sponsor at a time" / "We confirm availability and fit before you pay"
- Button (secondary): "Ask about availability" → `mailto:hello@agentindexed.com?subject=Homepage%20Sponsor`

How it works (three steps, H3 titles, Body text):
1. "Choose a plan" / "Featured for a one-time payment, or Pro month to month."
2. "Pay with Stripe" / "Secure checkout. No account needed to start."
3. "Go live" / "Send us your product details. We review them and publish your listing within 24 hours."

Guarantee block (replaces "Clear terms. No inflated promises. Featured has the existing seven-day money-back guarantee. The 24-hour go-live refund commitment remains…"):
- H2: "Simple guarantees"
- Three short items (H3 title + Body):
  - "7-day money-back guarantee" / "Not happy with your Featured listing? Ask within 7 days for a full refund, no questions asked."
  - "Live in 24 hours or it's free" / "If your listing isn't live within 24 hours of us receiving your complete details, we refund you in full automatically."
  - "Cancel anytime" / "Cancel Pro or Sponsor whenever you like. You won't be charged again and your placement stays active to the end of the paid period."
- Link: "Read the full refund policy →" to `/refunds/`

Plain-terms block:
- H2: "What paid placement does and doesn't do"
- Body: "Paid listings are always labeled. Payment gives you placement and visibility; it doesn't buy an editorial pick or change search results. Links from paid listings are marked as sponsored for search engines, so buy a listing to reach people, not for link credit."
- Small, `--muted`: "Have an earlier agreement with us? It still stands. Email hello@agentindexed.com."

Remove the paragraph "Buy Featured or Pro for a new listing without signing in. We review your listing after Stripe confirms payment. For an existing listing, manage placement in your dashboard." Replace with one Small line under the cards: "Already listed? Manage your listing in the dashboard →" to `/dashboard/`.

## 11. FAQ (on `/pricing/`, `id="faq"`)

H2: "Frequently asked questions". Each item is a `<details>` with a `<summary>` (H3 role, 44px minimum height, `--icon` chevron) and a Body answer; items separated by `--rule`; max width 760px. Add `FAQPage` JSON-LD with the same text.

1. "Is there a free listing?" / "No. Every new listing is either Featured ($49 one-time for 12 months) or Pro ($19 per month). Each submission is reviewed before it goes live, which keeps the directory curated and spam-free."
2. "What's the difference between Featured and Pro?" / "Featured is a single payment that covers 12 months of top-of-category placement, a spot in the homepage Featured section and a Featured badge. Pro is a monthly subscription with the same benefits for as long as you subscribe, plus listing updates and re-promotion when you launch or ship an update."
3. "How quickly will my listing go live?" / "Within 24 hours of us receiving your complete details. If we miss that, you get a full refund automatically."
4. "What do you check in review?" / "That the product is a real AI agent, framework or tool, that the link works, and that the description matches the official site. We may edit wording for clarity. Paying doesn't get unsupported claims published."
5. "Does paying affect search results or editorial picks?" / "No. Search matches names, descriptions, categories and tags. Editorial picks are chosen by our editors and can't be bought. Paid placements are always labeled."
6. "Will the link help my SEO?" / "Links from paid listings are marked as sponsored for search engines, so they don't pass ranking credit. The value of a listing is being found by people who are choosing an agent."
7. "Can I get a refund?" / "Featured has a 7-day money-back guarantee, no questions asked. For Pro and Sponsor, cancelling stops future charges and your placement stays active until the end of the paid period. See the refund policy for details."
8. "How do I cancel Pro?" / "Cancel anytime from your listing dashboard, or email hello@agentindexed.com. You won't be charged again."
9. "How do I update my listing?" / "Pro includes listing updates whenever your product changes. To correct an error on any listing, email hello@agentindexed.com."
10. "How do I pay?" / "Checkout is handled by Stripe. We never see or store your card details."
11. "I spotted a mistake on a listing. Who do I tell?" / "Email hello@agentindexed.com with the listing name and what needs fixing."

## 12. `/submit/`

Today the page is one sentence and two buttons. New layout: intro, two plan cards side by side (1 column on mobile), "What happens next" steps, "Have these ready" list, existing-owner line.

- Eyebrow: "LIST YOUR AGENT"
- H1: "Get listed on AgentIndexed"
- Lead: "Reach people who are actively choosing an AI agent. Pick a plan below. Every listing is reviewed and goes live within 24 hours of sending us your details."

Plan card A (highlighted): H2 "Featured" / amount "$49" / term "one-time · 12 months" / bullets "Top of your category for 12 months", "Homepage Featured section", "Featured badge", "7-day money-back guarantee" / button "Get Featured – $49" → `/checkout/featured/`.

Plan card B: H2 "Pro" / amount "$19" / term "per month · cancel anytime" / bullets "All Featured benefits", "Update your listing anytime", "Re-promotion on launches and updates" / button (secondary) "Get Pro – $19/month" → `/checkout/pro/`.

Under the cards (Small): "Compare plans in detail →" to `/pricing/` · "Questions? Read the FAQ →" to `/pricing/#faq`.

H2 "What happens next" with three steps: "1. Pay securely with Stripe." / "2. Send us your product details." / "3. We review and publish your listing within 24 hours, or refund you in full."

H2 "Have these ready" (Body list): "Product name" / "Official website URL" / "A one-sentence description (up to 160 characters)" / "The category that fits best" / "A contact email".

H2 "Already listed?" / "Manage your listing in the dashboard →" to `/dashboard/`.

## 13. `/about/`

- Eyebrow: "ABOUT"
- H1: "How AgentIndexed works"
- Lead: "AgentIndexed is an independent directory of AI agents, frameworks and tools, organized by the work you need done."
- H2 "What we list" / "AI agents, agent frameworks and the tools around them, grouped into 13 practical categories. Each listing has a plain one-sentence summary, a category, tags and a direct link to the product's official site."
- H2 "How listings are checked" / "Every listing is reviewed before it goes live. We check the link and the description against the product's official site, and each listing shows the month it was last verified. We don't run benchmarks or hands-on tests, and a listing isn't an endorsement. Products change quickly, so confirm pricing and features on the official site."
- H2 "Editorial picks and paid placement" / "Editorial picks are chosen by our editors and can't be bought. Featured and Sponsor placements are paid and always labeled. Featured listings appear at the top of their category. Search results match names, descriptions, categories and tags, never payment."
- H2 "List your product" / "New listings are paid: Featured is $49 one-time for 12 months and Pro is $19 per month." + link "See pricing →" `/pricing/`.
- H2 "Contact" / "Questions, corrections or feedback: hello@agentindexed.com" (mailto link) + link "Contact page →" `/contact/`.

Delete: "Legacy highlighted entries are labeled Editorial pick because their payment provenance is unverified", "Paid placements must be separately identified after an actual order is confirmed", "Product summaries are historical directory content, not fresh hands-on test results", "Future comparisons should name their method…".

## 14. Legal pages (`/terms/`, `/privacy/`, `/refunds/`)

- Email: `hello@agentindexed.com` everywhere.
- `/refunds/` "How to request" becomes: "Reply to your Stripe receipt or email hello@agentindexed.com with your payment email. Refunds go back to the original payment method within 5–10 business days."
- `/refunds/` intro becomes: "Last updated: July 12, 2026. These terms apply to every placement bought on AgentIndexed."
- `/privacy/`: replace the phrase "legacy slug" with "listing URL".
- Apply the reading layout: max width 760px, H1 role title, H2 role section titles, Body text, Small "Last updated" line in `--muted`.

### Batch 3 acceptance checks

- `grep -ri "gmail.com"` over the HTML of every public page returns nothing.
- None of these strings appear on any public page: "historical", "Legacy", "provenance", "unverified", "remains", "migration review", "nonpayment preview", "basic listing", "free listing" (except FAQ question 1), "inflated".
- `/pricing/` shows exactly three plan cards in one row at 1440px with no empty column, and prices $49, $19, $99.
- `/pricing/#faq` scrolls to the FAQ; 11 `<details>` items; `FAQPage` JSON-LD validates.
- `/submit/` contains both checkout links and the word "free" zero times.

---

# BATCH 4: New pages (contact, 404) and final QA

## 15. `/contact/` (new, returns 200, in sitemap and footer)

Reading layout, max width 760px.

- Eyebrow: "CONTACT"
- H1: "Get in touch"
- Lead: "Questions about a listing, a correction, billing or sponsorship? Email us and a person will reply."
- Contact card (standard card): Label "EMAIL", then `hello@agentindexed.com` as a mailto link in H3 role, `--green`, 44px tall. Under it a primary button "Email us" → `mailto:hello@agentindexed.com`.
- H2 "Common requests" with four rows (H3 title + Body + link):
  - "List or upgrade a product" / "See plans and start checkout." / "Pricing →" `/pricing/`
  - "Fix a listing" / "Send the listing name and what needs to change." / `mailto:hello@agentindexed.com?subject=Listing%20correction`
  - "Billing and refunds" / "Include the email you paid with." / `mailto:hello@agentindexed.com?subject=Billing` and "Refund policy →" `/refunds/`
  - "Sponsorship" / "Ask about the Homepage Sponsor slot." / `mailto:hello@agentindexed.com?subject=Homepage%20Sponsor`

Optional form. Build it only if the builder can deliver submissions to hello@agentindexed.com from a same-origin POST (the CSP `form-action` allows only this site and Stripe, so a `mailto:` form action will not work). If it cannot, ship the page with the mailto links only. Never ship a form that drops messages.
- Fields: "Your name" (text, required), "Email" (email, required), "Topic" (select: "Listing", "Correction", "Billing", "Sponsorship", "Other"), "Message" (textarea, 6 rows, required, max 2000 characters). Hidden honeypot field. Labels above inputs in Small type; inputs 48px tall, Body type, border `--rule-strong`, radius `--radius-control`, background `--surface`; focus border `--green`.
- Button: "Send message". Success state replaces the form: H3 "Message sent." Body "Thanks. We'll reply to the email you gave us." Error state above the button: "That didn't send. Please email hello@agentindexed.com instead."

## 16. 404 page (new)

Served with HTTP status 404 for every unknown URL and for out-of-range pagination. Today unknown URLs return a 15-byte plain-text response. Full header and footer, `<meta name="robots" content="noindex">`, content centred, max width 640px, `--section-y` padding.

- Label (mono, `--green`): "404"
- H1: "That page isn't in the index."
- Lead: "The link may be old or mistyped. Search the directory or head back to the start."
- The standard search box (posts to `/agents/`).
- Buttons: primary "Browse all agents" → `/agents/`; secondary "Go to homepage" → `/`.
- Small, `--muted`: "Think something's broken? Email hello@agentindexed.com."

## 17. Final QA, measurable (run on `/`, `/agents/`, `/agents/claude-code/`, `/pricing/`, `/submit/`, `/about/`, `/contact/`, a 404, at 1440px and 390px)

Type and targets
- [ ] Snippet A: font sizes are a subset of {12,14,16,20,32,44,64} at 1440px and {12,14,16,18,26,32,40} at 390px.
- [ ] Snippet A: 0 visible text elements under 12px (was 124 on mobile); 0 description or paragraph text under 14px.
- [ ] Snippet A: 0 links, buttons or summaries under 44px tall (was 59 on mobile; header nav was 17px).
- [ ] Every `h3` computes to 20px desktop / 18px mobile. One `h1` per page.

Spacing and layout
- [ ] Every `main > section` has equal top and bottom padding of 80px (1440px), 64px (1000px), 48px (390px).
- [ ] Snippet B: one distinct card height per card grid.
- [ ] No horizontal scroll at 390px or 360px.

Content and trust
- [ ] Signed-out HTML has no `.preview` bar. Signed-in owners see the slim bar.
- [ ] Snippet C prints 0 (no duplicate listing above the index on the homepage). One sponsor/promo box per page.
- [ ] All arrows and icons are `--icon` (#8fb39c) or `--green`: contrast at least 4.7:1 on every surface (was 2.62:1).
- [ ] No "github.com" shown as a product domain; no GitHub logo as a product logo.
- [ ] Every listing page shows "Last verified:" and no domain inside a heading.
- [ ] Banned strings from Batch 3 are absent; `hello@agentindexed.com` is the only email on the site.

Technical
- [ ] `/contact/` 200; unknown URL 404 with the designed page; `/agents/?page=99` 404; `/agents/?page=1` 301.
- [ ] `/favicon.svg`, `/favicon.ico`, `/apple-touch-icon.png`, `/og-image.png` return 200; the OG image is 1200x630.
- [ ] Every page has `og:image`, `og:image:width`, `og:image:height`, `twitter:card=summary_large_image`, `rel="icon"`.
- [ ] `/contact/` is in `/sitemap.xml`; `robots.txt` unchanged.
- [ ] Lighthouse (mobile): Accessibility 95 or higher, SEO 95 or higher, no "tap targets" or "legible font sizes" failures.

### Console snippets

Snippet A (type sizes, small text, tap targets):

```js
(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
const sizes=new Set(),small=[],taps=[];
document.querySelectorAll('body *').forEach(e=>{if(!vis(e))return;
 const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
 if(own){const s=parseFloat(getComputedStyle(e).fontSize);sizes.add(s);if(s<12)small.push(e)}
 if(e.matches('a,button,summary,input,select,textarea')&&!e.closest('p,li,dd')&&e.getBoundingClientRect().height<44)taps.push(e)});
console.log('sizes',[...sizes].sort((a,b)=>a-b),'under12',small.length,'tapsUnder44',taps.length,taps.slice(0,10))})();
```

Snippet B (equal card heights):

```js
console.log([...new Set([...document.querySelectorAll('.agent-list .agent')].map(e=>e.offsetHeight))]);
```

Snippet C (homepage duplicates above the index):

```js
(()=>{const d=document.querySelector('#directory');const h=[...document.querySelectorAll('main a[href^="/agents/"]')].filter(a=>a.getAttribute('href')!=='/agents/'&&!a.getAttribute('href').includes('?')&&(d.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_PRECEDING)).map(a=>[a.closest('article,.stage-card,.pick,.agent')||a,a.getAttribute('href')]);const per=new Map();h.forEach(([c,u])=>per.set(c,u));const u=[...per.values()];console.log(u.length-new Set(u).size)})(); // counts each card once
```

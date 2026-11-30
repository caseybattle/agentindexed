# AgentIndexed: fixes left after Fable's final review (2026-11-21)

Done and live: 114 verified listings (35 removed with 301 redirects), new type scale and tap targets, rewritten copy, FAQ, 404 page, /contact/, hello@agentindexed.com everywhere (Namecheap forwarding to Gmail), no badges.
Builder: Casey's Chrome, chatgpt.com/c/6afb14de-2b74-83ea-ac35-42e932ce1acc (Sites project appgprj_6adf2d8b2c188191b8ab9c3c9890cfd1).

## Must fix
1. /agents/autogen/ (Microsoft Agent Framework) links to github.com/microsoft/agent-framework, which returns 404. Point it to https://learn.microsoft.com/en-us/agent-framework/
2. /privacy/ is false: it says there's no analytics, but GA G-KKR4C0N2DZ loads. It also mentions "ChatGPT sign-in" and "Cloudflare D1". Rewrite in plain language and disclose Google Analytics.
3. Homepage "Popular agents" shows the first three A-Z (Activepieces, Ada, Adobe Firefly). Relabel it "From the directory" or hand-pick well-known names.
4. /checkout/featured/ inputs are unstyled, and it asks for 40-1,000 characters while /submit/ says 160. Apply the site's input styles and make the copy match.
5. Eight repo-only listings show "github.com" as their domain (for example /agents/agentscope/). Show "Open-source project" instead. GitHub Copilot needs a real logo, not a "G" monogram.

## Smaller
- Empty search: a 140px blank gap, "Showing 0-0 of 0", pagination still shown, and a wrong opening quote.
- Category pages repeat the name as both h1 and h2.
- The homepage hero leaves about 1,000px empty beside the cards.
- /agents/sim/: the Featured badge overlaps the h1, and the homepage card has a tag gap.

## Raise further
- Give listing pages more substance: features, use cases, a screenshot.
- Replace filler tags: "Cloud" is on 52 listings and "Multi-Agent" on 34.
- Host proper logos; four are upscaled 16-32px favicons.

Screenshots: %TEMP%\claude\e4e214b113ff8c95\486de27f-9881-4532-b61c-ab580a65af1a\scratchpad\final\

## Left out of the 2026-11-30 SEO publish (not approved yet)
- Done 2026-11-30 (builder v64-65, ticket agentindexed-seo-extras): "Read the guide" link on /categories/voice-agents/, "Featured in" line on the 14 voice-guide listings, header "List your agent" -> /submit/.
- Category intro/FAQ template for the other 12 categories.
- No /best/ index page; "Guides" links go to the homepage block (/#guides).
- Upgrade Listed -> Featured policy: not on /pricing/, so no FAQ on /submit/.

## Listing card fixes 2026-11-30 (builder v66)
- Done: Firebase Studio "Shutting down Mar 22, 2027" (listing + cards), Qodo "Paid (14-day trial)", OpenAI AgentKit Agent Builder mention and tag removed. Proof in docs/qa-2026-11-30-cards/.
- Open: Chroma "now joining Replit" not applied; the text it was meant to replace ("with a hosted cloud option") is no longer on the site. Needs a wording decision (Chroma blog: signed a definitive agreement to join Replit, Oct 23, 2026; Chroma Cloud writes off Dec 7, reads off Dec 22, 2026).
- Open: AgentKit still says "Evals retires Nov 30, 2026." and keeps the Evals tag; Evals shut down the same day (not requested).

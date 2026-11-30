# Ticket agentindexed-seo-extras: checklist with proof (2026-11-30)

Pre-check (curl 2026-11-30): /best/ai-voice-agents/ 200, /submit/ 200. PASS.
Builder: ChatGPT Sites chat (see open-fixes.md), published version 64 (changes) and 65 (spacing: inline style on the 14 pages removes the 16px gap between "Last verified" and "Featured in"; only lib/publication.mjs; directory-style.css hash 7ee14924ebc28477 unchanged, so site colours/fonts unchanged). v64: files lib/foundations.mjs, lib/publication.mjs, lib/site-polish.test.mjs; 130 tests and build passed (builder reply).

## Item 1: Search Console (confirm only, no setup) - DONE
Screenshots kept OUT of this public repo: C:\Users\casba\agentindexed-sc-2026-11-30\
- [x] Property list: agentindexed.com (Domain property) exists and verified, data showing (01-property-list.jpg). Not re-verified.
- [x] Sitemaps: https://agentindexed.com/sitemap.xml, submitted Jul 4 2026, last read Nov 27 2026, Success, 250 pages (02-sitemaps.jpg). Not resubmitted.
- [x] https://agentindexed.com/ - URL is on Google (03-inspect-home.jpg). No request.
- [x] /categories/coding-agents/ - URL is on Google (04-inspect-coding-agents.jpg). No request.
- [x] /agents/vapi/ - URL is on Google (05-inspect-vapi.jpg). No request.
- [x] /best/ai-voice-agents/ - URL is not on Google, "URL is unknown to Google" (06-inspect-voice-guide.jpg). Request indexing clicked: "Indexing requested" (07-voice-guide-indexing-requested.jpg).
- No sign-in or approval prompt appeared.

## Item 2: "Read the guide" on /categories/voice-agents/ - DONE
- Before: 0 links to best/ai-voice-agents on the page (curl).
- [x] Live: `<p>Want our picks? Read <a href="/best/ai-voice-agents/"><strong>Best AI voice agent platforms in 2026</strong></a>.</p>` under the intro; no other category page links the voice guide (verify-live.txt).

## Item 3: "Featured in" on 14 listings (slugs from live guide hrefs) - DONE
- Before: /agents/vapi/ "Featured in" count = 0.
- [x] All 14 OK in verify-live.txt: vapi, retell-ai, synthflow, bland-ai, elevenagents, polyai, parloa, sierra, cognigy, voiceflow, livekit-agents, pipecat, deepgram-voice-agent, cartesia.
- [x] 222 listing pages checked: the other 208 have no "Featured in" line (sim first failed on a local DNS error, rechecked OK).
- [x] After v65: gap between the two lines 0px on all 14 at both widths (verify-live-v65.txt, 28 OK). Same font/colour as "Last verified" (12px, rgb(156,174,163)), same left edge, no overflow at 1440 and 390 on all 14 (verify-live.txt, 28 OK).

## Item 4: Header "List your agent" -> /submit/ - DONE
- Before: header href=/checkout/featured/ on /, /categories/voice-agents/, /agents/vapi/, /submit/.
- [x] Live header href=/submit/ on all 222 listings and /, /categories/voice-agents/, /categories/coding-agents/, /submit/, /best/ai-voice-agents/.
- [x] /checkout/featured/ href counts dropped by exactly one (header): / 3->2, vapi 2->1, retell-ai 2->1, voice category 1->0. "Get Featured – $49" still on 221 of 222 listings; /agents/sim/ never had it (it is already a Featured listing).
- [x] Independent read-only recheck by a second agent (curl, all 251 sitemap URLs): items 2-4 PASS, 16 QA PNGs and 7 Search Console shots present.

## QA
- [x] Before/after full-page at 1440 and 390: voice-agents-category, listing-vapi, listing-retell-ai, home (this folder). No horizontal scroll on any (scrollWidth == clientWidth).
- [x] New links 200: /best/ai-voice-agents/, /submit/.
- [x] Snapshot refreshed; filtered diff shows only the 3 changes (plus Cloudflare ray-id noise).
- [x] CHANGELOG.md and open-fixes.md updated.

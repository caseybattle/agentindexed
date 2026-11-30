# Live site changelog

## 2026-11-30
- Listing text fixes, builder version 66 (only where the vendor's official page confirms it): Firebase Studio note now "Shutting down Mar 22, 2027" on the listing and its grid/search card (Google docs: sunsetting Mar 22, 2027, sign-ups off since Jun 22, 2026); Qodo pricing "Freemium" -> "Paid (14-day trial)" (qodo.ai/pricing: no permanent free tier); OpenAI AgentKit description drops Agent Builder ("... Evals retires Nov 30, 2026.") and its "Agent builder" tag (openai.com: no longer available from Nov 30, 2026). Chroma skipped: "with a hosted cloud option" was already gone from the live text. Filtered snapshot diff: only those 3 listings, /categories/no-code-builders/ and search-index.json changed. QA in docs/qa-2026-11-30-cards/.
- SEO extras (Command Center ticket agentindexed-seo-extras, builder versions 64-65): header "List your agent" button now goes to /submit/ (listing "Get Featured – $49" buttons unchanged); /categories/voice-agents/ gets "Want our picks? Read Best AI voice agent platforms in 2026" (same markup as coding-agents); the 14 listings in the voice guide get "Featured in: Best AI voice agent platforms in 2026" under "Last verified" (v65 pulls the two meta lines together with an inline style on those 14 pages; shared stylesheet unchanged). Search Console: domain property already verified, sitemap Success (250 pages), /, /categories/coding-agents/ and /agents/vapi/ indexed; /best/ai-voice-agents/ was not on Google, indexing requested. QA in docs/qa-2026-11-30-extras/.
- SEO fixes + 3 pages (Command Center ticket agentindexed-seo-fixes-publish, builder versions 56-63): new guide /best/ai-voice-agents/ (14 tools, in sitemap); /submit/ rewritten (promises match /pricing/ word for word: 24 h from complete details, 7-day money-back Featured only; "refund if declined" and upgrade FAQ dropped); /categories/coding-agents/ intro, how-to-choose, FAQ and related links (other 12 categories unchanged); "Guides" in main nav (/#guides) and homepage Guides block (4 best-of guides, weekly roundup, voice guide); category sidebar and Popular chips point to /categories/{slug}/, /agents/?category={slug} canonical points to /categories/{slug}/. QA screenshots in docs/qa-2026-11-30/.

## 2026-11-22
- Colors reverted to the black + green system (violet/cyan was a misread, not requested); all content changes kept.
- Redesign back to navy with indigo/violet/cyan (globe recoloured); builder sections: "Listed alongside" logo strip, "Building an agent?" benefits, downloadable badge, Recently added, 13 category tiles, claim box on every listing.
- Search matches makers and aliases (vercel, openai, google, windsurf, roo code, vertex ai, autogen...).
- 111 sourced listings added (112 -> 223). Devin notes Windsurf -> Devin Desktop; Codex CLI renamed Codex; PR-Agent moved to The-PR-Agent; Sourcegraph Cody Enterprise only. Popular chips no longer overlap.

## 2026-11-21
- Homepage hero: 3D Agent Constellation (three.js 0.128, all 112 agents in 13 category clusters) fills the right side; matching agents light up as visitors type in search; stacks under the search on phones. Shipped by the ChatGPT Sites builder.
- Full audit; 35 fake, discontinued or non-agent listings removed (301 to /agents/), 9 renamed, 69 corrected, 28 well-known agents added (121 -> 114).
- New 7-step type scale, 44px tap targets, consistent spacing, owner bar hidden from visitors, duplicate cards and sponsor slots removed.
- Copy rewritten (pricing, submit, about, legal), 11-question FAQ, designed 404, /contact/, favicon, OG images, pagination fixes.
- hello@agentindexed.com live (Namecheap forwarding) and used site-wide; badges removed pending the co-founder list.
- AgentDock and Amazon Bedrock Agents removed (114 -> 112, 301 to /agents/).
- Every listing page gets sourced "Key features" and "Best for" sections and accurate tags (no "Cloud"/"Multi-Agent" filler); 72 official logos hosted at /assets/logos/.
- Privacy page rewritten (discloses Google Analytics, Stripe), checkout styled, "Notable agents" hand-picked, open-source listings labelled, empty search, category headings and Sim badge fixed, dead Microsoft Agent Framework link fixed.
- agentindexed.vercel.app retired: every page 308-redirects here (lead API kept).

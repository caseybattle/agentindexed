# 4 listing-card fixes: checklist with proof (2026-11-30)

Rule: edit only where the vendor's own official page confirms the fact. Quotes below were checked verbatim with curl on 2026-11-30.
Baseline: snapshot.sh run before any edit; live == ceb608c apart from Cloudflare __CF$cv$params tokens (251 files, 0 other lines).

## 1. Firebase Studio: "Shutting down Mar 22, 2027" on the card
- [x] Official: https://firebase.google.com/docs/studio/migrating-project "Firebase Studio is sunsetting on March 22, 2027" / "As of June 22, 2026, new workspace creation and new user signup for Firebase Studio are disabled" / "March 22, 2027 : Firebase Studio is shut down, and all remaining data is permanently deleted and cannot be recovered." (curl grep).
- Before: listing page has `<p class="detail-note">Note: Firebase Studio sunsets on Mar 22, 2027.</p>`; grid card (/categories/no-code-builders/) shows no note.
- [x] Builder v66 (lib/listing-data.json, lib/generated-directory.json, lib/publication.mjs; 130 tests + build passed per builder).
- [x] Live: listing note now "Shutting down Mar 22, 2027" (1), old "sunsets on" 0; card note on /categories/no-code-builders/, /agents/?category=no-code-builders, /agents/?page=4, /agents/?q=firebase; listing still visible (verify-live.txt).

## 2. Chroma: "with a hosted cloud option" -> "now joining Replit"
- [x] Official: https://www.trychroma.com/blog/chroma-joins-replit (October 23, 2026) "Chroma has signed a definitive agreement to join Replit." (curl grep)
- [x] SKIPPED: "with a hosted cloud option" is not on the live site (0 hits in 254 snapshot files, live curl). It has been absent since the snapshot in ede20e3 (it was in the snapshot before that; exact live removal time unknown); current text is "Open-source search and vector database for AI apps and agent memory." Placing "now joining Replit" elsewhere would be our own wording.

## 3. Qodo: pricing Freemium -> "Paid (14-day trial)"
- [x] Official: https://www.qodo.ai/pricing/ "We don't offer a permanent free tier. After your trial, pick a paid plan to keep reviewing." and "Free trial ... for 14 days" / "with a 14-day free trial" (curl grep).
- Before: listing page Pricing "Freemium"; search-index.json pricing "Freemium". Grid cards show no pricing.
- [x] Builder v66.
- [x] Live: /agents/qodo/ "Paid (14-day trial)"=1, "<p>Freemium</p>"=0; search-index qodo pricing "Paid (14-day trial)" (verify-live.txt).

## 4. OpenAI AgentKit: remove Agent Builder mention
- [x] Official: https://openai.com/index/introducing-agentkit/ "Update on June 3, 2026: OpenAI is winding down the Agent Builder and Evals products." "From November 30, 2026 onward, they will no longer be available on the OpenAI platform." (curl grep)
- Not proven: https://developers.openai.com/api/docs/deprecations still lists Agent Builder as status "Deprecated", shutdown "Nov 30, 2026" (not under past deprecations); product itself not checked (needs sign-in).
- Before: description "... Agent Builder and Evals retire Nov 30, 2026." (page, card, meta, OG, Twitter, JSON-LD, search index); tag "Agent builder".
- [x] Builder v66. Now "... Evals retires Nov 30, 2026."; tags OpenAI, Evals. Evals text/tag and category kept (not requested).
- [x] Live: /agents/openai-agentkit/ "Agent Builder"=0, tag=0; card on /categories/no-code-builders/ and search updated; remaining hits are other listings (copilot-studio, gumloop tags; gemini-agent-platform "formerly Vertex AI Agent Builder") (verify-live.txt).

## QA
- [x] Before screenshots 1440 + 390 (before-*.png, shots-before.txt).
- [x] After screenshots same set (after-*.png); scrollWidth == clientWidth on all 10, 0 overflowing elements (shots-after.txt); Firebase card note 1 line, card 362px vs 313px neighbours (row-mate stretches), no overflow.
- [x] curl proof (verify-live.txt).
- [x] Filtered snapshot diff: only agents/firebase-studio, agents/openai-agentkit, agents/qodo, categories/no-code-builders, search-index.json changed; 254 files before and after; search-index per-listing diff: only these 3 slugs.
- [x] CHANGELOG.md, open-fixes.md updated; commit + push (see git log).

## Independent recheck
- [x] Separate read-only agent (2026-11-30): re-curled live pages and the four official pages, counted 20 PNGs, confirmed origin/main 8442f49, looked at after-listing-qodo (desktop+phone), after-listing-openai-agentkit-phone, after-grid-no-code-builders-phone. All PASS; no overflow seen. Not rechecked by it: builder's 130-test claim, scrollWidth numbers, Agent Builder product state.

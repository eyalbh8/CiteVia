# December 2, 2026 · Pages with no clicks

## Reader problem and topic selection

Article: “Pages with no clicks: what to keep, merge or remove.” Canonical: https://citevia.io/blog/pages-with-no-clicks . Focus keyphrase: “pages with no clicks.” The reader needs to classify low-click URLs without deleting useful customer resources or preserving repetitive content indefinitely. The deliverable is a URL decision record, four action criteria, a fictional consolidation example and checks of the surviving reader task.

Fresh public demand checked December 2:

- [November 26, 2026 content-lead question](https://www.reddit.com/r/SEO/comments/1y5zehx/need_to_delete_about_5_million_posts_after_pseo/) describes a cleanup after high-volume AI publishing and asks about homepage redirects versus 410 responses. Replies continued through December 1. The title and body contain inconsistent scale estimates; the article does not repeat those counts or treat claims about penalties and recovery times as established facts.
- [October 11, 2026 pruning question](https://www.reddit.com/r/SEO/comments/1x2vxt3/thoughts_on_content_pruning_how_much_to_delete_at/) asks how much to remove at once. Responses disagree about deletion versus improvement. This supplies a real follow-up problem, not an evidence-based deletion quota.
- [June 4 B2B marketing discussion, with a June 18 follow-up](https://www.reddit.com/r/b2bmarketing/comments/1twn9tb/we_spent_two_years_and_thousands_of_dollars_on_seo/) asks how pages were selected for deletion, improvement or merging. Its claimed traffic outcomes are not used.

Reviewed the complete 29-article registry and underlying blog, foundation, research and maintained multilingual content, prior publication reports, draft filenames and automation memory. The live blog returned HTTP 200 and contained the same 29 slugs. No December 2 article or run trailer existed. The saved shared checkout and temporary November worktrees are now absent; the remaining November 4 worktree points to the missing checkout. No existing files there were changed. Created a fresh isolated clone at `/private/tmp/citevia-blog-dec02` from the authorized `https://github.com/eyalbh8/CiteVia.git`, with only `destination` as its remote. Starting main: `5bfb1219dc92740baa94ca9d5d85d966ee92be09`.

Candidate comparison by intent and substantive overlap:

- Paid AI-listicle placements: fresh [November 6 question](https://www.reddit.com/r/FoundersMarketing/comments/1xpik3e/llm_seo_do_best_x_tools_listicles_actually/) exists, but placement evaluation, source attribution and distribution measurement substantially overlap the syndication and authority guides. Not selected; no vendor citation percentages reused.
- Broad pruning after an AI-search decline: this was also considered and rejected in the November 30 report. It conflates an unexplained performance change with a content-removal decision and overlaps audit/migration diagnosis. Not used as this article's premise.
- Selected narrower “pages with no clicks”: zero Search clicks is an input to a page-retention decision, not a diagnosis of an AI decline. The new material tests customer/support use, unique evidence and task overlap before choosing keep/improve/merge/remove. The existing AI SEO audit checks the validity of third-party recommendations; the migration guide preserves resources during a platform move; the broken-link guide handles already-failing destinations. None supplies this retention classification or the quiet-support-guide versus redundant-posts example. Redirect detail is limited and links to the existing guide. The citable-page guide provides the subsequent editing method.

The five FAQ questions are editorial formulations of these practical decisions: observation period, same-keyword/different-task pages, AI authorship, noindex versus deletion, and stale assistant links. They are not represented as interviews or customer questions collected by Citevia.

## Primary evidence and editorial review

Verified December 2:

- [Google's content self-assessment](https://developers.google.com/search/docs/fundamentals/creating-helpful-content): originality, completeness and reliability.
- [Core-update content guidance](https://developers.google.com/search/docs/ranking/core-updates): deletion as a last resort for unsalvageable content. The article applies that principle as an editorial method, without diagnosing a core-update impact or promising recovery.
- [Scaled-content spam policy](https://developers.google.com/search/docs/essentials/spam-policies): manipulation and user value matter regardless of production method. No claim that every AI-written page violates policy.
- [URL mapping and consolidation](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes): genuine consolidated destinations versus unrelated homepage redirects.
- [HTTP status handling](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes): 404/410 and eventual removal from Google's index. No universal assistant-update deadline.
- [Noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing): keep crawl access so Google can read the instruction; it is an indexing choice, not privacy or content repair.
- [AI supporting-link requirements](https://developers.google.com/search/docs/appearance/ai-features): indexing and snippet eligibility, no promised inclusion. Other assistants remain separately observed.
- [Schema.org BlogPosting](https://schema.org/BlogPosting), [FAQPage](https://schema.org/FAQPage) and [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies): accurate, visible content described by shared records. No FAQ rich-result eligibility or AI-citation guarantee is claimed.

Manual assessment follows [Yoast's SEO guidance](https://yoast.com/features/seo-analysis/) and [readability guidance](https://yoast.com/features/readability-analysis/). This is an editorial assessment, not a plugin score. The distinct keyphrase and natural equivalents appear in the opening, H1, metadata and a useful subheading. One H1, five focused sections, short paragraphs, active instructions, three record fields, four action criteria and one explicitly fictional example provide a complete answer without a target word count. Titles including the Citevia suffix are 54/55/55 characters (EN/ES/TR); meta descriptions are 152/150/151. Longest rendered paragraph: 61/76/61 whitespace words. Reviewed terminology, sentence order, qualifications and readability in all three languages.

## Cover photograph

Fresh subject searches on Unsplash covered pruning and pruning shears. Downloaded and visually inspected all 29 existing cover thumbnails, then compared two unused free candidates. Selected the color rose-pruning photograph: visibly distinct from all existing covers and their shoots. This is an editorial metaphor, not a Citevia workplace or client image.

- Photographer: **Margarita Shtyfura**. Unsplash ID: **aHda3iqMXbk**.
- [Canonical free photo page](https://unsplash.com/photos/a-person-cutting-a-plant-with-a-pair-of-scissors-aHda3iqMXbk), explicitly under the [free Unsplash License](https://unsplash.com/license), checked **2026-12-02**.
- Real source image link: `https://images.unsplash.com/photo-1680124744740-7492b967c028`.
- Mapping adds `fit=crop&w=1600&q=85&fm=jpg`; existing Next.js image optimization is retained. Accurate EN/ES/TR alternatives describe hands trimming a rose stem among green leaves.
- No previous assignment changed. Card, article, social metadata and BlogPosting use the same stable source. Both candidate JPEGs returned HTTP 200; only the selected photograph was registered.

## Integration and validation

Read AGENTS.md, content/search and operations guidance, article model and registries, schema and export code, LanguageProvider/dictionaries, and installed Next.js metadata, JSON-LD and Image guides. Context7 supplied current Next.js JSON-LD guidance and Playwright documentation for browser QA. Supported languages rediscovered as EN/ES/TR. The initial canonical document remains English; browser language switching updates visible text and the opted-in schema together. No localized URLs or separately indexed translations are invented. The byline is the existing Citevia organization. Publication and modification dates use December 2 in Asia/Nicosia; old dates are untouched.

Added the article and dictionaries through the shared registries. Related reading, blog directory, sitemap and both LLM exports follow automatically. FAQ rendering and FAQPage are generated from the same five pairs; FAQ text contributes to generated word counts. Added the new record to existing localization regression coverage. Initial checks found collisions in shared introductory fragments and link anchors, plus an empty English prefix that lost a Spanish article. Fixed only new copy. Final cross-article dictionary/fragment comparison is empty.

Local validation:

- Locked `npm ci`, `npm run typecheck`, explicit media tests (3/3), and `npm test` (104/104) pass; package files unchanged.
- Preview and production builds pass. Matching SEO crawls pass for 71 pages, 0/69 sitemap URLs, expected robots controls, metadata, schemas, links, redirects and social images. Both use `SITE_URL=https://citevia.io` and matching false/true indexing values.
- The first production build showed the existing Next.js 16.4.0 security-upgrade notice after compilation. The tool's documented ordinary retry passed with no suppressed checks. Dependency security maintenance remains separate from this content release.
- Isolated real headless Chrome checked EN → ES → TR → EN. All 37 body fields, complete FAQ pairs, metadata, image alternatives, TOC, language switching and blog-directory navigation agree. Every FAQ is visibly accessible with ordinary headings and full answers; keyboard TOC navigation reaches the section. No page errors or horizontal overflow.
- Exactly one BlogPosting, FAQPage and BreadcrumbList; headline, description, canonical/mainEntityOfPage, author/publisher, stable cover, dates and inLanguage match. All five Question.name / Answer.text pairs exactly equal visible questions and full answers in every language. Counts including FAQs are 1,140/1,199/962 words, with 6/6/5-minute reading times.
- The no-JavaScript initial English document includes all content and five FAQs. The full text export includes all complete FAQ pairs. Directory, sitemap, robots and both exports return HTTP 200; the optimized cover returns HTTP 200 with an image content type.
- All twelve contextual destinations return HTTP 200: nine public discussions/documentation pages and three Citevia pages. No external fragments are used. Internal TOC fragments and related reading pass the browser/crawl checks.
- Evidence and QA scripts are preserved under `/private/tmp/citevia-dec02-qa`. Structured-data validation is repository and rendered-document validation, not a claimed Google certification or plugin score.

Desktop and mobile views were visually reviewed after disabling motion in the QA context so screenshots captured settled scrolling. The unchanged page also passed the ordinary-motion interaction run. A second verified remote fetch still shows main at `5bfb1219dc92740baa94ca9d5d85d966ee92be09`; only the unrelated campaign branch also exists, and no December 2 trailer is present. The seven-file publishing diff preserves all older image assignments and dates.

Final commit, CI and live-deployment results are recorded in automation memory and the final publishing report. Publication must be one descriptive commit with `Citevia-Blog-Run: 2026-12-02`, explicitly pushed without force to `destination HEAD:refs/heads/main`.

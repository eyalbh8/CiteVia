# December 4, 2026 · Survey methodology for AI search

## Reader problem and topic selection

Article: “Survey methodology for AI search: what your numbers mean.” Canonical: https://citevia.io/blog/survey-methodology-ai-search . Focus keyphrase: “survey methodology.” The reader is considering original survey research for GEO/AEO and needs to publish useful findings without turning customer responses into unsupported claims about an entire market. The practical deliverable is a release checklist, a denominator example and a distinction between findings, interpretations and proposed actions.

Fresh public demand checked December 4:

- [November 30, 2026 discussion of SEO tactics worth testing](https://www.reddit.com/r/SEOorganic/comments/1y8vvdd/30_seo_strategies_im_planning_to_test_for_organic/): item 17 proposes surveys, customer data and original research; the author explicitly asks what deserves testing. Replies continued into December. This is evidence of a current investment question, not evidence that surveys produce citations.
- [Discussion of answer-first content and original research](https://www.reddit.com/r/GEO_optimization/comments/1xzewnx/is_clear_answerfirst_content_more_important_than/), including a December 2 follow-up: asks which content changes actually help, whether original evidence matters, and how to interpret the outcome. Unsupported performance claims and vendor anecdotes in replies are not reused.

Reviewed the complete 30-article registry, underlying blog/foundation/research libraries and maintained multilingual files, recent publication reports, draft filenames and automation memory. The live blog returned HTTP 200 with all 30 existing slugs. No December 4 trailer or article existed. The configured shared checkout is absent. Used the clean surviving December 2 clone only to create a detached worktree at `/private/tmp/citevia-blog-dec04`. Verified `destination` is `https://github.com/eyalbh8/CiteVia.git` before fetching; no origin remote exists in this clone. Starting main: `3ece278e00eded7e477a81bdbca74e32efe6dd38`. Unrelated work was not modified.

Candidates compared by reader problem, search intent, keyphrase and substantive overlap:

- Pricing information for AI search, with a potential “B2B pricing data” keyphrase: useful commercial research intent, but much of the answer already exists in product-data and comparison-page guides. Rejected.
- Publishing confidential case studies, with “anonymous case studies” intent: a real [February 13 permission question](https://www.reddit.com/r/bigseo/comments/1r3jlxb/is_it_okay_to_publish_a_case_study_without/) exists. The authority-without-overexposure article already covers approval, anonymization and safe proof. Rejected.
- Evaluating GEO case-study claims: overlaps the AI SEO audit and measurement guides. Rejected.
- Selected “survey methodology”: informational publishing intent. The citable-page foundation briefly asks for a sample, method and period, but does not explain response bases, missing answers, questionnaire wording, weighted results or survey release decisions. The measurement foundation concerns AI-prompt observations, not customer-survey publication. The new guide supplies those missing operational decisions and links back to the existing general page-structure and PDF guidance.

The five FAQs are editorial formulations of follow-up decisions supported by the research: small studies, voluntary samples, individual-response disclosure, AI-generated answers and changed questions over time. They are not represented as interviews or customer questions collected by Citevia. All numerical examples are explicitly fictional and are not Citevia findings.

## Primary evidence and editorial assessment

Verified December 4:

- [AAPOR Transparency Initiative](https://aapor.org/standards-and-ethics/transparency-initiative/): method disclosures, distinction between transparency and research quality, AI involvement and separation of human/generated responses.
- [AAPOR survey best practices](https://aapor.org/standards-and-ethics/best-practices/): sample limitations, missing responses, weights and respondent confidentiality. The article provides practical editorial advice, not a claim of AAPOR certification or a complete survey-design standard.
- [Pew Research Center questionnaire guidance](https://www.pewresearch.org/writing-survey-questions/): wording, choices, context and comparability over time.
- [Google's current AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): indexing and snippet eligibility are among the supporting-page requirements; compliance does not guarantee selection. This is not an exhaustive technical eligibility guide.
- [Schema.org FAQPage](https://schema.org/FAQPage), [Google Article guidance](https://developers.google.com/search/docs/appearance/structured-data/article) and [structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies): schema describes visible content accurately. No FAQ rich-result eligibility or AI-citation guarantee is claimed.

Manual editorial assessment follows [Yoast SEO analysis guidance](https://yoast.com/features/seo-analysis/) and [readability guidance](https://yoast.com/features/readability-analysis/); no WordPress plugin or real Yoast score ran. The distinct keyphrase or natural equivalent appears in the opening, H1, metadata and a useful subheading. One H1, five focused sections, short paragraphs, active instructions and one clearly labeled example answer the reader's question without padding. Titles including the Citevia suffix are 42/58/52 characters (EN/ES/TR); meta descriptions are 157/158/158. Longest ordinary paragraph is 59/62/48 whitespace words. Reviewed all three languages for factual equivalence, natural terminology, qualification of claims and readable sentences. Alt text describes the photograph without keyword stuffing.

## Cover photograph

Fresh Unsplash searches covered survey research, questionnaires and counting. Inspected all 30 existing cover assignments and their artwork (the prior 29-image contact sheet plus the December 2 cover). Selected a visibly different photograph from a project specifically organized to illustrate survey research. It depicts a man using his phone beside a glass bus shelter; it does not depict a Citevia customer or prove that a real respondent is taking a survey.

- Photographer: **Corey Martin / ODISSEI**; Unsplash ID **6DcjlTGHDyo**.
- [Canonical free photo page](https://unsplash.com/photos/a-man-standing-in-front-of-a-bus-stop-looking-at-his-cell-phone-6DcjlTGHDyo), explicitly free under the [Unsplash License](https://unsplash.com/license), checked **2026-12-04**. The description credits Corey Martin and the ODISSEI/ESS/GGP survey-research image project.
- Verified original image: `https://images.unsplash.com/photo-1680602239834-092e38d8bad6`.
- Stable mapped source adds `fit=crop&w=1600&q=85&fm=jpg`; existing Next.js image optimization remains in use. Accurate EN/ES/TR alternative text is recorded.
- No older photo assignment changed. Neither the source ID nor underlying image path duplicates any existing cover; no near-identical image from the shoot appears in the archive. Card, article, social metadata and BlogPosting share this source.

## Integration and validation

Read AGENTS.md, content/search and operations guidance, article model, schema and export code, LanguageProvider/dictionaries, and the bundled Next.js metadata, JSON-LD and Image guides. Context7 supplied current Next.js JSON-LD documentation. Rediscovered EN/ES/TR as the supported languages. The initial server document remains English at the existing canonical URL; browser switching updates prose, metadata and opted-in article schema together. No localized URLs or separately indexed translations are invented. The byline is the existing Citevia organization. Dates are December 4 in Asia/Nicosia; older publication dates are unchanged.

The shared registries supply related reading, directory, sitemap and both LLM exports. The existing renderer generates visible FAQs and matching FAQPage from the same five pairs, with FAQ text included in word counts. Added the article to existing localization regression coverage. Tests caught a shared introductory fragment and Spanish words outside empty pre-link nodes; fixed only new copy. Final cross-article dictionary/fragment comparison is empty.

Local validation completed:

- Locked `npm ci`, `npm run typecheck`, explicit media tests (3/3), and `npm test` (108/108) pass. Dependencies and lockfile are unchanged.
- Preview and production builds pass. Matching SEO crawls pass for 72 pages, 0/70 sitemap URLs, expected robots controls, unique metadata, HTML, schemas, links, redirects and social images. Both use `SITE_URL=https://citevia.io` with matching false/true indexing values.
- The first build in each indexing mode stopped after compilation with the pre-existing Next.js 16.4.0 security-upgrade notice. Ordinary retries passed, without bypass flags or suppressed checks. The recommended dependency security upgrade remains separate maintenance.
- Real headless Chrome checked EN → ES → TR → EN, all 34 body fields including complete FAQ pairs, metadata, alt text, TOC, language switching and blog-directory navigation. FAQs use visible accessible headings and full answers; keyboard TOC navigation reaches the FAQ. No page errors or horizontal overflow at desktop and mobile widths. Screenshots visually reviewed.
- Exactly one BlogPosting, FAQPage and BreadcrumbList; headline, description, canonical/mainEntityOfPage, author/publisher, cover, dates and inLanguage agree with each served document state. All five Question.name / Answer.text pairs exactly equal visible questions and complete answers in every language. Counts including FAQs are 959/1,061/824 words, with 5/5/4-minute reading times.
- The initial English document without JavaScript contains all content and five visible FAQs. The full text export includes every complete FAQ pair. Directory, sitemap, robots and both exports return HTTP 200; the optimized cover returns HTTP 200 with an image content type.
- All seven contextual destinations return HTTP 200: one public discussion, four primary documentation pages and two existing Citevia articles. No external fragments are used. TOC fragments and related reading pass the browser/crawl checks.
- Cross-article dictionary/fragment comparison is empty. Source records, scripts, logs, schemas and screenshots are preserved under `/private/tmp/citevia-dec04-qa`. This is repository and rendered-document validation, not a Google certification or plugin score.

A second verified remote fetch still shows main at `3ece278e00eded7e477a81bdbca74e32efe6dd38`; no December 4 trailer is present. The seven-file publishing diff preserves all older image assignments and dates. Final commit, CI and live-deployment results are recorded in automation memory and the final publishing report. Publication is one descriptive commit with `Citevia-Blog-Run: 2026-12-04`, explicitly pushed without force to `destination HEAD:refs/heads/main`.

# Cyber Class verification

Tested locally on 14 December 2026 using the production Next.js server. The entry point is [Cyber Class](http://localhost:3417/belajar/cyber) while that server is running. The [lesson matrix](lessons.csv) maps the source IDs to native routes and records browser results for both viewports.

Each area name opens a contact sheet of all its opening diagrams. The two viewport columns link to in-app screenshots.

## Coverage

Each lesson was expected to begin with a specific goal, demonstrate a labeled example, accept a prediction, reveal a fixed result, and explain the decision. Every guided quest was expected to start disabled, reject an incorrect choice, reset on retry, accept the correct choice, replay, and remain usable after refresh. Each independent question was expected to hide its model until submission, reject an irrelevant response, require the right remedial choice to rewrite, then accept its model. Completion requires full credit on all independent questions. Choosing self-review allows practice without verified mastery.

Each boss was expected to keep answers hidden until submission, offer correction after failure, grant 50 XP on first success and zero additional XP after replay. The threshold is 80% with no unresolved answers. Each question contributes up to two points.

| Area | Lessons | Diagram states | Independent questions | Exam items | Desktop | Mobile |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| [Foundation](foundation.png) | 11 | 33 | 44 | 22 | [1440](desktop-p1-l01.png) | [390](mobile-p1-l01.png) |
| [Web](web.png) | 10 | 32 | 40 | 20 | [1440](desktop-p2-l01.png) | [390](mobile-p2-l01.png) |
| [Evidence](evidence.png) | 12 | 39 | 36 | 12 | [1440](desktop-p3-l01.png) | [390](mobile-p3-l01.png) |
| [Defense](defense.png) | 12 | 37 | 24 | 12 | [1440](desktop-p4-l01.png) | [390](mobile-p4-l01.png) |
| [Assessment](assessment.png) | 5 | 15 | 10 | 5 | [1440](desktop-p5-l01.png) | [390](mobile-p5-l01.png) |
| [Career](career.png) | 4 | 13 | 8 | 4 | [1440](desktop-p6-l01.png) | [390](mobile-p6-l01.png) |
| Total | 54 | 169 | 162 | 75 | | |

## Checks performed

| Check | Expected | Observed |
| --- | --- | --- |
| Lesson content | One native exercise and guided supplement per source ID | 54 unique mappings with matching choices and ordered prerequisites |
| Standalone practice | Link to the correct lesson, keyboard start and no width overflow | All 54 at 390px with zero page errors |
| Independent grading | Handle equivalent answers, typos, contradictions, uncertainty and partial answers | White-hat examples and targeted negation cases passed. All 162 models received 2/2. Blank, irrelevant, negated and uncertain samples never received full credit |
| Session and XP | Preserve prior lessons, avatar and settings without repeated awards | Store merge, mocked signed-in reload and replay checks passed |
| Commands | Each token has an explanation and a fixed output, with no editor or external requests | Verified by inspecting every token in the eligible lessons and monitoring browser requests |
| Ask GPT | Confirm successful copy, report blocked copy and omit likely secrets | Clipboard readback, failure toast, contextual prompt and password omission verified |
| Notes | Include all diagrams for selected areas, limit completed scope, print and download | Parsed downloaded HTML for six areas, checked Markdown text, clipboard success and a generated PDF. Checked correction of a prediction and inclusion of the selected observation |
| Interaction | Support pointer, keyboard, reduced motion and accessible status messages | Checked risk and access decisions, history and metadata filters, capstone retest, observation correction, avatar stage height, keyboard submissions and self-review without XP |

## Files and decisions

- `content/tracks/cyber*.mdx`, `content/lessons/cyber/`, `content/cyber/` and `content/exercises/cyber.ts` hold the track, native lessons, validated source mapping, guided choices, question rubrics and exam selection. The supplied manifests, course and guided files remain outside Velite. Keep them for the one-to-one tests.
- `src/lib/tracks.ts`, locale dictionaries, lesson and boss routes, MDX registry, LevelHud and exercise components integrate the track in the existing sky palette, map, HUD, avatar and progression flow. Cyber lessons remain open after success for feedback and notes. English uses translated track metadata with an explicit fallback for Indonesian content.
- `src/components/cyber/` and `src/lib/cyber/` implement the illustrations, exercises, exams, grading, annotated examples, clipboard and notes. The simulations use predefined choices. Tool workflows are adapted to defensive interpretation of synthetic records. No live shell, target, capture, proxy or external tutor calls are used.
- Ask GPT copies a contextual prompt. Unknown free-text vocabulary and apparent secrets are omitted. Exported HTML and print views embed SVG with captions. Markdown contains text equivalents. Notes include selected session observations and model answers for completed lessons. Learner essays are excluded. PDF is available through the browser print dialog.
- Tests live in `tests/unit/cyber*.test.*` and `tests/e2e/cyber*.spec.ts`. The Playwright configuration accepts an optional production server URL.

## Failures investigated

The clean baseline had 14 failing browser cases out of 24. Guest hydration, unconfigured session lookup, an unstable daily quest snapshot and mobile header overflow affected the app. Changes cover ProgressSync, the unconfigured auth stub, DailyQuestCard and TopBar. Profile remains accessible from the mobile tab bar below 390px. Existing browser specs now use current landing and runner labels, follow in-app links for guest progress, and check that old browser storage is preserved. Guest progress remains in memory. The signed-in reload test mocks session and progress endpoints.

The first Cyber run found that fuzzy matching treated the unrelated word “asal” as “awal”. Short tokens now use stricter matching. Other corrections separate two server choices by response, distinguish a negative answer followed by a comma from denial of permission, and scope the admin control to its access matrix.

## Scope of review

Reviewed the lesson goals, diagram paths, guided situations, prompts, examples and model answers by source ID. Browser walkthroughs are automated. The linked screenshots sample the first lesson of each area. Tests use Chromium desktop and mobile emulation. They do not establish Safari or physical device fidelity, actual Apple Notes paste behavior, live identity-provider login or database persistence. Rule-based grading can miss valid paraphrases and subtle contradictions. An uncertain answer requires review. No semantic model is used. The static Pagefind build indexed only one page. The app also searches its JSON title index. Both language indexes contained all 54 lessons and all 54 standalone exercises. In the browser, searching for “Cybersecurity” returned the lesson and exercise, and Enter opened the first lesson.

## Final results

| Command | Result |
| --- | --- |
| `pnpm build` | Passed, including strict Velite and Next production build |
| `pnpm content:check` | Passed across 884 lesson records and 1,244 exercises |
| `pnpm lint`, `pnpm exec tsc --noEmit`, `git diff --check` | Passed |
| `pnpm test` | 107 passed across 29 files |
| `PLAYWRIGHT_BASE_URL=http://localhost:3417 pnpm test:e2e --workers=3` | 156 passed including 132 Cyber and 24 existing cases |

All six exams met the expected failure, correction, reward, replay and navigation checks at both widths. The lesson matrix records each successful walkthrough. To reproduce the browser checks, start the built app with `pnpm start --port 3417` and run the Playwright command in another terminal with Chromium installed. Set `CYBER_SCREENSHOTS` to a writable directory to collect the 12 viewport images. The six opening diagram sheets and standalone practice checks were collected separately.

# Course review and verification

The [ledger](ledger.json) tracks 415 lessons in 23 non-cyber courses, each in Indonesian and English. It also tracks 1,190 distinct exercises. Cyber keeps its existing content, exams, identifiers and progress. No progress migration is needed.

## Animated examples

Every lesson plays two authored examples and ends with their inputs and results side by side. The `animation` field records the visual used for A and B in each language. The route audit checks the first stage and comparison control. The walkthrough tests step through both examples and check the comparison against the original five values.

Playback pauses when the player leaves the viewport or the tab is hidden. With reduced motion, use Next and Reveal result, or start playback explicitly. Selecting a step also pauses playback for reading and practice. In JavaScript lessons with runnable examples, Reveal result exposes the separate worker control. The animated trace itself is offline and never evaluates learner code.

## Reading the evidence

- Lesson keys are MDX paths. Each row gives the topic, locale, objective, exercise IDs, walkthrough values and route result. The five visual values are the first input, operation, first outcome, second input and second outcome. The original missing list records metadata references that lacked an inline exercise before this change. Those 252 references were restored in 42 lessons across both locales.
- Exercise keys are stable IDs. Each row points to its source pack and, where applicable, its lesson. The 51 standalone exercises have no lesson path. Their practice examples are mapped independently of lesson navigation. Prompt pairs use Indonesian first. Criteria show the correct rationale, accepted gap values, one valid order, or executable checks. The declared interchangeable line groups live in `src/lib/parsons.ts`.
- The 557 quizzes, 389 fill-in exercises and 116 line arrangements use deterministic checks. The 72 JavaScript and 56 HTML challenges run in a worker or sandbox. A trace in a static language is a simulation. The JavaScript run button is available on 36 lesson examples that can run directly.
- [Rendered comparisons](rendered.json) record actual Chromium output for both inputs in 31 CSS, 32 HTML and 17 UI/UX examples. The [screenshot directory](screens/) contains the first lesson in each course in Indonesian at desktop and mobile widths. Browser checks also exercise English. Screenshots are samples.
- A passing route checks the response and expected component markers. A contract audit checks machine-verifiable behavior. Neither certifies that a first-time learner understood the material. The separate `editorialReview` field stays pending until a beginner review is recorded. Reviewers should ask the learner to name the goal, next control and expected result before touching it, then explain what changed on a second input. Record unclear wording against the specific locale and exercise ID.

## Reproduce

Use the project's pnpm environment with Playwright Chromium available. Run the build and content commands sequentially because they regenerate the same content cache.

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm content:check
PREVIEW_REPORT=docs/course-qa/rendered.json pnpm exec tsx scripts/check-previews.mts
pnpm build
pnpm start --port 3417
```

In a second terminal, after the server is ready, run the following.

```sh
export PLAYWRIGHT_BASE_URL=http://localhost:3417
pnpm exec tsx scripts/audit-routes.mts
COURSE_SCREENSHOTS=docs/course-qa/screens pnpm test:e2e --workers=3
```

The route audit covers 830 lesson and 2,380 standalone exercise responses. The browser suite uses isolated contexts. It includes keyboard and touch interactions, reduced motion, retries, clipboard permission outcomes and PDF rendering. Authentication checks cover the public form and local integration tests. No production account or live sync backend is required. Apple Notes import is outside the browser suite.

## Verification on 15 December 2026

| Check | Observed result |
| --- | --- |
| Production build, typecheck and ESLint | Passed |
| Content check | Passed across 884 lessons and 1,244 exercises including Cyber |
| Vitest | 968 passing in 32 files |
| Playwright | 254 passing on desktop and mobile Chromium |
| Route audit | 3,210 responses with required markers, no failures |
| Rendered comparisons | 160 matching results |
| Screenshots | 23 desktop and 23 mobile |

The component tests in `tests/unit/walkthroughs.test.tsx` step forward and back, submit each practice choice, change input and reset all 830 localized examples. `tests/unit/remedial.test.tsx` renders the first error, second error and exam states for every non-cyber exercise. The browser tests cover representative lessons and each exercise format. Individual responses to free-form learner explanations were not evaluated. The non-cyber registry uses multiple choice, typed gaps, line order and executable challenges.

The checks caught a passing empty asynchronous function, four incorrect background previews and a timing issue in the SQL mascot test. Promise results are now awaited, baseline CSS uses lower specificity and the mascot check resolves the mounted element before measuring its height.

## Coverage by course

| Course | Indonesian | English | Exercises | Screens |
| --- | ---: | ---: | ---: | --- |
| c | 10 | 10 | 20 | [Desktop](screens/c-desktop.jpg) · [Mobile](screens/c-mobile.jpg) |
| cpp | 10 | 10 | 20 | [Desktop](screens/cpp-desktop.jpg) · [Mobile](screens/cpp-mobile.jpg) |
| csharp | 10 | 10 | 20 | [Desktop](screens/csharp-desktop.jpg) · [Mobile](screens/csharp-mobile.jpg) |
| css | 31 | 31 | 96 | [Desktop](screens/css-desktop.jpg) · [Mobile](screens/css-mobile.jpg) |
| dart | 8 | 8 | 16 | [Desktop](screens/dart-desktop.jpg) · [Mobile](screens/dart-mobile.jpg) |
| dsa | 11 | 11 | 33 | [Desktop](screens/dsa-desktop.jpg) · [Mobile](screens/dsa-mobile.jpg) |
| git | 25 | 25 | 75 | [Desktop](screens/git-desktop.jpg) · [Mobile](screens/git-mobile.jpg) |
| go | 8 | 8 | 16 | [Desktop](screens/go-desktop.jpg) · [Mobile](screens/go-mobile.jpg) |
| html | 32 | 32 | 98 | [Desktop](screens/html-desktop.jpg) · [Mobile](screens/html-mobile.jpg) |
| java | 10 | 10 | 20 | [Desktop](screens/java-desktop.jpg) · [Mobile](screens/java-mobile.jpg) |
| javascript | 46 | 46 | 139 | [Desktop](screens/javascript-desktop.jpg) · [Mobile](screens/javascript-mobile.jpg) |
| kotlin | 8 | 8 | 16 | [Desktop](screens/kotlin-desktop.jpg) · [Mobile](screens/kotlin-mobile.jpg) |
| laravel | 11 | 11 | 24 | [Desktop](screens/laravel-desktop.jpg) · [Mobile](screens/laravel-mobile.jpg) |
| mulai-ngoding | 31 | 31 | 118 | [Desktop](screens/mulai-ngoding-desktop.jpg) · [Mobile](screens/mulai-ngoding-mobile.jpg) |
| node | 20 | 20 | 78 | [Desktop](screens/node-desktop.jpg) · [Mobile](screens/node-mobile.jpg) |
| php | 10 | 10 | 22 | [Desktop](screens/php-desktop.jpg) · [Mobile](screens/php-mobile.jpg) |
| python | 31 | 31 | 93 | [Desktop](screens/python-desktop.jpg) · [Mobile](screens/python-mobile.jpg) |
| react | 33 | 33 | 99 | [Desktop](screens/react-desktop.jpg) · [Mobile](screens/react-mobile.jpg) |
| rust | 10 | 10 | 20 | [Desktop](screens/rust-desktop.jpg) · [Mobile](screens/rust-mobile.jpg) |
| sql | 10 | 10 | 21 | [Desktop](screens/sql-desktop.jpg) · [Mobile](screens/sql-mobile.jpg) |
| swift | 8 | 8 | 16 | [Desktop](screens/swift-desktop.jpg) · [Mobile](screens/swift-mobile.jpg) |
| typescript | 25 | 25 | 79 | [Desktop](screens/typescript-desktop.jpg) · [Mobile](screens/typescript-mobile.jpg) |
| uiux | 17 | 17 | 51 | [Desktop](screens/uiux-desktop.jpg) · [Mobile](screens/uiux-mobile.jpg) |

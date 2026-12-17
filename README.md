# Playwright QA Practice

TypeScript end-to-end and API tests for a QA portfolio. The UI suite covers login, sorting, cart, and checkout on [Sauce Demo](https://www.saucedemo.com/). The API suite checks create and read behavior on [JSONPlaceholder](https://jsonplaceholder.typicode.com/). Both run in GitHub Actions with no secrets.

![Playwright Tests](https://github.com/allenjosh1983/playwright-qa-practice/actions/workflows/playwright.yml/badge.svg)

## What this shows

- Page objects keep selectors out of the specs
- A login fixture starts a real session for tests that need one
- UI assertions use the visible page: URL, cart badge, item name, confirmation, and field errors
- API tests use Playwright's `request` fixture and do not open a browser
- CI typechecks the suite, runs it on Chromium, and uploads the HTML report

## Tests

| Area | Spec | What it checks |
| --- | --- | --- |
| Login | `tests/ui/login.spec.ts` | Valid user reaches inventory; bad password stays on login; locked account is blocked |
| Inventory | `tests/ui/inventory.spec.ts` | Price sort is low to high; adding a backpack updates the badge and the cart |
| Checkout | `tests/ui/checkout.spec.ts` | Full order reaches the thank-you page; missing last name blocks checkout |
| API | `tests/api/posts.api.spec.ts` | `GET /posts/1` shape, `POST /posts` echo, `GET /posts/0` returns 404 |

Sauce Demo's username and password in `data/users.ts` are the public test accounts from that site.

## Setup

Requires Node.js 20 or newer.

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test            # UI + API, results in the terminal
npm run test:ui     # browser tests only
npm run test:api    # API tests only
npm run typecheck
```

## Look at a run

These open something on screen. Run `npm test` once before `npm run report`, so there is a report to open.

| Command | What you see |
| --- | --- |
| `npm run test:headed` | Chrome running the UI tests. The window shows login, the product list, the cart, and checkout as each test acts. |
| `npm run ui` | Playwright UI Mode. Pick one test, watch the page, and step through the actions. |
| `npm run report` | The HTML report from the last run: pass/fail counts, each spec, and its steps. Failed UI tests include a screenshot, a video, and a trace. |

From a failed test in the report, open the trace with `npx playwright show-trace test-results/<trace>.zip`.

## CI

[`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) runs on every push and pull request to `main`. The job installs dependencies, typechecks, installs Chromium, runs `npm test`, and uploads `playwright-report` for 30 days. Download that artifact from the Actions run to see the same report you get locally.

Chromium is the CI browser so the job stays short. Add Firefox or WebKit by adding a project in `playwright.config.ts` and installing that browser in the workflow.

## Layout

```text
data/                 test accounts and checkout customer
fixtures/test.ts      page objects, plus a logged-in standard user
pages/                Login, Inventory, Cart, Checkout
tests/ui/             browser specs
tests/api/            HTTP specs
playwright.config.ts  ui and api projects
```

Sauce Demo still exposes `data-test` on login, sort, cart, and checkout actions. The config sets `testIdAttribute` to `data-test`. The checkout form is labeled, so those fields are filled by role and accessible name. JSONPlaceholder is a separate public API so the HTTP tests stay deterministic and the workflow does not need credentials.

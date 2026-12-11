# Playwright TypeScript Hybrid Automation Framework (UI + API)

A scalable test automation framework built with **Playwright** and **TypeScript**, implementing a **90% API / 10% UI Hybrid Strategy**, **Custom Fixtures**, **Tag-based Execution**, **Test Sharding**, and **Dual CI/CD Pipelines (Jenkins + Optional GitHub Actions)** against [Practice Software Testing](https://practicesoftwaretesting.com).

---

## Architecture Highlights
- **Hybrid Testing Strategy (90% API + 10% UI):** Reduces slow UI registration/login and test-data setup by seeding users and JWT tokens via `APIRequestContext` (`storageState`), focusing UI tests strictly on critical end-user journeys.
- **Page Object Model (POM) + Custom Fixtures:** Decouples locators and page actions from test specs and injects dependencies cleanly via Playwright's `test.extend()`.
- **Tag-Driven Execution:** Supports `@smoke` for fast Pull Request validation and `@regression` / `@hybrid` for full suite execution.
- **CI/CD Pipelines & Sharding:** Includes `Jenkinsfile` (PR Quality Gate + Sharding) and optional `GitHub Actions` (`workflow_dispatch` manual trigger + matrix sharding) with unified HTML reporting via `blob-report` merging.
- **Containerized Execution:** Ready-to-use `Dockerfile` built on the official Microsoft Playwright image.

---

## Project Structure
```text
playwright-ts-hybrid-framework/
├── .github/workflows/
│   └── playwright.yml            # Optional GitHub Actions workflow (Manual & PR triggers)
├── fixtures/
│   └── baseFixtures.ts           # Custom Playwright fixtures (Dependency Injection)
├── pages/
│   ├── ProductsPage.ts           # Product navigation & cart page actions
│   └── CheckoutPage.ts           # Checkout & payment page actions
├── tests/
│   ├── auth.setup.ts             # API user registration, login & storageState setup
│   └── hybrid-checkout.spec.ts   # Tagged hybrid E2E & API contract tests
├── utils/
│   └── apiHelper.ts              # APIRequestContext helper for data seeding
├── .env.example                  # Environment variables template
├── .gitignore
├── Dockerfile                    # Containerized test runner
├── Jenkinsfile                   # Jenkins CI/CD pipeline with PR Quality Gate & Sharding
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

---

## Prerequisites
- **Node.js** (v18 or v20+ recommended)
- **npm** (comes with Node.js)

---

## Step-by-Step Local Setup & Execution

### 1. Clone & Open Project
```bash
git clone [https://github.com/rashedrion/playwright-ts-hybrid-framework.git](https://github.com/rashedrion/playwright-ts-hybrid-framework.git)
cd playwright-ts-hybrid-framework
```

### 2. Install Dependencies & Playwright Browser
```bash
npm install
npx playwright install chromium
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` before running tests locally:
```bash
cp .env.example .env
```
Default `.env` values:
```env
BASE_URL=[https://practicesoftwaretesting.com](https://practicesoftwaretesting.com)
API_BASE_URL=[https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
```

### 4. Run Tests Locally
```bash
# Run all tests (runs auth.setup.ts first, then Chromium suite)
npm test

# Run only @smoke tagged tests (fast PR Quality Gate check)
npm run test:smoke

# Run full @regression suite
npm run test:regression

# Run in headed browser mode for visual debugging
npm run test:headed

# Run sharded execution locally
npm run test:shard1
npm run test:shard2
```

### 5. View HTML Test Report
```bash
npm run report:open
```

---

## Docker Execution (Optional)
```bash
docker build -t playwright-ts-hybrid-framework .
docker run --rm playwright-ts-hybrid-framework
```

---

## CI/CD Workflows (Local to Production)

### 1. Jenkins Pipeline (`Jenkinsfile`)
1. **Pull Request (`changeRequest()`):** Automatically triggers via GitHub Webhook and executes `@smoke` tests; blocks PR merge if any test fails.
2. **Post-Merge / Main Branch:** Runs `@regression` tests in parallel across shards (`--shard=1/2`, `--shard=2/2`) and merges `blob-report` files into a unified HTML dashboard.

### 2. Optional GitHub Actions (`.github/workflows/playwright.yml`)
1. Push this repository to GitHub.
2. Go to the **Actions** tab -> select **Playwright Hybrid CI/CD** -> click **Run workflow**.
3. Choose `@smoke`, `@regression`, or `@hybrid` from the dropdown to execute sharded tests on demand and download the merged `playwright-html-report` artifact.
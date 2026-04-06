# Playwright Automation Framework

A Playwright-based test automation framework using TypeScript, the Page Object Model pattern, and custom fixtures.

## Project Structure

```
├── src/
│   ├── pages/          # Page Object classes
│   │   ├── BasePage.ts # Abstract base page with shared methods
│   │   └── TodoPage.ts # Sample page object
│   ├── fixtures/       # Custom Playwright fixtures
│   │   └── index.ts    # Test fixtures with page object injection
│   └── utils/          # Helpers and utilities
│       ├── api-helpers.ts
│       └── env.ts
├── tests/
│   ├── e2e/            # End-to-end UI tests
│   └── api/            # API tests
├── playwright.config.ts
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests with Playwright UI
npm run test:ui

# Debug tests
npm run test:debug

# Run only E2E tests
npm run test:e2e

# Run only API tests
npm run test:api

# View last test report
npm run report

# Launch Playwright codegen
npm run codegen
```

## Configuration

| Env Variable | Default | Description |
|---|---|---|
| `BASE_URL` | `https://demo.playwright.dev/todomvc` | Base URL for tests |
| `CI` | `false` | Enables CI-specific settings (retries, single worker) |
| `TIMEOUT` | `30000` | Global test timeout in ms |

Copy `.env.example` to `.env` and adjust as needed.

## Writing Tests

### Page Objects

Extend `BasePage` to create new page objects:

```typescript
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly url = '/login';

  async login(username: string, password: string) {
    await this.page.getByLabel('Username').fill(username);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }
}
```

### Custom Fixtures

Register page objects as fixtures in `src/fixtures/index.ts` so they are automatically injected into tests:

```typescript
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type Fixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});
```

### Test Files

```typescript
import { test, expect } from '../../src/fixtures';

test('should log in successfully', async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.login('user', 'pass');
  // assertions...
});
```

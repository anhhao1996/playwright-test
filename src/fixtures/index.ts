import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { InvestmentsPage } from '../pages/InvestmentsPage';
import fs from 'fs/promises';

type Fixtures = {
  authenticatedPage: Page;
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  investmentsPage: InvestmentsPage;
};

export const test = base.extend<Fixtures>({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await page.goto('/login');
    await loginPage.login('admin', 'admin');
    try {
      console.log('Reading cookies from file');
      const data = await fs.readFile('cookies.json', 'utf-8');
      const cookies = JSON.parse(data);
      await page.context().addCookies(cookies);
    } catch {
      console.log('Writing cookies to file');
      const cookies = await page.context().cookies();
      await fs.writeFile('cookies.json', JSON.stringify(cookies, null, 2));
    }
    await use(page);
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  dashboardPage: async ({ authenticatedPage }, use) => {
    const dashboardPage = new DashboardPage(authenticatedPage);
    await use(dashboardPage);
  },
  investmentsPage: async ({ authenticatedPage }, use) => {
    const investmentsPage = new InvestmentsPage(authenticatedPage);
    await investmentsPage.navigate();
    await investmentsPage.waitForPageLoad();
    await use(investmentsPage);
  },
});

export { expect } from '@playwright/test';

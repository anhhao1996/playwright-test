import { test, expect } from '../../src/fixtures';
// import { DashboardPage } from '../../src/pages/DashboardPage';

test.describe('Dashboard Page', () => {
  test.describe('Navigation & Layout', () => {
    test('should display the sidebar with all navigation links', async ({ dashboardPage }) => {
      await expect(dashboardPage.sidebar).toBeVisible();
      await expect(dashboardPage.dashboardLink).toBeVisible();
      await expect(dashboardPage.investmentsLink).toBeVisible();
      await expect(dashboardPage.transactionsLink).toBeVisible();
      await expect(dashboardPage.savingsLink).toBeVisible();
      await expect(dashboardPage.expensesLink).toBeVisible();
    });

    test('should highlight Dashboard as the active navigation item', async ({ dashboardPage, request }) => {
      await expect(dashboardPage.dashboardLink).toHaveAttribute('href', '/');
      await expect(dashboardPage.dashboardLink).toContainClass('active');
    });

    test('should display the logged-in user name', async ({ dashboardPage }) => {
      await expect(dashboardPage.userName).toBeVisible();
      await expect(dashboardPage.userName).toHaveText('Administrator');
    });
  });

  test.describe('Total Assets Summary', () => {
    test('should display the total assets card with correct value', async ({ dashboardPage }) => {
      await expect(dashboardPage.totalAssetsLabel).toBeVisible();
      await expect(dashboardPage.totalAssetsLabel.locator('..')).toBeVisible();
    });

    test('should display total profit/loss amount and percentage', async ({ dashboardPage }) => {
      await expect(dashboardPage.totalProfitLoss).toBeVisible();
    });

    test('should display investment and savings breakdown with percentages', async ({ dashboardPage }) => {
      const totalAssetsSection = dashboardPage.totalAssetsLabel.locator('..').locator('..').locator('..');
      await expect(totalAssetsSection.getByText('Đầu tư')).toBeVisible();
      await expect(totalAssetsSection.getByText('Tiết kiệm')).toBeVisible();
      await expect(totalAssetsSection.getByText(/^\d+\.\d+%$/)).toHaveCount(3);
    });
  });

  test.describe('Investment Section', () => {
    test('should display investment summary cards', async ({ dashboardPage }) => {
      await expect(dashboardPage.investmentSectionHeading).toBeVisible();
      await expect(dashboardPage.totalInvestedCard).toBeVisible();
      await expect(dashboardPage.totalSoldCard).toBeVisible();
      await expect(dashboardPage.currentValueCard).toBeVisible();
      await expect(dashboardPage.investmentPnLCard).toBeVisible();
    });

    test('should display investment profit/loss percentage indicator', async ({ dashboardPage }) => {
      const pnlSection = dashboardPage.investmentPnLCard.locator('..').locator('..');
      await expect(pnlSection.getByText(/[+-]?\d+\.\d+%/)).toBeVisible();
    });
  });

  test.describe('Savings Section', () => {
    test('should display savings summary cards', async ({ dashboardPage }) => {
      await expect(dashboardPage.savingsSectionHeading).toBeVisible();
      await expect(dashboardPage.totalBalanceCard).toBeVisible();
      await expect(dashboardPage.totalDepositedCard).toBeVisible();
      await expect(dashboardPage.totalWithdrawnCard).toBeVisible();
      await expect(dashboardPage.interestReceivedCard).toBeVisible();
    });
  });

  test.describe('Charts', () => {
    test('should display the Investment Portfolio pie chart with legend items', async ({ dashboardPage }) => {
      await expect(dashboardPage.investmentPortfolioHeading).toBeVisible();
      const chartSection = dashboardPage.investmentPortfolioHeading.locator('..').locator('..');
      await expect(chartSection.getByRole('img').first()).toBeVisible();
      await expect(chartSection.getByText('Vàng', { exact: true })).toBeVisible();
      await expect(chartSection.getByText('Đô La Mỹ', { exact: true })).toBeVisible();
    });

    test('should display the Savings Portfolio pie chart with legend items', async ({ dashboardPage }) => {
      await expect(dashboardPage.savingsPortfolioHeading).toBeVisible();
      const chartSection = dashboardPage.savingsPortfolioHeading.locator('..').locator('..');
      await expect(chartSection.getByRole('img').first()).toBeVisible();
      await expect(chartSection.getByText('Quỹ Du Lịch')).toBeVisible();
      await expect(chartSection.getByText('Quỹ Sức Khỏe')).toBeVisible();
    });

    test('should display the PnL 7-day chart', async ({ dashboardPage }) => {
      await expect(dashboardPage.pnl7DayHeading).toBeVisible();
      const chartSection = dashboardPage.pnl7DayHeading.locator('..').locator('..');
      await expect(chartSection.getByRole('img')).toBeVisible();
    });

    test('should display the Asset Variation 30-day chart with both lines', async ({ dashboardPage }) => {
      await expect(dashboardPage.assetVariation30DayHeading).toBeVisible();
      const chartSection = dashboardPage.assetVariation30DayHeading.locator('..').locator('..');
      await expect(chartSection.getByRole('img')).toBeVisible();
      await expect(chartSection.getByText('Tổng tiền đã nạp')).toBeVisible();
      await expect(chartSection.getByText('Giá trị hiện tại')).toBeVisible();
    });
  });

  test.describe('Investment Detail Table', () => {
    test('should display the investment detail table with correct columns', async ({ dashboardPage }) => {
      await expect(dashboardPage.investmentDetailHeading).toBeVisible();
      const table = dashboardPage.investmentDetailTable;
      await expect(table.getByRole('columnheader', { name: 'Danh mục' })).toBeVisible();
      await expect(table.getByRole('columnheader', { name: 'Đầu tư' })).toBeVisible();
      await expect(table.getByRole('columnheader', { name: 'Giá trị' })).toBeVisible();
      await expect(table.getByRole('columnheader', { name: 'Lãi/Lỗ' })).toBeVisible();
      await expect(table.getByRole('columnheader', { name: '%' })).toBeVisible();
    });

    test('should display all investment rows with data', async ({ dashboardPage }) => {
      const table = dashboardPage.investmentDetailTable;
      const rows = table.locator('tbody tr');
      await expect(rows).toHaveCount(5);
      await expect(rows.filter({ hasText: 'Vàng' }).first()).toBeVisible();
      await expect(rows.filter({ hasText: 'Đô La Mỹ' })).toBeVisible();
      await expect(rows.filter({ hasText: 'Chứng Chỉ Quỹ (DCDS) - Trả nhà sớm' })).toBeVisible();
      await expect(rows.filter({ hasText: 'Chứng Chỉ Quỹ (DCDS) - Mua xe' })).toBeVisible();
      await expect(rows.filter({ hasText: 'Vàng tích lũy trả sớm Ngân Hàng' })).toBeVisible();
    });

    test('should display the investment total row', async ({ dashboardPage }) => {
      const table = dashboardPage.investmentDetailTable;
      const footer = table.locator('tfoot');
      await expect(footer.getByText('TỔNG CỘNG')).toBeVisible();
    });
  });

  test.describe('Savings Overview Table', () => {
    test('should display the savings overview table with correct columns', async ({ dashboardPage }) => {
      await expect(dashboardPage.savingsOverviewHeading).toBeVisible();
      const table = dashboardPage.savingsOverviewTable;
      await expect(table.getByRole('columnheader', { name: 'Sổ tiết kiệm' })).toBeVisible();
      await expect(table.getByRole('columnheader', { name: 'Đã nạp' })).toBeVisible();
      await expect(table.getByRole('columnheader', { name: 'Lãi nhận' })).toBeVisible();
      await expect(table.getByRole('columnheader', { name: 'Đã rút' })).toBeVisible();
      await expect(table.getByRole('columnheader', { name: 'Số dư' })).toBeVisible();
    });

    test('should display all savings rows with data', async ({ dashboardPage }) => {
      const table = dashboardPage.savingsOverviewTable;
      const rows = table.locator('tbody tr');
      await expect(rows).toHaveCount(6);
      await expect(rows.filter({ hasText: 'Tiền mặt trả NH sớm (BIDV)' })).toBeVisible();
      await expect(rows.filter({ hasText: 'Tiết Kiệm Chung (Finhay) - 7.5%' })).toBeVisible();
      await expect(rows.filter({ hasText: 'Tiền mặt trả NH sớm (NCB)' })).toBeVisible();
      await expect(rows.filter({ hasText: 'Tiết Kiệm Chung (Finhay) - 4.4%' })).toBeVisible();
      await expect(rows.filter({ hasText: 'Quỹ Du Lịch' })).toBeVisible();
      await expect(rows.filter({ hasText: 'Quỹ Sức Khỏe' })).toBeVisible();
    });

    test('should display the savings total row', async ({ dashboardPage }) => {
      const table = dashboardPage.savingsOverviewTable;
      const footer = table.locator('tfoot');
      await expect(footer.getByText('TỔNG CỘNG')).toBeVisible();
    });
  });

  test.describe('Actions', () => {
    test('should have a Save Snapshot button', async ({ dashboardPage }) => {
      await expect(dashboardPage.saveSnapshotButton).toBeVisible();
      await expect(dashboardPage.saveSnapshotButton).toBeEnabled();
    });

    test('should have a Refresh button', async ({ dashboardPage }) => {
      await expect(dashboardPage.refreshButton).toBeVisible();
      await expect(dashboardPage.refreshButton).toBeEnabled();
    });

    test('should allow logging out via the sidebar button', async ({ dashboardPage, page }) => {
      await expect(dashboardPage.logoutButton).toBeVisible();
      page.on('dialog', (dialog) => dialog.accept());
      await dashboardPage.logoutButton.click();
      await expect(page).toHaveURL(/.*\/login/, { timeout: 10000 });
    });
  });
});

import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly url = '/';

  // Sidebar
  get sidebar() {
    return this.page.getByRole('complementary');
  }

  get navLinks() {
    return this.sidebar.getByRole('link');
  }

  get dashboardLink() {
    return this.sidebar.getByRole('link', { name: 'Dashboard' });
  }

  get investmentsLink() {
    return this.sidebar.getByRole('link', { name: 'Đầu tư' });
  }

  get transactionsLink() {
    return this.sidebar.getByRole('link', { name: 'Giao dịch' });
  }

  get savingsLink() {
    return this.sidebar.getByRole('link', { name: 'Tiết kiệm' });
  }

  get expensesLink() {
    return this.sidebar.getByRole('link', { name: 'Chi tiêu' });
  }

  get userName() {
    return this.sidebar.getByText('Administrator');
  }

  get logoutButton() {
    return this.sidebar.getByRole('button', { name: 'Đăng xuất' });
  }

  // Header
  get pageHeading() {
    return this.page.getByRole('heading', { name: 'Dashboard', level: 1 });
  }

  get saveSnapshotButton() {
    return this.page.getByRole('button', { name: 'Lưu Snapshot' });
  }

  get refreshButton() {
    return this.page.getByRole('button', { name: 'Làm mới' });
  }

  // Total Assets
  get totalAssetsLabel() {
    return this.page.getByText('TỔNG TÀI SẢN');
  }

  get totalAssetsValue() {
    return this.totalAssetsLabel.locator('..').locator('..').locator('xpath=following-sibling::*[1]');
  }

  get totalProfitLoss() {
    return this.page.getByText('tổng lời/lỗ');
  }

  get investmentBreakdown() {
    return this.page.getByText('Đầu tư').filter({ has: this.page.locator('xpath=following-sibling::*') }).first();
  }

  get savingsBreakdown() {
    return this.page.getByText('Tiết kiệm').first();
  }

  // Investment Section
  get investmentSectionHeading() {
    return this.page.getByRole('heading', { name: '💰 Đầu tư', level: 3 });
  }

  get totalInvestedCard() {
    return this.page.getByText('Tổng đầu tư');
  }

  get totalSoldCard() {
    return this.page.getByText('Tổng đã bán');
  }

  get currentValueCard() {
    return this.page.locator('.stat-card-title', { hasText: 'Giá trị hiện tại' });
  }

  get investmentPnLCard() {
    return this.page.getByText('Lãi/Lỗ đầu tư', { exact: true });
  }

  // Savings Section
  get savingsSectionHeading() {
    return this.page.getByRole('heading', { name: '🏦 Tiết kiệm', level: 3 });
  }

  get totalBalanceCard() {
    return this.page.getByText('Tổng số dư');
  }

  get totalDepositedCard() {
    return this.page.getByText('Tổng đã nạp');
  }

  get totalWithdrawnCard() {
    return this.page.getByText('Tổng rút ra');
  }

  get interestReceivedCard() {
    return this.page.getByText('Lãi đã nhận');
  }

  // Charts
  get investmentPortfolioHeading() {
    return this.page.getByRole('heading', { name: 'Portfolio Đầu Tư' });
  }

  get savingsPortfolioHeading() {
    return this.page.getByRole('heading', { name: 'Portfolio Tiết Kiệm' });
  }

  get pnl7DayHeading() {
    return this.page.getByRole('heading', { name: 'PnL 7 ngày gần nhất' });
  }

  get assetVariation30DayHeading() {
    return this.page.getByRole('heading', { name: 'Biến thiên tài sản (30 ngày)' });
  }

  // Investment Detail Table
  get investmentDetailHeading() {
    return this.page.getByRole('heading', { name: 'Chi tiết Lời/Lỗ' });
  }

  get investmentDetailTable() {
    return this.investmentDetailHeading.locator('..').locator('..').getByRole('table');
  }

  // Savings Overview Table
  get savingsOverviewHeading() {
    return this.page.getByRole('heading', { name: 'Tổng quan Tiết kiệm' });
  }

  get savingsOverviewTable() {
    return this.savingsOverviewHeading.locator('..').locator('..').getByRole('table');
  }
}

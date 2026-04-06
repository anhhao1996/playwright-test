import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InvestmentsPage extends BasePage {
  readonly url = '/investments';

  // Header
  get pageHeading() {
    return this.page.getByRole('heading', { name: 'Quản lý Đầu tư', level: 1 });
  }

  get pageDescription() {
    return this.page.getByText('Tạo và quản lý các danh mục đầu tư của bạn');
  }

  get updateAllButton() {
    return this.page.getByRole('button', { name: 'Cập nhật toàn bộ' });
  }

  get createNewButton() {
    return this.page.getByRole('button', { name: 'Tạo danh mục mới' });
  }

  // Navigation
  get investmentsLink() {
    return this.page.getByRole('link', { name: 'Đầu tư' });
  }

  // Investment cards
  get investmentCards() {
    return this.page.locator('main h3').locator('..');
  }

  getCardByName(name: string) {
    return this.page.locator('main').getByRole('heading', { name, exact: true, level: 3 }).locator('..').locator('..').locator('..');
  }

  getEditButton(card: Locator) {
    return card.getByRole('button', { name: '✏️' });
  }

  getDeleteButton(card: Locator) {
    return card.getByRole('button', { name: '🗑️' });
  }

  getAddTransactionButton(card: Locator) {
    return card.getByRole('button', { name: 'Thêm giao dịch' });
  }

  getPriceFetchButton(card: Locator) {
    return card.getByRole('button').filter({ hasText: /Lấy giá/ });
  }

  // Create modal
  get createModalHeading() {
    return this.page.getByRole('heading', { name: 'Tạo danh mục mới' });
  }

  get modalCloseButton() {
    return this.page.getByRole('button', { name: '✕' });
  }

  get modalNameInput() {
    return this.page.getByRole('textbox', { name: /Cổ phiếu, Vàng, Bitcoin/ });
  }

  get modalDescriptionInput() {
    return this.page.getByRole('textbox', { name: /Mô tả về danh mục/ });
  }

  get modalColorLabel() {
    return this.page.getByText('Màu đại diện');
  }

  get modalCancelButton() {
    return this.page.getByRole('button', { name: 'Hủy' });
  }

  get modalCreateButton() {
    return this.page.getByRole('button', { name: 'Tạo mới' });
  }

  // Edit modal
  get editModalHeading() {
    return this.page.getByRole('heading', { name: 'Sửa danh mục' });
  }

  get modalUpdateButton() {
    return this.page.getByRole('button', { name: 'Cập nhật', exact: true });
  }

  // Transaction modal
  get transactionModalHeading() {
    return this.page.getByRole('heading', { name: /Thêm giao dịch/ });
  }

  get transactionCategorySelect() {
    return this.page.getByRole('combobox');
  }

  get transactionBuyButton() {
    return this.page.getByRole('button', { name: 'Mua' });
  }

  get transactionSellButton() {
    return this.page.getByRole('button', { name: 'Bán' });
  }

  get transactionQuantityInput() {
    return this.page.getByRole('spinbutton');
  }

  get transactionPriceInput() {
    return this.page.getByRole('textbox', { name: '0' });
  }

  get transactionDateInput() {
    return this.page.locator('input[type="text"]').filter({ hasText: /\d{4}-\d{2}-\d{2}/ });
  }

  get transactionNoteInput() {
    return this.page.getByRole('textbox', { name: /Ghi chú thêm/ });
  }
}

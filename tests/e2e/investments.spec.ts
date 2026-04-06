import { test, expect } from '../../src/fixtures';

const INVESTMENT_NAMES = [
  'Chứng Chỉ Quỹ (DCDS) - Mua xe',
  'Vàng tích lũy trả sớm Ngân Hàng',
  'Đô La Mỹ',
  'Vàng',
  'Chứng Chỉ Quỹ (DCDS) - Trả nhà sớm',
];

test.describe('Investments Page', () => {
  test.describe('Page Layout', () => {
    test('should display the page heading and description', async ({ investmentsPage }) => {
      await expect(investmentsPage.pageHeading).toBeVisible();
      await expect(investmentsPage.pageDescription).toBeVisible();
    });

    test('should highlight Đầu tư as the active navigation item', async ({ investmentsPage }) => {
      await expect(investmentsPage.investmentsLink).toHaveAttribute('href', '/investments');
    });
  });

  test.describe('Investment Cards', () => {
    test('should display all 5 investment cards', async ({ investmentsPage }) => {
      for (const name of INVESTMENT_NAMES) {
        await expect(investmentsPage.getCardByName(name)).toBeVisible();
      }
    });

    test('should display investment card details', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Chứng Chỉ Quỹ (DCDS) - Mua xe');
      await expect(card.getByText('Số lượng nắm giữ')).toBeVisible();
      await expect(card.getByText('Tổng đầu tư')).toBeVisible();
      await expect(card.getByText('Giá trị hiện tại')).toBeVisible();
      await expect(card.getByText('Lãi/Lỗ')).toBeVisible();
    });

    test('should display edit and delete buttons on each card', async ({ investmentsPage }) => {
      for (const name of INVESTMENT_NAMES) {
        const card = investmentsPage.getCardByName(name);
        await expect(investmentsPage.getEditButton(card)).toBeVisible();
        await expect(investmentsPage.getDeleteButton(card)).toBeVisible();
      }
    });

    test('should display price fetch button on each card', async ({ investmentsPage }) => {
      for (const name of INVESTMENT_NAMES) {
        const card = investmentsPage.getCardByName(name);
        await expect(investmentsPage.getPriceFetchButton(card)).toBeVisible();
      }
    });

    test('should display add transaction button on each card', async ({ investmentsPage }) => {
      for (const name of INVESTMENT_NAMES) {
        const card = investmentsPage.getCardByName(name);
        await expect(investmentsPage.getAddTransactionButton(card)).toBeVisible();
      }
    });
  });

  test.describe('Create Investment Modal', () => {
    test('should open create modal when clicking Tạo danh mục mới', async ({ investmentsPage }) => {
      await investmentsPage.createNewButton.click();
      await expect(investmentsPage.createModalHeading).toBeVisible();
    });

    test('should display create modal with required fields', async ({ investmentsPage }) => {
      await investmentsPage.createNewButton.click();
      await expect(investmentsPage.modalNameInput).toBeVisible();
      await expect(investmentsPage.modalDescriptionInput).toBeVisible();
      await expect(investmentsPage.modalColorLabel).toBeVisible();
      await expect(investmentsPage.modalCreateButton).toBeVisible();
    });

    test('should close create modal when clicking cancel', async ({ investmentsPage }) => {
      await investmentsPage.createNewButton.click();
      await expect(investmentsPage.createModalHeading).toBeVisible();
      await investmentsPage.modalCancelButton.click();
      await expect(investmentsPage.createModalHeading).not.toBeVisible();
    });

    test('should close create modal when clicking X button', async ({ investmentsPage }) => {
      await investmentsPage.createNewButton.click();
      await expect(investmentsPage.createModalHeading).toBeVisible();
      await investmentsPage.modalCloseButton.click();
      await expect(investmentsPage.createModalHeading).not.toBeVisible();
    });
  });

  test.describe('Edit Investment Modal', () => {
    test('should open edit modal with pre-filled data when clicking edit', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Chứng Chỉ Quỹ (DCDS) - Mua xe');
      await investmentsPage.getEditButton(card).click();
      await expect(investmentsPage.editModalHeading).toBeVisible();
      await expect(investmentsPage.modalNameInput).toHaveValue('Chứng Chỉ Quỹ (DCDS) - Mua xe');
    });

    test('should display edit modal with name, description, and color fields', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Đô La Mỹ');
      await investmentsPage.getEditButton(card).click();
      await expect(investmentsPage.modalNameInput).toBeVisible();
      await expect(investmentsPage.modalDescriptionInput).toBeVisible();
      await expect(investmentsPage.modalColorLabel).toBeVisible();
      await expect(investmentsPage.modalUpdateButton).toBeVisible();
    });

    test('should close edit modal when clicking cancel', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Vàng');
      await investmentsPage.getEditButton(card).click();
      await expect(investmentsPage.editModalHeading).toBeVisible();
      await investmentsPage.modalCancelButton.click();
      await expect(investmentsPage.editModalHeading).not.toBeVisible();
    });
  });

  test.describe('Add Transaction Modal', () => {
    test('should open add transaction modal when clicking Thêm giao dịch', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Chứng Chỉ Quỹ (DCDS) - Mua xe');
      await investmentsPage.getAddTransactionButton(card).click();
      await expect(investmentsPage.transactionModalHeading).toBeVisible();
    });

    test('should display transaction modal with all fields', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Đô La Mỹ');
      await investmentsPage.getAddTransactionButton(card).click();
      await expect(investmentsPage.transactionCategorySelect).toBeVisible();
      await expect(investmentsPage.transactionBuyButton).toBeVisible();
      await expect(investmentsPage.transactionSellButton).toBeVisible();
      await expect(investmentsPage.transactionQuantityInput).toBeVisible();
      await expect(investmentsPage.transactionPriceInput).toBeVisible();
      await expect(investmentsPage.transactionNoteInput).toBeVisible();
    });

    test('should pre-select the correct category in the dropdown', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Đô La Mỹ');
      await investmentsPage.getAddTransactionButton(card).click();
      await expect(investmentsPage.transactionCategorySelect).toHaveValue(/.+/);
      await expect(investmentsPage.transactionModalHeading).toContainText('Đô La Mỹ');
    });

    test('should have buy/sell transaction type buttons', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Vàng');
      await investmentsPage.getAddTransactionButton(card).click();
      await expect(investmentsPage.transactionBuyButton).toBeVisible();
      await expect(investmentsPage.transactionSellButton).toBeVisible();
    });

    test('should close transaction modal when clicking cancel', async ({ investmentsPage }) => {
      const card = investmentsPage.getCardByName('Vàng');
      await investmentsPage.getAddTransactionButton(card).click();
      await expect(investmentsPage.transactionModalHeading).toBeVisible();
      await investmentsPage.modalCancelButton.click();
      await expect(investmentsPage.transactionModalHeading).not.toBeVisible();
    });
  });

  test.describe('Actions', () => {
    test('should have an Update All button', async ({ investmentsPage }) => {
      await expect(investmentsPage.updateAllButton).toBeVisible();
      await expect(investmentsPage.updateAllButton).toBeEnabled();
    });
  });
});

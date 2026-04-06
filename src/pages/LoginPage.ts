import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly url = '/login';

  private get usernameInput() {
    return this.page.getByRole('textbox', { name: 'Tên đăng nhập' });
  }

  private get passwordInput() {
    return this.page.getByRole('textbox', { name: 'Mật khẩu' });
  }

  private get loginButton() {
    return this.page.getByRole('button', { name: 'Đăng nhập' });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL('**/');
  }
}

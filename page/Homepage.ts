import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://testautomationpractice.blogspot.com/');
  }

  async fillForm(name: string, email: string, phone: string, address: string) {
    await this.page.fill('#name', name);
    await this.page.fill('#email', email);
    await this.page.fill('#phone', phone);
    await this.page.fill('#textarea', address);
  }

  async selectGender() {
    await this.page.check('#male');
  }

  async selectCheckbox() {
    await this.page.check('#sunday');
  }

  async selectCountry() {
    await this.page.selectOption('#country', 'india');
  }

  async clickAlert() {
    await this.page.click('button[onclick="myFunctionAlert()"]');
  }
}
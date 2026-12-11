import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly proceedStep1Btn: Locator;
  readonly proceedStep2Btn: Locator;
  readonly houseNumberInput: Locator;
  readonly proceedStep3Btn: Locator;
  readonly paymentMethodSelect: Locator;
  readonly finishBtn: Locator;
  readonly paymentSuccessAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.proceedStep1Btn = page.locator('[data-test="proceed-1"]');
    this.proceedStep2Btn = page.locator('[data-test="proceed-2"]');
    this.houseNumberInput = page.getByRole('textbox', { name: 'House number' });
    this.proceedStep3Btn = page.locator('[data-test="proceed-3"]');
    this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
    this.finishBtn = page.locator('[data-test="finish"]');
    this.paymentSuccessAlert = page.locator('[data-test="payment-success-message"]');
  }

  async completeCashOnDeliveryCheckout() {
    await this.proceedStep1Btn.click();
    await this.proceedStep2Btn.click();

    // Fill required House number field added in v2.5 so Step 3 button enables
    await this.houseNumberInput.fill('42');
    await expect(this.proceedStep3Btn).toBeEnabled();
    await this.proceedStep3Btn.click();

    await this.paymentMethodSelect.selectOption('cash-on-delivery');
    await this.finishBtn.click();

    await expect(this.paymentSuccessAlert).toBeVisible();
    await expect(this.paymentSuccessAlert).toContainText('Payment was successful');
  }
}
import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly addToCartBtn: Locator;
  readonly navCartIcon: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartBtn = page.locator('[data-test="add-to-cart"]');
    this.navCartIcon = page.locator('[data-test="nav-cart"]');
    this.toastMessage = page.locator('#toast-container');
  }

  async gotoProductDetail(productId: string) {
    await this.page.goto(`/product/${productId}`);
  }

  async addProductToCart() {
    await expect(this.addToCartBtn).toBeVisible();
    await this.addToCartBtn.click();
    await expect(this.toastMessage).toBeVisible();
  }

  async goToCart() {
    await this.navCartIcon.click();
  }
}
import { test as base } from '@playwright/test';
import { ApiHelper } from '../utils/apiHelper';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';

type EnterpriseFixtures = {
  apiHelper: ApiHelper;
  productsPage: ProductsPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<EnterpriseFixtures>({
  apiHelper: async ({ request }, use) => {
    await use(new ApiHelper(request));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect } from '@playwright/test';

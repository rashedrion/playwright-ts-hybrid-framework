import { test, expect } from '../fixtures/baseFixtures';

test.describe('Hybrid E2E & API Validation Suite @regression @hybrid', () => {
  test('should complete order checkout using API seeded data @smoke', async ({
    apiHelper,
    productsPage,
    checkoutPage,
  }) => {
    // 1. Seed valid in-stock product via API
    const product = await apiHelper.getAvailableProduct();

    // 2. Navigate directly to seeded product and complete UI checkout
    await productsPage.gotoProductDetail(product.id);
    await productsPage.addProductToCart();
    await productsPage.goToCart();

    await checkoutPage.completeCashOnDeliveryCheckout();
  });

  test('should validate product pricing and stock via API contract', async ({ apiHelper }) => {
    const product = await apiHelper.getAvailableProduct();
    const productDetails = await apiHelper.getProductById(product.id);

    expect(productDetails.id).toBe(product.id);
    expect(productDetails.price).toBeGreaterThan(0);
    expect(productDetails.in_stock).toBe(true);
  });
});
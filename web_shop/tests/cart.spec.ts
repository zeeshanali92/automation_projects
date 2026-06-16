import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping Cart Tests', () => {
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateTo('/');
  });

  test('should search and add a product to cart successfully', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    // 1. Search for the product
    const productName = 'Computing and Internet';
    await homePage.searchProduct(productName);

    // 2. Click the product from search results
    const productLink = page.locator('.product-item a', { hasText: productName }).first();
    await expect(productLink).toBeVisible();
    await productLink.click();

    // 3. Add to cart with a specific quantity
    await productPage.addToCart('2');

    // Wait for the notification bar to show success
    await expect(page.locator('#bar-notification')).toBeVisible();
    await expect(page.locator('#bar-notification')).toContainText('The product has been added to your');

    // 4. Navigate to Cart
    await homePage.clickCart();

    // 5. Verify item details in the cart
    await expect(cartPage.cartTable).toBeVisible();
    const itemsCount = await cartPage.getCartItemsCount();
    expect(itemsCount).toBeGreaterThan(0);

    const names = await cartPage.getProductNamesInCart();
    expect(names).toContain(productName);

    // Verify quantity is correct
    const quantityVal = await page.locator('tr.cart-item-row input.qty-input').first().inputValue();
    expect(quantityVal).toBe('2');

    // Verify subtotal and total prices are visible
    const subtotal = await cartPage.getSubtotal();
    expect(subtotal).not.toBe('');
    
    const total = await cartPage.getTotal();
    expect(total).not.toBe('');
  });
});

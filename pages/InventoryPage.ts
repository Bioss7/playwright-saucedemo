import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly inventoryContainer: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;
    readonly inventoryItems: Locator;

    // Селекторы для конкретных товаров (динамические)
    private getAddToCartButton(productName: string): Locator {
        // Пример: add-to-cart-sauce-labs-backpack
        const formattedName = productName.toLowerCase().replace(/\s+/g, '-');
        return this.page.locator(`[data-test="add-to-cart-${formattedName}"]`);
    }

    constructor(page: Page) {
        this.page = page;
        this.inventoryContainer = page.locator('.inventory_list');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.inventoryItems = page.locator('.inventory_item');
    }

    async waitForPageLoad() {
        await expect(this.inventoryContainer).toBeVisible();
    }

    async addProductToCart(productName: string) {
        await this.getAddToCartButton(productName).click();
    }

    async getCartItemCount(): Promise<number> {
        if (await this.cartBadge.isVisible()) {
            return parseInt(await this.cartBadge.textContent() || '0', 10);
        }
        return 0;
    }

    async goToCart() {
        await this.cartLink.click();
    }

    async getInventoryItemNames(): Promise<string[]> {
        return this.page.locator('.inventory_item_name').allTextContents();
    }

    async sortProductsBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
        await this.page.locator('[data-test="product-sort-container"]').selectOption(option);
    }
}
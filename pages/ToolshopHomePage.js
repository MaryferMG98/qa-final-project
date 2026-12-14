
export class ToolshopHomePage {

  constructor(page) {
    this.page = page;
    this.productCards = page.locator('[data-testid^="product-"]');
  }

  async open() {
    await this.page.goto('https://practicesoftwaretesting.com/');
  }

  async getFirstProduct() {
    return this.productCards.first();
  }

}

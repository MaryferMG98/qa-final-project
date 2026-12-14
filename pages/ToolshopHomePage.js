
export class ToolshopHomePage {

  constructor(page) {
    this.page = page;
    this.productCards = page.locator('a[data-test^="product-"]');
  }

  async open() {
    await this.page.goto('https://practicesoftwaretesting.com/');
  }

  async getFirstProduct() {
    return this.productCards.first();
  }

}

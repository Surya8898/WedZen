// pages/BasePage.js
class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigateTo() {
        await this.page.goto('/');
    }

}

module.exports = {BasePage};
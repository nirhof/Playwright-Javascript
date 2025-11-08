exports.NessMainPage = class NessMainPage {
    constructor(page) {
        this.page = page;

        // Elements
        this.contactButton = page.locator("text='צרו קשר'");
        this.searchField = page.locator("[id='searchField']")
        this.searchResult = page.locator(".searchResult-list > p")
        this.socialIcons = page.locator(".nav-socialIcons");
        this.burgerButton = page.locator("button[class='hamburgerMenu buttonCleanStyle']");

    }

    // Methods
    async SearchKeyWord(keyword) {
        await this.searchField.click();
        await this.searchField.fill(keyword);
        await this.searchField.press('Enter');
    }

    async countSocialButtons() {
        console.log(`Social Icons are:`);
        await this.printSocialButtons();
        const count = await this.socialIcons.count();
        console.log(`Number of social buttons: ${count}`);
        return count;
    }
    async printSocialButtons() {
        const socialButtons = await this.socialIcons.all();
        for (const socialButton of socialButtons) {
            console.log(await socialButton.innerText());
        }
    }

    async openBurgerMenu() {
        await this.burgerButton.click();
    }
}


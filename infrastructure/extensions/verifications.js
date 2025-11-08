const { expect } = require('@playwright/test');

exports.Verifications = class Verifications {
    constructor(page) {
        this.page = page;
    }

    // Methods
    async verifyElementTextContains(locator, expectedText) {
        const actualText = await locator.innerText();
        await expect(actualText.trim()).toContain(expectedText);
        console.log(`${expectedText} contained in ${actualText}`);

    }
    async verifyElementText(locator, expectedText) {
        const actualText = await locator.innerText();
        await expect(actualText.trim()).toEqual(expectedText);
        console.log(`actual text ${actualText} equals expected text ${expectedText}`);

    }
    async verifyElementVisible(locator) {
        await expect(locator).toBeVisible();
        console.log(`${locator} Element is visible`);
    }
    async verifyTextContains(actualText, expectedText) {
        await expect(actualText).toContain(expectedText);
    }
    async verifyTextEquals(actualText, expectedText) {
        await expect(actualText).toEqual(expectedText);
    }
}
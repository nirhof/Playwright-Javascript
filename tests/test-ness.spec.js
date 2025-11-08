// test-ness.spec.js

const { test, chromium } = require('@playwright/test');
const { NessContactPage } = require('../infrastructure/page_objects/ness_page_objects/ness_contact_page');
const { NessMainPage } = require('../infrastructure/page_objects/ness_page_objects/ness_main_page');
const { Verifications } = require('../infrastructure/extensions/verifications');

test.describe('Ness Website automation', () => {
    let page, browser, context, mainPage, contactPage, verifications;

    test.beforeAll(async () => {
        browser = await chromium.launch({ channel: 'chrome' });
        context = await browser.newContext();
        page = await context.newPage();
        await page.goto('/');

        await context.tracing.start({ screenshots: true, snapshots: true, sources: true });

        // Initialize page objects
        mainPage = new NessMainPage(page);
        contactPage = new NessContactPage(page);
        verifications = new Verifications(page);
    })

    test.afterEach(async () => {
        await page.goto('https://www.ness-tech.co.il/');
    })


    test.afterAll(async () => {
        await context.tracing.stop({ path: 'trace.zip' });
        await context.close()
        await page.close()
    })


    test('Test Verify Instagram Icon is Visible', async () => {
        let instagram_icon = mainPage.socialIcons.nth(3);
        await verifications.verifyElementVisible(instagram_icon);
    });

    test('Test Search Functionality: Displays correct result count', async () => {
        // Define the search term and the expected result text
        let search_term = "QA";
        let expected_search_result = "6";
        // Enter the search term in the search field and search
        await mainPage.SearchKeyWord(search_term);
        // Validate that the displayed search result matches the expected value  
        await verifications.verifyElementTextContains(mainPage.searchResult, expected_search_result);
    });

    test('Test Verify that submitting the contact form displays a thank you message', async () => {
        // Expected message after successful form submission
        let expected_result = "תודה על פנייתך והתעניינותך\nנחזור אליך בהקדם";

        //  Click the "Contact Us" button
        await mainPage.contactButton.click();
        // Fill in the contact form fields
        await contactPage.submitContactForm("John", "Doe", "0501234567", "john.doe@example.com", "Ness", "QA", "This is a test message.");

        // Verify that the message matches the expected result
        await verifications.verifyElementText(contactPage.thankYouMessage, expected_result);

    });

    test('Test Verify Social Buttons Count', async () => {
        let expected_result = 8;
        // Get the actual count of social buttons
        let actual_result = await mainPage.countSocialButtons();
        // Verify that the actual count matches the expected count
        await verifications.verifyTextEquals(actual_result, expected_result);
    });

})
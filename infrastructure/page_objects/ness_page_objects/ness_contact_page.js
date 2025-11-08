exports.NessContactPage = class NessContactPage {
    constructor(page) {
        this.page = page;

        // Elements
        this.firstName = page.locator("[id='mainFirstName']")
        this.lastName = page.locator("[id='mainLastName']")
        this.phone = page.locator("[id='mainFormPhone']")
        this.email = page.locator("[id='mainFormEmail']")
        this.company = page.locator("[id='mainFormCompany']")
        this.position = page.locator("[id='mainFormPosition']")
        this.comments = page.locator("[id='mainFormComments']")
        this.submitButton = page.locator("[title='שלחו פרטים']")     
        this.thankYouMessage = page.locator(".thankYouMassage > h1")
     
    }

    // Methods
    async submitContactForm (firstName, lastName, phone, email, company, position, comments) {
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastName)
        await this.phone.fill(phone)
        await this.email.fill(email)
        await this.company.fill(company)
        await this.position.fill(position)
        await this.comments.fill(comments)
        await this.submitButton.click();
    }

}


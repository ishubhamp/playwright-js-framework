/**
 * Page Object Model for Login Page.
 * Encapsulates selectors and actions for the login page.
 */
class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('button[type="submit"]');
        this.flashMessage = page.locator('#flash');
    }

    /**
     * Navigate to the login page.
     */
    async goto() {
        await this.page.goto('/login');
    }

    /**
     * Perform login action.
     * @param {string} username
     * @param {string} password
     */
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    /**
     * Check if login was successful by verifying the flash message.
     * @returns {Promise<boolean>}
     */
    async isLoggedIn() {
        return await this.flashMessage.isVisible() &&
            (await this.flashMessage.textContent() || '').includes('You logged into a secure area');
    }
}

module.exports = { LoginPage };

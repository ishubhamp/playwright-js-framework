const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');

// Copilot Hint: Generate a test for successful login using valid credentials from .env
test.describe('Login UI Tests', () => {
    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('should login successfully with valid credentials', async ({ page }) => {
        const username = process.env.TEST_USERNAME || 'tomsmith';
        const password = process.env.TEST_PASSWORD || 'SuperSecretPassword!';

        await loginPage.login(username, password);

        // Verify login success
        expect(await loginPage.isLoggedIn()).toBeTruthy();
        await expect(page).toHaveURL(/.*secure/);
    });

    // Copilot Hint: Generate a test for failed login with invalid credentials
    test('should show error with invalid credentials', async ({ page }) => {
        await loginPage.login('invalidUser', 'invalidPass');
        await expect(page.locator('#flash')).toContainText('Your username is invalid!');
    });
});

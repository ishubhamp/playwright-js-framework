const { test, expect } = require('@playwright/test');

// Copilot Hint: Generate an API test to fetch a list of users and verify the status code is 200
test.describe('User API Tests', () => {
    const baseURL = process.env.API_BASE_URL || 'https://reqres.in/api';

    test('should fetch users list successfully', async ({ request }) => {
        const response = await request.get(`${baseURL}/users?page=2`);

        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.data).toBeInstanceOf(Array);
        expect(body.data.length).toBeGreaterThan(0);
        expect(body.data[0]).toHaveProperty('email');
    });

    // Copilot Hint: Generate an API test to create a new user
    test('should create a new user', async ({ request }) => {
        const newUser = {
            name: 'morpheus',
            job: 'leader'
        };

        const response = await request.post(`${baseURL}/users`, {
            data: newUser
        });

        expect(response.status()).toBe(201);

        const body = await response.json();
        expect(body.name).toBe(newUser.name);
        expect(body.job).toBe(newUser.job);
        expect(body).toHaveProperty('id');
        expect(body).toHaveProperty('createdAt');
    });
});

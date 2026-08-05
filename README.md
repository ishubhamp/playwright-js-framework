# Playwright Automation Framework 

This is a comprehensive automation framework using [Playwright](https://playwright.dev/) with JavaScript. It supports UI, API, and Database testing within a single repository.

## Features

- **Page Object Model (POM)** design pattern for maintainable UI tests.
- **API Testing** support using Playwright's request fixture.
- **Database Testing** support (PostgreSQL example included).
- **Environment Management** using `dotenv`.
- **CI/CD Integration** with GitHub Actions.
- **Linting & Formatting** with ESLint and Prettier.
- **MCP Server Integration** ready.

## Folder Structure

```
├── tests/
│   ├── ui/          # UI tests (e.g., login, checkout)
│   ├── api/         # API tests (e.g., users, products)
│   └── db/          # Database tests
├── pages/           # Page Object Models
├── helpers/         # Utilities (DB client, common helpers)
├── .github/         # GitHub Actions workflows
├── .env.example     # Template for environment variables
├── playwright.config.js # Main Playwright configuration
└── package.json     # Dependencies and scripts
```

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Install Browsers**:
    ```bash
    npx playwright install
    ```

3.  **Configure Environment**:
    Copy `.env.example` to `.env` and update the values.
    ```bash
    cp .env.example .env
    ```

## Running Tests

- **Run All Tests**:
    ```bash
    npm test
    ```

- **Run UI Tests**:
    ```bash
    npm run test:ui
    ```

- **Run API Tests**:
    ```bash
    npm run test:api
    ```

- **Run DB Tests**:
    ```bash
    npm run test:db
    ```

- **Show Report**:
    ```bash
    npx playwright show-report
    ```

## Writing Tests with GitHub Copilot

This framework is designed to work well with GitHub Copilot. You can use comments to prompt Copilot to generate tests.

**Example Prompts:**

- `// Generate a test for the login page that verifies error message for invalid credentials`
- `// Create a page object for the ShoppingCart page with methods to add item and checkout`
- `// Generate an API test that POSTs to /login and expects a 200 OK with a token`

## MCP Server Integration

To execute these tests via an MCP (Model Context Protocol) server, you can expose the test execution commands as tools.

**Sample MCP Configuration (if using a generic command runner MCP):**

Ensure your MCP server has access to run `npm` commands in this directory.

If you are building a custom MCP server for this repo, you can expose a tool like `run_playwright_test`:

```json
{
  "name": "run_playwright_test",
  "description": "Run Playwright tests",
  "inputSchema": {
    "type": "object",
    "properties": {
      "type": {
        "type": "string",
        "enum": ["ui", "api", "db", "all"],
        "description": "Type of tests to run"
      }
    }
  }
  // Implementation would call: npm run test:${type}
}
```

## CI/CD

The repository includes a GitHub Actions workflow in `.github/workflows/playwright.yml` that runs tests on every push and pull request.

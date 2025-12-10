# Playwright TypeScript Test Framework

A comprehensive end-to-end testing framework built with Playwright and TypeScript, featuring global authentication, API utilities, and robust test infrastructure.

## 🚀 Features

- **TypeScript Support**: Full TypeScript support with strict type checking
- **Global Authentication**: Single login setup that reuses authenticated session across all tests
- **Environment Configuration**: Support for multiple environments (local, staging, production)
- **API Utilities**: Reusable wrapper methods for common HTTP operations
- **Page Object Model**: Organized page objects for better maintainability
- **Video Recording**: Automatic video recording for failed tests
- **HTML Reports**: Comprehensive HTML test reports with screenshots and traces
- **Code Quality**: ESLint and Prettier configured for consistent code style
- **CI/CD Ready**: GitHub Actions workflow included

## 📋 Prerequisites

- **Node.js**: >= 21.0.0
- **npm**: Latest version

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/anilpandeykiet/playwright-typescript.git
cd playwright-typescript
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## 📁 Project Structure

```
pw-js/
├── src/
│   ├── configs/              # Environment configuration files
│   │   ├── local.properties
│   │   ├── ci.staging.properties
│   │   └── ci.prod.properties
│   ├── fixtures/             # Test fixtures
│   │   └── global/
│   │       ├── global-setup.ts    # Global authentication setup
│   │       └── global.fixture.ts  # Custom test fixtures
│   ├── pages/                # Page Object Model classes
│   │   └── login-page.ts
│   ├── specs/                # Test specifications
│   │   ├── regression/
│   │   ├── smoke/
│   │   └── api/
│   ├── utils/                # Utility functions
│   │   ├── apiutils/         # API wrapper utilities
│   │   ├── common/           # Common utilities
│   │   ├── fileutils/
│   │   ├── tokenutils/
│   │   └── wrapperutils/
│   ├── types/                # TypeScript type definitions
│   ├── logs/                 # Test logs
│   └── reports/              # Test reports
├── .auth/                    # Authenticated session storage
├── playwright-report/        # HTML test reports
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json             # TypeScript configuration
├── eslint.config.js          # ESLint configuration
└── .prettierrc.json          # Prettier configuration
```

## ⚙️ Configuration

### Environment Variables

The framework supports multiple environments through properties files:

- **Local**: `src/configs/local.properties`
- **Staging**: `src/configs/ci.staging.properties`
- **Production**: `src/configs/ci.prod.properties`

Each properties file should contain:
```properties
base_url=https://your-app-url.com
username=your-username
password=your-password
```

### Setting Environment

Set the `ENV` environment variable to switch between environments:

```bash
ENV=local npm test      # Uses local.properties
ENV=staging npm test   # Uses ci.staging.properties
ENV=prod npm test      # Uses ci.prod.properties
```

## 🧪 Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests in headed mode (browser visible)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests for specific environment
ENV=local npm test
ENV=staging npm test
ENV=prod npm test
```

### Test Scripts

- `npm test` - Run all tests
- `npm run test:local` - Run tests with local environment and chromium
- `npm run test:headed` - Run tests with visible browser
- `npm run test:debug` - Run tests in debug mode with Playwright Inspector

## 🔐 Global Authentication

The framework uses a global setup that authenticates once before all tests run. The authenticated session is saved and reused across all tests, eliminating the need to login in each test.

**How it works:**
1. Global setup runs once before all tests
2. Performs login and saves authenticated state to `.auth/storage-state.json`
3. All tests automatically use the saved authenticated session
4. No need to login in individual tests

## 📡 API Utilities

The framework includes a comprehensive API utility class (`ApiUtils`) for making HTTP requests:

```typescript
import { ApiUtils } from "@utils/apiutils/api-utils";

test("API test example", async ({ request }) => {
  const api = new ApiUtils();
  api.setRequestContext(request, "https://api.example.com");

  // GET request
  const response = await api.get("/users/1", {
    params: { include: "profile" },
  });

  // POST request
  const createResponse = await api.post("/users", {
    data: { name: "John", email: "john@example.com" },
  });
});
```

See [API Utils Documentation](./src/utils/apiutils/README.md) for more details.

## 🎨 Code Quality

### Linting

```bash
# Check for linting errors
npm run lint

# Auto-fix linting errors
npm run lint:fix
```

### Formatting

```bash
# Format all files
npm run format

# Check formatting without fixing
npm run format:check
```

### Type Checking

```bash
# Run TypeScript type checking
npm run type-check
```

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

Reports include:
- Test execution results
- Screenshots for failed tests
- Video recordings for failed tests
- Traces for debugging
- Timeline view of test execution

## 🎥 Video Recording

Videos are automatically recorded for all tests but only kept for failed tests. This helps with debugging while saving disk space.

Videos are stored in: `test-results/`

## 🔧 Development

### Adding New Tests

1. Create test files in `src/specs/` directory
2. Use the custom `test` fixture from `src/fixtures/global/global.fixture.ts`:

```typescript
import { test } from "@fixtures/global/global.fixture";

test("my test", async ({ page, loginPage }) => {
  // Your test code
  // loginPage is already available from fixtures
});
```

### Adding New Page Objects

1. Create page object classes in `src/pages/`
2. Follow the Page Object Model pattern:

```typescript
import { Page } from "@playwright/test";

export class MyPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async doSomething() {
    // Page interactions
  }
}
```

## 🚀 CI/CD

The project includes a GitHub Actions workflow (`.github/workflows/playwright.yml`) that:
- Runs tests on pull requests
- Uploads test reports as artifacts
- Supports multiple environments

## 📝 Environment Setup

### Local Development

1. Copy `src/configs/local.properties` and update with your local environment details
2. Run tests: `ENV=local npm test`

### CI/CD Environments

Update the respective properties files:
- `src/configs/ci.staging.properties` for staging
- `src/configs/ci.prod.properties` for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run linting and formatting (`npm run lint:fix && npm run format`)
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

ISC

## 👤 Author

**Anil Pandey**

- GitHub: [@anilpandeykiet](https://github.com/anilpandeykiet)

## 🙏 Acknowledgments

- [Playwright](https://playwright.dev/) - End-to-end testing framework
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript


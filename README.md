# Playwright

Open-source project maintained by Microsoft. It is an automation solution geared for end-to-end (E2E) testing.

## Architecture

- Playwright Library: the heart of playwright; able to talk to different browsers (chromium, firefox, and webkit by default); supports several programming languages such as TypeScript, JavaScript, Python, Java, and many more.
- Expect: web-first assertions linked with the DOM (Document Object Model)
- Test: the solution's test runner; executes tests, creates reports and handles parallelization
- Codegen: recorder of test steps and generate the steps to code
- Trace Viewer: visualizes the traces of an automated test

## Pre-requisites

1. Node.js 20+ (use LTS version)
2. Windows 10+, macOS 14, Debian 12+, or Ubuntu 24.04
3. Visual Studio Code
4. Git with Account

## Git Repository Setup

1. Go to GitHub
2. Plus icon > New repository
3. Declare repository name
4. Add README
5. Create repository
6. Clone repository

## Playwright Setup

Install Playwright in working folder: Command Prompt > Project root folder > **npm init playwright@latest**

- Do you want to use TypeScript or JavaScript? **TypeScript**
- Where to put your end-to-end tests? **e2e**
- Add a GitHub Actions workflow? **false, for now**
- Install Playwright browsers? **true**
  See [Playwright Setup](https://playwright.dev/docs/intro#system-requirements) for full guide.

## Playwright-BDD

1. Install Playwright BDD: Command Prompt > Project root folder > **npm install playwright-bdd**
2. Add features and steps folders under e2e folder
3. Configure playwright-bdd in playwright.config.ts
```
const testDir = defineBddConfig({
  features: 'e2e/features/**/*.feature',
  steps: 'e2e/steps/**/*.steps.ts'
});
```
4. Remove value of testDir in defineConfig.

## First Test

1. Create example.feature under features folder

```
Feature: Playwright Website

    Example feature file to demonstrate BDD-based automated testing using Playwright website

    Background: Go to Playwright homepage
        Given the user is in Playwright home page

    Scenario: Has title
        Then the title of Playwright home page contains Playwright
    Scenario: Get started link
        When the user clicks the Get started link
        Then the user expects the page to have a heading with the name of Installation
```

2. Run the command: **npx bddgen**
3. Copy the Given/When/Then generated in the terminal
4. Create example.steps.ts under steps folder
5. Paste code from Step 3
6. Import and declare BDD in example.steps.ts

```
import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";
const { Given, When, Then } = createBdd();
```

7. Replicate the code below for step definitions

```
Given('the user is in Playwright home page', async ({ page }) => {
    await page.goto('https://playwright.dev/')
});

Then('the title of Playwright home page contains Playwright', async ({ page }) => {
    await expect(page).toHaveTitle(/Playwright/)
});

When('the user clicks the Get started link', async ({ page }) => {
    await page.getByRole('link', { name: 'Get started' }).click()
});

Then('the user expects the page to have a heading with the name of Installation', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
```

8. Run playwright test

```
npx bddgen && npx playwright test
```

# Writing Automated Tests

To write automated tests, automation engineers are expected to:

1. **Locate** HTML elements
2. **Interact** located HTML elements
3. **Assert** to perform checks

## Run specific tests

**npx playwright test** is used to run all tests across 3 browsers (chromium, webkit, firefox) and often called as the **base command**

### Run by tag

```
@regression
Feature: Playwright Website

    Example feature file to demonstrate BDD-based automated testing using Playwright website

    Background: Go to Playwright homepage
        Given the user is in Playwright home page

    @title
    Scenario: Has title
        Then the title of Playwright home page contains Playwright
    @link
    Scenario: Get started link
        When the user clicks the Get started link
        Then the user expects the page to have a heading with the name of Installation
```

- Run test with tag 'title': **npx bddgen && npx playwright test --grep @title**
- Run test with tag 'link': **npx bddgen && npx playwright test --grep @link**
- Run tests with tag 'regression': **npx bddgen && npx playwright test --grep @regression**

You can use advanced commands such as combining OR or AND logic or --grep-invert.

- OR: "@a|@b"
- AND: "(?=.*@a)(?=.*@b)"
- Exclude a tag in test execution: --grep-invert @a

### Run by feature

```
npx bddgen && npx playwright test <feature file excluding extension>
```

### Run by browser (refer to playwright.config.ts)

```
npx bddgen && npx playwright test --project=chromium
npx bddgen && npx playwright test --project=chromium --project=firefox    # can support multiple specific browsers
```

### Playwright Execution Flags

See [Flags](https://playwright.dev/docs/test-cli) for complete list.

## Configure environment variables

1. Create ".env" file under root directory.
2. Create and declare an environment variable "BASE_URL" and assign to 'https://playwright.dev'
3. Command prompt > **npm install dotenv**
4. If using .gitignore, declare .env as part of the ignore list
5. playwright.config.ts > defineConfig

```
use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.BASE_URL,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
},
```

6. Optional: playwright.config.ts > Add property in dotenv.config (use this to exclude display the "injected env" message)

```
dotenv.config({ 
  path: path.resolve(__dirname, '.env'),
  quiet: true
});
```

7. example.steps.ts > Remove argument of goto()
8. Execute test using preferred command

## Codegen

Records user steps and generates those steps into automation codes.

```
npx playwright codegen <url>
```

Note:

- url is optional
- Always analyse the results given by Codegen by:
  1. Verifying the results
  2. Refactor the results based on intended context

## UI Mode

Time-travel feature from playwright where providing the command below opens another desktop window which is a test runner.

```
npx bddgen && npx playwright test --ui
```

# Locators

The general template for locating and making action (if needed) to HTML elements is:

```
await page.<selector method>.<action>
```

- There are a lot of selector methods and actions to choose from.
- Actions such as click(), fill(), check(), etc. (See [Actions](https://playwright.dev/docs/input)).

## CSS

Use locator as the selector method.
Examples:

```
await page.locator('css=button')
await page.locator('article:has-text("Playwright")');
await page.locator("article").filter({ hasText: "Playwright" });
```

Note: Use locator as the selector method only as a last resort.

## The getBy methods (The recommended methods)

Only exclusive for Playwright.

- getByAltText() to locate an element, usually image, by its alt text
- getByLabel() to locate a form control by associated label’s text
- getByPlaceholder() to locate an input by placeholder
- getByRole() to locate by explicit and implicit accessibility attributes
- getByTestId() to locate an element based on its data-testid attribute
- getByText() to locate by text content
- getByTitle() to locate an element by its title attribute

## Handling new tabs/pages

Useful for switching tabs. A good use case is when a user clicks an element where it opens another browser tab/page.
```
const newPage = await page.waitForEvent('popup')

// Your code here to interact the new tab using newPage, see example below:
await expect(newPage).toHaveURL('https://maintenance.register.philsys.gov.ph/')
```

## iFrames

```
const frameLocator = page.locator("#embedded").contentFrame();
await frameLocator.getByRole('button').click();
// ... code here using frameLocator
```

## Filters

Specify seemingly similar elements. Suitable for lists since they have similar patterns in terms of design and structure.
Sample HTML:

```
<ul>
    <li>
        <h3>Product 1</h3>
        <button>Add to cart</button>
    </li>
    <li>
        <h3>Product 2</h3>
        <button>Add to cart</button>
    </li>
</ul>
```

Corresponding code for locating elements:

```
// simply with a text
const product1 = page.getByRole("listitem").filter({ hasText: "Product 1" });
// by Locator
const product2 = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Product 2" }) });
```

## Chaining locators

Playwright supports chaining locators by combining different selector methods.

# Continuous Integration (CI)

- This is a programming practice and a standard in modern development.
- Changes in code should be checked and integrated continuously.
- For test automation, we generally use pipelines that performs tests automatically according to specific triggers.

## Create an automated workflow

1. Install npm packages: **npm ci**
2. Create and copy code below and past in playwright.yml under .github/workflows

```
name: Playwright Tests
on:
  push:
    branches: [ main, master ]  # Triggers a pipeline/job when a code change is pushed in main/master branch
  pull_request:
    branches: [ main, master ]  # Triggers a pipeline/job when a code change is done via
                                # pull request to be merged into main/master branch
jobs:
  test:
    runs-on: ubuntu-latest          # Platform where the pipeline/job will be performed
    steps:
    - uses: actions/checkout@v6
    - uses: actions/setup-node@v6
      with:
        node-version: lts/*
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npx playwright test
    - uses: actions/upload-artifact@v5
      if: ${{ !cancelled() }}
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

## Create a UI-based/manual trigger workflow

```
name: Manual Trigger Playwright Tests 
on:
  workflow_dispatch:
    inputs:
      browser:
        type: choice
        description: Which browser to test
        required: true
        options:
          - firefox
          - chromium
          - webkit

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v6
    - uses: actions/setup-node@v4
      with:
        node-version: lts/*
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps ${{ github.event.inputs.browser }}
    - name: Run Playwright tests
      run: npx playwright test --project ${{ github.event.inputs.browser }}
    - uses: actions/upload-artifact@v4
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

# Extending Capabilities

Also called test harness which promotes tailor-made testing that gives more context in tests.

## Custom expect

```
expect(<value>, "<custom expect message>").<assert method>
```

## Fake data generator

See [Faker JS](https://fakerjs.dev/guide/) for full guide.

```
npm install @faker-js/faker --save-dev
```

# Custom Fixtures
The beforeEach in Playwright - codes being executed before each test.

## Create a custom fixture

1. Create folder under e2e: fixtures
2. Create a file under fixtures: examples.fixture.ts
3. Copy code below and paste

```
import { test as base } from "playwright-bdd";
import { faker } from "@faker-js/faker";

type ExampleFixture = {
    exampleFixture: string
};

export const test = base.extend<ExampleFixture> ({
    exampleFixture: async({/* fixtures if any */}, use) => {
        await use(faker.person.firstName())
    }
});
```
4. Import fixture in a step definition file

```
import { test } from "../fixtures/example.fixture"
```
5. Add test as argument in createBdd()
6. Add a fixture in example.steps.ts called exampleFixture on applicable step definition (Given/When/Then)
7. playwright.config.ts > Redefine steps from defineBddConfig as an array to include intended fixture/s
```
steps: ['e2e/steps/**/*.steps.ts', 'e2e/fixtures/example.fixture.ts']
```

# Object Oriented Programming (OOP) in Test Automation
Implementing OOP in test automation promotes DRY (Don't Repeat Yourself) principle, high readability, and simpler test writing.
## Abstraction, Encapsulation, and Inheritance
- Abstraction enforces structure in the code and ensures that all derived classes complies on set of rules set on the abstract class.
```
import { Page } from "@playwright/test";

export abstract class BaseModel {
    protected readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    // Abstract method/s goes here; all derived classes must give a definition of getter url()
    abstract get url(): string 

    // Method/s shared across all derived classes
    get currentUrl(): string {
        return this.url
    }
}
```
- Encapsulation practices the bundling of locators and methods into a single entity called class while being able to specify access members to be used outside the class after instantiation.
- Inheritance is applied when an abstract class implements set of rules in terms of methods, other classes that plans to inherit the properties must define the abstract methods.
```
import { Locator, Page, expect } from "@playwright/test";
import { BaseModel } from "./base.model";

export class Example extends BaseModel {
    constructor(page: Page) {
        super(page)
    }

    // Private static locators using getters
    private get installationHeader(): Locator {
        return this.page.getByRole('heading', { name: 'Installation' })
    }
    private get getStartedLink(): Locator {
        return this.page.getByRole('link', { name: 'Get started' })
    }

    // Abstract method definitions
    get url(): string {
        return this.page.url()
    }
    
    // Method/s
    async goto() {
        await this.page.goto('')
    }
    async clickGetStartedLink() {
        await this.getStartedLink.click()
    }
    async validateHomePageTitle() {
        await expect(this.page).toHaveTitle(/Playwright/)
    }
    async validateGetStartedHeading() {
        await expect(this.installationHeader).toBeVisible();
    }
};
```

# References
1. Practical Playwright Test: Next-Generation Web Testing and Automation by Jean-Francois Greffier
2. https://www.w3schools.com/js/js_htmldom.asp
3. https://playwright.dev/docs/intro#system-requirements
4. https://playwright.dev/docs/test-cli
5. https://playwright.dev/docs/input
6. https://fakerjs.dev/guide/

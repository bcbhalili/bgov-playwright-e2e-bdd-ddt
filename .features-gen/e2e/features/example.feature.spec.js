// Generated from: e2e\features\example.feature
import { test } from "playwright-bdd";

test.describe('Playwright Website', () => {

  test.beforeEach('Background: Go to Playwright homepage', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('the user is in Playwright home page', null, { page }); 
  });
  
  test('Has title', async ({ Then, page }) => { 
    await Then('the title of Playwright home page contains Playwright', null, { page }); 
  });

  test('Get started link', async ({ When, Then, page }) => { 
    await When('the user clicks the Get started link', null, { page }); 
    await Then('the user expects the page to have a heading with the name of Installation', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('e2e\\features\\example.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given the user is in Playwright home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then the title of Playwright home page contains Playwright","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given the user is in Playwright home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When the user clicks the Get started link","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then the user expects the page to have a heading with the name of Installation","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 15ee6601
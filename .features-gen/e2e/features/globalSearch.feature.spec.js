// Generated from: e2e\features\globalSearch.feature
import { test } from "playwright-bdd";

test.describe('BetterGovPH Global Search', () => {

  test('Validate the user automatically redirects to Driver\'s License application page', { tag: ['@regression', '@lto'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('the user is in the BetterGovPH Home Page', null, { page }); 
    await When('the user fills the "Driver\'s License" in the global search', null, { page }); 
    await And('the user clicks on the "Get a Driver\'s License" in the global results', null, { page }); 
    await Then('the user is in the "https://portal.lto.gov.ph/ords/f?p=1200:HOME::::::"', null, { page }); 
  });

  test('Validate the user automatically redirects to Postal ID application page', { tag: ['@regression', '@postal'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('the user is in the BetterGovPH Home Page', null, { page }); 
    await When('the user fills the "Postal ID" in the global search', null, { page }); 
    await And('the user clicks on the "Get a Postal ID" in the global results', null, { page }); 
    await Then('the user is in the "https://www.postalidph.com/how-to-apply.html"', null, { page }); 
  });

  test('Validate the user automatically redirects to Postal ID privileges page', { tag: ['@regression', '@postal'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('the user is in the BetterGovPH Home Page', null, { page }); 
    await When('the user fills the "Postal ID" in the global search', null, { page }); 
    await And('the user clicks on the "View Postal ID Privileges" in the global results', null, { page }); 
    await Then('the user is in the "https://www.postalidph.com/apps/member/login"', null, { page }); 
  });

  test('Validate the user automatically redirects to Birth Certificate request page', { tag: ['@regression', '@psa'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('the user is in the BetterGovPH Home Page', null, { page }); 
    await When('the user fills the "Birth Certificate" in the global search', null, { page }); 
    await And('the user clicks on the "Request a Birth Certificate via PSAHelpline.ph" in the global results', null, { page }); 
    await Then('the user is in the "https://psahelpline.ph/"', null, { page }); 
  });

  test('Validate the user automatically redirects to National ID application page', { tag: ['@regression', '@psa'] }, async ({ Given, When, Then, And, page }) => { 
    await Given('the user is in the BetterGovPH Home Page', null, { page }); 
    await When('the user fills the "National ID" in the global search', null, { page }); 
    await And('the user clicks on the "Register to the Philippine Identification System (PhilSys) or National ID" in the global results', null, { page }); 
    await Then('the user is in the "https://register.philsys.gov.ph/#/eng"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('e2e\\features\\globalSearch.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":9,"tags":["@regression","@lto"],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is in the BetterGovPH Home Page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When the user fills the \"Driver's License\" in the global search","stepMatchArguments":[{"group":{"start":19,"value":"\"Driver's License\"","children":[{"start":20,"value":"Driver's License","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And the user clicks on the \"Get a Driver's License\" in the global results","stepMatchArguments":[{"group":{"start":23,"value":"\"Get a Driver's License\"","children":[{"start":24,"value":"Get a Driver's License","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then the user is in the \"https://portal.lto.gov.ph/ords/f?p=1200:HOME::::::\"","stepMatchArguments":[{"group":{"start":19,"value":"\"https://portal.lto.gov.ph/ords/f?p=1200:HOME::::::\"","children":[{"start":20,"value":"https://portal.lto.gov.ph/ords/f?p=1200:HOME::::::","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":13,"pickleLine":16,"tags":["@regression","@postal"],"steps":[{"pwStepLine":14,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"Given the user is in the BetterGovPH Home Page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When the user fills the \"Postal ID\" in the global search","stepMatchArguments":[{"group":{"start":19,"value":"\"Postal ID\"","children":[{"start":20,"value":"Postal ID","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And the user clicks on the \"Get a Postal ID\" in the global results","stepMatchArguments":[{"group":{"start":23,"value":"\"Get a Postal ID\"","children":[{"start":24,"value":"Get a Postal ID","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then the user is in the \"https://www.postalidph.com/how-to-apply.html\"","stepMatchArguments":[{"group":{"start":19,"value":"\"https://www.postalidph.com/how-to-apply.html\"","children":[{"start":20,"value":"https://www.postalidph.com/how-to-apply.html","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":20,"pickleLine":23,"tags":["@regression","@postal"],"steps":[{"pwStepLine":21,"gherkinStepLine":24,"keywordType":"Context","textWithKeyword":"Given the user is in the BetterGovPH Home Page","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When the user fills the \"Postal ID\" in the global search","stepMatchArguments":[{"group":{"start":19,"value":"\"Postal ID\"","children":[{"start":20,"value":"Postal ID","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"And the user clicks on the \"View Postal ID Privileges\" in the global results","stepMatchArguments":[{"group":{"start":23,"value":"\"View Postal ID Privileges\"","children":[{"start":24,"value":"View Postal ID Privileges","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then the user is in the \"https://www.postalidph.com/apps/member/login\"","stepMatchArguments":[{"group":{"start":19,"value":"\"https://www.postalidph.com/apps/member/login\"","children":[{"start":20,"value":"https://www.postalidph.com/apps/member/login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":27,"pickleLine":30,"tags":["@regression","@psa"],"steps":[{"pwStepLine":28,"gherkinStepLine":31,"keywordType":"Context","textWithKeyword":"Given the user is in the BetterGovPH Home Page","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"When the user fills the \"Birth Certificate\" in the global search","stepMatchArguments":[{"group":{"start":19,"value":"\"Birth Certificate\"","children":[{"start":20,"value":"Birth Certificate","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"And the user clicks on the \"Request a Birth Certificate via PSAHelpline.ph\" in the global results","stepMatchArguments":[{"group":{"start":23,"value":"\"Request a Birth Certificate via PSAHelpline.ph\"","children":[{"start":24,"value":"Request a Birth Certificate via PSAHelpline.ph","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":31,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then the user is in the \"https://psahelpline.ph/\"","stepMatchArguments":[{"group":{"start":19,"value":"\"https://psahelpline.ph/\"","children":[{"start":20,"value":"https://psahelpline.ph/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":34,"pickleLine":37,"tags":["@regression","@psa"],"steps":[{"pwStepLine":35,"gherkinStepLine":38,"keywordType":"Context","textWithKeyword":"Given the user is in the BetterGovPH Home Page","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When the user fills the \"National ID\" in the global search","stepMatchArguments":[{"group":{"start":19,"value":"\"National ID\"","children":[{"start":20,"value":"National ID","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"And the user clicks on the \"Register to the Philippine Identification System (PhilSys) or National ID\" in the global results","stepMatchArguments":[{"group":{"start":23,"value":"\"Register to the Philippine Identification System (PhilSys) or National ID\"","children":[{"start":24,"value":"Register to the Philippine Identification System (PhilSys) or National ID","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then the user is in the \"https://register.philsys.gov.ph/#/eng\"","stepMatchArguments":[{"group":{"start":19,"value":"\"https://register.philsys.gov.ph/#/eng\"","children":[{"start":20,"value":"https://register.philsys.gov.ph/#/eng","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end

// Source hash: cf4b7be9
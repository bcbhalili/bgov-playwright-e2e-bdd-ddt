@regression
Feature: BetterGovPH Global Search

    As a visitor
    I want to use the BetterGovPH Global Search
    So that I can be redirected to relevant pages according to my search

    @lto
    Scenario: Validate the user automatically redirects to Driver's License application page
        Given the user is in the BetterGovPH Home Page
        When the user fills the "Driver's License" in the global search
        And the user clicks on the "Get a Driver's License" in the global results
        Then the user is in the "https://portal.lto.gov.ph/ords/f?p=1200:HOME::::::"
    
    @postal
    Scenario: Validate the user automatically redirects to Postal ID application page
        Given the user is in the BetterGovPH Home Page
        When the user fills the "Postal ID" in the global search
        And the user clicks on the "Get a Postal ID" in the global results
        Then the user is in the "https://www.postalidph.com/how-to-apply.html"

    @postal
    Scenario: Validate the user automatically redirects to Postal ID privileges page
        Given the user is in the BetterGovPH Home Page
        When the user fills the "Postal ID" in the global search
        And the user clicks on the "View Postal ID Privileges" in the global results
        Then the user is in the "https://www.postalidph.com/apps/member/login"

    @psa
    Scenario: Validate the user automatically redirects to Birth Certificate request page
        Given the user is in the BetterGovPH Home Page
        When the user fills the "Birth Certificate" in the global search
        And the user clicks on the "Request a Birth Certificate via PSAHelpline.ph" in the global results
        Then the user is in the "https://psahelpline.ph/"
    
    @psa
    Scenario: Validate the user automatically redirects to National ID application page
        Given the user is in the BetterGovPH Home Page
        When the user fills the "National ID" in the global search
        And the user clicks on the "Register to the Philippine Identification System (PhilSys) or National ID" in the global results
        Then the user is in the "https://register.philsys.gov.ph/#/eng"
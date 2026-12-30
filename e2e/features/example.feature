Feature: Playwright Website

    Example feature file to demonstrate BDD-based automated testing using Playwright website

    Background: Go to Playwright homepage
        Given the user is in Playwright home page

    Scenario: Has title
        Then the title of Playwright home page contains Playwright
    Scenario: Get started link
        When the user clicks the Get started link
        Then the user expects the page to have a heading with the name of Installation
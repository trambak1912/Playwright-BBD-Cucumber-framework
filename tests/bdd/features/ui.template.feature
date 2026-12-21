
@ui @template @regression
Feature: Application home page

  Scenario: Verify application home page loads
    Given I navigate to the application home page
    Then the application page should load successfully

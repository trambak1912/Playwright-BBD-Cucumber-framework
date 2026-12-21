
@api @smoke @regression
Feature: API request validation

  Scenario: Verify GET request returns a successful response
    When I send a GET request to "/get"
    Then the API response status should be 200
    And the API response should contain "url"

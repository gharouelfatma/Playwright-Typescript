@loginst
Feature: Login Using storage State

  Scenario: Login To Hirecue
    Given I navigate to Hirecue application loginPage using Storage State
    Then I verify that Role captured from json file is Displayed in HomePage
    And I click on Logout

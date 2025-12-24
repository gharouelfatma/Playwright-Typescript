Feature: Parcours Souscription Solo Recruiteur/Entreprise

  Background:
    Given I navigate to the Hirecue loginPage en tant que new User
    When I click on Sign up button

  @recruiter
  Scenario: Souscription Solo Recruiteur
    When I enter these informations "firstnameSoloRecruiter" , "lastnameSoloRecruiter" , "emailSoloRecruiter" and "passwordSoloRecruiter" as Solo Recruteur
    And I click on Sign me up button as Solo Recruteur
    And I verify my account as Solo Recruteur
    And I enter my credentiels as Solo Recruteur on loginPage "emailSoloRecruiter" and "passwordSoloRecruiter" after account verification
    And I click on Sign In button as Solo Recruteur
    And I pick a Solo role by clicking on Solo button
    And I click on Recruiter button
    Then I verify that i'am successfully registred as Solo Recruteur
    And I click on Logout button and redirect to validate solo recruiter account
    When I sign in using administrator credentiels "emailSuperAdmin" and "passwordSuperAdmin" to validate Solo Recruiter Account
    And I click on submenu Admin Dashboard in order to validate solo recruiter account
    And I click on Pending users in order to validate Solo Recruteur account
    # And I search for the recently created Solo Recuiter Account
    # Then I verify that Solo Recruteur account with a specefic email is displayed
    And I click on add icone to validate solo recruiter account
    And I choose an offer for example solo starter
    And I fill subscription price
    And I click on submit subscription
    Then I Verify that an alert "User accepted successfully!" is displayed after validating solo recuiter account
    And I click on personality submenu located in personality menu
    And I click on button New-Personality-Test
    And I fill "testPersonalityName" and "testPersonalityDescription"
    And I click on submit button
    Then I verify that alert popup displayed contains "Poof! Your Test has been created! Now pls add your questions!"
    When I click on ConfirmPopupPersonality Button
    And I click on download personality template button
    And I click on close popup triggered on test personality interface
    And I choose personality template file to upload in the system
    And I click on Upload-Personality-Template button
    And I click again on Personality submenu located in Personality menu
    Then I verify that "PersonalityTestName" is displayed
    When I click on submenu List-Of-PsychoTechnical-Tests located in PsychoTechnical-Test menu
    And  I click on New-PsychoTechnical-Test button







  @entreprise
  Scenario: Souscription Entreprise without Payment
    When I enter these informations "firstnameEntreprise" , "lastnameEntreprise" , "emailEntreprise" and "passwordEntreprise" as Entreprise
    And I click on Sign me up button as Entreprise
    And I verify my account as Entreprise
    And I enter my credentiels as Entreprise on loginPage "emailEntreprise" and "passwordEntreprise" after account verification
    And I click on Sign In button as Entreprise
    And I click on Company button
    And I fulfill company informations
    And I click on Submit button
    Then I verify that i'am successfully registred as Entreprise
    And I click on Logout button and redirect to validate entreprise
    And I sign in using administrator credentiels "emailSuperAdmin" and "passwordSuperAdmin" to validate Company Account
    And I click on submenu Admin Dashboard in order to validate entreprise account
    And click on Pending users in order to validate Entreprise account
    And I click on add icone to validate entreprise account
    And I choose an offer for example solo starter as Entreprise
    And I fill subscription price as Entreprise
    And I click on submit subscription as Entreprise
    Then I Verify that an alert "User accepted successfully!" is displayed after validating entreprise account

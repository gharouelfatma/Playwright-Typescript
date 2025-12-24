@candidate
Feature: Parcours Candidat HireCue Prod


  Background:
    Given I navigate to the Hirecue Prod loginPage as a candidate
    When I type a candidateEmail : "emailCandidate" and a candidatePassword : "passwordCandidate"
    And I click on the login button as a candidate
    Then I should be presented on homePage as a candidate

  # Background:
  #   Given I navigate to the Hirecue loginPage en tant que new User
  #   When I click on Sign up button

  @sendcandidature
  Scenario: Send candidature
    # When I skip the onboarding process
    When I click on ListOfJobs submenu in Jobs menu as candidate
    And I click on view Details button of a selected job
    And I click on Apply For Job Button
    And I choose my CV to upload in the platform as candidate
    And I filled candidate FullName as candidate
    And I filled the name of the proposed reference
    And I filled the references Email
    # And I filled the Email of the candidate
    # And I select candidate JobRoles
    And I click on checkYourSelection button in order to upload my CV in the platform as candidate
    And I validate popup "Files uploaded successfully!" as candidate
    Then I click on Upload button as candidate
    Then I validate popup message "Files uploaded successfully!" as candidate


  @passtestascandidate
  Scenario: Pass Job tests as a candidate
    When I click on Pre-Selected Job Opportunities submenu in Jobs menu
    And I click on showJobTest button of the selected Jobs
    And I click on Pass a test button to take personality test as candidate
    And I select one radio button per personality question as candidate
    And I click on submit personality test button as candidate
    And I validate the popup message Answers Submitted! as candidate
    And I click on next to move to psychotechnical test as candidate
    And I click on Pass a test to take psychotechnical test as candidate
    And I take the psychotechnical test as candidate
    And I click on return button in the first evaluation page as candidate
    And I verify the display of psychotechnical test results as candidate
    And I click on return button in the second evaluation pageas candidate
    And I click on next to move to MCQ test
    And I click on next again
    And I click on Pass a test button to take the MCQ test
    And I take the MCQ test
    And I click on return button in the first MCQ evaluation page
    And I verify that my results for MCQ test are displayed successfully
    And I click on return button in the second MCQ evaluation page
    And I click on next challenge to move to coding test
    And I click on Pass a test button to take the coding test
    And I click on confirm test policy
    And I Fill the coding area
    And I click on run coding test
    And I click on next challenge to move forward
    And I fill assignment input
    And I click on sumbit tests as candidate
    Then I validate the popup of completing successufully the tests which message "Congratulations!" as candidate



  @souscriptioncandidatesolo
  Scenario: Souscription candidat solo
    When I enter these informations "firstnameSoloCandidate" , "lastnameSoloCandidate" , "emailSoloCandidate" and "passwordSoloCandidate" as Solo Candidate
    And I click on Sign me up button as Solo Candidate
    And I verify my account as Solo Candidate
    And I enter my credentiels as Solo Candidate on loginPage "emailSoloCandidate" and "passwordSoloCandidate" after account verification
    And I click on Sign In button as Solo Candidate
    And I pick a Solo role by clicking on Solo button
    And I click on Candidate button
    Then I verify that i'am successfully registred as Solo Candidate
    And I click on Logout button and redirect to validate solo candidate account
    When I sign in using administrator credentiels "emailSuperAdmin" and "passwordSuperAdmin" to validate Solo candidate Account
    And I click on submenu Admin Dashboard in order to validate solo Candidate account
    And I click on Pending users in order to validate Solo Candidate account
    # And I search for the recently created Solo Recuiter Account
    # Then I verify that Solo Candidate account with a specefic email is displayed
    And I click on add icone to validate solo Candidate account
    And I choose an offer for example solo starter
    And I fill subscription price
    And I click on submit subscription
    Then I Verify that an alert "User accepted successfully!" is displayed after validating solo Candidate account
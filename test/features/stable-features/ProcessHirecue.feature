@smoke
Feature: Process Hirecue

  Background:
    Given I navigate to Hirecue application loginPage as a Solo Recuiter OR Company admin OR Super admin
    When I type an email : "emailSuperAdmin" and a password : "passwordSuperAdmin"
    And I click on the login button
    And I click on accept cookies

  @personality
  Scenario: Create Personalty Test
    When I click on personality submenu located in personality menu
    And I click on addNewPersonalityTest button
    And I fill personality Test Title
    And I fill personality Test Description
    And I click on ApplyNow button in order to submit new personality Test
    And I validate popup message "Poof! Your Test has been created! Now pls add your questions!" after creation of new personality Test
    And I click on ok button to acomplish others steps for test personality creation
    And I click on Download personality template button
    And I Upload personality template
    Then I validate that new personality Test created is displayed in Personality Test List Page

  @personality-test-details
  Scenario: View personality test details
    When I click on personality submenu located in personality menu
    And I click on View details button corresponding to the personality test name "16P"
    Then the personality test details should be displayed successfully

  @personality-update
  Scenario: Update Personality Test
    When I click on personality submenu located in personality menu
    And I click the Edit button corresponding to the personality test name "16P"
    And I click the Edit button corresponding to a question
    And I modify the Feature or the Assessment or the Coefficient or the content of a question
    And I click on Add to save the changes
    And I validate popup message "Poof! Your question has been updated!" after updating the personality question
    And I click on ok button to acomplish others steps for test personality updating
    Then I verify that the changes to the personality test questions are saved correctly

  @personality_delete_question
  Scenario: Delete a question From a Personality Test
    When I click on personality submenu located in personality menu
    And I click the Edit button corresponding to the personality test name "Perso_07082024_14:03:12"
    And I click on the delete button corresponding to a question
    Then the question should be deleted


  @personality-delete
  Scenario: Delete Personality Test
    When I click on personality submenu located in personality menu
    And I click the delete button corresponding to the personality test
    And I click on Ok button in the alert to confirm test deletion
    And I validate popup message "Poof! Personality Test has been deleted!" after deleting the personality test
    And I click on ok button to accomplish other steps for test persoanlity deleting
    Then I verify that the deleted test is no longer in the list of tests

  @take_personality_test
  Scenario: Take a personality Test as a super admin
    When I click on personality submenu located in personality menu
    And I click on take test button corresponding to the personality test name "Perso_18092024_15:02:32"
    And verify the display of persoanlity test questions
    Then I select one radio button per row

  @persoanlity-view-result
  Scenario: View Personality Test Results
    When I click on Personaliy Test Result submenu located in persoanlity menu
    And I select a candidate
    And I select a JobRole
    Then The personality test results should be displayed


  @psychotechnical
  Scenario: Create new Psychotechnical Test
    When I click on list of categories submenu located in Psychotechnical Test Menu
    And I click on New Category Button
    And I fill categorie name
    And I fill categorie description
    And I click on Create Category button
    Then I validate that new categorie created is displayed in the ListCategorie Page
    When I click on submenu Library of Psychotechnical Questions MCQ Located in in Psychotechnical Test Menu
    And I click on Download psychotechnical template button
    And I choose psychotechnical template to upload in the platform
    And I click On Import questions Button in order to upload questions on categorie created
    And I click on submenu List of psychotechnical tests Located in in Psychotechnical Test Menu
    And I click on new psychotechnical test Button
    And I fill psychotechnical Test name
    And I fill psychotechnical Test Description
    And I fill number of questions per categorie
    And I set time per question
    And I select category
    And I click on submit Button
    Then New Psychotechnical Test created must be displayed in PsychotechnicalTestListPage


  @technical
  Scenario: Create new Technical Test
    When I click on Test Library menu
    And I click on List of coding tests submenu located in Test Library menu
    And I click on New Topic button
    And I enter name of topic
    And I enter Topic description
    And I enter the first input
    And I enter the expected first input
    And I enter the second input
    And I enter the expected second input
    And I enter the third input
    And I enter the expected third input
    And I select coding language
    And I enter the skeleton
    And I enter code extension
    And I enter a coding test timer
    And I click on Create new topic button
    And I click on Library of Technical Questions MCQ
    And I click on Download technical Skill template button
    And I choose technical skill template to upload in the platform
    And I click On Import questions Button in order to upload questions on skill updated in excel file
    Then I verify that the skill created is added to the list of skills
    When I click on list Of Technical Mcq Tests submenu located in Test Library menu
    And I click on new Technical Mcq Test button
    And I fill Technical Mcq name
    And I fill Technical Mcq description
    And I fill Technical Mcq number of questions
    And I fill Technical Mcq time per question
    And I select Technical Mcq skill
    And I click on technical skill level
    And I click on submit button in order to create a new technical Mcq test
    Then I verify that technical Mcq test is displayed in List of technical Mcq tests
    When I click on list of technical tests submenu located in Technical Test menu
    And I click on new technical test button
    And I fill technical test name
    And I fill technical test description
    And I select technical test type
    And I select technical test level
    And I select coding technical test
    And I fill coding coeficient
    And I select Mcq technical test
    And I fill MCQ coeficient
    And I click on create new technical test button
    Then i verify that the new technical test is displayed in List of technical tests page

  @assignment
  Scenario: Create new assignment
    When I click on assignmentList submenu in the assignment menu
    And I click on AddAssignments button
    And I fill assignment name
    And I fill assignment description
    And I fill the repository field
    And I choose the duration of the assignment
    And I click on Post Now! button to create the assignment
    Then I validate assignment popup "Your assignment has been posted!"

  @jobprofile
  Scenario: Create JobProfile
    When I click on jobProfile submenu located in jobs menu
    And I click on addProfile button
    And I filled jobProfile informations
    And I click on applyNow button
    And I validate popup message "Your Job Profile has been created!" after creation is displayed correctly
    And I click on submitButton to validate job profile creation
    And I validate popup message "Your Job Profile has been created!" after update is displayed correctly
    Then I verify that job profile is displayed in jobProfileList

  @jobrole
  Scenario: Create JobRole
    When I click on jobRole submenu located in jobs menu
    And I click on Add New Job role button
    And I filled jobRole informations
    And I click on Apply Now button
    And I validate popup message "Your Job has been posted!"
    Then I verify that job role is displayed in jobRoleList

  @sendtest
  Scenario: send test To Candidate
    When I click on SendTest submenu located in jobs menu
    And I filled candidate Email
    And I filled subject
    And I select JobRole
    Then I click on Send Email button
  # Then I validate popup message "Invitation created successfully!"

  @sendcv
  Scenario: Send Us your Cv(as a super admin)
    When I click on SendTest submenu located in jobs menu
    And I choose my CV to upload in the platform
    And I filled candidate FirstName
    And I filled the Email of the candidate
    And I select candidate JobRole
    And I click on checkYourSelection button in order to upload my CV in the platform
    And I validate popup "Files uploaded successfully!"
    Then I click on Upload button
  # Then I validate popup message "Files uploaded successfully!"
  # And I click on candidatesList submenu in dashboard menu
  # And I move to the last candidates list
  # Then I should find the candidate email in the last row


  @extractcv
  Scenario: Extract Data From Cv
    When I click on CVsDataExtraction submenu located in Candidates menu
    And I select the corresponding JobRole
    And I select The number of days
    And I click on upload button to upload cvs to the platform
    And I click on uploadFiles button
    And I click on extract button
    Then I validate popup "Candidates added successfully!"
    And I click on ok button in the popup
    When I click on candidatesList submenu in dashboard menu
    And I move to the last row of candidates table
    Then I should find the newly extracted candidate



  @passjobtestsasadmin
  Scenario: Pass Job tests as an admin
    When I click on ListOfJobs submenu in Jobs menu
    And I click on takeTest button relative to the choosen job
    And I click on Pass a test button to take personality test
    And I select one radio button per personality question
    And I click on submit personality test button
    And I validate the popup message Answers Submitted!
    And I click on next to move to psychotechnical test
    And I click on Pass a test to take psychotechnical test
    And I take the psychotechnical test
    And I click on return button in the first evaluation page
    And I verify the display of psychotechnical test results
    And I click on return button in the second evaluation page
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
    # And I Fill the coding area
    And I click on run coding test
    And I click on next challenge to the assignment
    And I fill assignment input
    And I click on submit assignment
    And I click on sumbit tests
    Then I validate the popup of completing successufully the tests which message "Congratulations!"

Feature: Parcours Recruteur Super admin et company admin
    # //*[@id="main-wrapper"]/div[1]/div[3]/button[1]
    @superadmin
    Scenario: Parcours Hircue Super admin
        Given I navigate to Hirecue application loginPage as a Solo Recuiter OR Company admin OR Super admin
        When I type an email : "emailSuperAdmin" and a password : "passwordSuperAdmin"
        And I click on the login button
        Then I should be presented on homePage
        And I click on accept cookies
        When I click on Psychotechnical Menu
        And I click on New Category Button
        And I fill categorie name
        And I fill categorie description
        And I click on Create Category button
        Then I validate that new categorie created is displayed in the ListCategorie Page
        When I click on submenu Library of Psychotechnical Questions Located in Psychotechnical Test Menu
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
        When I click on assignmentList submenu in the assignment menu
        And I click on AddAssignments button
        And I fill assignment name
        And I fill assignment description
        And I fill the repository field
        And I choose the duration of the assignment
        And I click on Post Now! button to create the assignment
        Then I validate assignment popup "Your assignment has been posted!"
        When I click on jobProfile submenu located in jobs menu
        And I click on addProfile button
        And I filled jobProfile informations
        And I click on applyNow button
        And I validate popup message "Your Job Profile has been created!" after creation is displayed correctly
        And I click on submitButton to validate job profile creation
        And I validate popup message "Your Job Profile has been created!" after update is displayed correctly
    #Then I verify that job profile is displayed in jobProfileList
        When I click on jobRole submenu located in jobs menu
        And I click on Add New Job role button
        And I filled jobRole informations
        And I click on Apply Now button
        And I validate popup message "Your Job has been posted!"
        Then I verify that job role is displayed in jobRoleList
        When I click on SendTest submenu located in jobs menu
        And I filled candidate Email
        And I filled subject
        And I select JobRole
        Then I click on Send Email button

    @companyadmin
    Scenario: Parcours Hirecue company admin
        Given I navigate to Hirecue application loginPage as a Solo Recuiter OR Company admin OR Super admin
        When I type an email : "emailCompanyAdmin" and a password : "passwordCompanyAdmin"
        And I click on the login button
        Then I should be presented on homePage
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
        When I click on Test Library Menu
        And I click on Coding submenu located in Technical test menu
        And I click on List of topics submenu located in Coding submenu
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
        Then I verify that one of three inputs is displayed in list of topics page
        When I click on MCQ technical test submenu located in Technical Test menu
        And I click on library of technical test questions MCQ
        And I click on Download technical Skill template button
        And I choose technical skill template to upload in the platform
        And I click On Import questions Button in order to upload questions on skill updated in excel file
        Then I verify that the skill created is added to the list of skills
        When I click on list Of Technical Mcq Tests submenu located in Submenu Mcq Technical Test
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
        When I click on assignmentList submenu in the assignment menu
        And I click on AddAssignments button
        And I fill assignment name
        And I fill assignment description
        And I fill the repository field
        And I choose the duration of the assignment
        And I click on Post Now! button to create the assignment
        Then I validate assignment popup "Your assignment has been posted!"
        When I click on jobProfile submenu located in jobs menu
        And I click on addProfile button
        And I filled jobProfile informations
        And I click on applyNow button
        And I validate popup message "Your Job Profile has been created!" after creation is displayed correctly
        And I click on submitButton to validate job profile creation
        And I validate popup message "Your Job Profile has been created!" after update is displayed correctly
        Then I verify that job profile is displayed in jobProfileList
        When I click on jobRole submenu located in jobs menu
        And I click on Add New Job role button
        And I filled jobRole informations
        And I click on Apply Now button
        And I validate popup message "Your Job has been posted!"
        Then I verify that job role is displayed in jobRoleList
        When I click on SendTest submenu located in jobs menu
        And I filled candidate Email
        And I filled subject
        And I select JobRole
        Then I click on Send Email button


    @recruiter
    Scenario: Parcours Hirecue recruiter
        Given I navigate to Hirecue application loginPage as a Solo Recuiter OR Company admin OR Super admin
        When I enter my credentiels as Solo Recruteur on loginPage "emailSoloRecruiter" and "passwordSoloRecruiter" after account verification
        And I click on the login button
        Then I should be presented on homePage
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
        When I click on Library Test menu
        And I click on Coding submenu located in Technical test menu
        And I click on List of topics submenu located in Coding submenu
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
        Then I verify that one of three inputs is displayed in list of topics page
        When I click on MCQ technical test submenu located in Technical Test menu
        And I click on library of technical test questions MCQ
        And I click on Download technical Skill template button
        And I choose technical skill template to upload in the platform
        And I click On Import questions Button in order to upload questions on skill updated in excel file
        Then I verify that the skill created is added to the list of skills
        When I click on list Of Technical Mcq Tests submenu located in Submenu Mcq Technical Test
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
        When I click on assignmentList submenu in the assignment menu
        And I click on AddAssignments button
        And I fill assignment name
        And I fill assignment description
        And I fill the repository field
        And I choose the duration of the assignment
        And I click on Post Now! button to create the assignment
        Then I validate assignment popup "Your assignment has been posted!"
        When I click on jobProfile submenu located in jobs menu
        And I click on addProfile button
        And I filled jobProfile informations
        And I click on applyNow button
        And I validate popup message "Your Job Profile has been created!" after creation is displayed correctly
        And I click on submitButton to validate job profile creation
        And I validate popup message "Your Job Profile has been created!" after update is displayed correctly
        Then I verify that job profile is displayed in jobProfileList
        When I click on jobRole submenu located in jobs menu
        And I click on Add New Job role button
        And I filled jobRole informations
        And I click on Apply Now button
        And I validate popup message "Your Job has been posted!"
        Then I verify that job role is displayed in jobRoleList
        When I click on SendTest submenu located in jobs menu
        And I filled candidate Email
        And I filled subject
        And I select JobRole
        Then I click on Send Email button
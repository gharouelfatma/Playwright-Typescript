import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { pageFixture } from "../../../hooks/pageFixture";
import { BasePage } from "../../../pages/BasePage";
import { CreateNewJobRolePageData } from "../../../pages/pageData/Jobs/CreateNewJobRolePageData";
import { CreateNewPersonalityTestPageData } from "../../../pages/pageData/personalityTest/CreateNewPersonalityTestPageData";
import { DeleteQuestionFromPersonalityTestPageData } from "../../../pages/pageData/personalityTest/DeleteQuestionFromPersonalityTestPageData";
import { EditPersonalityTestPageData } from "../../../pages/pageData/personalityTest/EditPersonalityTestPageData";
import { PersonalityTestListPageData } from "../../../pages/pageData/personalityTest/PersonalityTestListPageData";
import { CreateNewCategoryPageData } from "../../../pages/pageData/psychotechnicalTest/CreateNewCategoryPageData";
import { CreateNewPsychotechnicalTestPageData } from "../../../pages/pageData/psychotechnicalTest/CreateNewPsychotechnicalTestPageData";
import { CreateNewTechnicalMcqTestPageData } from "../../../pages/pageData/technicalTest/CreateNewTechnicalMcqTestPageData";
import { CreateNewTechnicalTestPageData } from "../../../pages/pageData/technicalTest/CreateNewTechnicalTestPageData";
import { CreateNewTopicPageData } from "../../../pages/pageData/technicalTest/CreateNewTopicPageData";
import { ListOfTechnicalSkillsPageData } from "../../../pages/pageData/technicalTest/ListOfTechnicalSkillsPageData";
import { PersonalityTestListPageLocators } from "../../../pages/pageLocators/personalityTest/PersonalityTestListPageLocators";
import { ViewPersonalityTestDetailsPageLocators } from "../../../pages/pageLocators/personalityTest/ViewPersonaityTestDetailsPageLocators";
import Assertions from "../../../utilities/wrapper/Assertions";
import { getCredentials } from "../../../utilities/wrapper/Credentials";



let basePage: BasePage;
const assertion = new Assertions(pageFixture.page);
//Configurer un default timeout de 1 minute
setDefaultTimeout(60 * 1000);

//==================================Background Login to hirecue======================================//
/************************************************LoginPageHirecue.ts*******************************/
Given(
  "I navigate to Hirecue application loginPage as a Solo Recuiter OR Company admin OR Super admin",
  async function () {
    basePage = new BasePage();
    await basePage.loginPage.navigateToHirecue();
    pageFixture.logger.info("Hirecue application is opened !!");
  }
);

When(
  "I type an email : {string} and a password : {string}",
  async function (email: string, password: string) {
    let { actualEmail, actualPassword } = getCredentials(email, password);
    await basePage.loginPage.typeEmailAndPassword(actualEmail, actualPassword);
    pageFixture.logger.info(" email and password are entered ");
  }
);

When("I click on the login button",
  async function () {
    await basePage.loginPage.clickLoginButton();
    await pageFixture.page.waitForLoadState('networkidle');
    pageFixture.logger.info("Login button submitted by User");
  });

/************************************************HomePageHirecue.ts*******************************/
//Then("I should be presented on homePage", async function () {
// await basePage.homePage.verifyRoleDisplayedHomePage();
//  pageFixture.logger.info(
//    "Recruiter Or Company admin Or Super Admin Or Candidat exists in HomePage"
//  );

//});
Then("I should be presented on homePage", async function () {
  await basePage.homePage.verifyUserLoggedIn();
  pageFixture.logger.info(
    "Recruiter Or Company admin Or Super Admin Or Candidat exists in HomePage"
  );

});
When("I click on accept cookies", async function () {
  await basePage.homePage.clickAcceptCookies();
  pageFixture.logger.info(
    "accept cookies button clicked"
  );

});

//==================================CreatePersonalityTest======================================//

When(
  "I click on personality submenu located in personality menu",
  async function () {
    await basePage.homePage.clickOnPersonalityMenu();
    await basePage.homePage.clickOnPersonalitySubmenu();
    pageFixture.logger.info("Personality Submenu is clicked");
  }
);

When("I click on addNewPersonalityTest button", async function () {
  await basePage.personalityTestListPage.clickAddNewPersonalityTestButton();
  pageFixture.logger.info("AddNewPersonalityTestButton is clicked");
});

When("I fill personality Test Title", async function () {
  await basePage.createNewPersonalityTestPage.fillPersonalityTestTitle();
  pageFixture.logger.info("Personality Test Title is filled ");
});

When("I fill personality Test Description", async function () {
  await basePage.createNewPersonalityTestPage.fillPersonalityTestDescription();
  pageFixture.logger.info("Personality Test Description is filled");
});

When(
  "I click on ApplyNow button in order to submit new personality Test",
  async function () {
    await basePage.createNewPersonalityTestPage.clickOnSubmitPersonalityTest();
    pageFixture.logger.info("SubmitPersonalityTest is clicked");
  }
);

When(
  "I validate popup message {string} after creation of new personality Test",
  async function (createAlertMessage: string) {
    await basePage.createNewPersonalityTestPage.validatePopupPersonalityTest_Created(
      createAlertMessage
    );
    pageFixture.logger.info(
      "alert triggered after creation New Personality Test is valid"
    );
  }
);

When(
  "I click on ok button to acomplish others steps for test personality creation",
  async function () {
    await basePage.createNewPersonalityTestPage.submitAlertPersonalityTestCreation();
    pageFixture.logger.info(
      "ok butoon related to the alert creation personality test is submitted"
    );
  }
);

When("I click on Download personality template button", async function () {
  await basePage.uploadTemplatePersonalityTestPage.waitEventPopupDownloadPromise();
  pageFixture.logger.info("popup intercepted");
});

When("I Upload personality template", async function () {
  await basePage.uploadTemplatePersonalityTestPage.uploadPersonalityTestTemplate();

  pageFixture.logger.info(
    "Personality Template is successfully charged in Hirecue Platforme"
  );
});

Then(
  "I validate that new personality Test created is displayed in Personality Test List Page",
  async function () {
    await basePage.homePage.clickOnPersonalitySubmenu();
    await pageFixture.page.waitForSelector(PersonalityTestListPageLocators.AddNewPersonalityTestButtonLocator)
    await basePage.personalityTestListPage.verifyPersonalityTestInList(
      CreateNewPersonalityTestPageData.personalityTestTitleData
    );
    pageFixture.logger.info(
      "Personality Test with a specific value : " +
      `${CreateNewPersonalityTestPageData.personalityTestTitleData}` +
      " is located"
    );
  }
);

// //==================================UpdatePersonalityTest======================================//

When(
  "I click the Edit button corresponding to the personality test name {string}",
  async function (testName: string) {
    // Wait for the personality test list to be visible
    await basePage.personalityTestListPage.waitForPersonalityTestListToLoad();

    await basePage.personalityTestListPage.clickOnEditButtonForPersonalityTest();

    pageFixture.logger.info("Edit button for the personality test clicked.");
  }
);
When(
  "I click the Edit button corresponding to a question",
  async function () {
    await basePage.EditPersonalityTestPage.clickOnEditButtonForPersonalityQuestion();
    pageFixture.logger.info("Edit button for the personality question clicked.");
  }
);
When(
  "I modify the Feature or the Assessment or the Coefficient or the content of a question",
  async function () {
    await basePage.EditPersonalityTestPage.UpdatePersonalityQuestionCoefficient();
    pageFixture.logger.info("Coefficient Updated ");
  }
);
When(
  "I click on Add to save the changes",
  async function () {
    await basePage.EditPersonalityTestPage.ClickOnAddPersonalityQuestion();
    pageFixture.logger.info("Personality Question updated. ");
  }
);

When(
  "I validate popup message {string} after updating the personality question",
  async function (updateAlertMessage: string) {
    await basePage.EditPersonalityTestPage.validatePopupPersonalityQuestion_Updated(
      updateAlertMessage
    );
    pageFixture.logger.info(
      "alert triggered after updating personality question is valid"
    );
  }
);

When(
  "I click on ok button to acomplish others steps for test personality updating",
  async function () {
    await basePage.EditPersonalityTestPage.submitAlertPersonalityQuestionUpdated();
    pageFixture.logger.info(
      "ok button related to the alert updating personality question is submitted"
    );
  }
);


Then(
  "I verify that the changes to the personality test questions are saved correctly",
  async function () {
    const expectedCoefficient = "2";

    await basePage.homePage.clickOnPersonalitySubmenu();
    await pageFixture.page.waitForSelector(PersonalityTestListPageLocators.editPersonalityTestLocator)
    await basePage.EditPersonalityTestPage.verifyPersonalityQuestionUpdated(
      EditPersonalityTestPageData.personalityQuestionCoefficient,
      expectedCoefficient
    );
    pageFixture.logger.info("The coefficient was updated successfully.");


  }
);

// //==================================DeleteQuestionFromPersonalityTest======================================//
When(
  "I click on the delete button corresponding to a question",
  async function () {
    await basePage.DeleteQuestionFromPersonalityTestPage.clickOnDeleteButtonForPersonalityQuestion();
    pageFixture.logger.info("Edit button for the personality question clicked.");

  }
);
Then(
  "the question should be deleted",
  async function () {
    await basePage.DeleteQuestionFromPersonalityTestPage.verifiyPersonalityQuestionNotInList(
      DeleteQuestionFromPersonalityTestPageData.PersonalityQuestionData
    );
    pageFixture.logger.info(
      "Personality Question with a specific value : " +
      `${DeleteQuestionFromPersonalityTestPageData.PersonalityQuestionData}` +
      " is not located"
    );
  }

);

// //==================================DeletePersonalityTest======================================//
When(
  "I click the delete button corresponding to the personality test",
  async function () {
    // Wait for the personality test list to be visible
    await basePage.personalityTestListPage.waitForPersonalityTestListToLoad();

    await basePage.personalityTestListPage.clickOnDeleteButtonForPersonalityTest();

    pageFixture.logger.info("Edit button for the personality test clicked.");
  }
);
When(
  "I click on Ok button in the alert to confirm test deletion",
  async function () {
    await basePage.DeletePersonalityTestPage.submitAlertPersonalityTestDeletion();
    pageFixture.logger.info(
      "ok button related to the alert deleting personality test is submitted"
    );
  }
);
When(
  "I validate popup message {string} after deleting the personality test",
  async function (deleteAlertMessage: string) {
    await basePage.DeletePersonalityTestPage.validatePopupPersonalityTest_Deleted(
      deleteAlertMessage
    );
    pageFixture.logger.info(
      "alert triggered after deleting Personality Test is valid"
    );
  }
);
When(
  "I click on ok button to accomplish other steps for test persoanlity deleting",
  async function () {
    await basePage.DeletePersonalityTestPage.submitAlertPersonalityTestDeleted();
    pageFixture.logger.info(
      "ok button related to the alert  personality test deleted is submitted"
    );
  }
);
Then(
  "I verify that the deleted test is no longer in the list of tests",
  async function () {
    await basePage.personalityTestListPage.verifyPersonalityTestNotInList(
      PersonalityTestListPageData.personalityTestTitleData
    );
    pageFixture.logger.info(
      "Personality Test with a specific value : " +
      `${PersonalityTestListPageData.personalityTestTitleData}` +
      " is not located"
    );
  }
);
// //==================================ViewPersonalityTestDetails======================================//
When(
  "I click on View details button corresponding to the personality test name {string}",
  async function (testName: string) {
    await basePage.personalityTestListPage.waitForPersonalityTestListToLoad();

    await basePage.personalityTestListPage.clickOnViewPersonalityTestDetailsButton();

    await pageFixture.page.waitForSelector(ViewPersonalityTestDetailsPageLocators.tbodyLocator, { state: 'visible', timeout: 5000 });

    pageFixture.logger.info(`View details button for the personality test "${testName}" clicked `);
  }
);
Then(
  "the personality test details should be displayed successfully",
  async function () {
    await basePage.ViewPersonalityTestDetailsPage.verifyTbodyContent();
    pageFixture.logger.info(`Details of the personality test are displayed successfully`);
  }
)
// //==================================TakePersonalityTest======================================//
When(
  "I click on take test button corresponding to the personality test name {string}",
  async function (testName: string) {
    await basePage.personalityTestListPage.waitForPersonalityTestListToLoad();

    await basePage.personalityTestListPage.clickOnTakePersonalityTestButton();

    pageFixture.logger.info(`Take test button for the personality test "${testName}" clicked.`);
  }
);
When(
  "verify the display of persoanlity test questions",
  async function () {
    await basePage.TakePersonalityTestPage.verifyFormContent();
    pageFixture.logger.info(`Content of the personality test is displayed successfully`);
  }
);
Then(
  "I select one radio button per row",
  async function () {
    await basePage.TakePersonalityTestPage.answerToQuestionOne();
    pageFixture.logger.info("First Question answered");

    await basePage.TakePersonalityTestPage.answerToQuestionTwo();
    pageFixture.logger.info("Second Question answered");

    await basePage.TakePersonalityTestPage.answerToQuestionThree();
    pageFixture.logger.info("Third Question answered");

    await basePage.TakePersonalityTestPage.answerToQuestionFour();
    pageFixture.logger.info("Fourth Question answered");

    await basePage.TakePersonalityTestPage.answerToQuestionFive();
    pageFixture.logger.info("Fifth Question answered");
  }
);

// //==================================ViewPersonalityTestResults======================================//

When(
  "I click on Personaliy Test Result submenu located in persoanlity menu",
  async function () {
    await basePage.homePage.clickOnPersonalityMenu();
    await basePage.homePage.clickOnPersonalityTestResultSubmenu();
    pageFixture.logger.info("Personaliy Test Result Submenu is clicked");
  }
);
When(
  "I select a candidate",
  async function () {
    await basePage.ViewPersonalityTestResultPage.selectCandidate("gharouelhajer@gmail.com");
    pageFixture.logger.info("candidate is selected");
  }
);

When(
  "I select a JobRole",
  async function () {
    await basePage.ViewPersonalityTestResultPage.selectJobRole("DB Administrator");
    pageFixture.logger.info("JobRole is selected");
  }
);

Then(
  "The personality test results should be displayed",
  async function () {
    await basePage.ViewPersonalityTestResultPage.verifyResultDisplayed("gharouelhajer@gmail.com");
    pageFixture.logger.info("personality test result is selected");
  }
);

// //==================================CreatePsychotechnicalTest======================================//

When(
  "I click on Psychotechnical Menu",
  async function () {
    await basePage.homePage.clickOnPsychotechnicalTestMenu();
    pageFixture.logger.info(
      "Psychotechnical menu is clicked"
    );
  }
);

When("I click on New Category Button", async function () {
  await basePage.listCategoriesPage.clickOnNewCategoryButton();
  pageFixture.logger.info("New Category button is clicked");
});

When("I fill categorie name", async function () {
  await basePage.createNewCategoryPage.fillCategoryName();
  pageFixture.logger.info(" Category name field is filled");
});

When("I fill categorie description", async function () {
  await basePage.createNewCategoryPage.fillCategoryDescription();
  pageFixture.logger.info("Category description field is filled");
});

When("I click on Create Category button", async function () {
  await basePage.createNewCategoryPage.clickOnCreateCategoryButton();
  pageFixture.logger.info("Category button is clicked");
});

Then(
  "I validate that new categorie created is displayed in the ListCategorie Page",
  async function () {
    await basePage.listCategoriesPage.verifyExistenceCategoryInList(
      CreateNewCategoryPageData.categoryNameData
    );
    pageFixture.logger.info(
      "new categorie created is displayed in the ListCategorie Page"
    );
  }
);

When(
  "I click on submenu Library of Psychotechnical Questions Located in Psychotechnical Test Menu",
  async function () {
    await basePage.homePage.clickOnLibraryPsychotechnicalSubmenu();
    pageFixture.logger.info("LibraryPsychotechnical Submenu is clicked");
  }
);
When("I click on Download psychotechnical template button", async function () {
  await basePage.uploadTemplatePsychotechnicalTestPage.clickOnDownloadPsychotechnicalTemplateButton();
  await basePage.uploadTemplatePsychotechnicalTestPage.createPopupDownloadPromise();

  pageFixture.logger.info("popup intercepted");
});

When(
  "I choose psychotechnical template to upload in the platform",
  async function () {
    await basePage.uploadTemplatePsychotechnicalTestPage.choosePsychotechnicalTemplateFile();
    pageFixture.logger.info("Template Psychotechnical is choosen");
  }
);

When(
  "I click On Import questions Button in order to upload questions on categorie created",
  async function () {
    await basePage.uploadTemplatePsychotechnicalTestPage.clickOnImportPsychotechnicalQuestionsButton();
    pageFixture.logger.info(
      "Template Psychotechnical questions are successfully imported"
    );
    await basePage.uploadTemplatePsychotechnicalTestPage.validatePopupPsychotechnicalTemplate();
  }
);

When(
  "I click on submenu List of psychotechnical tests Located in in Psychotechnical Test Menu",
  async function () {
    await basePage.homePage.clickOnListOfPsychotechnicalTestSubmenuLocator();
    pageFixture.logger.info("ListOfPsychotechnicalTest Submenu is clicked");
  }
);

When("I click on new psychotechnical test Button", async function () {
  await basePage.psychotechnicalTestListPage.clickOnNewPsychotechnicalTestButton();
  pageFixture.logger.info("New Psychotechnical Test Button is clicked");
});

When("I fill psychotechnical Test name", async function () {
  await basePage.createNewPsychotechnicalTestPage.fillPsychotechnicalTestName();
  pageFixture.logger.info("Psychotechnical Test name is filled");
});

When("I fill psychotechnical Test Description", async function () {
  await basePage.createNewPsychotechnicalTestPage.fillPsychotechnicalTestDescription();
  pageFixture.logger.info("Psychotechnical Test description is filled");
});

When("I fill number of questions per categorie", async function () {
  await basePage.createNewPsychotechnicalTestPage.fillNumberOfQuestionsPerCategory();
  pageFixture.logger.info("Number Of Questions Per Category is filled");
});

When("I set time per question", async function () {
  await basePage.createNewPsychotechnicalTestPage.filltimePerQuestion();
  pageFixture.logger.info("Time Per Question IS SET");
});

When("I select category", async function () {
  await basePage.createNewPsychotechnicalTestPage.selectCategory();
  pageFixture.logger.info("Category is selected");
});

When("I click on submit Button", async function () {
  await basePage.createNewPsychotechnicalTestPage.submitPsychotechnicalTest();
  pageFixture.logger.info("Psychotechnical Test is submitted");
  await basePage.createNewPsychotechnicalTestPage.validatePsychotechnicalTestPopupSubmission();
  await new Promise((resolve) => setTimeout(resolve, 2000));

});

Then(
  "New Psychotechnical Test created must be displayed in PsychotechnicalTestListPage",
  async function () {
    await basePage.psychotechnicalTestListPage.searchPsychotechnicalTestByName();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await basePage.psychotechnicalTestListPage.verifyExistencePsychotechnicalTestInList(
      CreateNewPsychotechnicalTestPageData.psychotechnicalTestNameData
    );
    pageFixture.logger.info(
      "Psychotechnical Test with a specific value : " +
      `${CreateNewPsychotechnicalTestPageData.psychotechnicalTestNameData}` +
      " is located"
    );
  }
);
//=======================================Create a technical test Begin=======================//
When("I click on Test Library menu", async function () {

  await basePage.homePage.clickOnTestLibraryMenu();
  await pageFixture.page.waitForTimeout(2000);
  pageFixture.logger.info("Technical test menu is clicked");
});

When(
  "I click on List of coding tests submenu located in Test Library menu",
  async function () {
    await basePage.homePage.clickOnListOfCodingTestsSubMenu();
    await pageFixture.page.waitForTimeout(2000);
    pageFixture.logger.info("coding submenu is clicked");
  }
);

When(
  "I click on List of topics submenu located in Coding submenu",
  async function () {
    await basePage.homePage.clickOnListOfTopicsSubMenu();
    pageFixture.logger.info("list of topics submenu is clicked");
  }
);

When("I click on New Topic button", async function () {
  await basePage.createNewTopicPage.clickOnNewTopicButton();
  pageFixture.logger.info("Topic new button is clicked");
});

When("I enter name of topic", async function () {
  await basePage.createNewTopicPage.fillTopicName();
  pageFixture.logger.info("Topic name is filled");
});

When("I enter Topic description", async function () {
  await basePage.createNewTopicPage.fillTopicDescription();
  pageFixture.logger.info("Topic description is filled");
});

When("I enter the first input", async function () {
  await basePage.createNewTopicPage.fillTopicFirstInput();
  pageFixture.logger.info("Topic First Input is filled");
});

When("I enter the expected first input", async function () {
  await basePage.createNewTopicPage.fillTopicExpectedFirstInput();
  pageFixture.logger.info("Topic Expected First Input is filled");
});

When("I enter the second input", async function () {
  await basePage.createNewTopicPage.fillTopicSecondInput();
  pageFixture.logger.info("Topic Second Input is filled");
});

When("I enter the expected second input", async function () {
  await basePage.createNewTopicPage.fillTopicExpectedSecondInput();
  pageFixture.logger.info("Topic Expected Second Input is filled");
});

When("I enter the third input", async function () {
  await basePage.createNewTopicPage.fillTopicThirdInput();
  pageFixture.logger.info("Topic Third Input is filled");
});

When("I enter the expected third input", async function () {
  await basePage.createNewTopicPage.fillTopicExpectedThirdInput();
  pageFixture.logger.info("Topic Expected Third Input is filled");
});

When("I select coding language", async function () {
  await basePage.createNewTopicPage.SelectTopicLanguage();
  pageFixture.logger.info(
    "Topic  :" +
    CreateNewTopicPageData.topicCodingLanguageData +
    "language is selected"
  );
});

Given("I enter the skeleton", async function () {
  await basePage.createNewTopicPage.fillTopicSkeleton();
  pageFixture.logger.info("Topic Skeleton is filled");
});

When("I enter code extension", async function () {
  await basePage.createNewTopicPage.fillTopicCodeExtension();
  pageFixture.logger.info("Topic code extension is filled");
});

When("I enter a coding test timer", async function () {
  await basePage.createNewTopicPage.fillTopicTimer();
  pageFixture.logger.info("Topic timer is filled");
});

When("I click on Create new topic button", async function () {
  await basePage.createNewTopicPage.clickOnCreateNewTopicButton();
});

Then(
  "I verify that one of three inputs is displayed in list of topics page",
  async function () {
    await basePage.createNewTopicPage.assetVisibilityOfInputs(
      CreateNewTopicPageData.topicNameData
    );
    pageFixture.logger.info(
      "input : " +
      CreateNewTopicPageData.topicNameData +
      " is displayed in list of topics page "
    );
  }
);

When("I click on Library of Technical Questions MCQ", async function () {
  await basePage.homePage.clickOnLibraryOfTechnicalQuestionsMcqSubmenu();
  pageFixture.logger.info(
    "Library of Technical Questions Mcq Submenu is clicked"
  );
});

When("I click on Download technical Skill template button", async function () {
  await basePage.uploadTemplateTechnicalTestPage.clickOnDownloadTechnicalTemplateButton();
  pageFixture.logger.info("Download technical template Button is clicked");
  await basePage.uploadTemplateTechnicalTestPage.closePopupDownload();
});

When(
  "I choose technical skill template to upload in the platform",
  async function () {
    await basePage.uploadTemplateTechnicalTestPage.chooseTechnicalTemplateFile();
    pageFixture.logger.info("technical templateb file is choosed");

  }
);

When(
  "I click On Import questions Button in order to upload questions on skill updated in excel file",
  async function () {
    await basePage.uploadTemplateTechnicalTestPage.clickOnImportTechnicalQuestionsButton();
    await basePage.uploadTemplateTechnicalTestPage.validateTechnicalTemplatePopup();
    await new Promise((resolve) => setTimeout(resolve, 2000));
    pageFixture.logger.info("technical questions Button is clicked");
  }
);

Then(
  "I verify that the skill created is added to the list of skills",
  async function () {
    await basePage.homePage.clickOnListOfSkillsSubmenu();

    await new Promise((resolve) => setTimeout(resolve, 1000));
    await basePage.listOfTechnicalSkillsPage.searchSkillOnPage();
    await basePage.listOfTechnicalSkillsPage.verifyExistenceSkillInList(
      ListOfTechnicalSkillsPageData.technicalSkill

    );
    pageFixture.logger.info(
      "Technical Skill " +
      ListOfTechnicalSkillsPageData.technicalSkill +
      " is displayed in list of skills"
    );
  }
);

When(
  "I click on list Of Technical Mcq Tests submenu located in Test Library menu",
  async function () {
    await basePage.homePage.clickOnListOfTechnicalMcqTestsSubmenu();
    pageFixture.logger.info("list Of Technical Mcq Tests submenu is clicked");
  }
);

When("I click on new Technical Mcq Test button", async function () {
  await basePage.listOfTechnicalMcqTestsPage.clickOnNewTechnicalMcqButton();
  pageFixture.logger.info("new Technical Mcq Test button is clicked");
});

When("I fill Technical Mcq name", async function () {
  await basePage.createNewTechnicalMcqTestPage.fillTechnicalMcqName();
  pageFixture.logger.info("Technical Mcq name is filled");
});

When("I fill Technical Mcq description", async function () {
  await basePage.createNewTechnicalMcqTestPage.fillTechnicalMcqDescription();
  pageFixture.logger.info("Technical Mcq description is filled");
});

When("I fill Technical Mcq number of questions", async function () {
  await basePage.createNewTechnicalMcqTestPage.fillTechnicalMcqNumberOfQuestions();
  pageFixture.logger.info("Technical Mcq number of questions is filled");
});

When("I fill Technical Mcq time per question", async function () {
  await basePage.createNewTechnicalMcqTestPage.fillTechnicalMcqTimePerQuestion();
  pageFixture.logger.info("Technical Mcq time per question is filled");
});

When("I select Technical Mcq skill", async function () {
  await basePage.createNewTechnicalMcqTestPage.selectTechnicalMcqSkill();
  pageFixture.logger.info("Technical Mcq skill is selected");
});

When('I click on technical skill level', async function () {
  await basePage.createNewTechnicalMcqTestPage.clickOnSkillLevel();
  pageFixture.logger.info("skill level is selected");
});

When(
  "I click on submit button in order to create a new technical Mcq test",
  async function () {
    await basePage.createNewTechnicalMcqTestPage.clickOnSubmitButton();
    await basePage.createNewTechnicalMcqTestPage.validateTechnicalMcqPopupSubmission();
    await new Promise((resolve) => setTimeout(resolve, 2000));
    pageFixture.logger.info("submit button is clicked");
  }
);

Then(
  "I verify that technical Mcq test is displayed in List of technical Mcq tests",
  async function () {
    await basePage.listOfTechnicalMcqTestsPage.verifyExistenceTechnicalMcqTestCreated(
      CreateNewTechnicalMcqTestPageData.technicalMcqTestNameData
    );
  }
);
When('I click on list of technical tests submenu located in Technical Test menu', async function () {
  await basePage.homePage.clickOnListOfTechnicalTestsSubmenu();
  pageFixture.logger.info("submenu list of technical tests is clicked");
})

When('I click on new technical test button', async function () {
  await basePage.listOfTechnicalTestsPage.clickOnNewTechnicalTestButton();
  await pageFixture.page.waitForLoadState('networkidle');
  pageFixture.logger.info("New technical test button is clicked");
});

When('I fill technical test name', async function () {
  await basePage.createNewTechnicalTestPage.fillTechnicalTestName();
  pageFixture.logger.info("Technical test name is filled");
});

When('I fill technical test description', async function () {
  await basePage.createNewTechnicalTestPage.fillTechnicalTestDescription();
  pageFixture.logger.info("Technical test description is filled");
});

When('I select technical test type', async function () {
  await basePage.createNewTechnicalTestPage.selectTechnicalTestType();
  pageFixture.logger.info("Technical test type is selected");
});

When('I select technical test level', async function () {
  await basePage.createNewTechnicalTestPage.selectTechnicalTestLevel();
  pageFixture.logger.info("Technical test level is selected");
});

When('I select coding technical test', async function () {
  await basePage.createNewTechnicalTestPage.selectTechnicalTestCoding();
  pageFixture.logger.info("Technical test Coding is selected");
});

When('I fill coding coeficient', async function () {
  await basePage.createNewTechnicalTestPage.fillCodingCoeficient();
  pageFixture.logger.info("Coding coeficient is filled");
});

When('I select Mcq technical test', async function () {
  await basePage.createNewTechnicalTestPage.selectTechnicalTestMcq();
  pageFixture.logger.info("Technical test MCQ is selected");
});

When('I fill MCQ coeficient', async function () {
  await basePage.createNewTechnicalTestPage.fillMcqCoeficient();
  pageFixture.logger.info("MCQ coeficient is filled");
});

When('I click on create new technical test button', async function () {
  await basePage.createNewTechnicalTestPage.clickOnCreateTechnicalTestButton();
  await basePage.createNewTechnicalTestPage.validateTechnicalPopupSubmission()
  await new Promise((resolve) => setTimeout(resolve, 2000));
  pageFixture.logger.info("Submit Technical test");
});

Then('i verify that the new technical test is displayed in List of technical tests page', async function () {
  await basePage.listOfTechnicalTestsPage.clickOnMcqAndCodingMenu();
  await pageFixture.page.waitForLoadState("networkidle");
  //console.log(await pageFixture.page.content());
  await basePage.listOfTechnicalTestsPage.verifyExistenceTechnicalTestInList(
    CreateNewTechnicalTestPageData.technicalTestNameData
  );
});

//=======================================Create a technical test End=========================//
//html/body/div[2]/div/div[3]/div/button

//=======================================Create new assignment===============================//
When(
  "I click on assignmentList submenu in the assignment menu",
  async function () {
    await basePage.homePage.ClickOnAssignmentMenu();
    //await basePage.homePage.ClickOnAssignmentListSubmenu();
    pageFixture.logger.info("Assignment List Submenu clicked!");
  }
);
When(
  "I click on AddAssignments button",
  async function () {
    await basePage.createNewAssignementPage.clickOnAddAssignmentsButton();
    pageFixture.logger.info("AddAssignments button clicked!");
  }
);
When(
  "I fill assignment name",
  async function () {
    await basePage.createNewAssignementPage.fillAssignmentName();
    pageFixture.logger.info("assignment name filled!");
  }
);
When(
  "I fill assignment description",
  async function () {
    await basePage.createNewAssignementPage.fillAssignmentDescription();
    pageFixture.logger.info("assignment description filled!");
  }
);
When(
  "I fill the repository field",
  async function () {
    await basePage.createNewAssignementPage.fillAssignmentRepository();
    pageFixture.logger.info("Repository filled!");
  }
);
When(
  "I choose the duration of the assignment",
  async function () {
    await basePage.createNewAssignementPage.fillAssignmentDuration();
    pageFixture.logger.info("Duration of the assignment filled!");
  }
);
When(
  "I choose the level of difficulty",
  async function () {
    await basePage.createNewAssignementPage.fillAssignmentLevelOfDifficulty();
    pageFixture.logger.info("level of difficulty filled!");
  }
);
When(
  "I click on Post Now! button to create the assignment",
  async function () {
    await basePage.createNewAssignementPage.clickOnPostAssignmentButton();
    pageFixture.logger.info("Post Now clicked!");
  }
);
Then(
  "I validate assignment popup {string}",
  async function (assignmentPopup: string) {
    await basePage.createNewAssignementPage.validateAssignmentPopup(assignmentPopup);
    pageFixture.logger.info("Popup validated!");
  }
);
//==================================CreateJobProfile======================================//

When("I click on jobProfile submenu located in jobs menu", async function () {
  await basePage.homePage.clickJobsMenu();
  pageFixture.logger.info("menu jobmenu is clicked");
  await basePage.homePage.clickJobProfileSubmenu();
  pageFixture.logger.info("submenu jobProfile is clicked");
});
/************************************************JobProfileList.ts*******************************/
When("I click on addProfile button", async function () {
  await basePage.jobProfileListPage.clickAddProfileButton();
  pageFixture.logger.info("AddProfileButton is clicked");
});

/************************************************CreateNewJobProfile.ts*******************************/

When("I filled jobProfile informations", async function () {
  await basePage.createNewJobProfilePage.fillJobProfileTitle();
  pageFixture.logger.info("Job Title is filled");
  await basePage.createNewJobProfilePage.fillJobProfileDescription();
  pageFixture.logger.info("Job Description is filled");
  await basePage.createNewJobProfilePage.addQualifications("selenium");
  pageFixture.logger.info("Specific qualification for job profile is added");
  await basePage.createNewJobProfilePage.selectRequiredQualifications(
    "Java",
    "JavaScript",
    "selenium"
  );
  pageFixture.logger.info("Required Qualification are added");
  await basePage.createNewJobProfilePage.selectLanguage("English", "French");
  pageFixture.logger.info("English and French languages are added");
  await basePage.createNewJobProfilePage.selectAssignment();
  pageFixture.logger.info("Assignment is selected");
  await basePage.createNewJobProfilePage.selectAssessment();
  pageFixture.logger.info("Technical Test is selected");
  await basePage.createNewJobProfilePage.selectPsychotechnicalTest();
  pageFixture.logger.info("PsychoTechnical Test is selected");
  await basePage.createNewJobProfilePage.selectPersonalityTest();
  pageFixture.logger.info("Personality Test is selected");
});

When("I click on applyNow button", async function () {
  await basePage.createNewJobProfilePage.clickApplyNowButton();
  pageFixture.logger.info("Button apply now is clicked");
});
/************************************************UpdateCoeficientPage.ts*******************************/
When(
  "I validate popup message {string} after creation is displayed correctly",
  async function (createAlertMessage: string) {
    await basePage.updateCoeficientPage.validatePopupMessage_Creation(
      createAlertMessage
    );
    pageFixture.logger.info("Alert creation message is valid");
    pageFixture.logger.info("Ok button located in popup is clicked");
  }
);

When(
  "I click on submitButton to validate job profile creation",
  async function () {
    await basePage.updateCoeficientPage.clickOnSubmitButton();
    pageFixture.logger.info("Save changes button is clicked");
  }
);

/************************************************JobProfileList.ts*******************************/
When(
  "I validate popup message {string} after update is displayed correctly",
  async function (updateAlertMessage: string) {
    await basePage.jobProfileListPage.validatePopupMessage_Update(
      updateAlertMessage
    );
    pageFixture.logger.info("Update popup message is displayed correctly");
  }
);

Then(
  "I verify that job profile is displayed in jobProfileList",
  async function () {
    basePage.jobProfileListPage.verifyJobProfileInList();
    pageFixture.logger.info(
      "The new job profile created is displayed in jobProfileList"
    );
    await basePage.homePage.clickJobsMenu();
  }
);

//==================================CreateJobRole===============================//

When("I click on jobRole submenu located in jobs menu", async function () {
  await basePage.homePage.clickJobsMenu();
  await basePage.homePage.clickJobRoleSubmenu();
  pageFixture.logger.info("jobRole submenu is clicked");
});

When("I click on Add New Job role button", async function () {
  await basePage.jobRoleListPage.clickAddNewJobRoleButton();
  pageFixture.logger.info("JobRole is clicked");
});

When("I filled jobRole informations", async function () {
  await basePage.createNewJobRolePage.fillJobRoleTitle();
  pageFixture.logger.info("JobRole title is filled");
  await basePage.createNewJobRolePage.fillJobRoleDescription();
  pageFixture.logger.info("JobRole description is filled");
  // await basePage.createNewJobRolePage.addQualifications("cucumber");
  // pageFixture.logger.info("Specific qualification for job role is added");
  // await basePage.createNewJobRolePage.selectRequiredQualifications(
  //   "java",
  //   "javascript",
  //   "cucumber"
  // );
  // pageFixture.logger.info("Required Qualification are added");
  await basePage.createNewJobRolePage.selectProfile("DEVLOPPEUR WEB");
  pageFixture.logger.info(
  "Profile with value Software Engineering is selected"
  );
  await basePage.createNewJobRolePage.selectJobRoleType("Full Time");
  pageFixture.logger.info("JobRole Type is selected");
  await basePage.createNewJobRolePage.selectThresholdOfOccurrence(3);
  pageFixture.logger.info("Threshhold of occurrence is selected");
  await basePage.createNewJobRolePage.selectCountry("Tunisia");
  pageFixture.logger.info("Country with value Tunisia is selected");
  await basePage.createNewJobRolePage.selectExperience("10 Years or more");
  pageFixture.logger.info("Experience is selected");
  await basePage.createNewJobRolePage.fillDeadline("2024-10-20");
  pageFixture.logger.info("Deadline with value 10152024 is filled");
  await basePage.createNewJobRolePage.fillSalary(6000);
  pageFixture.logger.info("Salary with value 6000 is filled");
  await basePage.createNewJobRolePage.selectThresholds1("70 %");
  pageFixture.logger.info("Threshold1 with value 70% is selected");
  await basePage.createNewJobRolePage.selectThresholds2("60 %");
  pageFixture.logger.info("Threshold2 with value 60% is selected");
  // await basePage.createNewJobRolePage.fillScore(65);
  // pageFixture.logger.info("Score with value 65 is filled");

  await basePage.createNewJobRolePage.selectTypeOfQualifications("Technical");
  pageFixture.logger.info(
    "Type of qualification with value Technical is selected"
  );
});

When("I click on Apply Now button", async function () {
  await basePage.createNewJobRolePage.clickOnPublishJobRole();
  pageFixture.logger.info("Job role is submitted");
});

When("I validate popup message {string}", async function (alert: string) {
  await basePage.jobRoleListPage.validatePopupJobRole_Created(alert);
  pageFixture.logger.info("alert creation job role is valid");
});

Then("I verify that job role is displayed in jobRoleList", async function () {
  await basePage.jobRoleListPage.jobRoleExistence(
    CreateNewJobRolePageData.jobRoleTitleData
  );
  pageFixture.logger.info("new job role created exist in jobRoleListPage");
  await basePage.homePage.clickJobsMenu();
});
/************************************************SendTest*******************************/
When(
  "I click on SendTest submenu located in jobs menu",
  async function () {
    await basePage.homePage.ClickOnSendTestSubmenu();
    pageFixture.logger.info("Send Test submenu is clicked");
  }
);

When(
  "I filled candidate Email",
  async function () {
    await basePage.SendTestPage.fillEmail();
    pageFixture.logger.info("candidate email is filled");
  }
);
When(
  "I filled subject",
  async function () {
    await basePage.SendTestPage.fillSubject();
    pageFixture.logger.info("Test Subject is filled");
  }
);
When(
  "I select JobRole",
  async function () {
    await basePage.SendTestPage.selectJobRole("Senior Sdet Engineer");
    pageFixture.logger.info("JobRole is selected");
  }
);
Then(
  "I click on Send Email button",
  async function () {
    await basePage.SendTestPage.clickOnSendEmailButton();
    pageFixture.logger.info("send email button is clicked");
  }
);
// Then(
//   "I validate popup message {string}",
//   async function (alert: string) {
//     await basePage.

//   }
// )
/************************************************SendUsYourCv*******************************/
When(
  "I click on SendUsYourCV submenu located in Candidates menu",
  async function () {
    await basePage.homePage.ClickOnCandidatesMenu();
    await basePage.homePage.ClickOnSendUsYourCvSubmenu();
    pageFixture.logger.info("Send Us your CV submenu is clicked");
  }
);
When(
  "I choose my CV to upload in the platform",
  async function () {
    await basePage.SendUsYourCvPage.UploadCV();
    pageFixture.logger.info("Your Cv is uploaded");
  }
);
When(
  "I filled candidate FirstName",
  async function () {
    await basePage.SendUsYourCvPage.fillCandidateFullName();
    pageFixture.logger.info("Full name is filled!");
  }
);
When(
  "I filled the Email of the candidate",
  async function () {
    await basePage.SendUsYourCvPage.fillCandidateEmail();
    pageFixture.logger.info("Email is filled!");
  }
);
When(
  "I select candidate JobRole",
  async function () {
    await basePage.SendUsYourCvPage.selectJobRole("Job_Fatma");
    pageFixture.logger.info("JobRole is filled!");
  }
);

When(
  "I click on checkYourSelection button in order to upload my CV in the platform",
  async function () {
    await basePage.SendUsYourCvPage.clickOnUploadFileButton();
    pageFixture.logger.info("upload file button is c");
  }
);
When(
  "I validate popup {string}",
  async function (popup: string) {
    await basePage.SendUsYourCvPage.validatePopupFileUploaded(popup);
    pageFixture.logger.info("alert upload file is valid!");

  }
);

Then(
  "I click on Upload button",
  async function () {
    await basePage.SendUsYourCvPage.clickOnUploadFormButton();
    pageFixture.logger.info("upload form button is clicked!");
  }
);
/************************************************CvsDataExtraction*******************************/
When(
  "I click on CVsDataExtraction submenu located in Candidates menu",
  async function () {
    await basePage.homePage.ClickOnCandidatesMenu();
    await basePage.homePage.ClickOnCvsDataExtractionSubmenu();
    pageFixture.logger.info("Cvs Data Extraction is clicked!");
  }
);
When(
  "I select the corresponding JobRole",
  async function () {
    await basePage.CvsDataExtractionPage.selectCorrespondingJobRole("QA Engineer");
    pageFixture.logger.info("The JobRole is selected!");
  }
);
When(
  "I select The number of days",
  async function () {
    await basePage.CvsDataExtractionPage.selectNumberOfDays("3 Days");
    pageFixture.logger.info("Number of Days is selected!");
  }
);
When(
  "I click on upload button to upload cvs to the platform",
  async function () {
    await basePage.CvsDataExtractionPage.clickOnUploadCvButton();
    pageFixture.logger.info("Upload Button is clicked!");
  }
);
When(
  "I click on uploadFiles button",
  async function () {
    await basePage.CvsDataExtractionPage.clickOnUploadFilesButton();
    pageFixture.logger.info("Upload Files Button is clicked!");
  }
);
When(
  "I click on extract button",
  async function () {
    await basePage.CvsDataExtractionPage.clickOnExtractButton();
    pageFixture.logger.info("Extract Button is clicked!");
  }
);
Then(
  "I validate popup{string}",
  async function (popup: string) {
    await basePage.CvsDataExtractionPage.validatePopupFilesUploaded(popup);
    pageFixture.logger.info("alert upload file is valid!");

  }
);
When(
  "I click on ok button in the popup",
  async function () {
    await basePage.CvsDataExtractionPage.clickOnOkINPopup();
    pageFixture.logger.info("ok button clicked!");

  }
);
When(
  "I click on candidatesList submenu in dashboard menu",
  async function () {
    await basePage.homePage.ClickOnDashboardMenu();
    await basePage.homePage.ClickOnCandidatesListSubmenu();
    pageFixture.logger.info("Candidates List Submenu Locator");
  }
);
When(
  "I move to the last row of candidates table",
  async function () {
    await basePage.CandidatesListPage.clickOnNextInCandidateListButton();
    pageFixture.logger.info("next button clicked!");
  }
);
When(
  "I should find the newly extracted candidate",
  async function () {
    await basePage.CandidatesListPage.validateCandidateEmail();
    pageFixture.logger.info("canidate's email found!")
  }
);
/************************************************LogOutSection.ts*******************************/
Then("I click on Logout submenu", async function () {
  await basePage.logOutSection.logout();
  pageFixture.logger.info("Good bye");
});

/************************************************PassJobTestsAsAdmin*******************************/
When(
  "I click on ListOfJobs submenu in Jobs menu",
  async function () {
    await basePage.homePage.clickJobsMenu();
    await basePage.homePage.ClickOnListOfJobsSubmenu();
    pageFixture.logger.info("list of jobs submenu is clicked!")
  }
);
When(
  "I click on takeTest button relative to the choosen job",
  async function () {
    await basePage.PassJobTestsPages.clickOnPassJobTestsAsAdmin();
    pageFixture.logger.info("Take Job tests button is clicked!");
  }
);
When(
  "I click on Pass a test button to take personality test",
  async function () {
    await basePage.PassJobTestsPages.clickOnPassPersonalityTestButton();
    pageFixture.logger.info("Pass personality test button is clicked!");
  }
);
When(
  "I select one radio button per personality question",
  async function () {
    await basePage.PassJobTestsPages.answerAllPersonalityQuestions();
    pageFixture.logger.info("Personality Questions answered!");
  }
)
When(
  "I click on submit personality test button",
  async function () {
    await basePage.PassJobTestsPages.clickOnSubmitPersonalityTestButton();
    pageFixture.logger.info("Submit personality test button is clicked!");
  }
);
When(
  "I validate the popup message Answers Submitted!",
  async function () {
    await basePage.PassJobTestsPages.validatePersonalityPopup();
    pageFixture.logger.info("popup submitted successfully")
  }
);
When(
  "I click on next to move to psychotechnical test",
  async function () {
    await basePage.PassJobTestsPages.clickOnNextButton();
    pageFixture.logger.info("Button next clicked!");
  }
);
When(
  "I click on Pass a test to take psychotechnical test",
  async function () {
    await basePage.PassJobTestsPages.clickOnPassPsychotechnicalTestButton();
    pageFixture.logger.info("Pass psychotechnical tes button is clicked!");
  }
);
When(
  "I take the psychotechnical test",
  async function () {
    await basePage.PassJobTestsPages.answerAllPsychotechnicalQuestions();
    pageFixture.logger.info("Psychotechnical test passed!");
  }
);
When(
  "I click on return button in the first evaluation page",
  async function () {
    await basePage.PassJobTestsPages.clickOnFirstReturnButton();
    pageFixture.logger.info("First return button is clicked!");
  }
);
When(
  "I verify the display of psychotechnical test results",
  async function () {
    await basePage.PassJobTestsPages.verifiyPsychotechnicalTestResults();
    pageFixture.logger.info("Psychotechnical Test Results are dispayed Successfully");
  }
);
When(
  "I click on return button in the second evaluation page",
  async function () {
    await basePage.PassJobTestsPages.clickOnSecondReturnButton();
    pageFixture.logger.info("Second return button is clicked!");
  }
);
When(
  "I click on next to move to MCQ test",
  async function () {
    await basePage.PassJobTestsPages.clickOnNextToMCQButton();
    pageFixture.logger.info("next to MCQ button is clicked!");
  }
);
When(
  "I click on next again",
  async function () {
    await basePage.PassJobTestsPages.clickOnNextToMCQButton();
    pageFixture.logger.info("next to MCQ Clicked!");
  }
);
When(
  "I click on Pass a test button to take the MCQ test",
  async function () {
    await basePage.PassJobTestsPages.clickOnPassMCQTestButton();
    pageFixture.logger.info("Pass MCQ test button is clicked!");
  }
);
When(
  "I take the MCQ test",
  async function () {
    await basePage.PassJobTestsPages.answerAllMCQQuestions();
    pageFixture.logger.info(" MCQ test passed!");
  }
);
When(
  "I click on return button in the first MCQ evaluation page",
  async function () {
    await basePage.PassJobTestsPages.clickOnFirstReturnInMCQEval();
    pageFixture.logger.info("First return button in MCQ Evaluation clicked!");
  }
);
When(
  "I verify that my results for MCQ test are displayed successfully",
  async function () {
    await basePage.PassJobTestsPages.verifyMcqTestResults();
    pageFixture.logger.info("MCQ Test Results are dispayed Successfully");
  }
);
When(
  "I click on return button in the second MCQ evaluation page",
  async function () {
    await basePage.PassJobTestsPages.clickOnSecondReturnInMCQEval();
    pageFixture.logger.info("First return button in MCQ Evaluation clicked!");
  }
);
// When(
//   "I click on next to move to coding test",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnNextToCoding();
//     pageFixture.logger.info("next button to coding clicked!");
//   }
// );
When(
  "I click on next challenge to move to coding test",
  async function () {
    await basePage.PassJobTestsPages.clickOnNextChallengeButton();
    pageFixture.logger.info("Next challenge button clicked!");
  }
);
When(
  "I click on Pass a test button to take the coding test",
  async function () {
    await basePage.PassJobTestsPages.clickOnPassCodingTestButton();
    pageFixture.logger.info("Next challenge button clicked!");
  }
);
When(
  "I click on confirm test policy",
  async function () {
    await basePage.PassJobTestsPages.clickOnConfirmPolicyButton();
    pageFixture.logger.info("Confirm Policy button clicked!");
  }
);
// When(
//   "I Fill the coding area",
//   async function () {
//     await basePage.PassJobTestsPages.FillCodingArea();
//     pageFixture.logger.info("coding test passed!");
//   }
// );
When(
  "I click on run coding test",
  async function () {
    await basePage.PassJobTestsPages.clickOnRunCodingTest();
    pageFixture.logger.info("run coding test button clicked!");
  }
);
When(
  "I click on next challenge to the assignment",
  async function () {
    await basePage.PassJobTestsPages.clickOnNextToAssignmentButton();
    pageFixture.logger.info("Next To assignment button clicked!");
  }
);
When(
  "I fill assignment input",
  async function () {
    await basePage.PassJobTestsPages.answerToAssignment();
    pageFixture.logger.info("Assignment is answered!");
  }
);
When(
  "I click on submit assignment",
  async function () {
    await basePage.PassJobTestsPages.clickOnSubmitAssignment();
    pageFixture.logger.info("submit assignment is clicked!");

  }
);
When(
  "I click on sumbit tests",
  async function () {
    await basePage.PassJobTestsPages.clickOnSubmitTestsButton();
    pageFixture.logger.info("Submit Job Tests Button!");
  }
);
Then(
  "I validate the popup of completing successufully the tests which message {string}",
  async function (popup: string) {
    await basePage.PassJobTestsPages.validateSucessPopup(popup);
    pageFixture.logger.info("popup validated successfully!");
  }
);
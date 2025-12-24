import { Given, Then, When, setDefaultTimeout } from "@cucumber/cucumber";
import mailosaur from "mailosaur";
import { testData } from "../../../data/testData";
import { pageFixture } from "../../../hooks/pageFixture";
import { elements } from "../../../locators/elements";
import { BasePage } from "../../../pages/BasePage";
import Assertions from "../../../utilities/wrapper/Assertions";
import { getCredentials } from "../../../utilities/wrapper/Credentials";
import PlaywrightWrapper from "../../../utilities/wrapper/PlaywrightWrappers";

//Configurer un default timeout de 1 minute
setDefaultTimeout(60 * 1000);

let basePage: BasePage;
const playwrightWrapper = new PlaywrightWrapper(pageFixture.page);
const assertion = new Assertions(pageFixture.page);
// @ts-check
const { expect } = require("@playwright/test");

//Configurer un default timeout de 1 minute
setDefaultTimeout(60 * 1000);



/******************************Souscription solo candidate ***********************************/
When(
  "I enter these informations {string} , {string} , {string} and {string} as Solo Candidate",
  async function (
    firstname: string,
    lastname: string,
    email: string,
    password: string
  ) {
    if (
      firstname === "firstnameSoloCandidate" &&
      lastname === "lastnameSoloCandidate" &&
      email === "emailSoloCandidate" &&
      password === "passwordSoloCandidate"
    ) {
      firstname = testData.firstNameSoloCandidate;
      lastname = testData.lastNameSoloCandidate;
      email = testData.emailSoloCandidate;
      password = testData.passwordSoloCandidate;
    }
    await playwrightWrapper.waitAndFill(elements.firstnameLocator, firstname);
    pageFixture.logger.info("firstname solo Candidate is entered");
    await playwrightWrapper.waitAndFill(elements.lastnameLocator, lastname);
    pageFixture.logger.info("lastname solo Candidate is entered");
    await playwrightWrapper.waitAndFill(elements.emailSignUpLocator, email);
    pageFixture.logger.info("email solo Candidate is entered");
    await playwrightWrapper.waitAndFill(elements.passwordUpLocator, password);
    pageFixture.logger.info("password solo Candidate is entered");
  }
);

When("I click on Sign me up button as Solo Candidate", async function () {
  await playwrightWrapper.waitAndClick(elements.submitSuscriptionLocator);
  pageFixture.logger.info(
    "Submit button for subscription solo Candidate is clicked"
  );
});

When("I verify my account as Solo Candidate", async function () {
  try {
    // Initialize the Mailosaur client
    const mailosaurClient = new mailosaur(process.env.MAILAUSAUR_API_KEY);

    // Wait for the email to arrive
    const email = await mailosaurClient.messages.get(
      process.env.MAILAUSAUR_SERVER_ID,
      {
        sentTo: testData.emailSoloCandidate,
      },
      {
        receivedAfter: new Date(Date.now() - 24 * 60 * 60 * 1000),
        timeout: 60000,
      }
    );
    console.log("email subject is : " + email.subject);
    //expect(email.subject).toBe("Verify your email for hirecuelocal");

    // Click on the first link in the email content
    if (email?.html?.links) {
      const link = email.html.links[0];
      if (link) {
        await pageFixture.page.goto(link.href ?? "");

        // Wait for the URL to change to the expected URL after clicking the link
        await pageFixture.page.waitForURL(
          (url) => url.pathname.includes("/auth/action"),
          { timeout: 120000 }
        );
        await pageFixture.page.waitForLoadState("networkidle");
        await pageFixture.logger.info("Account is sucessfully verified !!!");
      }
    }
  } catch (error) {
    console.error(
      "An error occured when trying to verify solo Candidate email:",
      error
    );
    throw error;
  }
});

When(
  "I enter my credentiels as Solo Candidate on loginPage {string} and {string} after account verification",
  async function (email: string, password: string) {
    await pageFixture.page.goto(process.env.BASEURL);
    pageFixture.logger.info(
      "iso prod environment is accessible after account verification"
    );
    if (
      email === "emailSoloCandidate" &&
      password === "passwordSoloCandidate"
    ) {
      email = testData.emailSoloCandidate;
      password = testData.passwordSoloCandidate;
    }
    await playwrightWrapper.waitAndFill(elements.emailSignInLocator, email);
    pageFixture.logger.info(
      "email solo Candidate is entered after verification"
    );
    await playwrightWrapper.waitAndFill(elements.passwordInLocator, password);
    pageFixture.logger.info(
      "password solo Candidate is entered after verification"
    );
  }
);

When("I click on Sign In button as Solo Candidate", async function () {
  await playwrightWrapper.waitAndClick(elements.signInButtonLocator);
  pageFixture.logger.info("Sign In button for solo Candidate is clicked");
});

// When("I pick a Solo role by clicking on Solo button", async function () {
//   await assertion.assertButtonWithTextExists("Solo");
//   await playwrightWrapper.waitAndClick(elements.soloRoleButton);
// });

When("I click on Candidate button", async function () {
  await assertion.assertButtonWithTextExists("Candidate");
  await playwrightWrapper.waitAndClick(elements.candidateRole);
});

Then(
  "I verify that i'am successfully registred as Solo Candidate",
  async function () {
    await assertion.assertElementContainsText(
      elements.alertSuccessRegistration,
      "Thank you for registering on our Application!"
    );
  }
);

Then(
  "I click on Logout button and redirect to validate solo candidate account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.logoutLinkLocator);
  }
);

Then(
  "I sign in using administrator credentiels {string} and {string} to validate Solo candidate Account",
  async function (email: string, password: string) {
    await pageFixture.page.goto(process.env.BASEURL);
    pageFixture.logger.info(
      "iso prod environment is accessible for super admin "
    );
    if (email === "emailSuperAdmin" && password === "passwordSuperAdmin") {
      email = testData.emailSuperAdmin;
      password = testData.passwordSuperAdmin;
    }
    await playwrightWrapper.waitAndFill(elements.emailSignInLocator, email);
    pageFixture.logger.info(
      "email Super Admin is entered in order to validate user previously verified"
    );
    await playwrightWrapper.waitAndFill(elements.passwordInLocator, password);
    pageFixture.logger.info(
      "password Super Admin is entered in order to validate user previously verified"
    );

    await playwrightWrapper.waitAndClick(elements.signInButtonLocator);
    pageFixture.logger.info("Sign In button for Super Admin is clicked");
  }
);

Then(
  "I click on submenu Admin Dashboard in order to validate solo Candidate account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.profileDropdownLocator);
    pageFixture.logger.info("Profile icon clicked");
    await playwrightWrapper.waitAndClick(elements.dashboardAdminSubmenu);
    pageFixture.logger.info("Submenu Admin Dashboard selected");
  }
);

Then(
  "I click on Pending users in order to validate Solo Candidate account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.pendingUsersSubmenu);
    pageFixture.logger.info("Searching for pending users ...");
    await new Promise((resolve) => setTimeout(resolve, 2000));

  }
);

// Then(
//   "I search for the recently created Solo Recuiter Account",
//   async function () {
//     await playwrightWrapper.waitAndFill(
//       elements.searchBarPendingUsersLocator,
//       testData.emailSoloCandidate
//     );
//   }
// );

// Then(
//   "I verify that Solo Candidate account with a specefic email is displayed",
//   async function () {

//     await assertion.assertElementContainsText(
//       elements.emailAccountVerifiedLocator,
//       "gharouelfama@a89dmdo2.mailosaur.net"
//     );

//     pageFixture.logger.info("Assertion existence email text in pending users");
//   }
// );

Then(
  "I click on add icone to validate solo Candidate account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.canidateIconValidation);
    pageFixture.logger.info("Icon validation is clicked");
  }
);

// Then(
//   "I choose an offer for example solo starter",
//   async function () {
//     await playwrightWrapper.waitAndClick(elements.subscribeNowSoloStarterButtonLocator);
//     pageFixture.logger.info("offer choosen! ")
//   }
// );

// Then(
//   "I fill subscription price",
//   async function () {
//     await playwrightWrapper.waitAndFill(
//       elements.subscriptionPriceInputLocator,
//       "2"
//     );
//     pageFixture.logger.info("subscription price filled!");
//   }
// );

// Then(
//   "I click on submit subscription",
//   async function () {
//     await playwrightWrapper.waitAndClick(elements.submitSubscriptionButtonLocator);
//     pageFixture.logger.info("submit subscription filled!");
//   }
// );

Then(
  "I Verify that an alert {string} is displayed after validating solo Candidate account",
  async function (message: string) {
    if (message === "User accepted successfully!") {
      message = testData.alertMessageUserValidation;

    }

    await assertion.assertElementContainsText(elements.alertUserValidation, message);
    pageFixture.logger.info(
      "Assertion popup that contains User accepted successfully!"
    );

    await playwrightWrapper.waitAndClick(elements.okButtonValidationLocator);

    await new Promise((resolve) => setTimeout(resolve, 2000));
    pageFixture.logger.info(
      "Final validation of user account is done ,congratulations"
    );
  }
);

/**************************************************Candidate Authentication******************/
Given(
  "I navigate to the Hirecue Prod loginPage as a candidate",
  async function () {
    basePage = new BasePage();
    await basePage.loginPage.navigateToHirecue();
    pageFixture.logger.info("Hirecue application is opened !!");
  }
);

When(
  "I type a candidateEmail : {string} and a candidatePassword : {string}",
  async function (email: string, password: string) {
    let { actualEmail, actualPassword } = getCredentials(email, password);
    await basePage.loginPage.typeEmailAndPassword(actualEmail, actualPassword);
    pageFixture.logger.info(" email and password are entered ");
  }
);
When("I click on the login button as a candidate",
  async function () {
    await basePage.loginPage.clickLoginButton();
    await pageFixture.page.waitForLoadState('networkidle');
    pageFixture.logger.info("Login button submitted by User");
  });

Then("I should be presented on homePage as a candidate", async function () {
  await basePage.homePage.verifyRoleDisplayedHomePage();
  pageFixture.logger.info(
    "Candidate Or Company admin Or Super Admin Or Candidat exists in HomePage"
  );

});

/**************************************************Send Candidature**************************/

When(
  "I click on Submenu Send us your cv located in candidates menu",
  async () => {
    await pageFixture.page.locator(elements.candidatesLink).click();
    await pageFixture.page.locator(elements.sendCandidatureLink).click();
    pageFixture.logger.info(
      "Submenu send us your cv located in candidates menu is clicked"
    );
  }
);

When("I upload my resume to the platforme", async () => {
  await playwrightWrapper.uploadFile(
    elements.uploadFileButton,
    testData.resumeFileName
  );
  pageFixture.logger.info("Resume successfully uploaded");
});

When("I tape my fullname {string}", async (fullname: string) => {
  await pageFixture.page.locator(elements.fullName_Candidat).fill(fullname);
  pageFixture.logger.info(
    "Full name candiate entered in order to send candidature"
  );
});

When("I tape my email adress {string}", async (email: string) => {
  await pageFixture.page.locator(elements.email_Candidat).fill(email);
  pageFixture.logger.info(
    "Email candiate entered in order to send candidature"
  );
});

When("I select a job role", async () => {
  await playwrightWrapper.selectDropDownOption(
    elements.dropDownJobRoleSelection,
    testData.jobRole
  );
  pageFixture.logger.info("Specific Job role selected ");
});

When("I click on check your selection button", async () => {
  await pageFixture.page.locator(elements.checkSelectionButton).click();
  await pageFixture.page.waitForSelector(elements.submitUploadButton);
  pageFixture.logger.info("Check selection button ");
});

When("I click on upload button", async () => {
  await pageFixture.page.locator(elements.submitUploadButton).click();
  pageFixture.logger.info("Congratulations => Candidature is submitted ");
});

Then("An alert must be displayed", async () => { });

/******************************PassJobTest***********************/
When(
  "I click on Pre-Selected Job Opportunities submenu in Jobs menu",
  async function () {
    await basePage.homePage.clickCandidateJobMenu();
    await basePage.homePage.ClickOnPreselectedJobOpportunitiesSubmenu();
  }
);
When(
  "I click on showJobTest button of the selected Jobs",
  async function () {
    await basePage.PassJobTestsPages.clickOnShowJobTestsButton();
    pageFixture.logger.info(" show job tests button is clicked!");
  }
);
When(
  "I click on Pass a test button to take personality test as candidate",
  async function () {
    await basePage.PassJobTestsPages.clickOnShowJobTestsAsCandidate();
    pageFixture.logger.info("Pass Job tests as candidate clicked!");
  }
);
When(
  "I select one radio button per personality question as candidate",
  async function () {
    await basePage.PassJobTestsPages.answerAllPersonalityQuestions();
    pageFixture.logger.info("Personality Questions answered!");
  }
)
When(
  "I click on submit personality test button as candidate",
  async function () {
    await basePage.PassJobTestsPages.clickOnSubmitPersonalityTestButton();
    pageFixture.logger.info("Submit personality test button is clicked!");
  }
);
When(
  "I validate the popup message Answers Submitted! as candidate",
  async function () {
    await basePage.PassJobTestsPages.validatePersonalityPopup();
    pageFixture.logger.info("popup submitted successfully")
  }
);
When(
  "I click on next to move to psychotechnical test as candidate",
  async function () {
    await basePage.PassJobTestsPages.clickOnNextButton();
    pageFixture.logger.info("Button next clicked!");
  }
);
When(
  "I click on Pass a test to take psychotechnical test as candidate",
  async function () {
    await basePage.PassJobTestsPages.clickOnPassPsychotechnicalTestButton();
    pageFixture.logger.info("Pass psychotechnical tes button is clicked!");
  }
);
When(
  "I take the psychotechnical test as candidate",
  async function () {
    await basePage.PassJobTestsPages.answerAllPsychotechnicalQuestions();
    pageFixture.logger.info("Psychotechnical test passed!");
  }
);
When(
  "I click on return button in the first evaluation page as candidate",
  async function () {
    await basePage.PassJobTestsPages.clickOnFirstReturnButton();
    pageFixture.logger.info("First return button is clicked!");
  }
);
When(
  "I verify the display of psychotechnical test results as candidate",
  async function () {
    await basePage.PassJobTestsPages.verifiyPsychotechnicalTestResults();
    pageFixture.logger.info("Psychotechnical Test Results are dispayed Successfully");
  }
);
When(
  "I click on return button in the second evaluation page as candidate",
  async function () {
    await basePage.PassJobTestsPages.clickOnSecondReturnButton();
    pageFixture.logger.info("Second return button is clicked!");
  }
);
// When(
//   "I click on next to move to MCQ test",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnNextToMCQButton();
//     pageFixture.logger.info("next to MCQ button is clicked!");
//   }
// );
// When(
//   "I click on next again",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnNextToMCQButton();
//     pageFixture.logger.info("next to MCQ Clicked!");
//   }
// );
// When(
//   "I click on Pass a test button to take the MCQ test",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnPassMCQTestButton();
//     pageFixture.logger.info("Pass MCQ test button is clicked!");
//   }
// );
// When(
//   "I take the MCQ test",
//   async function () {
//     await basePage.PassJobTestsPages.answerAllMCQQuestions();
//     pageFixture.logger.info(" MCQ test passed!");
//   }
// );
// When(
//   "I click on return button in the first MCQ evaluation page",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnFirstReturnInMCQEval();
//     pageFixture.logger.info("First return button in MCQ Evaluation clicked!");
//   }
// );
// When(
//   "I verify that my results for MCQ test are displayed successfully",
//   async function () {
//     await basePage.PassJobTestsPages.verifyMcqTestResults();
//     pageFixture.logger.info("MCQ Test Results are dispayed Successfully");
//   }
// );
// When(
//   "I click on return button in the second MCQ evaluation page",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnSecondReturnInMCQEval();
//     pageFixture.logger.info("First return button in MCQ Evaluation clicked!");
//   }
// );
// When(
//   "I click on next to move to coding test",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnNextToCoding();
//     pageFixture.logger.info("next button to coding clicked!");
//   }
// );
// When(
//   "I click on next challenge to move to coding test",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnNextChallengeButton();
//     pageFixture.logger.info("Next challenge button clicked!");
//   }
// );
// When(
//   "I click on Pass a test button to take the coding test",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnPassCodingTestButton();
//     pageFixture.logger.info("Next challenge button clicked!");
//   }
// );
// When(
//   "I click on confirm test policy",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnConfirmPolicyButton();
//     pageFixture.logger.info("Confirm Policy button clicked!");
//   }
// );
// // When(
// //   "I Fill the coding area",
// //   async function () {
// //     await basePage.PassJobTestsPages.FillCodingArea();
// //     pageFixture.logger.info("coding test passed!");
// //   }
// // );
// When(
//   "I click on run coding test",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnRunCodingTest();
//     pageFixture.logger.info("run coding test button clicked!");
//   }
// );
// When(
//   "I click on next challenge to the assignment",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnNextToAssignmentButton();
//     pageFixture.logger.info("Next To assignment button clicked!");
//   }
// );
// When(
//   "I fill assignment input",
//   async function () {
//     await basePage.PassJobTestsPages.answerToAssignment();
//     pageFixture.logger.info("Assignment is answered!");
//   }
// );
// When(
//   "I click on submit assignment",
//   async function () {
//     await basePage.PassJobTestsPages.clickOnSubmitAssignment();
//     pageFixture.logger.info("submit assignment is clicked!");

//   }
// );
When(
  "I click on sumbit tests as candidate",
  async function () {
    await basePage.PassJobTestsPages.clickOnSubmitTestsButton();
    pageFixture.logger.info("Submit Job Tests Button!");
  }
);
Then(
  "I validate the popup of completing successufully the tests which message {string} as candidate",
  async function (popup: string) {
    await basePage.PassJobTestsPages.validateSucessPopup(popup);
    pageFixture.logger.info("popup validated successfully!");
  }
);

/************************Send candidature****************************/
When(
  "I skip the onboarding process",
  async function () {
    await basePage.SendUsYourCvPage.clickOnSkipOnboardingButton();
    await basePage.SendUsYourCvPage.clickOnConfirmSkipOnboardingButton();
  }
);
When(
  "I click on ListOfJobs submenu in Jobs menu as candidate",
  async function () {
    await basePage.homePage.clickCandidateJobMenu();
    await basePage.homePage.ClickOnCandidatesListOfJobsSubmenu();
  }
);
When(
  "I click on view Details button of a selected job",
  async function () {
    await basePage.SendUsYourCvPage.clickOnViewDetailsButton();
    pageFixture.logger.info("View Details button clicked!");
  }
);
When(
  "I click on Apply For Job Button",
  async function () {
    await basePage.SendUsYourCvPage.clickOnApplyForJobButton();
    pageFixture.logger.info("Apply For Job button");
  }
);
When(
  "I choose my CV to upload in the platform as candidate",
  async function () {
    await basePage.SendUsYourCvPage.UploadCV();
    pageFixture.logger.info("Your Cv is uploaded");
  }
);
When(
  "I filled candidate FullName as candidate",
  async function () {
    await basePage.SendUsYourCvPage.fillCandidateFullName();
    pageFixture.logger.info("Full name is filled!");
  }
);
When(
  "I filled the name of the proposed reference",
  async function () {
    await basePage.SendUsYourCvPage.fillReferencesName();
    pageFixture.logger.info("reference name is filled!");
  }
);
When(
  "I filled the references Email",
  async function () {
    await basePage.SendUsYourCvPage.fillReferenceEmail();
    pageFixture.logger.info("reference email is filled!");
  }
);
When(
  "I click on checkYourSelection button in order to upload my CV in the platform as candidate",
  async function () {
    await basePage.SendUsYourCvPage.clickOnUploadFileButton();
    pageFixture.logger.info("upload file button is c");
  }
);
When(
  "I validate popup {string} as candidate",
  async function (popup: string) {
    await basePage.SendUsYourCvPage.validatePopupFileUploaded(popup);
    pageFixture.logger.info("alert upload file is valid!");

  }
);
Then(
  "I click on Upload button as candidate",
  async function () {
    await basePage.SendUsYourCvPage.clickOnUploadFormButton();
    pageFixture.logger.info("upload form button is clicked!");
  }
);
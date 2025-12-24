import { Given, Then, When, setDefaultTimeout } from "@cucumber/cucumber";
import mailosaur from "mailosaur";
import { testData } from "../../../data/testData";
import { pageFixture } from "../../../hooks/pageFixture";
import { elements } from "../../../locators/elements";
import Assertions from "../../../utilities/wrapper/Assertions";
import PlaywrightWrapper from "../../../utilities/wrapper/PlaywrightWrappers";

const playwrightWrapper = new PlaywrightWrapper(pageFixture.page);
const assertion = new Assertions(pageFixture.page);
// @ts-check
const { expect } = require("@playwright/test");

//Configurer un default timeout de 1 minute
setDefaultTimeout(60 * 1000);

/***************************************************************Background******************/
Given(
  "I navigate to the Hirecue loginPage en tant que new User",
  async function () {
    await pageFixture.page.goto(process.env.BASEURL);
    await pageFixture.page.waitForLoadState("networkidle");
    pageFixture.logger.info("iso prod environment is accessible");
  }
);

When("I click on Sign up button", async function () {
  await playwrightWrapper.waitAndClick(elements.signUpButtonLocator);
});

/***************************************************************Souscription Solo Recruiteur */

When(
  "I enter these informations {string} , {string} , {string} and {string} as Solo Recruteur",
  async function (
    firstname: string,
    lastname: string,
    email: string,
    password: string
  ) {
    if (
      firstname === "firstnameSoloRecruiter" &&
      lastname === "lastnameSoloRecruiter" &&
      email === "emailSoloRecruiter" &&
      password === "passwordSoloRecruiter"
    ) {
      firstname = testData.firstnameSoloRecruiter;
      lastname = testData.lastnameSoloRecruiter;
      email = testData.emailSoloRecruiter;
      password = testData.passwordSoloRecruiter;
    }
    await playwrightWrapper.waitAndFill(elements.firstnameLocator, firstname);
    pageFixture.logger.info("firstname solo Recruiter is entered");
    await playwrightWrapper.waitAndFill(elements.lastnameLocator, lastname);
    pageFixture.logger.info("lastname solo Recruiter is entered");
    await playwrightWrapper.waitAndFill(elements.emailSignUpLocator, email);
    pageFixture.logger.info("email solo Recruiter is entered");
    await playwrightWrapper.waitAndFill(elements.passwordUpLocator, password);
    pageFixture.logger.info("password solo Recruiter is entered");
  }
);

When("I click on Sign me up button as Solo Recruteur", async function () {
  await playwrightWrapper.waitAndClick(elements.submitSuscriptionLocator);
  pageFixture.logger.info(
    "Submit button for subscription solo Recruiter is clicked"
  );
});

When("I verify my account as Solo Recruteur", async function () {
  try {
    // Initialize the Mailosaur client
    const mailosaurClient = new mailosaur(process.env.MAILAUSAUR_API_KEY);

    // Wait for the email to arrive
    const email = await mailosaurClient.messages.get(
      process.env.MAILAUSAUR_SERVER_ID,
      {
        sentTo: testData.emailSoloRecruiter,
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
      "An error occured when trying to verify solo Recruiter email:",
      error
    );
    throw error;
  }
});

When(
  "I enter my credentiels as Solo Recruteur on loginPage {string} and {string} after account verification",
  async function (email: string, password: string) {
    await pageFixture.page.goto(process.env.BASEURL);
    pageFixture.logger.info(
      "iso prod environment is accessible after account verification"
    );
    if (
      email === "emailSoloRecruiter" &&
      password === "passwordSoloRecruiter"
    ) {
      email = testData.emailSoloRecruiter;
      password = testData.passwordSoloRecruiter;
    }
    await playwrightWrapper.waitAndFill(elements.emailSignInLocator, email);
    pageFixture.logger.info(
      "email solo Recruiter is entered after verification"
    );
    await playwrightWrapper.waitAndFill(elements.passwordInLocator, password);
    pageFixture.logger.info(
      "password solo Recruiter is entered after verification"
    );
  }
);

When("I click on Sign In button as Solo Recruteur", async function () {
  await playwrightWrapper.waitAndClick(elements.signInButtonLocator);
  pageFixture.logger.info("Sign In button for solo Recruiter is clicked");
});

When("I pick a Solo role by clicking on Solo button", async function () {
  await assertion.assertButtonWithTextExists("Solo");
  await playwrightWrapper.waitAndClick(elements.soloRoleButton);
});

When("I click on Recruiter button", async function () {
  await assertion.assertButtonWithTextExists("Recruiter");
  await playwrightWrapper.waitAndClick(elements.recruiterRole);
});

Then(
  "I verify that i'am successfully registred as Solo Recruteur",
  async function () {
    await assertion.assertElementContainsText(
      elements.alertSuccessRegistration,
      "Thank you for registering on our Application!"
    );
  }
);

Then(
  "I click on Logout button and redirect to validate solo recruiter account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.logoutLinkLocator);
  }
);

Then(
  "I sign in using administrator credentiels {string} and {string} to validate Solo Recruiter Account",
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
  "I click on submenu Admin Dashboard in order to validate solo recruiter account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.profileDropdownLocator);
    pageFixture.logger.info("Profile icon clicked");
    await playwrightWrapper.waitAndClick(elements.dashboardAdminSubmenu);
    pageFixture.logger.info("Submenu Admin Dashboard selected");
  }
);

Then(
  "I click on Pending users in order to validate Solo Recruteur account",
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
//       testData.emailSoloRecruiter
//     );
//   }
// );

// Then(
//   "I verify that Solo Recruteur account with a specefic email is displayed",
//   async function () {

//     await assertion.assertElementContainsText(
//       elements.emailAccountVerifiedLocator,
//       "gharouelfama@a89dmdo2.mailosaur.net"
//     );

//     pageFixture.logger.info("Assertion existence email text in pending users");
//   }
// );

Then(
  "I click on add icone to validate solo recruiter account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.iconValidationRecruiter);
    pageFixture.logger.info("Icon validation is clicked");
  }
);

Then(
  "I choose an offer for example solo starter",
  async function () {
    await playwrightWrapper.waitAndClick(elements.subscribeNowSoloStarterButtonLocator);
    pageFixture.logger.info("offer choosen! ")
  }
);

Then(
  "I fill subscription price",
  async function () {
    await playwrightWrapper.waitAndFill(
      elements.subscriptionPriceInputLocator,
      "2"
    );
    pageFixture.logger.info("subscription price filled!");
  }
);

Then(
  "I click on submit subscription",
  async function () {
    await playwrightWrapper.waitAndClick(elements.submitSubscriptionButtonLocator);
    pageFixture.logger.info("submit subscription filled!");
  }
);

Then(
  "I Verify that an alert {string} is displayed after validating solo recuiter account",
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



/************************************************************************Entreprise*********** */

When(
  "I enter these informations {string} , {string} , {string} and {string} as Entreprise",
  async function (
    firstnameEntreprise: string,
    lastnameEntreprise: string,
    emailEntreprise: string,
    passwordEntreprise: string
  ) {
    if (
      firstnameEntreprise === "firstnameEntreprise" &&
      lastnameEntreprise === "lastnameEntreprise" &&
      emailEntreprise === "emailEntreprise" &&
      passwordEntreprise === "passwordEntreprise"
    ) {
      firstnameEntreprise = testData.firstnameEntreprise;
      lastnameEntreprise = testData.lastnameEntreprise;
      emailEntreprise = testData.emailEntreprise;
      passwordEntreprise = testData.passwordEntreprise;
    }
    await playwrightWrapper.waitAndFill(elements.firstnameLocator, firstnameEntreprise);
    pageFixture.logger.info("firstname Company admin is entered");
    await playwrightWrapper.waitAndFill(elements.lastnameLocator, lastnameEntreprise);
    pageFixture.logger.info("lastname Company admin is entered");
    await playwrightWrapper.waitAndFill(elements.emailSignUpLocator, emailEntreprise);
    pageFixture.logger.info("email Company admin is entered");
    await playwrightWrapper.waitAndFill(elements.passwordUpLocator, passwordEntreprise);
    pageFixture.logger.info("password Company admin is entered");
  }
);

When("I click on Sign me up button as Entreprise", async function () {
  await playwrightWrapper.waitAndClick(elements.submitSuscriptionLocator);
  pageFixture.logger.info(
    "Submit button for subscription Company admin is clicked"
  );
}
);

When("I verify my account as Entreprise", async function () {
  try {
    // Initialize the Mailosaur client
    const mailosaurClient = new mailosaur(process.env.MAILAUSAUR_API_KEY);

    // Wait for the email to arrive
    const email = await mailosaurClient.messages.get(
      process.env.MAILAUSAUR_SERVER_ID,
      {
        sentTo: testData.emailEntreprise,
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
      "An error occured when trying to verify Company admin email:",
      error
    );
    throw error;
  }
}
);

When(
  "I enter my credentiels as Entreprise on loginPage {string} and {string} after account verification",
  async function (email: string, password: string) {
    await pageFixture.page.goto(process.env.BASEURL);
    pageFixture.logger.info(
      "iso prod environment is accessible after account verification"
    );
    if (
      email === "emailEntreprise" &&
      password === "passwordEntreprise"
    ) {
      email = testData.emailEntreprise;
      password = testData.passwordEntreprise;
    }
    await playwrightWrapper.waitAndFill(elements.emailSignInLocator, email);
    pageFixture.logger.info(
      "email Company admin is entered after verification"
    );
    await playwrightWrapper.waitAndFill(elements.passwordInLocator, password);
    pageFixture.logger.info(
      "password Company admin is entered after verification"
    );
  }
);

When("I click on Sign In button as Entreprise", async function () {
  await playwrightWrapper.waitAndClick(elements.signInButtonLocator);
  pageFixture.logger.info("Sign In button for solo Recruiter is clicked");
});

When("I click on Company button",
  async function () {
    await playwrightWrapper.waitAndClick(elements.companyRoleButtonLocator);
    pageFixture.logger.info("company button clicked!");
  }
);

When("I fulfill company informations",
  async function () {
    await playwrightWrapper.waitAndFill(
      elements.companyNameInputLocator,
      testData.firstnameEntreprise
    );
    await playwrightWrapper.waitAndFill(
      elements.companyNumberOfUsersLocator,
      "5"
    );
    pageFixture.logger.info("company informations filled!");
  }
);

When("I click on Submit button",
  async function () {
    await playwrightWrapper.waitAndClick(elements.submitCompanyButtonLocator);
    pageFixture.logger.info("Submit company creation clicked!");
  });

Then(
  "I verify that i'am successfully registred as Entreprise",
  async function () {
    await assertion.assertElementContainsText(
      elements.alertSuccessRegistration,
      "Thank you for registering on our Application!"
    );
  }
);

Then(
  "I click on Logout button and redirect to validate entreprise",
  async function () {
    await playwrightWrapper.waitAndClick(elements.logoutLinkLocator);
  }
);

Then(
  "I sign in using administrator credentiels {string} and {string} to validate Company Account",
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
  "I click on submenu Admin Dashboard in order to validate entreprise account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.profileDropdownLocator);
    pageFixture.logger.info("Profile icon clicked");
    await playwrightWrapper.waitAndClick(elements.dashboardAdminSubmenu);
    pageFixture.logger.info("Submenu Admin Dashboard selected");
  }
);

Then(
  "click on Pending users in order to validate Entreprise account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.pendingUsersSubmenu);
    pageFixture.logger.info("Searching for pending users ...");
    await new Promise((resolve) => setTimeout(resolve, 2000));

  }
);

Then(
  "I click on add icone to validate entreprise account",
  async function () {
    await playwrightWrapper.waitAndClick(elements.iconValidationEntreprise);
    pageFixture.logger.info("Icon validation is clicked");
  }
);

Then(
  "I choose an offer for example solo starter as Entreprise",
  async function () {
    await playwrightWrapper.waitAndClick(elements.subscribeNowSoloStarterButtonLocator);
    pageFixture.logger.info("offer choosen! ")
  }
);

Then(
  "I fill subscription price as Entreprise",
  async function () {
    await playwrightWrapper.waitAndFill(
      elements.subscriptionPriceInputLocator,
      "2"
    );
    pageFixture.logger.info("subscription price filled!");
  }
);

Then(
  "I click on submit subscription as Entreprise",
  async function () {
    await playwrightWrapper.waitAndClick(elements.submitSubscriptionButtonLocator);
    pageFixture.logger.info("submit subscription filled!");
  }
);

Then(
  "I Verify that an alert {string} is displayed after validating entreprise account",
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
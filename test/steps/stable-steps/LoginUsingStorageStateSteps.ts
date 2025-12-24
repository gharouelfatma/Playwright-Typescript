
import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { pageFixture } from "../../../hooks/pageFixture";
import LoginPage from "../../../pages/pageObject/LoginPage";
import LogoutSection from "../../../pages/pageObject/LogoutSection";
import HomePage from "../../../pages/pageObject/HomePage";

let loginPage: LoginPage;
let homePage:HomePage;
let logOutSection: LogoutSection;

Given('I navigate to Hirecue application loginPage using Storage State', async function () {
    loginPage = new LoginPage(pageFixture.page);
    homePage = new HomePage(pageFixture.page);
    logOutSection = new LogoutSection(pageFixture.page);
    await loginPage.navigateToHirecue();
    pageFixture.logger.info("Hirecue application is opened !!");
  });

  Then('I verify that Role captured from json file is Displayed in HomePage', async function () {
    await homePage.verifyRoleDisplayedHomePage();
  pageFixture.logger.info(
    "Recruiter Or Company admin Or Super Admin exists in HomePage"
  );
  await new Promise((resolve) => setTimeout(resolve, 3000));
  });

  Then('I click on Logout', async function () {
    await logOutSection.logout();
  pageFixture.logger.info("Good bye");
  });

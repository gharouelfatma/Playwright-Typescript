import { Page } from "playwright/test";
import { HomePageLocators } from "../pageLocators/HomePageLocators";
import BaseClass from "./BaseClass";
import CreateNewCategoryPage from "./psychotechnicalTest/CreateNewCategoryPage";
import { CreateNewCategoryPageLocators } from "../pageLocators/psychotechnicalTest/CreateNewCategoryPageLocators";

export default class HomePage extends BaseClass {

  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async verifyRoleDisplayedHomePage() {
    await this.page.waitForSelector(HomePageLocators.dashboardRoleTextLocator);
    await this.assertions.assertElementContainsMultipleTexts(
      HomePageLocators.dashboardRoleTextLocator,
      "Recruiter",
      "Company admin",
      "Super Admin",
      "Candidat"
    );
  }
  async verifyUserLoggedIn(){
    await this.page.waitForSelector(HomePageLocators.totalUsersCardLocator);
  }
  async clickAcceptCookies(){
    await this.playwrightWrapper.waitAndClick(HomePageLocators.acceptCookiesButtonLocator);
  }
  async clickJobsMenu() {
    await this.playwrightWrapper.waitAndClick(HomePageLocators.jobsMenuLocator);
  }
  async clickCandidateJobMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.candidateJobMenu
    );
  }
  async ClickOnPreselectedJobOpportunitiesSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.preselectedJobOpputunitiesMenuLocator
    );
  }
  async clickJobProfileSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.jobProfileSubmenuLocator
    );
  }
  async clickJobRoleSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.jobRoleSubmenuLocator
    );
  }
  async clickOnPersonalityMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.personalityMenuLocator
    );
  }
  async clickOnPersonalitySubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.personalitySubmenuLocator
    );
  }
  async clickOnPersonalityTestResultSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.personalityTestResultSubmenuLocator
    );
  }

  async clickOnPsychotechnicalTestMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.psychotechnicalTestMenuLocator
    );
  }
  async clickOnListOfCategoriesSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.listOfCategoriesSubmenuLocator
    );
  }
  async clickOnLibraryPsychotechnicalSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewCategoryPageLocators.libraryPsychotechnicalQuestionsLocator
    );
  }

  async clickOnListOfPsychotechnicalTestSubmenuLocator() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.listOfPsychotechnicalTestSubmenuLocator
    );
  }
  async clickOnTestLibraryMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.testLibraryMenuLocator
    );
  }
  async clickOnListOfCodingTestsSubMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.listOfCodingTestsSubmenuLocator
    );
  }
  async clickOnListOfTopicsSubMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.listOfTopicsSubmenuLocator
    );
  }

  async clickOnMcqTechnicalTestSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.mcqTechnicalTestSubmenuLocator
    );
  }
  async clickOnListOfSkillsSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.listOfSkillsSubmenuLocator
    );
  }
  async clickOnLibraryOfTechnicalQuestionsMcqSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.libraryOfTechnicalQuestionsMcqLocator
    );
  }
  async clickOnListOfTechnicalMcqTestsSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.listOfTechnicalMcqTestsLocator
    );
  }
  async clickOnListOfTechnicalTestsSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.listofTechnicalTestSubmenuLocator
    );
  }

  async ClickOnAssignmentMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.assignementMenuLocator
    );
  }

  async ClickOnAssignmentListSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.assignmentListSubmenuLocator
    );
  }

  async returnToHomePage() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.homePageBrandLocator
    );
  }

  async ClickOnSendTestSubmenu() {

    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.sendJobTestSubmenuLocator
    );
  }
  async ClickOnCandidatesMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.candidatesMenuLocator
    );
  }
  async ClickOnSendUsYourCvSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.sendUsYourCvSubmenuLocator
    );
  }
  async ClickOnCvsDataExtractionSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.cvsDataExtractionSubmenuLocator
    );
  }
  async ClickOnListOfJobsSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.listOfJobsSubmenuLocator
    );
  }

  async ClickOnCandidatesListOfJobsSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.candidatelistOfJobsSubmenuLocator
    );
  }

  async ClickOnDashboardMenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.dashboardMenuLocator
    );
  }
  async ClickOnCandidatesListSubmenu() {
    await this.playwrightWrapper.waitAndClick(
      HomePageLocators.candidatesListSubmenuLocator
    );
  }
}

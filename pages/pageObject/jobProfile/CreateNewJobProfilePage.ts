import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { CreateNewJobProfilePageData } from "../../pageData/jobProfile/CreateNewJobProfilePageData";
import { CreateNewTechnicalTestPageData } from "../../pageData/technicalTest/CreateNewTechnicalTestPageData";
import { CreateNewJobProfilePageLocators } from "../../pageLocators/jobProfile/CreateNewJobProfilePageLocators";
import BaseClass from "../BaseClass";
import { createNewAssignmentPageData } from "../../pageData/assignment/createNewAssignmentPageData";

export default class CreateNewJobProfilePage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async fillJobProfileTitle() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewJobProfilePageLocators.jobProfileTitleLocator,
      CreateNewJobProfilePageData.jobProfileTitle
    );

  }
  async fillJobProfileDescription() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewJobProfilePageLocators.jobProfileDescriptionLocator,
      CreateNewJobProfilePageData.jobProfileDescription
    );
  }

  async addQualifications(qualification: string) {
    await this.playwrightWrapper.waitAndFill(
      CreateNewJobProfilePageLocators.addQualificationsTextBoxLocator,
      qualification
    );
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.addQualificationsButtonLocator);
  }

  async selectRequiredQualifications(qual1: string, qual2: string, qual3: string) {
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.requiredQualificationsLocator);
    await pageFixture.page
      .getByRole("option", { name: qual1, exact: true })
      .click();
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.requiredQualificationsLocator);
    await pageFixture.page
      .getByRole("option", { name: qual2, exact: true })
      .click();
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.requiredQualificationsLocator);
    await pageFixture.page
      .getByRole("option", { name: qual3, exact: true })
      .click();
  }
  async selectLanguage(englishLanguage: string, frenchLanguage: string) {
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.profileLanguageLocator);
    await pageFixture.page.getByRole("option", { name: englishLanguage }).click();
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.profileLanguageLocator);
    await pageFixture.page.getByRole("option", { name: frenchLanguage }).click();
  }

  async selectAssessment() {
    // technical test drop down
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.profileAssessmentLocator);
    const AssessmentOption = await pageFixture.page.evaluate((x) => {
      return `${x}`;
    }, CreateNewTechnicalTestPageData.technicalTestNameData);
    await pageFixture.page
      .getByRole("option", { name: AssessmentOption })
      .click();
  }

  async selectAssignment() {
    // Assignment dropdown 
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.profileAssignmentLocator);
    const AssignmentOption = await pageFixture.page.evaluate((x) => {
      return `${x}`;
    }, createNewAssignmentPageData.assignmentNameData);
    await pageFixture.page
      .getByRole("option", { name: AssignmentOption })
      .click();

  }


  async selectPsychotechnicalTest() {
    // psychotechnical test drop down
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.profilePsychotechnicalTestLocator);
    const psychoTechnicalTestOption = await pageFixture.page.evaluate((x) => {
      return `${x}`;
    }, CreateNewJobProfilePageData.psychotechnicalTestData);
    await pageFixture.page
      .getByRole("option", { name: psychoTechnicalTestOption })
      .click();
  }

  async selectPersonalityTest() {
    // personality test drop down
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.profilePersonalityTestLocator);

    const personalityTestOption = await pageFixture.page.evaluate((x) => {
      return `${x}`;
    }, CreateNewJobProfilePageData.personalityTestData);
    await pageFixture.page
      .getByRole("option", { name: personalityTestOption })
      .click();
  }
  async clickApplyNowButton() {
    await this.playwrightWrapper.waitAndClick(CreateNewJobProfilePageLocators.profileCreateNowLocator);
  }
}

import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { CreateNewTechnicalTestPageData } from "../../pageData/technicalTest/CreateNewTechnicalTestPageData";
import { CreateNewTechnicalTestPageLocators } from "../../pageLocators/technicalTest/CreateNewTechnicalTestPageLocators";
import BaseClass from "../BaseClass";

export default class CreateNewTechnicalTestPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }

  async fillTechnicalTestName() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewTechnicalTestPageLocators.technicalTestNameLocator,
      CreateNewTechnicalTestPageData.technicalTestNameData
    );
  }

  async fillTechnicalTestDescription() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewTechnicalTestPageLocators.technicalTestDescriptionLocator,
      CreateNewTechnicalTestPageData.technicalTestDescriptionData
    );
  }
  async selectTechnicalTestType() {
    await this.playwrightWrapper.selectDropDownOption(
      CreateNewTechnicalTestPageLocators.technicalTestTypeDropDownLocator,
      CreateNewTechnicalTestPageData.technicalTestTypeDropDownData
    );
  }
  async selectTechnicalTestLevel() {
    await this.playwrightWrapper.selectDropDownOption(
      CreateNewTechnicalTestPageLocators.technicalTestLevelDropDownLocator,
      CreateNewTechnicalTestPageData.technicalTestLevelDropDownData
    );
  }
  async selectTechnicalTestCoding() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewTechnicalTestPageLocators.technicalTestCodingDropDownLocator
    );
    const technicalTestCodingOption = await pageFixture.page.evaluate((x) => {
      return `${x}`;
    }, CreateNewTechnicalTestPageData.technicalTestCodingDropDownData);
    await pageFixture.page
      .getByRole("option", { name: technicalTestCodingOption })
      .click();
  }

  async fillCodingCoeficient() {
    await this.playwrightWrapper.waitAndFillNumberType(
      CreateNewTechnicalTestPageLocators.technicalTestCodingCoeficientLocator,
      CreateNewTechnicalTestPageData.technicalTestCodingCoeficientData
    );
  }
  async selectTechnicalTestMcq() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewTechnicalTestPageLocators.technicalTestMcqDropDownLocator
    );
    const technicalTestMcqOption = await pageFixture.page.evaluate((x) => {
      return `${x}`;
    }, CreateNewTechnicalTestPageData.technicalTestMcqDropDownData);
    await pageFixture.page
      .getByRole("option", { name: technicalTestMcqOption })
      .click();
  }
  async fillMcqCoeficient() {
    await this.playwrightWrapper.waitAndFillNumberType(
      CreateNewTechnicalTestPageLocators.technicalTestMcqCoeficientLocator,
      CreateNewTechnicalTestPageData.technicalTestMcqCoeficientData
    );
  }
  async clickOnCreateTechnicalTestButton() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewTechnicalTestPageLocators.createNewTechnicalTestButtonLocator
    );
  }
  async validateTechnicalPopupSubmission() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewTechnicalTestPageLocators.validateTechnicalPopupSubmissionLocator
    )
  }
}

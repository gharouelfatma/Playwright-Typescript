import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { CreateNewCategoryPageData } from "../../pageData/psychotechnicalTest/CreateNewCategoryPageData";
import { CreateNewPsychotechnicalTestPageData } from "../../pageData/psychotechnicalTest/CreateNewPsychotechnicalTestPageData";
import { CreateNewPsychotechnicalTestPageLocators } from "../../pageLocators/psychotechnicalTest/CreateNewPsychotechnicalTestPageLocators";
import BaseClass from "../BaseClass";

export default class CreateNewPsychotechnicalTestPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async fillPsychotechnicalTestName() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewPsychotechnicalTestPageLocators.psychotechnicalTestNameLocator,
      CreateNewPsychotechnicalTestPageData.psychotechnicalTestNameData
    );
  }

  async fillPsychotechnicalTestDescription() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewPsychotechnicalTestPageLocators.psychotechnicalTestDescriptionLocator,
      CreateNewPsychotechnicalTestPageData.psychotechnicalTestDescriptionData
    );
  }

  async fillNumberOfQuestionsPerCategory() {
    await this.playwrightWrapper.waitAndFillNumberType(
      CreateNewPsychotechnicalTestPageLocators.numberOfQuestionsPerCategoryLocator,
      CreateNewPsychotechnicalTestPageData.numberOfquestionsPerCategoryData
    );
  }

  async filltimePerQuestion() {
    await this.playwrightWrapper.waitAndFillNumberType(
      CreateNewPsychotechnicalTestPageLocators.timePerQuestionLocator,
      CreateNewPsychotechnicalTestPageData.timePerQuestionData
    );
  }
  async selectCategory() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewPsychotechnicalTestPageLocators.dropDownCategoriesLocator
    );
    const psychoTechnicalTestOption = await pageFixture.page.evaluate((x) => {
      return `${x}`;
    }, CreateNewCategoryPageData.categoryNameData);
    await pageFixture.page
      .getByRole("option", { name: psychoTechnicalTestOption })
      .click();
  }

  async submitPsychotechnicalTest() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewPsychotechnicalTestPageLocators.submitPsychotechnicalTestLocator
    )
  }
  async validatePsychotechnicalTestPopupSubmission() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewPsychotechnicalTestPageLocators.validatePsychotechnicalPopupSubmissionLocator
    )
  }


}

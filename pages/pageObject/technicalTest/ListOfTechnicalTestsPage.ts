import { Page } from "playwright/test";
import { ListOfTechnicalTestsPageData } from "../../pageData/technicalTest/ListOfTechnicalTestsPageData";
import { ListOfTechnicalTestsPageLocators } from "../../pageLocators/technicalTest/ListOfTechnicalTestsPageLocators";
import BaseClass from "../BaseClass";

export default class ListOfTechnicalTestsPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }

  async clickOnCodingMenu() {
    await this.playwrightWrapper.waitAndClick(
        ListOfTechnicalTestsPageLocators.codingMenuLocator
    );
  }
  async clickOnMcqMenu() {
    await this.playwrightWrapper.waitAndClick(
        ListOfTechnicalTestsPageLocators.mcqMenuLocator
    );
  }
  async clickOnMcqAndCodingMenu() {
    await this.playwrightWrapper.waitAndClick(
        ListOfTechnicalTestsPageLocators.mcqAndCodingMenuLocator
    );
  }

  async clickOnNewTechnicalTestButton() {
    await this.playwrightWrapper.waitAndClick(
        ListOfTechnicalTestsPageLocators.newTechnicalTestLocator
    );
  }

  async verifyExistenceTechnicalTestInList(technicalTestName: string) {
    await this.assertions.assertTextExistence(technicalTestName);
  }
}

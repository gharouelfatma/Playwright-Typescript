import { Page } from "playwright/test";
import { ListOfTechnicalMcqTestsPageLocators } from "../../pageLocators/technicalTest/ListOfTechnicalMcqTestsPageLocators";
import BaseClass from "../BaseClass";

export default class ListOfTechnicalMcqTestsPage extends BaseClass {
   // Call the constructor of the BaseClass
   constructor(page: Page) {
    super(page); 
  }
  async clickOnNewTechnicalMcqButton() {
    await this.playwrightWrapper.waitAndClick(
      ListOfTechnicalMcqTestsPageLocators.newTechnicalMcqButtonLocator
    );
  }

  async verifyExistenceTechnicalMcqTestCreated(text: string) {
    await this.assertions.assertTextExistence(text);
  }
}


import { Page } from "playwright/test";
import { CreateNewPsychotechnicalTestPageData } from "../../pageData/psychotechnicalTest/CreateNewPsychotechnicalTestPageData";
import { PsychotechnicalTestListPageLocators } from "../../pageLocators/psychotechnicalTest/PsychotechnicalTestListPageLocators";
import BaseClass from "../BaseClass";

export default class PsychotechnicalTestListPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async clickOnNewPsychotechnicalTestButton() {
    await this.playwrightWrapper.waitAndClick(
      PsychotechnicalTestListPageLocators.NewPsychotechnicalTestButtonLocator
    );
  }

  async verifyExistencePsychotechnicalTestInList(psychotechnicalTestTitle: string) {
    await this.assertions.assertTextExistence(psychotechnicalTestTitle);
  }
  async searchPsychotechnicalTestByName() {
    await this.playwrightWrapper.waitAndFill(
      PsychotechnicalTestListPageLocators.searchPsychotechnicalTest,
      CreateNewPsychotechnicalTestPageData.psychotechnicalTestNameData
    )
  }
}

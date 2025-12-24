import { Page } from "playwright/test";
import { ListCategoriesPageLocators } from "../../pageLocators/psychotechnicalTest/ListCategoriesPageLocators";
import BaseClass from "../BaseClass";

export default class ListCategoriesPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async clickOnNewCategoryButton() {
    await this.playwrightWrapper.waitAndClick(
      ListCategoriesPageLocators.newCategoryButtonLocator
    );
  }

  async verifyExistenceCategoryInList(categorieTitle: string) {
    await this.assertions.assertTextExistence(categorieTitle);
  }
}

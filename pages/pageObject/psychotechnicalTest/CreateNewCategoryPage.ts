import { Page } from "playwright/test";
import { CreateNewCategoryPageData } from "../../pageData/psychotechnicalTest/CreateNewCategoryPageData";
import { CreateNewCategoryPageLocators } from "../../pageLocators/psychotechnicalTest/CreateNewCategoryPageLocators";

import BaseClass from "../BaseClass";

export default class CreateNewCategoryPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async fillCategoryName() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewCategoryPageLocators.categoryNameLocator,
      CreateNewCategoryPageData.categoryNameData
    );
  }
  async fillCategoryDescription() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewCategoryPageLocators.categoryDescriptionLocator,
      CreateNewCategoryPageData.categoryDescriptionData
    );
  }

  async clickOnCreateCategoryButton() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewCategoryPageLocators.createCategoryButton
    );
  }
}

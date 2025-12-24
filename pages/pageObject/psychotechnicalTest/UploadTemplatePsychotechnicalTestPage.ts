
import * as path from "path";
import { Page } from "playwright/test";
import { CreateNewCategoryPageData } from "../../pageData/psychotechnicalTest/CreateNewCategoryPageData";
import { UploadTemplatePsychotechnicalTestPageData } from "../../pageData/psychotechnicalTest/UploadTemplatePsychotechnicalTestPageData";
import { UploadTemplatePsychotechnicalTestPageLocators } from "../../pageLocators/psychotechnicalTest/UploadTemplatePsychotechnicalTestPageLocators";
import BaseClass from "../BaseClass";

export default class UploadTemplatePsychotechnicalTestPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }

  async clickOnDownloadPsychotechnicalTemplateButton() {
    await this.playwrightWrapper.waitAndClick(
      UploadTemplatePsychotechnicalTestPageLocators.psychotechnicalTemplateDownloadButton
    );
  }

  async choosePsychotechnicalTemplateFile() {
    const lastValue = await this.playwrightWrapper.getLastValueInColumnA(path.join(
      __dirname,
      "..",
      "..",
      "..",
      "files",
      "testFiles",
      UploadTemplatePsychotechnicalTestPageData.psychotechnicalTemplateName));

    const updates = [
      {
        key: `${lastValue}`,
        newValue: CreateNewCategoryPageData.categoryNameData
      },

    ];
    await this.playwrightWrapper.uploadCustomizedFile(
      UploadTemplatePsychotechnicalTestPageLocators.psychotechnicalTemplateFileButtonLocator,
      UploadTemplatePsychotechnicalTestPageData.psychotechnicalTemplateName,
      updates
    );
  }

  async clickOnImportPsychotechnicalQuestionsButton() {
    await this.playwrightWrapper.waitAndClick(
      UploadTemplatePsychotechnicalTestPageLocators.psychotechnicalTemplateQuestionsButtonLocator
    );
  }
  async validatePopupPsychotechnicalTemplate() {
    await this.playwrightWrapper.waitAndClick(
      UploadTemplatePsychotechnicalTestPageLocators.popupPsychotechnicalTemplateLocator
    );
  }
}

import { UploadTemplatePersonalityTestPageLocators } from "../../pageLocators/personalityTest/UploadTemplatePersonalityTestPageLocators";
import { pageFixture } from "../../../hooks/pageFixture";
import BaseClass from "../BaseClass";
import { expect, Page } from "playwright/test";
import { CreateNewPersonalityTestPageData } from "../../pageData/personalityTest/CreateNewPersonalityTestPageData";

export default class UploadTemplatePersonalityTestPage extends BaseClass {
   // Call the constructor of the BaseClass
   constructor(page: Page) {
    super(page); 
  }

  async waitEventPopupDownloadPromise() {
    const popupPromise = pageFixture.page.waitForEvent("popup");
    const downloadPromise = pageFixture.page.waitForEvent("download");

    await pageFixture.page
      .getByRole("button", { name: "Click to download the template" })
      .click();
    const popup = await popupPromise;
    const download = await downloadPromise;
    await expect(
      pageFixture.page.getByRole("button", { name: "Close" })
    ).toBeVisible();
    await pageFixture.page.getByRole("button", { name: "Close" }).click();
  }

  async uploadPersonalityTestTemplate() {
    await this.playwrightWrapper.uploadFile(
      UploadTemplatePersonalityTestPageLocators.uploadTemplatePersonalityTestLocator,
      CreateNewPersonalityTestPageData.templatePersonalityTestFileName
    );
    await this.playwrightWrapper.waitAndClick(
      UploadTemplatePersonalityTestPageLocators.uploadFilePersonalityTestLocator
    );
  }
}

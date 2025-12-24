import { JobProfileListPageLocators } from "../../pageLocators/jobProfile/JobProfileListPageLocators";
import { pageFixture } from "../../../hooks/pageFixture";
import { JobProfileListPageData } from "../../pageData/jobProfile/JobProfileListPageData";
import BaseClass from "../BaseClass";
import { Page } from "playwright/test";

export default class JobProfileListPage extends BaseClass {
  
   // Call the constructor of the BaseClass
   constructor(page: Page) {
    super(page); 
  }
  async clickAddProfileButton() {
    await this.playwrightWrapper.waitAndClick(JobProfileListPageLocators.addProfileButtonLocator);
    await pageFixture.page.waitForLoadState();
  }
  async validatePopupMessage_Update(updateAlertMessage: string) {
    const updateAlertjobProfileMessage =
    JobProfileListPageData.alertJobProfileMessage_Updated;
    if (updateAlertjobProfileMessage === updateAlertMessage) {
      await this.assertions.assertElementContainsText(
        JobProfileListPageLocators.alertJobProfileLocator,
        updateAlertjobProfileMessage
      );
    }
    await this.playwrightWrapper.waitAndClick(JobProfileListPageLocators.okButtonValidationLocator);
  }
  async verifyJobProfileInList() {
    await this.playwrightWrapper.waitAndFill(
      JobProfileListPageLocators.searchjobProfileByTitleLocator,
      JobProfileListPageData.jobProfileTitle
    );
    await new Promise((resolve) => setTimeout(resolve, 2000));
    await this.assertions.assertTextExistence(JobProfileListPageData.jobProfileTitle);
  }
}

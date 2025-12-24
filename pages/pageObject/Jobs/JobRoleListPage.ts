import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { JobRoleListPageData } from "../../pageData/Jobs/JobRoleListPageData";
import { JobRoleListPageLocators } from "../../pageLocators/Jobs/JobRoleListPageLocators";
import BaseClass from "../BaseClass";

export default class JobRoleListPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async clickAddNewJobRoleButton() {
    await this.playwrightWrapper.waitAndClick(JobRoleListPageLocators.addNewJobRoleButtonLocator);
    await pageFixture.page.waitForLoadState();
  }

  async validatePopupJobRole_Created(createAlertMessage: string) {
    const alertjobRoleMessage =
      JobRoleListPageData.alertJobRoleCreation;
    if (alertjobRoleMessage === createAlertMessage) {
      await this.assertions.assertElementContainsText(
        JobRoleListPageLocators.alertJobRoleCreated,
        alertjobRoleMessage
      );
    }
    await this.playwrightWrapper.waitAndClick(JobRoleListPageLocators.okButtonValidationLocator);
  }

  async jobRoleExistence(jobRoleTitle: string) {
    await this.assertions.assertTextExistence(jobRoleTitle);
  }
  async verifyJobRoleInList() {
    await this.playwrightWrapper.waitAndFill(
      JobRoleListPageLocators.searchjobRoleByTitleLocator,
      JobRoleListPageData.jobRoleTitle
    );
    await new Promise((resolve) => setTimeout(resolve, 2000));
    await this.assertions.assertTextExistence(JobRoleListPageData.jobRoleTitle);
  }
}

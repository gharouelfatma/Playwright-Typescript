import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { CreateNewPersonalityTestPageData } from "../../pageData/personalityTest/CreateNewPersonalityTestPageData";
import { PersonalityTestListPageData } from "../../pageData/personalityTest/PersonalityTestListPageData";
import { PersonalityTestListPageLocators } from "../../pageLocators/personalityTest/PersonalityTestListPageLocators";
import BaseClass from "../BaseClass";

export default class PersonalityTestListPage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async clickAddNewPersonalityTestButton() {
    await this.playwrightWrapper.waitAndClick(PersonalityTestListPageLocators.AddNewPersonalityTestButtonLocator);
    await pageFixture.page.waitForLoadState();
  }
  /*
  async validatePopupPersonalityTest_Created(createAlertMessage: string) {
    const alertjobRoleMessage =
      testData.alertJobRoleCreation;
    if (alertjobRoleMessage === createAlertMessage) {
      await this.assertions.assertElementContainsText(
        PersonalityTestListPageLocators.alertPersonalityTestCreated,
        alertjobRoleMessage
      );
    }
    await this.playwrightWrapper.waitAndClick(elements.okButtonValidationLocator);
  }
 */

  async verifyPersonalityTestInList(personalityTestTitle: string) {
    await this.playwrightWrapper.waitAndFill(
      PersonalityTestListPageLocators.searchPersonalityTestTitleLocator,
      CreateNewPersonalityTestPageData.personalityTestTitleData
    );
    await new Promise((resolve) => setTimeout(resolve, 10000));
    await this.assertions.assertTextExistence(personalityTestTitle);

  }
  async verifyPersonalityTestNotInList(personalityTestTitleData: string) {

    await this.playwrightWrapper.waitAndFill(
      PersonalityTestListPageLocators.searchPersonalityTestTitleLocator,
      PersonalityTestListPageData.personalityTestTitleData
    );

    await new Promise((resolve) => setTimeout(resolve, 10000));
    await this.assertions.assertTextNonExistence(personalityTestTitleData);

  }


  async clickOnViewPersonalityTestDetailsButton() {
    await this.playwrightWrapper.waitAndClick(PersonalityTestListPageLocators.viewPersonalityTestDetailsLocator);
  }

  async waitForPersonalityTestListToLoad() {
    // Wait for the test list container to be visible before proceeding
    await this.playwrightWrapper.waitForSelector(PersonalityTestListPageLocators.personalityTestListLocator);
  }

  async clickOnEditButtonForPersonalityTest() {
    await this.playwrightWrapper.waitAndClick(PersonalityTestListPageLocators.editPersonalityTestLocator);
  }

  async clickOnDeleteButtonForPersonalityTest() {
    await this.playwrightWrapper.waitAndClick(PersonalityTestListPageLocators.deletePersonalityTestLocator);
  }
  async clickOnTakePersonalityTestButton() {
    await this.playwrightWrapper.waitAndClick(PersonalityTestListPageLocators.takePersonalityTestButtonLocator);
  }


}

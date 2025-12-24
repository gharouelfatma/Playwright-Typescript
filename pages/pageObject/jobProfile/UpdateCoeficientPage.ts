import { UpdateCoeficientPageLocators } from "../../pageLocators/jobProfile/UpdateCoeficientPageLocators";
import { pageFixture } from "../../../hooks/pageFixture";
import { UpdateCoeficientPageData } from "../../pageData/jobProfile/UpdateCoeficientPageData";
import BaseClass from "../BaseClass";
import { Page } from "playwright/test";

export default class UpdateCoeficientPage extends BaseClass {

   // Call the constructor of the BaseClass
   constructor(page: Page) {
    super(page); 
  }
  async validatePopupMessage_Creation(createAlertMessage: string) {
    const createAlertJobProfileMessage =
    UpdateCoeficientPageData.alertJobProfileMessage_Created;
    if (createAlertJobProfileMessage === createAlertMessage) {
      await this.assertions.assertElementContainsText(
        UpdateCoeficientPageLocators.alertJobProfileLocator,
        createAlertJobProfileMessage
      );
      
    }
    await this.playwrightWrapper.waitAndClick(UpdateCoeficientPageLocators.okButtonValidationLocator);
    
  }

  async clickOnSubmitButton() {
    await this.playwrightWrapper.waitAndClick(UpdateCoeficientPageLocators.submitButtonLocator);

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

import { CreateNewPersonalityTestPageLocators } from "../../pageLocators/personalityTest/CreateNewPersonalityTestPageLocators";
import { CreateNewPersonalityTestPageData } from "../../pageData/personalityTest/CreateNewPersonalityTestPageData";
import BaseClass from "../BaseClass";
import { Page } from "playwright/test";

export default class CreateNewPersonalityTestPage extends BaseClass {
   // Call the constructor of the BaseClass
   constructor(page: Page) {
    super(page); 
  }
  async fillPersonalityTestTitle() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewPersonalityTestPageLocators.personalityTestTitleLocator,
      CreateNewPersonalityTestPageData.personalityTestTitleData
    );
  }

  async fillPersonalityTestDescription() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewPersonalityTestPageLocators.personalityTestDescriptionLocator,
      CreateNewPersonalityTestPageData.personalityTestDescriptionData
    );
  }

  async clickOnSubmitPersonalityTest(){
    await this.playwrightWrapper.waitAndClick(CreateNewPersonalityTestPageLocators.submitPersonalityTestLocator);
  }

  async validatePopupPersonalityTest_Created(createAlertMessage: string) {
    const alertPersonalityTestMessage =
    CreateNewPersonalityTestPageData.alertPersonalityTestCreationData;
    if (alertPersonalityTestMessage === createAlertMessage) {
      await this.assertions.assertElementContainsText(
        CreateNewPersonalityTestPageLocators.alertPersonalityTestLocator,
        alertPersonalityTestMessage
      );
    }
    
  }

  async submitAlertPersonalityTestCreation(){
    await this.playwrightWrapper.waitAndClick(CreateNewPersonalityTestPageLocators.submitAlertButtonLocator);
  }

  
}

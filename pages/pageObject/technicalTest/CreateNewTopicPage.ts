
import { Page } from "playwright/test";
import { CreateNewTopicPageData } from "../../pageData/technicalTest/CreateNewTopicPageData";
import { CreateNewTopicPageLocators } from "../../pageLocators/technicalTest/CreateNewTopicPageLocators";

import BaseClass from "../BaseClass";

export default class CreateNewTopicPage extends BaseClass {
   // Call the constructor of the BaseClass
   constructor(page: Page) {
    super(page); 
  }
    async clickOnNewTopicButton(){
        await this.playwrightWrapper.waitAndClick(
            CreateNewTopicPageLocators.newTopicButtonLocator
        );
    }
  async fillTopicName() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicNameLocator ,
        CreateNewTopicPageData.topicNameData
    );
  }
  async fillTopicDescription() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicDescriptionLocator,
        CreateNewTopicPageData.topicDescriptionData
    );
  }
  async fillTopicFirstInput() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicFirstInputLocator,
        CreateNewTopicPageData.topicFirstInputData
    );
  }

  async fillTopicExpectedFirstInput() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicExpectedFirstInputLocator,
        CreateNewTopicPageData.topicExpectedFirstInputData
    );
  }
  async fillTopicSecondInput() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicSecondInputLocator,
        CreateNewTopicPageData.topicSecondInputData
    );
  }

  async fillTopicExpectedSecondInput() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicExpectedSecondInputLocator,
        CreateNewTopicPageData.topicExpectedSecondInputData
    );
  }
  async fillTopicThirdInput() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicThirdInputLocator,
        CreateNewTopicPageData.topicThirdInputData
    );
  }

  async fillTopicExpectedThirdInput() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicExpectedThirdInputLocator,
        CreateNewTopicPageData.topicExpectedThirdInputData
    );
  }
  async SelectTopicLanguage() {
    const languageSelectLocator = "//label[normalize-space(.)='Language']/following-sibling::select";
    await this.playwrightWrapper.waitAndClick(languageSelectLocator);
    const languageSelect = this.page.locator(languageSelectLocator);
    const optionLocator = languageSelect.locator('option', { hasText: 'Executable' });
    await optionLocator.waitFor({ state: 'attached', timeout: 10000 }); 
    await languageSelect.selectOption({ label: 'Executable' });
    }

  async fillTopicSkeleton() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicSkeletonLocator,
        CreateNewTopicPageData.topicSkeletonData
    );
  }
  async fillTopicCodeExtension() {
    await this.playwrightWrapper.waitAndFill(
        CreateNewTopicPageLocators.topicCodeExtensionLocator,
        CreateNewTopicPageData.topicCodeExtensionData
    );
  }
  async fillTopicTimer() {
    await this.playwrightWrapper.waitAndFillNumberType(
        CreateNewTopicPageLocators.topicTimerLocator,
        CreateNewTopicPageData.topicTimerData
    );
  }
  async assetVisibilityOfInputs(text:string){
    await this.assertions.assertTextExistence(
      text
    );
  }

  async clickOnCreateNewTopicButton() {
    await this.playwrightWrapper.waitAndClick(
        CreateNewTopicPageLocators.createNewTopicButtonLocator
    );
    
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
  }
}

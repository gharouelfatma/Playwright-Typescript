import { Page } from "playwright/test";
import { ListOfTechnicalSkillsPageData } from "../../pageData/technicalTest/ListOfTechnicalSkillsPageData";
import { ListOfTechnicalSkillsPageLocators } from "../../pageLocators/technicalTest/ListOfTechnicalSkillsPageLocators";
import BaseClass from "../BaseClass";
import { UploadTemplateTechnicalTestPageData } from "../../pageData/technicalTest/UploadTemplateTechnicalTestPageData";

export default class ListOfTechnicalSkillsPage extends BaseClass  {
   // Call the constructor of the BaseClass
   constructor(page: Page) {
    super(page); 
  }

  async searchSkillOnPage(){
    await this.playwrightWrapper.waitAndFill(
      ListOfTechnicalSkillsPageLocators.searchSkillLocator,
      UploadTemplateTechnicalTestPageData.technicalSkillData
    );
  }
 
  async verifyExistenceSkillInList(skillTitle: string) {
    await this.assertions.assertTextExistence(skillTitle);
  }
}

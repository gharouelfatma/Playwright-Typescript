

import path from "path";
import { UploadTemplateTechnicalTestPageData } from "../../pageData/technicalTest/UploadTemplateTechnicalTestPageData";
import { UploadTemplateTechnicalTestPageLocators } from "../../pageLocators/technicalTest/UploadTemplateTechnicalTestPageLocators";
import BaseClass from "../BaseClass";

export default class UploadTemplateTechnicalTestPage extends BaseClass {

  async clickOnDownloadTechnicalTemplateButton(){
    await this.playwrightWrapper.waitAndClick(
      UploadTemplateTechnicalTestPageLocators.technicalTemplateDownloadButtonLocator
    );
  }
/*************************************************************************** */

async chooseTechnicalTemplateFile() {
    const lastValue= await this.playwrightWrapper.getLastValueInColumnA(path.join(
      __dirname,
      "..",
      "..",
      "..",
      "files",
      "testFiles",
      UploadTemplateTechnicalTestPageData.technicalTemplateNameData));

    const updates = [
      {
       key: `${lastValue}`,
       newValue: UploadTemplateTechnicalTestPageData.technicalSkillData
       },
      
    ];
    await this.playwrightWrapper.uploadCustomizedFile(
      UploadTemplateTechnicalTestPageLocators.technicalTemplateFileButtonLocator,
      UploadTemplateTechnicalTestPageData.technicalTemplateNameData,
      updates
    );
  }

/*************************************************************************** */
  /*
async chooseTechnicalTemplateFile() {
    await this.playwrightWrapper.uploadFile(
      UploadTemplateTechnicalTestPageLocators.technicalTemplateFileButtonLocator,
      UploadTemplateTechnicalTestPageData.technicalTemplateName
    );
  }
  */
  async clickOnImportTechnicalQuestionsButton() {
    await this.playwrightWrapper.waitAndClick(
      UploadTemplateTechnicalTestPageLocators.technicalTemplateQuestionsButtonLocator
    ); 
  }
 async validateTechnicalTemplatePopup(){
  await this.playwrightWrapper.waitAndClick(
    UploadTemplateTechnicalTestPageLocators.validateTechnicalTemplatePopupLocator
  ); 
 }
}

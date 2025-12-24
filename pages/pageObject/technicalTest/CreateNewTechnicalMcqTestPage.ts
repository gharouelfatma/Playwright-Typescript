import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { CreateNewTechnicalMcqTestPageData } from "../../pageData/technicalTest/CreateNewTechnicalMcqTestPageData";
import { UploadTemplateTechnicalTestPageData } from "../../pageData/technicalTest/UploadTemplateTechnicalTestPageData";
import { CreateNewTechnicalMcqTestPageLocators } from "../../pageLocators/technicalTest/CreateNewTechnicalMcqTestPageLocators";
import BaseClass from "../BaseClass";

export default class CreateNewTechnicalMcqTestPage extends BaseClass {
   // Call the constructor of the BaseClass
   constructor(page: Page) {
      super(page);
   }

   async fillTechnicalMcqName() {
      await this.playwrightWrapper.waitAndFill(
         CreateNewTechnicalMcqTestPageLocators.technicalMcqTestNameLocator,
         CreateNewTechnicalMcqTestPageData.technicalMcqTestNameData
      );
   }
   async fillTechnicalMcqDescription() {

      await this.playwrightWrapper.waitAndFill(
         CreateNewTechnicalMcqTestPageLocators.technicalMcqTestDescriptionLocator,
         CreateNewTechnicalMcqTestPageData.technicalMcqTestDescriptionData
      );
   }
   async fillTechnicalMcqNumberOfQuestions() {
      await this.playwrightWrapper.waitAndFillNumberType(
         CreateNewTechnicalMcqTestPageLocators.technicalMcqTestNumberOfQuestionsLocator,
         CreateNewTechnicalMcqTestPageData.technicalMcqTestNumberOfQuestionsData
      );

   }
   async fillTechnicalMcqTimePerQuestion() {
      await this.playwrightWrapper.waitAndFillNumberType(
         CreateNewTechnicalMcqTestPageLocators.technicalMcqTestTimePerQuestionLocator,
         CreateNewTechnicalMcqTestPageData.technicalMcqTestTimePerQuestionData

      );
   }

   async selectTechnicalMcqSkill() {

      await this.playwrightWrapper.waitAndClick(CreateNewTechnicalMcqTestPageLocators.technicalMcqTestSkillLocator);
      const technicalMcqSkillOption = await pageFixture.page.evaluate((x) => {
         return `${x}`;
      }, UploadTemplateTechnicalTestPageData.technicalSkillData);
      await pageFixture.page
         .getByRole("option", { name: technicalMcqSkillOption })
         .click();
   }
   async clickOnSkillLevel() {
      await this.playwrightWrapper.waitAndClick(
         CreateNewTechnicalMcqTestPageLocators.technicalSkillLevelLocator
      );

   }

   async clickOnSubmitButton() {
      await this.playwrightWrapper.waitAndClick(
         CreateNewTechnicalMcqTestPageLocators.technicalMcqSubmitButtonLocator
      );
   }
   async validateTechnicalMcqPopupSubmission() {
      await this.playwrightWrapper.waitAndClick(
         CreateNewTechnicalMcqTestPageLocators.validateTechnicalMcqPopupSubmissionLocator
      )
   }
}

import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { CreateNewJobRolePageData } from "../../pageData/Jobs/CreateNewJobRolePageData";
import { CreateNewJobRolePageLocators } from "../../pageLocators/Jobs/CreateNewJobRolePageLocators";
import BaseClass from "../BaseClass";

export default class CreateNewJobRolePage extends BaseClass {
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page);
  }
  async fillJobRoleTitle() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewJobRolePageLocators.jobRoleTitleLocator,
      CreateNewJobRolePageData.jobRoleTitleData
    );
  }

  async fillJobRoleDescription() {
    await this.playwrightWrapper.waitAndFill(
      CreateNewJobRolePageLocators.jobRoleDescriptionLocator,
      CreateNewJobRolePageData.jobRoleDescriptionData
    );
  }

  async selectProfile(profile: string) {

  const addProfileSelect = this.page.locator(
    "//div[contains(@class,'select-wrapper-right')]//label[.//strong[contains(normalize-space(),'Add Profile')]]/following::input[@role='combobox'][1]");
  await addProfileSelect.waitFor({ state: 'visible', timeout: 10000 });

  await addProfileSelect.click();

  const option = this.page.locator(
    "//div[contains(@class,'option') and normalize-space()='DEVLOPPEUR WEB']"
  );

  await option.waitFor({ state: 'visible', timeout: 10000 });
  await option.click();
  }

  async selectJobRoleType(jobRoleType: string) {
   await this.page.getByRole('combobox').nth(3).click();
   await this.page.keyboard.type(jobRoleType);
   await this.page.keyboard.press("Enter");
  }

  async selectThresholdOfOccurrence(threshold: number) {
    await this.page.getByRole('combobox').nth(4).click();
   await this.page.keyboard.type(threshold.toString());
   await this.page.keyboard.press("Enter");
  }


  async selectCountry(country: string) {
    await this.page.getByRole('combobox').nth(5).click();
    await this.page.keyboard.type(country);
    await this.page.keyboard.press("Enter");
  }

  async selectExperience(experience: string) {
    await this.page.getByRole('combobox').nth(6).click();
    await this.page.keyboard.type(experience);
    await this.page.keyboard.press("Enter");
  }

  async fillDeadline(deadline: string) {
    await this.playwrightWrapper.waitAndFill(
      CreateNewJobRolePageLocators.deadlineJobRoleLocator,
      deadline
    );
  }

  async fillSalary(salary: number) {
    await this.playwrightWrapper.waitAndFillNumberType(
      CreateNewJobRolePageLocators.salaryJobRoleLocator,
      salary
    );
  }

  async selectThresholds1(threshold1: string) {
    await this.page.getByRole('combobox').nth(7).click();
    await this.page.keyboard.type(threshold1);
    await this.page.keyboard.press("Enter");
  }

  async selectThresholds2(threshold2: string) {
    await this.page.getByRole('combobox').nth(8).click();
    await this.page.keyboard.type(threshold2);
    await this.page.keyboard.press("Enter");
  }



  async selectTypeOfQualifications(typeQual: string) {
    await this.page.getByRole('combobox').nth(9).click();
    await this.page.keyboard.type(typeQual);
    await this.page.keyboard.press("Enter");
  }
  async clickOnPublishJobRole() {
    await this.playwrightWrapper.waitAndClick(
      CreateNewJobRolePageLocators.publishJobRoleLocator
    );
  }
}

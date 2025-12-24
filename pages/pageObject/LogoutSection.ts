import { Page } from "playwright/test";
import { LogoutSectionLocators } from "../pageLocators/LogoutSectionLocators";
import BaseClass from "./BaseClass";

export default class LogoutSection extends BaseClass {
   // Call the constructor of the BaseClass
   constructor(page: Page) {
    super(page); 
  }
  async logout() {
    await this.playwrightWrapper.waitAndClick(LogoutSectionLocators.profileDropdownLocator);
    await this.playwrightWrapper.waitAndClick(LogoutSectionLocators.logoutLinkLocator);
  }
}

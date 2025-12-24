import { Page } from "@playwright/test";
import { LoginPageLocators } from "../pageLocators/LoginPageLocators";
import BaseClass from "./BaseClass";

export default class LoginPage extends BaseClass {
  
  // Call the constructor of the BaseClass
  constructor(page: Page) {
    super(page); 
  }
    
  async navigateToHirecue() {
    await this.playwrightWrapper.goto(process.env.BASEURL);
  }

  async typeEmailAndPassword(email: string, password: string) {
    await this.page.fill(LoginPageLocators.loginEmailInput, email);
    await this.page.fill(LoginPageLocators.loginPasswordInput, password);
  }

  async clickLoginButton() {
    await this.playwrightWrapper.waitAndClick(LoginPageLocators.loginButton);
    await this.page.waitForLoadState();
  }
}

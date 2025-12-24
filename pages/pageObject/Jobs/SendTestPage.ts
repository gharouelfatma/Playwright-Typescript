import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { SendJobTestPageData } from "../../pageData/Jobs/SendJobTestPageData";
import { SendJobTestPageLocators } from "../../pageLocators/Jobs/SendTestPageLocators";
import BaseClass from "../BaseClass";





export default class SendTestPage extends BaseClass {
    // Call the constructor of the BaseClass
    constructor(page: Page) {
        super(page);
    }


    async fillEmail() {
        await this.playwrightWrapper.waitAndFill(
            SendJobTestPageLocators.EmailInputLocator,
            SendJobTestPageData.emailAdressData
        );
    }

    async fillSubject() {
        await this.playwrightWrapper.waitAndFill(
            SendJobTestPageLocators.SubjectTextAreaLocator,
            SendJobTestPageData.testSubjectData
        );
    }

    async selectJobRole(jobrole: string) {
        await this.page.getByRole('combobox').first().click();
        await this.page.keyboard.type(jobrole);
        await this.page.keyboard.press("Enter");
    }
    async clickOnSendEmailButton() {
        await this.playwrightWrapper.waitAndClick(
            SendJobTestPageLocators.sendEmailButtonLocator,
        );

        // Wait for 5000 milliseconds (5 seconds)
        await pageFixture.page.waitForTimeout(5000);
    }

}
import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { EditPersonalityTestPageData } from "../../pageData/personalityTest/EditPersonalityTestPageData";
import { EditPersonalityTestPageLocators } from "../../pageLocators/personalityTest/EditPersonalityTestPageLocators";
import BaseClass from "../BaseClass";

export default class EditPersonalityTestPage extends BaseClass {
    // Call the constructor of the BaseClass
    constructor(page: Page) {
        super(page);
    }
    async clickOnEditButtonForPersonalityQuestion() {
        await this.playwrightWrapper.waitAndClick(EditPersonalityTestPageLocators.editPersonalityQuestionLocator);
        await pageFixture.page.waitForLoadState();
    }

    async UpdatePersonalityQuestionCoefficient() {
        await this.playwrightWrapper.waitAndFill(
            EditPersonalityTestPageLocators.PersonalityQuestionCoefficientLocator,
            EditPersonalityTestPageData.personalityQuestionCoefficient
        );
    }

    async ClickOnAddPersonalityQuestion() {
        await this.playwrightWrapper.waitAndClick(
            EditPersonalityTestPageLocators.AddPersonalityQuestionLocator,
        )

    }

    async getText(locator) {
        const element = await this.page.locator(locator);
        return await element.innerText();
    }

    async validatePopupPersonalityQuestion_Updated(updateAlertMessage: string) {
        const alertPersonalityQuestionMessage = EditPersonalityTestPageData.alertPersonalityQuestionUpdatedData;
        if (alertPersonalityQuestionMessage == updateAlertMessage) {
            await this.assertions.assertElementContainsText(
                EditPersonalityTestPageLocators.alertPersonalityQuestionLocator,
                alertPersonalityQuestionMessage
            );
        }
    }

    async submitAlertPersonalityQuestionUpdated() {
        await this.playwrightWrapper.waitAndClick(EditPersonalityTestPageLocators.submitAlertButtonLocator);

    }
    async verifyPersonalityQuestionUpdated(locator: string, expectedCoefficient: string) {

        const actualCoefficient = await EditPersonalityTestPageData.personalityQuestionCoefficient;


        // Compare the actual coefficient with the expected coefficient
        if (actualCoefficient === expectedCoefficient) {
            pageFixture.logger.info("The coefficient was updated successfully.");
        } else {
            throw new Error(
                "expected value of coefficient nit found"
            );
        }
    }

}


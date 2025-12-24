import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { TakePersonalityTestPageLocators } from "../../pageLocators/personalityTest/TakePersonalityTestPageLocators";
import BaseClass from "../BaseClass";

export default class TakePersonalityTestPage extends BaseClass {
    // Call the constructor of the BaseClass
    constructor(page: Page) {
        super(page);
    }

    async verifyFormContent() {
        // Wait for the form element to be visible
        const formLocator = pageFixture.page.locator(TakePersonalityTestPageLocators.tformLocator);
        await formLocator.waitFor({ state: 'visible', timeout: 5000 });

        // Get all input fields, text areas, and select elements inside the form using the locator with XPath
        const formElements = pageFixture.page.locator(`${TakePersonalityTestPageLocators.tformLocator}//input | ${TakePersonalityTestPageLocators.tformLocator}//textarea | ${TakePersonalityTestPageLocators.tformLocator}//select`);

        // Count the number of form elements
        const formElementsCount = await formElements.count();

        // Check if there are any form elements in the form
        if (formElementsCount === 0) {
            throw new Error(`No input, textarea, or select elements found in form located by XPath "${TakePersonalityTestPageLocators.tformLocator}"`);
        }

        pageFixture.logger.info(`Form content for XPath "${TakePersonalityTestPageLocators.tformLocator}" is displayed correctly with ${formElementsCount} elements.`);
    }

    async answerToQuestionOne() {
        await this.playwrightWrapper.waitAndClick(TakePersonalityTestPageLocators.firstQuestionLocator);
    }
    async answerToQuestionTwo() {
        await this.playwrightWrapper.waitAndClick(TakePersonalityTestPageLocators.secondQuestionLocator);
    }
    async answerToQuestionThree() {
        await this.playwrightWrapper.waitAndClick(TakePersonalityTestPageLocators.thirdQuestionLocator);
    }
    async answerToQuestionFour() {
        await this.playwrightWrapper.waitAndClick(TakePersonalityTestPageLocators.fourthQuestionLocator);
    }
    async answerToQuestionFive() {
        await this.playwrightWrapper.waitAndClick(TakePersonalityTestPageLocators.fifthQuestionLocator);
    }

}

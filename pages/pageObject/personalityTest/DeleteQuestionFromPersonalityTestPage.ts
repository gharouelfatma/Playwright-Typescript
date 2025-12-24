import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { DeleteQuestionFromPersonalityTestPageLocators } from "../../pageLocators/personalityTest/DeleteQuestionFromPersonalityTestPageLocators";
import BaseClass from "../BaseClass";

export default class DeleteQuestionFromPersonalityTestPage extends BaseClass {
    // Call the constructor of the BaseClass
    constructor(page: Page) {
        super(page);
    }
    async clickOnDeleteButtonForPersonalityQuestion() {
        await this.playwrightWrapper.waitAndClick(DeleteQuestionFromPersonalityTestPageLocators.deleteQuestionFromPersonalityTestLocator);
        await pageFixture.page.waitForLoadState();
    }

    async verifiyPersonalityQuestionNotInList(personalityQuestionData: string) {
        // Wait for any deletion operation or page refresh to complete (e.g., spinner or page load)
        await pageFixture.page.waitForLoadState('networkidle'); // Ensure the page is idle after deleting the question

        // Assert that the question is no longer present
        const questionElement = pageFixture.page.locator(`text=${personalityQuestionData}`).first();

        // Check if the element is not visible in the DOM
        const isQuestionVisible = await questionElement.isVisible();

        if (isQuestionVisible) {
            throw new Error(`The question '${personalityQuestionData}' is still present in the list.`);
        } else {
            pageFixture.logger.info(`Personality question '${personalityQuestionData}' successfully deleted.`);
        }
    }


}
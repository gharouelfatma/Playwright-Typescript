import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { ViewPersonalityTestResultLocators } from "../../pageLocators/personalityTest/ViewPersonalityTestResultPageLocators";
import BaseClass from "../BaseClass";

export default class ViewPersonalityTestResultPage extends BaseClass {
    // Call the constructor of the BaseClass
    constructor(page: Page) {
        super(page);
    }

    async selectCandidate(candidateMailAddress: string) {
        // Wait for the dropdown to be visible
        await pageFixture.page.waitForSelector(ViewPersonalityTestResultLocators.selectCandidateLocator, { state: 'visible' });

        // Select the option from the dropdown
        await pageFixture.page.selectOption(ViewPersonalityTestResultLocators.selectCandidateLocator, { value: candidateMailAddress });

        // Log success
        pageFixture.logger.info(`Candidate "${candidateMailAddress}" is selected`);
    }

    async selectJobRole(jobRoleValue: string) {
        // Wait for the dropdown to be visible
        await pageFixture.page.waitForSelector(ViewPersonalityTestResultLocators.selectJobRoleLocator, { state: 'visible' });

        // Select the option from the dropdown
        await pageFixture.page.selectOption(ViewPersonalityTestResultLocators.selectJobRoleLocator, { value: jobRoleValue });

        // Log success
        pageFixture.logger.info(`JobRole "${jobRoleValue}" is selected`);

    }

    async verifyResultDisplayed(resultText: string) {
        // Wait for the result element to appear on the page
        const resultElement = pageFixture.page.locator(`text=${resultText}`).nth(1);

        // Wait until the element becomes visible (optional timeout)
        await resultElement.waitFor({ state: 'visible', timeout: 10000 }); // Adjust timeout as needed

        // Verify the element is visible
        const isVisible = await resultElement.isVisible();

        if (!isVisible) {
            throw new Error(`The result '${resultText}' is not displayed on the screen.`);
        } else {
            pageFixture.logger.info(`Result '${resultText}' is successfully displayed.`);
        }
    }

}
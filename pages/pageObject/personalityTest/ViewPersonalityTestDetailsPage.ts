import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { ViewPersonalityTestDetailsPageLocators } from "../../pageLocators/personalityTest/ViewPersonaityTestDetailsPageLocators";
import BaseClass from "../BaseClass";

export default class ViewPersonalityTestDetailsPage extends BaseClass {
    // Call the constructor of the BaseClass
    constructor(page: Page) {
        super(page);
    }

    async verifyTbodyContent() {
        // Wait for the tbody element to be visible
        await pageFixture.page.waitForSelector(ViewPersonalityTestDetailsPageLocators.tbodyLocator, { state: 'visible', timeout: 5000 });

        // Get all the rows from the tbody
        const rows = await pageFixture.page.$$(ViewPersonalityTestDetailsPageLocators.tbodyLocator + ' tr');

        // Check if there are any rows in the tbody
        if (rows.length === 0) {
            throw new Error(`No rows found in tbody located by "${ViewPersonalityTestDetailsPageLocators.tbodyLocator}"`);
        }
    }

}
// const alertPersonalityTestMessage =
//     CreateNewPersonalityTestPageData.alertPersonalityTestCreationData;
//     if (alertPersonalityTestMessage === createAlertMessage) {
//       await this.assertions.assertElementContainsText(
//         CreateNewPersonalityTestPageLocators.alertPersonalityTestLocator,
//         alertPersonalityTestMessage
//       );
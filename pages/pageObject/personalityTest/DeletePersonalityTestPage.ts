import { Page } from "playwright/test";
import { DeletePersonalityTestPageData } from "../../pageData/personalityTest/DeletePersonalityTestPageData";
import { DeletePersonalityTestPageLocators } from "../../pageLocators/personalityTest/DeletePersonalityTestPageLocators";
import BaseClass from "../BaseClass";

export default class PersonalityTestListPage extends BaseClass {
    // Call the constructor of the BaseClass
    constructor(page: Page) {
        super(page);
    }
    async submitAlertPersonalityTestDeletion() {
        await this.playwrightWrapper.waitAndClick(DeletePersonalityTestPageLocators.submitDeletingPersonalityTestLocator);
    }

    async validatePopupPersonalityTest_Deleted(deleteAlertMessage: string) {
        const alertDeletePersonalityTestMessage = DeletePersonalityTestPageData.alertPersonalityTestDeletedData;
        if (alertDeletePersonalityTestMessage == deleteAlertMessage) {
            await this.assertions.assertElementContainsText(
                DeletePersonalityTestPageLocators.AlertPersonalityTestDeletedLocator,
                alertDeletePersonalityTestMessage
            );
        }
    }

    async submitAlertPersonalityTestDeleted() {
        await this.playwrightWrapper.waitAndClick(DeletePersonalityTestPageLocators.submitAlertPersonalityTestDeletedLocator);
    }
}
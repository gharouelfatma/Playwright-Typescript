import { Page } from "playwright/test";
import { CandidatesListPageData } from "../../pageData/dashboard/CandidatesListPageData";
import { CandidatesListPageLocators } from "../../pageLocators/dashboard/CandidatesListPageLocators";
import BaseClass from "../BaseClass";



export default class CandidatesListPage extends BaseClass {
    // Call the constructor of the BaseClass
    constructor(page: Page) {
        super(page);
    }

    async clickOnNextInCandidateListButton() {
        const nextButtonEnabled = this.page.locator(CandidatesListPageLocators.nextButtonLocator);
        while (nextButtonEnabled.isEnabled()) {
            await this.playwrightWrapper.waitAndClick(
                CandidatesListPageLocators.nextButtonLocator
            );
        }
    }

    async validateCandidateEmail() {

        await this.assertions.assertElementContainsText(
            CandidatesListPageLocators.candidateNameLocator,
            CandidatesListPageData.candidateNameData
        );
    }
}
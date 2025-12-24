import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { createNewAssignmentPageData } from "../../pageData/assignment/createNewAssignmentPageData";
import { CreateNewAssignmentPageLocators } from "../../pageLocators/assignment/CreateNewAssignementPageLocators";
import BaseClass from "../BaseClass";



export default class CreateNewAssignmentPage extends BaseClass {
    constructor(page: Page) {
        super(page);
    }


    async clickOnAddAssignmentsButton() {
        await this.playwrightWrapper.waitAndClick(
            CreateNewAssignmentPageLocators.addAssignmentsButtonLocator
        );
    }

    async fillAssignmentName() {
        await this.playwrightWrapper.waitAndFill(
            CreateNewAssignmentPageLocators.assignmentNameInputLocator,
            createNewAssignmentPageData.assignmentNameData
        );
    }

    async fillAssignmentDescription() {
        await this.playwrightWrapper.waitAndFill(
            CreateNewAssignmentPageLocators.assignmentDescriptionTextAreaLocator,
            createNewAssignmentPageData.assignementDescriptonData
        );
    }

    async fillAssignmentRepository() {
        await this.playwrightWrapper.waitAndFill(
            CreateNewAssignmentPageLocators.repositoryInputLocator,
            createNewAssignmentPageData.repositoryData
        );
    }

    async fillAssignmentDuration() {
        await this.playwrightWrapper.waitAndFillNumberType(
            CreateNewAssignmentPageLocators.durationOfTheAssignmentInputLocator,
            5
        );
    }

    async fillAssignmentLevelOfDifficulty() {
        let levelOfDifficulty = "Beginner";
        await this.playwrightWrapper.waitAndClick(
            CreateNewAssignmentPageLocators.levelOfDifficultyInputLocator,
        );
        await pageFixture.page.getByRole("option", { name: levelOfDifficulty }).click();
    }

    async clickOnPostAssignmentButton() {
        await this.playwrightWrapper.waitAndClick(CreateNewAssignmentPageLocators.postAssignmentButtonLocator);
        await pageFixture.page.waitForSelector(CreateNewAssignmentPageLocators.validateAssignmentPopupLocator, { timeout: 15000 });
    }


    async validateAssignmentPopup(assignmentPopup: string) {
        const popupLocator = CreateNewAssignmentPageLocators.assignementPopupMessageLocator;
        await pageFixture.page.waitForSelector(popupLocator, { timeout: 10000 });

        const popupText = await pageFixture.page.textContent(popupLocator);
        if (popupText === assignmentPopup) {
            await this.assertions.assertElementContainsText(popupLocator, assignmentPopup);
            await this.playwrightWrapper.waitAndClick(CreateNewAssignmentPageLocators.validateAssignmentPopupLocator);
        }
    }


}
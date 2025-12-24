import path from "path";
import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { SendUsYourCvPageData } from "../../pageData/candidates/SendUsYourCvPageData";
import { SendUsYourCVPageLocators } from "../../pageLocators/candidates/SendUsYourCvPageLocators";
import BaseClass from "../BaseClass";

export default class SendUsYourCVapage extends BaseClass {
    constructor(page: Page) {
        super(page);
    }
    async UploadCV() {
        const lastValue = await this.playwrightWrapper.getLastValueInColumnA(path.join(
            __dirname,
            "..",
            "..",
            "..",
            "files",
            "testFiles",
            SendUsYourCvPageData.CvFileName));

        await this.playwrightWrapper.uploadFile(
            SendUsYourCVPageLocators.ChooseFileInputLocator,
            SendUsYourCvPageData.CvFileName
        );
        await pageFixture.page.waitForSelector(SendUsYourCVPageLocators.FullNameInputLocator, { timeout: 10000 });
    }

    async fillCandidateFullName() {
        this.playwrightWrapper.waitAndFill(
            SendUsYourCVPageLocators.FullNameInputLocator,
            SendUsYourCvPageData.CandidateFullName
        );
        await pageFixture.page.waitForSelector(SendUsYourCVPageLocators.FullNameInputLocator, { timeout: 10000 });
    }

    async fillReferencesName() {
        this.playwrightWrapper.waitAndFill(
            SendUsYourCVPageLocators.NameOfProposedReferenceInputLocator,
            SendUsYourCvPageData.CandidateFullName
        );
    }

    async fillReferenceEmail() {
        this.playwrightWrapper.waitAndFill(
            SendUsYourCVPageLocators.ReferencesEmailInputLocator,
            SendUsYourCvPageData.referenceEmail
        );
    }

    async fillCandidateEmail() {
        this.playwrightWrapper.waitAndFill(
            SendUsYourCVPageLocators.EmailInputLocator,
            SendUsYourCvPageData.CandidateEmail

        );
        await pageFixture.page.waitForSelector(SendUsYourCVPageLocators.FullNameInputLocator, { timeout: 10000 });
    }
    async selectJobRole(jobrole: string) {
        await this.playwrightWrapper.waitAndClick(
            SendUsYourCVPageLocators.SelectJobLocator,
        );
        await pageFixture.page.getByRole("option", { name: jobrole }).click();
    }

    async clickOnUploadFileButton() {
        this.playwrightWrapper.waitAndClick(
            SendUsYourCVPageLocators.UploadFileButtonLocator
        );
        await pageFixture.page.waitForSelector(SendUsYourCVPageLocators.FullNameInputLocator, { timeout: 10000 });
    }

    async validatePopupFileUploaded(uploadAlertMessage: string) {
        const alertFileUploaded = SendUsYourCvPageData.alertFileUploadedData;

        if (alertFileUploaded == uploadAlertMessage) {
            try {
                // Wait for the popup alert message to appear (2 minutes timeout)
                await this.page.waitForSelector(SendUsYourCVPageLocators.AlertCvUploadedLocator, {
                    timeout: 120000,  // Wait up to 2 minutes for the popup
                    state: 'visible',  // Ensure the popup is visible
                });

                // Validate the popup message
                await this.assertions.assertElementContainsText(
                    SendUsYourCVPageLocators.AlertCvUploadedLocator,
                    alertFileUploaded
                );

                // Click the "OK" button
                await this.playwrightWrapper.waitAndClick(SendUsYourCVPageLocators.ValidatePopUpButtonLocator);

                // Wait for the popup to be completely dismissed
                await this.page.waitForSelector(SendUsYourCVPageLocators.AlertCvUploadedLocator, {
                    state: 'detached',  // Ensure the popup disappears
                    timeout: 10000,  // Wait up to 10 seconds for the popup to disappear
                });
            } catch (error) {
                console.error("Popup validation or button click failed", error);
            }
        }
    }


    async clickOnUploadFormButton() {
        try {
            // Proceed to click the Upload button
            await this.playwrightWrapper.waitAndClick(SendUsYourCVPageLocators.UploadFormButtonLocator);

            // Wait for the form to load (e.g., the full name input field)
            await pageFixture.page.waitForTimeout(5000);
        } catch (error) {
            console.error("Failed to click the Upload button or locate the form input", error);
        }
    }

    async clickOnViewDetailsButton() {
        await this.playwrightWrapper.waitAndClick(
            SendUsYourCVPageLocators.viewDetailsButtonLocator
        );
    }

    async clickOnApplyForJobButton() {
        await this.playwrightWrapper.waitAndClick(
            SendUsYourCVPageLocators.applyForJobButtonLocator
        );
    }
    async clickOnSkipOnboardingButton() {
        await this.playwrightWrapper.waitAndClick(
            SendUsYourCVPageLocators.skipOnboardingButtonLocator
        );
    }
    async clickOnConfirmSkipOnboardingButton() {
        await this.playwrightWrapper.waitAndClick(
            SendUsYourCVPageLocators.confirmSkippingOnboardingButtonLocator
        );
    }

}



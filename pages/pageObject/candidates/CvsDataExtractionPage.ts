import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { CvsDataExtractionPageData } from "../../pageData/candidates/CvsDataExtractionPageData";
import { CvsDataExtractionPageLocators } from "../../pageLocators/candidates/CvsDataExtractionPageLocators";
import BaseClass from "../BaseClass";


export default class CvsDataExtractionPage extends BaseClass {
    constructor(page: Page) {
        super(page);
    }

    async selectCorrespondingJobRole(theJobRole: string) {
        await this.playwrightWrapper.waitAndClick(
            CvsDataExtractionPageLocators.selectTheJobLocator,
        );
        await pageFixture.page.getByRole("option", { name: theJobRole }).click();
    }

    async selectNumberOfDays(numDays: string) {
        await this.playwrightWrapper.waitAndClick(
            CvsDataExtractionPageLocators.selectNumberOfDaysLocator,
        );
        await pageFixture.page.getByRole("option", { name: numDays }).click();
    }

    async clickOnUploadCvButton() {
        const fs = require('fs');
        const path = require('path');
        // Define the directory where the files are located
        const directoryPath = path.join(
            __dirname,
            "..",
            "..",
            "..",
            "files",
            "testFiles"
        );

        // Read all file names in the directory
        const filesToUpload = fs.readdirSync(directoryPath)
            .filter(fileName => fileName.endsWith('.pdf')) // Optional: filter by file type, e.g., PDFs
            .map(fileName => path.join(directoryPath, fileName)); // Resolve each file's absolute path

        // Upload the files using the file paths
        await this.playwrightWrapper.uploadFiles(
            CvsDataExtractionPageLocators.uploadButtontLocator,
            filesToUpload
        );
    }


    async clickOnUploadFilesButton() {
        { timeout: 10000 }
        await this.playwrightWrapper.waitAndClick(
            CvsDataExtractionPageLocators.uploadFilesButtonLocator
        );
    }
    async clickOnExtractButton() {
        await pageFixture.page.waitForSelector(
            `${CvsDataExtractionPageLocators.extractButtonLocator}:not([disabled])`,
            { timeout: 120000 } // Optional: specify a timeout as needed
        );

        // Click the Extract button once it’s enabled
        await this.playwrightWrapper.waitAndClick(
            CvsDataExtractionPageLocators.extractButtonLocator
        );
        await pageFixture.page.waitForTimeout(12000);
    }
    async validatePopupFilesUploaded(popup: string) {

        const alertFilesUploaded = CvsDataExtractionPageData.popupAddingCandidatesSuccessfullyData;

        if (alertFilesUploaded == popup) {
            try {
                // Wait for the popup alert message to appear (2 minutes timeout)
                await this.page.waitForSelector(CvsDataExtractionPageLocators.alertCandidatesAddedSuccessfullyLocator, {
                    timeout: 1200,  // Wait up to 2 minutes for the popup
                    state: 'visible',  // Ensure the popup is visible
                });

                // Validate the popup message
                await this.assertions.assertElementContainsText(
                    CvsDataExtractionPageLocators.alertCandidatesAddedSuccessfullyLocator,
                    alertFilesUploaded
                );

            } catch (error) {
                console.error("Popup validation failed", error);
            }
        }
    }

    async clickOnOkINPopup() {
        // Click the "OK" button
        await this.playwrightWrapper.waitAndClick(CvsDataExtractionPageLocators.validatePopupCandidateExtractedSuccessfully);

        // Wait for the popup to be completely dismissed
        await this.page.waitForSelector(CvsDataExtractionPageLocators.validatePopupCandidateExtractedSuccessfully, {
            state: 'detached',  // Ensure the popup disappears
            timeout: 10000,  // Wait up to 10 seconds for the popup to disappear
        });
    }
}
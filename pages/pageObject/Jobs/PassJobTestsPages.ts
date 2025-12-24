import { Page } from "playwright/test";
import { pageFixture } from "../../../hooks/pageFixture";
import { PassJobTestsPageData } from "../../pageData/Jobs/PassJobTestsPageData";
import { PassJobTestsPagesLocators } from "../../pageLocators/Jobs/PassJobTestsPagesLocators";
import BaseClass from "../BaseClass";

export default class PassJobTestsPages extends BaseClass {
    constructor(page: Page) {
        super(page);
    }

    async clickOnPassJobTestsAsAdmin() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.PassJobtestsASAdminLocator
        );
    }

    async clickOnShowJobTestsButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.showJobTestsButtonLocator
        );
        await pageFixture.page.waitForTimeout(1200);
    }

    async clickOnShowJobTestsAsCandidate() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.PassJobTestsAsCandidateLocator
        );
    }

    async clickOnPassPersonalityTestButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.PassPersonalityTestButtonLocator
        );
        await pageFixture.page.waitForTimeout(1200);
    }
    async clickOnSubmitPersonalityTestButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.submitPersonalityTestButtonLocator
        );
        await pageFixture.page.waitForTimeout(1200);
    }
    async answerAllPersonalityQuestions() {
        const totalQuestions = 60; // Replace with the actual number of questions
        for (let i = 1; i <= totalQuestions; i++) {
            const dynamicLocator = `//*[@id='root']/div/div/div/div/form/div[1]/div[${i}]/ul/li[5]/label/input`; // Adjust this pattern
            await this.playwrightWrapper.waitAndClick(dynamicLocator);
            await pageFixture.page.waitForTimeout(100); // Optional delay
        }
    }

    async validatePersonalityPopup() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.validatePersonalityPopupButtonLocator
        );
    }



    async clickOnNextButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.buttonNextLocator
        );
    }

    async clickOnPassPsychotechnicalTestButton() {

        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.PassPsychotechnicalTestButtonLocator
        );
        await pageFixture.page.waitForTimeout(1200);

    }

    // async answerAllPsychotechnicalQuestions() {
    //     const totalQuestions = 178; // Replace with the actual number of questions
    //     for (let i = 174; i <= totalQuestions; i++) {
    //         const dynamicLocator = `//*[@id='answer3_${i}']`; // Adjust this pattern
    //         await this.playwrightWrapper.waitAndClick(dynamicLocator);
    //         await pageFixture.page.waitForTimeout(100); // Optional delay
    //     }
    // }

    async answerAllPsychotechnicalQuestions() {
        let isLastPage = false;

        while (!isLastPage) {
            // Locate all question containers on the current page
            const questionContainers = await this.page.locator("xpath=//div[h5 and div[@class='form-group']]").elementHandles();

            for (const container of questionContainers) {
                // Select an answer dynamically, e.g., the first radio button
                const firstAnswer = await container.$("xpath=.//input[@type='radio']");
                if (firstAnswer) {
                    await firstAnswer.click();
                }
            }

            // Define locators for buttons
            const firstNextButtonLocator = "xpath=/html/body/div/div/div/div/div/div[2]/div/div[1]/div[4]/button";
            const standardNextButtonLocator = "xpath=//*[@id='main-wrapper']/div/div/div/div[2]/div/div[1]/div[4]/button[2]";
            const submitButtonLocator = "xpath=//*[@id='main-wrapper']/div/div/div/div[2]/div/div[1]/div[4]/button[2]";

            // Check visibility for buttons and act accordingly
            const firstNextButton = this.page.locator(firstNextButtonLocator).filter({ hasText: "Next" });
            const standardNextButton = this.page.locator(standardNextButtonLocator).filter({ hasText: "Next" });
            const submitButton = this.page.locator(submitButtonLocator).filter({ hasText: "Submit" });

            // Scroll if necessary
            if (!(await firstNextButton.isVisible()) && !(await standardNextButton.isVisible()) && !(await submitButton.isVisible())) {
                console.log("Scrolling down to locate buttons...");
                await this.page.evaluate(() => {
                    window.scrollBy(0, window.innerHeight);
                });//*[@id="main-wrapper"]/div/div[5]/div/div/div[3]/button[2]
                // #main-wrapper > div > div.content-body > div > div > div.mt-3 > button:nth-child(2)
            }

            // Click appropriate button
            if (await firstNextButton.isVisible()) {
                await firstNextButton.click();
                await this.page.waitForLoadState(); // Wait for the next page to load
                continue;
            }

            if (await standardNextButton.isVisible()) {
                await standardNextButton.click();
                await this.page.waitForLoadState(); // Wait for the next page to load
                continue;
            }

            if (await submitButton.isVisible()) {
                await submitButton.click();
                isLastPage = true; // Exit loop as it's the last page
            } else {
                throw new Error("Neither Next nor Submit button was found even after scrolling.");
            }
        }
    }


    async clickOnFirstReturnButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.returnButtonInFirstPsychotechEvalLocator
        );
    }

    async verifiyPsychotechnicalTestResults() {
        await this.assertions.assertElementContainsText(
            PassJobTestsPagesLocators.psychotechnicalTestResultLocator,
            PassJobTestsPageData.testResultsData
        )

    }

    async clickOnSecondReturnButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.returnButtonInSecondPsychotechEvalLocator
        );

    }

    async clickOnNextToMCQButton() {
        await pageFixture.page.waitForTimeout(3000);
        const nextButtonToMCQ = this.page.locator(PassJobTestsPagesLocators.nextButtonToMCQLocator);
        if (!(await nextButtonToMCQ.isVisible())) {
            console.log("Scrolling down to locate buttons...");
            await this.page.evaluate(() => {
                window.scrollBy(0, window.innerHeight);
            });
        }

    }

    async clickOnPassMCQTestButton() {
        await pageFixture.page.waitForTimeout(3000);
        const passMCQtestButton = this.page.locator(PassJobTestsPagesLocators.passMCQtestButtonLocator);
        while (!(await passMCQtestButton.isVisible())) {
            await this.playwrightWrapper.waitAndClick(
                PassJobTestsPagesLocators.nextButtonToMCQLocator);
        }
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.passMCQtestButtonLocator
        );
    }

    async answerAllMCQQuestions() {
        let isLastPage = false;

        while (!isLastPage) {
            // Wait for the question container to be visible on the page
            const questionContainer = this.page.locator("xpath=//div[contains(@class, 'col-8 col') and .//h5]");
            await questionContainer.waitFor({ state: 'visible', timeout: 5000 });  // Wait for up to 5 seconds


            // Ensure the question container exists
            if (await questionContainer.isVisible()) {
                // Select the first answer dynamically
                const firstAnswer = questionContainer.locator("xpath=.//input[@type='radio']").first();
                if (await firstAnswer.isVisible()) {
                    await firstAnswer.click();
                }
            } else {
                throw new Error("No question container found on the page.");
            }

            // Define locators for navigation buttons

            const firstNextButtonLocator = "//*[@id='main-wrapper']/div/div/div/div[2]/div/div[1]/div[3]/button";
            const standardNextButtonLocator = "xpath=/*[@id='main-wrapper']/div/div/div/div[2]/div/div[1]/div[3]/button[2]";
            const submitButtonLocator = "//*[@id='main-wrapper']/div/div/div/div[2]/div/div[1]/div[3]/button[2]";

            const firstNextButton = this.page.locator(firstNextButtonLocator).filter({ hasText: "Next" });
            const standardNextButton = this.page.locator(standardNextButtonLocator).filter({ hasText: "Next" });
            const submitButton = this.page.locator(submitButtonLocator).filter({ hasText: "Submit" });

            // Scroll if necessary
            if (!(await firstNextButton.isVisible()) && !(await standardNextButton.isVisible()) && !(await submitButton.isVisible())) {
                console.log("Scrolling down to locate buttons...");
                await this.page.evaluate(() => {
                    window.scrollBy(0, window.innerHeight);
                });//*[@id="main-wrapper"]/div/div[5]/div/div/div[3]/button[2]
                // #main-wrapper > div > div.content-body > div > div > div.mt-3 > button:nth-child(2)
            }

            // Click appropriate button
            if (await firstNextButton.isVisible()) {
                await firstNextButton.click();
                await this.page.waitForLoadState(); // Wait for the next page to load
                continue;
            }

            if (await standardNextButton.isVisible()) {
                await standardNextButton.click();
                await this.page.waitForLoadState(); // Wait for the next page to load
                continue;
            }

            if (await submitButton.isVisible()) {
                await submitButton.click();
                isLastPage = true; // Exit loop as it's the last page
            } else {
                throw new Error("Neither Next nor Submit button was found even after scrolling.");
            }
        }
    }


    async clickOnFirstReturnInMCQEval() {
        const firstMCQreturnbutton = this.page.locator(PassJobTestsPagesLocators.firstReturnButtonInMCQ);
        if (await firstMCQreturnbutton.isVisible()) {
            await firstMCQreturnbutton.click();
            await this.page.waitForLoadState(); // Wait for the next page to load
        } else {
            throw new Error(" button was found even after scrolling.");
        }
    }

    async verifyMcqTestResults() {
        const mcqresulth2 = this.page.locator(PassJobTestsPagesLocators.mcqTestResultsLocator);
        if (await mcqresulth2.isVisible()) {
            await mcqresulth2.click();
            await this.page.waitForLoadState(); // Wait for the next page to load
        } else {
            throw new Error("results not found!");
        }
    }


    async clickOnSecondReturnInMCQEval() {
        const secondMCQreturnbutton = this.page.locator(PassJobTestsPagesLocators.secondReturnButtonInMCQ);
        if (await secondMCQreturnbutton.isVisible()) {
            await secondMCQreturnbutton.click();
            await this.page.waitForLoadState(); // Wait for the next page to load
        } else {
            throw new Error("Neither Next nor Submit button was found even after scrolling.");
        }
    }

    // async clickOnNextToCoding() {
    //     await this.playwrightWrapper.waitAndClick(
    //         PassJobTestsPagesLocators.nextToCodingButtonLocator
    //     );
    // }

    async clickOnNextChallengeButton() {
        await pageFixture.page.waitForTimeout(3000);
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.nextChallengeButtonLocator
        );
    }
    async clickOnPassCodingTestButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.passCodingTestButtonLocator
        );
    }

    async clickOnConfirmPolicyButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.confirmPolicyButtonLocator
        );
        await pageFixture.page.waitForTimeout(1200);
    }
    // async FillCodingArea() {
    //     await this.playwrightWrapper.waitAndFill(
    //         PassJobTestsPagesLocators.codingAreaLocator,
    //         PassJobTestsPageData.codetestData
    //     );
    // }
    async clickOnRunCodingTest() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.runCodingTestButtonLocator
        );
    }
    async clickOnNextToAssignmentButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.nextToAssignmentButtonLocator
        );
    }

    async answerToAssignment() {
        await this.playwrightWrapper.waitAndFill(
            PassJobTestsPagesLocators.assignmentInputLocator,
            PassJobTestsPageData.assignmentData
        );
    }

    async clickOnSubmitAssignment() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.submitAssignmentLocator
        );
    }

    async clickOnSubmitTestsButton() {
        await this.playwrightWrapper.waitAndClick(
            PassJobTestsPagesLocators.submitJobTestsButtonLocator
        );
    }


    async validateSucessPopup(popup: string) {
        const popupmessage = PassJobTestsPageData.popupSucessData;
        if (popup == popupmessage) {
            await this.assertions.assertElementContainsText(
                PassJobTestsPagesLocators.successPopupLocator,
                popupmessage
            );
        }
    }
}

export const CreateNewAssignmentPageLocators = {
    addAssignmentsButtonLocator: "//a[@href='/create-assignment' and normalize-space(.)='Add Assignments']",
    assignmentNameInputLocator: "//*[@id='main-wrapper']/div/div[5]/div/div/form/div/div/div/div/div[1]/input",
    assignmentDescriptionTextAreaLocator: "//*[@id='main-wrapper']/div/div[5]/div/div/form/div/div/div/div/div[2]/textarea",
    repositoryInputLocator: "//*[@id='main-wrapper']/div/div[5]/div/div/form/div/div/div/div/div[3]/input",
    durationOfTheAssignmentInputLocator: "//*[@id='main-wrapper']/div/div[5]/div/div/form/div/div/div/div/div[4]/div[1]/input",
    levelOfDifficultyInputLocator: "//*[@id='main-wrapper']/div/div[5]/div/div/form/div/div/div/div/div[4]/div[2]/select",
    postAssignmentButtonLocator: "#main-wrapper > div > div.content-body > div > div > form > div > div > div > div > div.card-footer.border-0 > div > button",
    assignementPopupMessageLocator: "body > div.swal-overlay.swal-overlay--show-modal > div > div.swal-text",
    validateAssignmentPopupLocator: "body > div.swal-overlay.swal-overlay--show-modal > div > div.swal-footer > div > button",
};
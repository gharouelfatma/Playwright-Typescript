export const CreateNewPsychotechnicalTestPageLocators = {
  psychotechnicalTestNameLocator: "//input[@id='name']",
  psychotechnicalTestDescriptionLocator: "//textarea[@id='description']",
  numberOfQuestionsPerCategoryLocator: "//input[@id='questionNbre']",
  timePerQuestionLocator: "//input[@id='timePerQuestion']",
  dropDownCategoriesLocator: "//*[@id='main-wrapper']/div/div[5]/div/div/div[5]/div/div/div[1]/div[2]",
  categoriesOptionsLocator:
    "//*[starts-with(@id, 'react-select-') and substring(@id, string-length(@id) - string-length('-listbox') + 1) = '-listbox']",
  submitPsychotechnicalTestLocator: "//button[normalize-space()='Submit']",
  validatePsychotechnicalPopupSubmissionLocator: "//button[normalize-space()='OK']"
};

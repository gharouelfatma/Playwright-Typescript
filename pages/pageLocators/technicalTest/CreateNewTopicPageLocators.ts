export const CreateNewTopicPageLocators = {
    newTopicButtonLocator: "//button[normalize-space()='New Topic']",
    topicNameLocator: "//input[@id='formCategoryName']",
    topicDescriptionLocator: "(//textarea[@id='formCategoryDescription'])[1]",
    topicFirstInputLocator: "(//textarea[@id='formCategoryDescription'])[2]",
    topicExpectedFirstInputLocator: "(//textarea[@id='formCategoryDescription'])[3]",
    topicSecondInputLocator: "(//textarea[@id='formCategoryDescription'])[4]",
    topicExpectedSecondInputLocator: "(//textarea[@id='formCategoryDescription'])[5]",
    topicThirdInputLocator: "(//textarea[@id='formCategoryDescription'])[6]",
    topicExpectedThirdInputLocator: "(//textarea[@id='formCategoryDescription'])[7]",
    topicCompilerLocator: "(//textarea[@id='formCategoryDescription'])[8]",
    topicCodingLanguageLocator: "//label[normalize-space(.)='Language']/following-sibling::select",
    topicSkeletonLocator: "(//textarea[@id='formCategoryDescription'])[9]",
    topicCodeExtensionLocator: "(//textarea[@id='formCategoryDescription'])[10]",
    topicTimerLocator: "//input[@id='formCategoryDescription']",
    createNewTopicButtonLocator: "//button[@type='submit' and normalize-space(.)='Create New Topic']"
};

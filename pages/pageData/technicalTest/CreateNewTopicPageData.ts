import { GetCurrentDateTime } from "../../../utilities/wrapper/GetCurrentDateTime";
export const CreateNewTopicPageData = {
    topicNameData: `ReverseChaineTest_${GetCurrentDateTime()}`,
    topicDescriptionData: "Cette fonction permet d'inverser une chaine de caractères donnée en paramètre ",
    topicFirstInputData: "\"playwright\"",
    topicExpectedFirstInputData: "\"thgirwyalp\"",
    topicSecondInputData: "\"Cypress\"",
    topicExpectedSecondInputData: "\"sserpyC\"",
    topicThirdInputData: "\"Typescript\"",
    topicExpectedThirdInputData: "\"tpircsepyT\"",
    topicCodingLanguageData: "Python (3.8.1)",
    topicSkeletonData: "function inverserChaine(chaine) {\n    return chaine.split('').reverse().join('');\n}",
    topicCodeExtensionData: "console.log(inverserChaine(chaine));",
    topicTimerData: 120

};
